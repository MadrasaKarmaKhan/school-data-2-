import { Student, Result, Teacher, AdmissionApplication, GalleryItem, NewsItem, SchoolConfig } from './types';

export const INITIAL_CONFIG: SchoolConfig = {
  schoolName: "Madrasa Arabia Noorul Uloom",
  schoolNameArabic: "المدرسة العربية نور العلوم",
  tagline: "Inspiring Excellence in Islamic Knowledge and Modern Education",
  principalName: "Hazrat Maulana Mufti Muhammad Shafiullah Sahib",
  principalMessage: "Dear Students, Parents, and Well-wishers, Welcome to Madrasa Arabia Noorul Uloom. Our mission is to nurture the hearts and minds of the next generation with authentic Islamic values alongside high-quality modern academic streams. We strive to develop righteous characters who excel in science, computer technology, and Quranic wisdom. May Allah accept our humble efforts.",
  googleSheetsWebhookUrl: "https://script.google.com/macros/s/AKfycbyzUVQfHEceaWb4k5XMA3zQsY-MCZmeXjQDbzTJG4ElT2J83SzlLy1hQcM07Dt_cwbncQ/exec",
  principalPhotoUrl: "",
  contactPhone: "+91 9193984452",
  contactEmail: "info@noorululoom.edu",
  address: "Noorul Uloom Campus Karma Khan District Sant Kabir Nagar Uttar Pradesh -272126",
  whatsappNumber: "+919193984452",
  isAdmissionOpen: false,

  // Default sliders
  heroBg1: "",
  heroBg2: "",
  heroBg3: "",

  // Stats Counters
  stat1Num: "30+",
  stat1Label: "Years of Trust",
  stat2Num: "1,500+",
  stat2Label: "Graduations (Aalim)",
  stat3Num: "100%",
  stat3Label: "Tajweed Success",
  stat4Num: "15+",
  stat4Label: "Smart IT courses",

  // Smart Campus facilities
  fac1Title: "Islamic Reference Library",
  fac1Img: "",
  fac1Text: "Houses over 10,000 reference volumes of Hadith collection, jurisprudential scrolls (Hanafi, Shafi, etc.) along with global history encyclopedias and textbooks.",
  fac2Title: "Digital Computing Center",
  fac2Img: "",
  fac2Text: "Equipped with high-performance computer terminals, smart multimedia overhead projectors, and safe filtered high-speed internet connections.",
  fac3Title: "Athletics & Assembly Ground",
  fac3Img: "",
  fac3Text: "Spacious open courtyards configured for daily physical assemblies, and physical health recreation files like football, badminton, and running tracks.",

  // New config entries
  admissionNotice: "ADMISSION 2026: Online Applications Open",
  establishedYear: "Est. 1994",
  principalSub: "Director of Education, Madrasa Arabia Noorul Uloom, Karma Khan, District Sant Kabir Nagar (U.P.)\nGeneral Secretary, Jamiat Ulema Khalilabad, Sant Kabir Nagar (U.P.)",
  principalTitleHeading: "Message from Hazrat Maulana's desk",
  principalLedgerTag: "Authorized Institution Ledger 2026",
  topper1Heading: "Topper #1 (First Place)",
  topper1Name: "Mohammad Zaheer Khan",
  topper1Badge: "91.2% (Secondary Board First)",
  topper1Blurb: "Overall highest scorer in combined contemporary sciences curriculum.",
  topper2Heading: "Topper #2 (Saba Top)",
  topper2Name: "Ahmad Mujtaba",
  topper2Badge: "98% (Quran Memorization Top)",
  topper2Blurb: "Perfect score in tajweed accents saba' Recitation mode files.",
  topper3Heading: "Topper #3 (Aalim Topper)",
  topper3Name: "Fatima Bi",
  topper3Badge: "88.5% (Aalimiat Class Topper)",
  topper3Blurb: "Exemplary scores in Arabic Jurisprudence (Fiqh/Tafseer studies).",
  aboutText: "Established in 1994, our Madrasa is dedicated to offering a highly refined balance of authentic religious scholars (Aalim & Hifz streams) and modern scientific streams (Computer science & general education) to prepare multi-dimensional young minds.",
  mottoArabic: "رَّبِّ زِدْنِي عِلْمًا",
  mottoEnglish: '"O my Sustainer, increase me in knowledge." (Al-Quran - Surah Taha)',
  footerCreditTag: "for Academic Excellence in Computer Lit & Ifta",
  bottomMarqueeText: "EXCELLENCE IN ISLAMIC TA'LEEM & DIGITAL EDUCATION ✦ ADMISSIONS OPEN FOR SESSION 2026-2027",
  topMarqueeText: "Admission registration is completely paperless. Submit forms online now! ✦ Helpdesk Contact: +91 9193984452",

  // Default Donations Bank details & QR scan
  bankName: "State Bank of India (SBI)",
  accountName: "MADRASA ARABIA NOORUL ULOOM",
  accountNumber: "38920192831",
  ifscCode: "SBIN0001234",
  upiId: "madrasanoorululoom@sbi",
  qrCodeUrl: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=300",

  // Custom Logo URL
  logoUrl: ""
};

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "s1",
    rollNo: "2026101",
    name: "Mohammad Zaheer Khan",
    fatherName: "Abdur Rahman Khan",
    className: "EDADIA",
    session: "2025-2026",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    dateOfBirth: "2010-04-12",
    contactNo: "+91 99999 88888"
  },
  {
    id: "s2",
    rollNo: "2026102",
    name: "Ahmad Mujtaba",
    fatherName: "Maulana Ghulam Mustafa",
    className: "FARSI",
    session: "2025-2026",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    dateOfBirth: "2012-08-20",
    contactNo: "+91 98888 77777"
  },
  {
    id: "s3",
    rollNo: "2026103",
    name: "Fatima Bi",
    fatherName: "Sayyid Hamid Ali",
    className: "ARBI",
    session: "2025-2026",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    dateOfBirth: "2008-01-15",
    contactNo: "+91 97777 66666"
  }
];

export const INITIAL_RESULTS: Result[] = [
  {
    id: "r1",
    rollNo: "2026101",
    className: "EDADIA",
    passingYear: 2026,
    studentName: "Mohammad Zaheer Khan",
    fatherName: "Abdur Rahman Khan",
    dateOfBirth: "12-04-2010",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    session: "2025-2026",
    marks: {
      "Quranic Tajweed": 94,
      "Arabic Grammar": 88,
      "Islamic History": 91,
      "Mathematics": 85,
      "General Science": 89,
      "Computer Applications": 95,
      "English Literature": 87
    },
    totalMarks: 700,
    percentage: 91.2,
    isPassed: true,
    division: "First Division",
    attendance: "205/220 Din",
    teachingDays: "220",
    presentDays: "205",
    absentDays: "15",
    examType: "Annual"
  },
  {
    id: "r2",
    rollNo: "2026102",
    className: "FARSI",
    passingYear: 2026,
    studentName: "Ahmad Mujtaba",
    fatherName: "Maulana Ghulam Mustafa",
    dateOfBirth: "20-08-2012",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    session: "2025-2026",
    marks: {
      "Quran Memorization (Hifz)": 98,
      "Makharij & Tajweed Rules": 95,
      "Islamic Manners (Adab)": 92,
      "Basic Arabic Vocalization": 89,
      "Urdu Text Comprehension": 90
    },
    totalMarks: 500,
    percentage: 92.8,
    isPassed: true,
    division: "First Division (Mumtaz)",
    attendance: "212/220 Din",
    teachingDays: "220",
    presentDays: "212",
    absentDays: "8",
    examType: "Annual"
  },
  {
    id: "r3",
    rollNo: "2026103",
    className: "ARBI",
    passingYear: 2026,
    studentName: "Fatima Bi",
    fatherName: "Sayyid Hamid Ali",
    dateOfBirth: "15-01-2008",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    session: "2025-2026",
    marks: {
      "Arabic Jurisprudence (Fiqh)": 92,
      "Hadith Studies (Usool)": 87,
      "Tafseer-ul-Quran": 94,
      "Arabic Literature & Rhetoric": 85,
      "Contemporary Comparative Religions": 83,
      "Computer Basics & Research": 90
    },
    totalMarks: 600,
    percentage: 88.5,
    isPassed: true,
    division: "First Division",
    attendance: "198/220 Din",
    teachingDays: "220",
    presentDays: "198",
    absentDays: "22",
    examType: "Annual"
  }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: "t1",
    name: "Hazrat Maulana Mufti Muhammad Shafiullah Sahib",
    designation: "Director of Education & General Secretary",
    qualification: "Fazeelat from Darul Uloom Deoband, Specialization in Ifta (Fatwa)",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
    phone: "+91 98765 00111",
    email: "principal@noorululoom.edu"
  },
  {
    id: "t2",
    name: "Maulana Abdur Rasheed Nadwi",
    designation: "Vice Principal & Professor of Arabic Language",
    qualification: "Aalimiat & Fazeelat from Darul Uloom Nadwatul Ulama, MA in Arabic Literature",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
    phone: "+91 98765 00222",
    email: "arasheed@noorululoom.edu"
  },
  {
    id: "t3",
    name: "Qari Rizwan-ul-Haq",
    designation: "Head of Tajweed & Qira'at Department",
    qualification: "Hafiz-ul-Quran, Certified Saba' Qira'at (Seven Modes of Recitation)",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
    phone: "+91 98765 00333",
    email: "qrizwan@noorululoom.edu"
  },
  {
    id: "t4",
    name: "Er. Anas Siddiqui",
    designation: "Head of Modern Education & Computer Science",
    qualification: "B.Tech in Computer Science, Certified Web Architect",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300",
    phone: "+91 98765 00444",
    email: "anas@noorululoom.edu"
  }
];

export const INITIAL_ADMISSIONS: AdmissionApplication[] = [
  {
    id: "ADM-2026-1001",
    studentName: "Mohammad Sadiq",
    fatherName: "Mohammad Irfan",
    dateOfBirth: "2013-05-18",
    className: "L.K.G",
    contactPhone: "+91 88877 66554",
    email: "sadiqparent@gmail.com",
    address: "Golaganj, Near Jama Masjid, Lucknow",
    applyDate: "2026-05-28",
    status: "pending"
  },
  {
    id: "ADM-2026-1002",
    studentName: "Zubair Alvi",
    fatherName: "Khalid Alvi",
    dateOfBirth: "2009-11-02",
    className: "EDADIA",
    contactPhone: "+91 77766 55443",
    email: "khalidalvi@gmail.com",
    address: "Aliganj Extension, Lucknow",
    applyDate: "2026-05-30",
    status: "approved"
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800",
    caption: "Our main campus building during morning assembly.",
    category: "Campus"
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
    caption: "The fully stocked digital and physical Islamic Library.",
    category: "Campus"
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
    caption: "Students participating in the Annual Quran Recitation (Qira'at) Seminar.",
    category: "Events"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800",
    caption: "Interactive interactive Smart Classroom with digital learning boards.",
    category: "Classes"
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
    caption: "Advanced Computer Lab for digital education and online learning courses.",
    category: "Classes"
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    caption: "Gold Medal Ceremony for top-achieving students in Islamic and Contemporary subjects.",
    category: "Achievements"
  }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: "n1",
    date: "2026-06-01",
    title: "Admissions Extended for Academic Year 2026-2027",
    content: "The advisory board has decided to extend online and offline admission applications till June 20, 2026. Apply through the admissions portal now.",
    isImportant: true
  },
  {
    id: "n2",
    date: "2026-05-25",
    title: "Annual Exam Results Declared",
    content: "Results for Session 2025-2026 are published online. Students can check their results on the Result Portal using class and roll number.",
    isImportant: true
  },
  {
    id: "n3",
    date: "2026-05-15",
    title: "New Modern Coding & IT Curriculum Pack Initiated",
    content: "From the upcoming session, advanced modules on AI foundation, Web Development, and Digital Literacy will be taught as part of Computer Education.",
    isImportant: false
  }
];

// Helper functions for safe local storage extraction
export const getStoredData = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
};

export const safeLocalStorageSet = (key: string, value: string): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    // If quota is exceeded, free the duplicate legacy key first and retry once
    try {
      if (key !== 'madarsa_records') {
        window.localStorage.removeItem('madarsa_records');
      }
      window.localStorage.setItem(key, value);
      return true;
    } catch (retryError) {
      console.warn(`Storage quota reached for key "${key}". Skipping extra cache write.`, retryError);
      return false;
    }
  }
};

export const saveResultsToLocalStorage = (resultsData: Result[], timestamp?: string): void => {
  if (typeof window === 'undefined') return;
  const ts = timestamp || Date.now().toString();
  const fullJson = JSON.stringify(resultsData);

  // Save primary key first
  let savedPrimary = safeLocalStorageSet('nu_results', fullJson);

  // If browser localStorage 5MB quota is exceeded (usually due to large base64 student photos),
  // save results WITHOUT inline base64 data URLs so ALL marks and records are guaranteed to persist!
  if (!savedPrimary) {
    try {
      window.localStorage.removeItem('madarsa_records');
      const compactResults = resultsData.map(r => {
        if (r && typeof r.photoUrl === 'string' && r.photoUrl.startsWith('data:image')) {
          return { ...r, photoUrl: '' };
        }
        return r;
      });
      savedPrimary = safeLocalStorageSet('nu_results', JSON.stringify(compactResults));
    } catch (e) {
      console.warn('Could not write compact nu_results:', e);
    }
  } else {
    // Only write legacy duplicate key if it fits comfortably without risking quota errors
    try {
      if (fullJson.length < 1200000) {
        window.localStorage.setItem('madarsa_records', fullJson);
      } else {
        window.localStorage.removeItem('madarsa_records');
      }
    } catch (e) {
      try {
        window.localStorage.removeItem('madarsa_records');
      } catch (_) {}
    }
  }

  safeLocalStorageSet('nu_results_lastModified', ts);
};

export interface EmbeddedResultMeta {
  dob?: string;
  td?: string;
  pd?: string;
  ad?: string;
  att?: string;
}

export const isValidPhotoUrl = (url: any): boolean => {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed === '[Photo in portal]' || trimmed === 'null' || trimmed === 'undefined') return false;
  return trimmed.startsWith('data:image') || trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/');
};

export const isPlaceholderStockPhoto = (url: any): boolean => {
  if (!url || typeof url !== 'string') return false;
  return url.includes('images.unsplash.com/photo-1539571696357-5a69c17a67c6');
};

export const extractMarksAndMeta = (rawMarks: any): { marks: Record<string, number>; meta: EmbeddedResultMeta } => {
  let obj: Record<string, any> = {};
  if (!rawMarks) return { marks: {}, meta: {} };
  if (typeof rawMarks === 'string') {
    try {
      const parsed = JSON.parse(rawMarks);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        obj = parsed;
      }
    } catch (e) {
      return { marks: {}, meta: {} };
    }
  } else if (typeof rawMarks === 'object' && !Array.isArray(rawMarks)) {
    obj = rawMarks;
  }

  let meta: EmbeddedResultMeta = {};
  if (obj.__meta && typeof obj.__meta === 'object') {
    meta = {
      dob: obj.__meta.dob ? String(obj.__meta.dob) : '',
      td: obj.__meta.td ? String(obj.__meta.td) : '',
      pd: obj.__meta.pd ? String(obj.__meta.pd) : '',
      ad: obj.__meta.ad !== undefined && obj.__meta.ad !== null ? String(obj.__meta.ad) : '',
      att: obj.__meta.att ? String(obj.__meta.att) : ''
    };
  }

  const cleanMarks: Record<string, number> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('__')) continue;
    cleanMarks[k] = Number(v) || 0;
  }
  return { marks: cleanMarks, meta };
};

export const safeParseMarks = (rawMarks: any): Record<string, number> => {
  return extractMarksAndMeta(rawMarks).marks;
};

export const setStoredData = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(value);
    const ok = safeLocalStorageSet(key, serialized);
    if (!ok && Array.isArray(value) && (key === 'nu_results' || key === 'nu_students')) {
      // Fallback: strip large inline base64 photos so records & marks still persist locally
      const compact = value.map((item: any) => {
        if (item && typeof item.photoUrl === 'string' && item.photoUrl.startsWith('data:image')) {
          return { ...item, photoUrl: '' };
        }
        return item;
      });
      safeLocalStorageSet(key, JSON.stringify(compact));
    }
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error);
  }
};

export const DEFAULT_CLASSES: string[] = [
  'L.K.G', 'U.K.G', '1ST A', '1ST B', '2ND A', '2ND B', '3RD A', '3RD B', '4TH A', '4TH B', '5TH A', '5TH B', 'EDADIA', 'FARSI', 'ARBI'
];

export const getSchoolClasses = (): string[] => {
  if (typeof window === 'undefined') {
    return DEFAULT_CLASSES;
  }
  try {
    const stored = window.localStorage.getItem("school_classes_list");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Error reading school_classes_list:", e);
  }
  return DEFAULT_CLASSES;
};

export const DEFAULT_SESSIONS: string[] = [
  "2024-2025", "2025-2026", "2026-2027", "2027-2028"
];

export const getSchoolSessions = (): string[] => {
  if (typeof window === 'undefined') {
    return DEFAULT_SESSIONS;
  }
  try {
    const stored = window.localStorage.getItem("school_sessions_list");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } else {
      window.localStorage.setItem("school_sessions_list", JSON.stringify(DEFAULT_SESSIONS));
    }
  } catch (e) {
    console.error("Error reading school_sessions_list:", e);
  }
  return DEFAULT_SESSIONS;
};

export const ORIGINAL_10_SUBJECTS = ["Quran", "Hifz", "Deeniyat", "Urdu", "English", "Hindi", "Science", "Social Science", "Math", "Dua & Kalma"];

export const DEFAULT_LKG_SUBJECTS = [
  "Noorani Qaida",
  "Dua & Kalma",
  "Ginti"
];

export const DEFAULT_UKG_SUBJECTS = [
  "Noorani Qaida",
  "Hifz",
  "Abr-E-Rehmat",
  "Urdu",
  "English",
  "Hindi",
  "Math",
  "Dua & Kalma"
];

export const DEFAULT_CLASS_SUBJECTS: Record<string, string[]> = {
  "L.K.G": [...DEFAULT_LKG_SUBJECTS],
  "LKG": [...DEFAULT_LKG_SUBJECTS],
  "L K G": [...DEFAULT_LKG_SUBJECTS],
  "U.K.G": [...DEFAULT_UKG_SUBJECTS],
  "UKG": [...DEFAULT_UKG_SUBJECTS],
  "U K G": [...DEFAULT_UKG_SUBJECTS],
  "1ST": [...ORIGINAL_10_SUBJECTS],
  "2ND": [...ORIGINAL_10_SUBJECTS],
  "3RD": [...ORIGINAL_10_SUBJECTS],
  "4TH": [...ORIGINAL_10_SUBJECTS],
  "5TH": [...ORIGINAL_10_SUBJECTS],
  "1ST A": [...ORIGINAL_10_SUBJECTS],
  "1ST B": [...ORIGINAL_10_SUBJECTS],
  "2ND A": [...ORIGINAL_10_SUBJECTS],
  "2ND B": [...ORIGINAL_10_SUBJECTS],
  "3RD A": [...ORIGINAL_10_SUBJECTS],
  "3RD B": [...ORIGINAL_10_SUBJECTS],
  "4TH A": [...ORIGINAL_10_SUBJECTS],
  "4TH B": [...ORIGINAL_10_SUBJECTS],
  "5TH A": [...ORIGINAL_10_SUBJECTS],
  "5TH B": [...ORIGINAL_10_SUBJECTS],
  "EDADIA": [...ORIGINAL_10_SUBJECTS],
  "FARSI": [...ORIGINAL_10_SUBJECTS],
  "ARBI": [...ORIGINAL_10_SUBJECTS]
};

export const canonicalizeSubjectClassKey = (className: string): string => {
  const norm = String(className || '').trim();
  const upper = norm.toUpperCase();
  if (upper === "LKG" || upper === "L.K.G" || upper === "L K G" || upper === "L. K. G.") {
    return "L.K.G";
  }
  if (upper === "UKG" || upper === "U.K.G" || upper === "U K G" || upper === "U. K. G.") {
    return "U.K.G";
  }
  return upper || norm;
};

export const readStoredClassSubjects = (): Record<string, string[]> => {
  if (typeof window === 'undefined') return {};
  try {
    const stored = window.localStorage.getItem("madarsa_class_subjects");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error("Error reading madarsa_class_subjects:", e);
  }
  return {};
};

export const writeStoredClassSubjects = (subjectsMap: Record<string, string[]>): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem("madarsa_class_subjects", JSON.stringify(subjectsMap));
  } catch (e) {
    console.error("Error writing madarsa_class_subjects:", e);
  }
};

export const syncDefaultSubjects = () => {
  if (typeof window === 'undefined') return;
  try {
    const stored = window.localStorage.getItem("madarsa_class_subjects");
    let parsed: Record<string, string[]> = stored ? JSON.parse(stored) : {};
    let changed = false;

    // Only initialize L.K.G if missing or still has the unedited legacy 10-subject list.
    // Never overwrite when the user has intentionally reduced or customized L.K.G subjects!
    const lkgSubs = parsed["L.K.G"] || parsed["LKG"] || parsed["L K G"];
    const isLegacy10Lkg = Array.isArray(lkgSubs) && lkgSubs.length === 10 && lkgSubs.includes("Science") && lkgSubs.includes("Social Science");
    if (!lkgSubs || isLegacy10Lkg) {
      parsed["L.K.G"] = [...DEFAULT_LKG_SUBJECTS];
      parsed["LKG"] = [...DEFAULT_LKG_SUBJECTS];
      parsed["L K G"] = [...DEFAULT_LKG_SUBJECTS];
      changed = true;
    }

    // Only initialize U.K.G if missing or still has the unedited legacy 10-subject list.
    // Never overwrite when the user has intentionally reduced or customized U.K.G subjects!
    const ukgSubs = parsed["U.K.G"] || parsed["UKG"] || parsed["U K G"];
    const isLegacy10Ukg = Array.isArray(ukgSubs) && ukgSubs.length === 10 && ukgSubs.includes("Science") && ukgSubs.includes("Social Science");
    if (!ukgSubs || isLegacy10Ukg) {
      parsed["U.K.G"] = [...DEFAULT_UKG_SUBJECTS];
      parsed["UKG"] = [...DEFAULT_UKG_SUBJECTS];
      parsed["U K G"] = [...DEFAULT_UKG_SUBJECTS];
      changed = true;
    }

    if (changed) {
      window.localStorage.setItem("madarsa_class_subjects", JSON.stringify(parsed));
    }
  } catch (e) {
    console.error("Error syncing subjects:", e);
  }
};

// Immediately invoke subject sync if in browser
if (typeof window !== 'undefined') {
  syncDefaultSubjects();
}

const lookupConfiguredSubjects = (
  map: Record<string, string[]> | undefined,
  className: string,
  canonicalClass: string
): string[] | null => {
  if (!map || typeof map !== 'object') return null;
  const norm = String(className || '').trim();
  const candidates = [canonicalClass, norm, className, norm.toUpperCase()];

  for (const key of candidates) {
    if (key && Array.isArray(map[key])) {
      return map[key];
    }
  }

  // Case-insensitive match against keys in the map
  const targetUpper = canonicalClass.toUpperCase();
  for (const [k, v] of Object.entries(map)) {
    if (canonicalizeSubjectClassKey(k) === targetUpper && Array.isArray(v)) {
      return v;
    }
  }

  // If a section like "1ST A" or "2ND B" has no custom entry, inherit from base class ("1ST" or "2ND") if customized
  const sectionMatch = targetUpper.match(/^(\d+(?:ST|ND|RD|TH))\s+[A-Z]$/);
  if (sectionMatch) {
    const baseClass = sectionMatch[1];
    if (Array.isArray(map[baseClass])) {
      return map[baseClass];
    }
  }

  return null;
};

export const getClassSubjects = (
  className: string,
  marks?: any,
  configSubjects?: Record<string, string[]>
): string[] => {
  const norm = String(className || '').trim();
  const canonicalClass = canonicalizeSubjectClassKey(norm);

  // 1. Highest priority: Explicitly configured class subjects (from synced schoolConfig or localStorage).
  // This ensures that when the principal removes/reduces subjects for UKG to 2nd (or any class),
  // ALL marksheets, Result Portal cards, totals, and ranks immediately reflect the updated subjects!
  const storedMap = readStoredClassSubjects();
  const fromLocal = lookupConfiguredSubjects(storedMap, className, canonicalClass);
  const fromConfig = lookupConfiguredSubjects(configSubjects, className, canonicalClass);

  // Prefer local if present (it stays synced with schoolConfig), otherwise config
  const configured = fromLocal ?? fromConfig;
  if (configured !== null) {
    return configured;
  }

  // 2. Fallback: If class has no custom subjects configured, inspect saved marks keys
  if (marks && !Array.isArray(marks) && typeof marks === 'object') {
    const keys = Object.keys(marks).filter(k => !k.startsWith('__'));
    if (keys.length > 0) {
      if (canonicalClass === "L.K.G" && keys.length === 10 && keys.includes("Science") && keys.includes("Social Science")) {
        return [...DEFAULT_LKG_SUBJECTS];
      }
      if (canonicalClass === "U.K.G" && keys.length === 10 && keys.includes("Science") && keys.includes("Social Science")) {
        return [...DEFAULT_UKG_SUBJECTS];
      }
      return keys;
    }
  }

  // 3. Final fallback: Built-in defaults
  return DEFAULT_CLASS_SUBJECTS[canonicalClass] || DEFAULT_CLASS_SUBJECTS[className] || ORIGINAL_10_SUBJECTS;
};

export const getActiveSubjectMark = (marks: Record<string, any> | undefined, subject: string, index: number): number => {
  const marksData = safeParseMarks(marks);
  const subStr = String(subject ?? '');
  if (!subStr) return 0;
  if (marksData[subStr] !== undefined && (marksData[subStr] as any) !== "") {
    return Number(marksData[subStr]) || 0;
  }
  const subLower = subStr.trim().toLowerCase();
  if (subLower === "ginti" && marksData["Math"] !== undefined) {
    return Number(marksData["Math"]) || 0;
  }
  const keys = Object.keys(marksData);
  // Exact trimmed case-insensitive match first (handles "Abr-e-Rahmat" vs "Abr-E-Rehmat")
  const exactKey = keys.find(k => String(k).trim().toLowerCase() === subLower);
  if (exactKey !== undefined) {
    return Number(marksData[exactKey]) || 0;
  }
  // Fuzzy substring match (e.g. "Quranic Tajweed" -> "Quran", "Abr-e-Rahmat" -> "Abr-E-Rehmat")
  const fuzzyKey = keys.find(k => {
    const kl = String(k).trim().toLowerCase();
    if (subLower.includes('abr') && kl.includes('abr')) return true;
    return kl.includes(subLower) || subLower.includes(kl);
  });
  if (fuzzyKey !== undefined) {
    return Number(marksData[fuzzyKey]) || 0;
  }
  // Fallback to positional value only if index exists
  const values = Object.values(marksData);
  if (index < values.length && values[index] !== undefined) {
    return Number(values[index]) || 0;
  }
  return 0;
};

export const calculateResultTotal = (marks: Record<string, any> | undefined, subjects: string[]): number => {
  if (!Array.isArray(subjects)) return 0;
  return subjects.reduce((sum, sub, idx) => sum + getActiveSubjectMark(marks, sub, idx), 0);
};

export const matchClasses = (c1: string | undefined, c2: string | undefined): boolean => {
  if (!c1 || !c2) return false;
  const norm1 = String(c1).trim().toUpperCase();
  const norm2 = String(c2).trim().toUpperCase();
  if (norm1 === norm2) return true;

  const compact1 = norm1.replace(/\./g, '').replace(/\s+/g, ' ');
  const compact2 = norm2.replace(/\./g, '').replace(/\s+/g, ' ');
  if (compact1 === compact2) return true;
  
  const idadiyaVariants = ["EDADIA", "IDADIA", "IDADYAH", "EDADYAH", "IDAADIYA", "IDADIYA", "I'DADIYAH", "I'DADIYA"];
  if (idadiyaVariants.includes(norm1) && idadiyaVariants.includes(norm2)) return true;
  
  const farsiVariants = ["FARSI", "PERSIAN"];
  if (farsiVariants.includes(norm1) && farsiVariants.includes(norm2)) return true;

  const arbiVariants = ["ARBI", "ARABIC", "ARABI"];
  if (arbiVariants.includes(norm1) && arbiVariants.includes(norm2)) return true;
  
  return false;
};

export const formatSessionDisplay = (session: string, examType: string): string => {
  if (!session) return '';
  if (examType === 'Annual') {
    return session;
  }
  // For Half-Yearly or Quarterly, return only the first part of the session (e.g., "2026" from "2026-2027")
  if (session.includes('-')) {
    return session.split('-')[0];
  }
  return session;
};




export function normalizeSession(session: string): string {
  if (!session) return "2025-2026";
  const trimmed = String(session).trim();
  const match = trimmed.match(/^(\d{4})-(\d{2})$/);
  if (match) {
    const firstYear = match[1];
    const secondYear = match[2];
    return `${firstYear}-20${secondYear}`;
  }
  return trimmed;
}
