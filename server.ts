import express from 'express';
import path from 'path';
import multer from 'multer';
import { google } from 'googleapis';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';
import { Readable } from 'stream';
import * as dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Persistent server-side store for full student results (including photo, DOB, teaching/present/absent days) and class subjects
const STORE_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(STORE_DIR, 'results_store.json');

interface ServerStore {
  results: Record<string, any>;
  classSubjects: Record<string, string[]>;
  updatedAt: number;
}

function readServerStore(): ServerStore {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          results: parsed.results && typeof parsed.results === 'object' ? parsed.results : {},
          classSubjects: parsed.classSubjects && typeof parsed.classSubjects === 'object' ? parsed.classSubjects : {},
          updatedAt: Number(parsed.updatedAt) || 0
        };
      }
    }
  } catch (err) {
    console.warn('Could not read server results store:', err);
  }
  return { results: {}, classSubjects: {}, updatedAt: 0 };
}

function writeServerStore(store: ServerStore) {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    store.updatedAt = Date.now();
    fs.writeFileSync(STORE_FILE, JSON.stringify(store), 'utf-8');
  } catch (err) {
    console.warn('Could not write server results store:', err);
  }
}

function buildResultStoreKey(record: any): string {
  const roll = String(record?.rollNo ?? '').trim();
  const cls = String(record?.className ?? '').trim().toUpperCase().replace(/\./g, '');
  const sess = String(record?.session ?? '').trim();
  const exam = String(record?.examType || 'Annual').trim().toLowerCase();
  return `${roll}__${cls}__${sess}__${exam}`;
}

// Configure multer for file uploads in memory (Zaroori hai Vercel ke liye)
const upload = multer({ storage: multer.memoryStorage() });

// Helper to construct Google API auth client
function getGoogleAuth() {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  // Replace actual literal newlines if it's stored exactly as a string
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'); 

  if (!clientEmail || !privateKey) {
    throw new Error('GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY environment variables are required.');
  }

  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: [
      'https://www.googleapis.com/auth/spreadsheets'
    ]
  });
}

// API Routes
app.get('/api/results', (_req, res) => {
  const store = readServerStore();
  res.json({
    success: true,
    results: Object.values(store.results),
    classSubjects: store.classSubjects,
    updatedAt: store.updatedAt
  });
});

app.post('/api/class-subjects', (req, res) => {
  try {
    const { classSubjects } = req.body || {};
    if (classSubjects && typeof classSubjects === 'object') {
      const store = readServerStore();
      store.classSubjects = { ...store.classSubjects, ...classSubjects };
      writeServerStore(store);
    }
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const file = req.file;

    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!sheetId) {
      return res.status(500).json({ error: 'System configuration missing (Sheet ID)' });
    }

    const auth = getGoogleAuth();
    
    // 1. Upload File to Cloudinary
    let fileUrl = '';
    if (file) {
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
      });

      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: 'website-uploads' },
          (error: any, result: any) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        Readable.from(file.buffer).pipe(uploadStream);
      });

      fileUrl = (uploadResult as any).secure_url;
    }

    // 2. Append Data to Google Sheets
    const sheets = google.sheets({ version: 'v4', auth });
    
    // We append a row with: Timestamp, Name, Email, Role, File URL
    const timestamp = new Date().toISOString();
    
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'Sheet1!A1', // Adjust to your actual sheet name 
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[timestamp, name, email, role, fileUrl]]
      }
    });

    res.json({ success: true, message: 'Data saved to Google Sheets and Cloudinary successfully!' });

  } catch (error: any) {
    console.error('API Error:', error);
    res.status(500).json({ error: error.message || 'An error occurred during upload' });
  }
});

// Proxy route for Google Sheets / Excel Webhook sync without browser CORS issues
// Also persists full record (including photoUrl, dateOfBirth, teachingDays, presentDays, absentDays) on server
app.post('/api/sync-to-sheet', async (req, res) => {
  try {
    const incoming = req.body || {};
    const webhookUrl = incoming._webhookUrl || process.env.GOOGLE_SHEETS_WEBHOOK_URL || "https://script.google.com/macros/s/AKfycbyzUVQfHEceaWb4k5XMA3zQsY-MCZmeXjQDbzTJG4ElT2J83SzlLy1hQcM07Dt_cwbncQ/exec";
    const record = { ...incoming };
    delete record._webhookUrl;

    // 1. Always save the FULL record immediately to the server store so students on any device see photo, DOB & attendance immediately
    if (record.rollNo) {
      const store = readServerStore();
      const key = buildResultStoreKey(record);
      store.results[key] = {
        ...record,
        _savedAt: Date.now()
      };
      writeServerStore(store);
    }

    // 2. Prepare Google Sheets payload:
    // Embed DOB, Teaching Days, Present Days, Absent Days inside marks.__meta so Google Sheets preserves them even without extra columns
    const cleanMarks = (record.marks && typeof record.marks === 'object') ? { ...record.marks } : {};
    const metaPayload: Record<string, string> = {};
    if (record.dateOfBirth) metaPayload.dob = String(record.dateOfBirth);
    if (record.teachingDays) metaPayload.td = String(record.teachingDays);
    if (record.presentDays) metaPayload.pd = String(record.presentDays);
    if (record.absentDays !== undefined && record.absentDays !== '') metaPayload.ad = String(record.absentDays);
    if (record.attendance) metaPayload.att = String(record.attendance);

    const sheetRecord = {
      ...record,
      marks: Object.keys(metaPayload).length > 0
        ? { ...cleanMarks, __meta: metaPayload }
        : cleanMarks
    };

    // Preserve real compressed photoUrl up to Google Sheet's 50,000 character cell limit (leave small safety buffer)
    if (sheetRecord.photoUrl && typeof sheetRecord.photoUrl === 'string' && sheetRecord.photoUrl.length > 48000) {
      sheetRecord.photoUrl = "";
    }

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(sheetRecord)
    });

    const text = await response.text();
    return res.json({ success: true, googleResponse: text });
  } catch (err: any) {
    console.error('Server sync-to-sheet error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

// Vercel serverless functions support
export default app;
