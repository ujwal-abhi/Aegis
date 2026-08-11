// Realistic dummy data powering every screen. No backend — this is the
// single source of truth the UI reads from.

export const user = {
  name: "Maya Whitfield",
  handle: "maya",
  email: "maya@aegis.app",
  avatar: "",
  plan: "Aegis Pro",
  timezone: "GMT+5:30",
};

export const lifeRings = [
  { key: "health", label: "Health", value: 78, target: 100, color: "var(--apricot)" },
  { key: "finance", label: "Finance", value: 64, target: 100, color: "var(--accent)" },
  { key: "focus", label: "Focus", value: 91, target: 100, color: "var(--parchment)" },
];

export const stats: { label: string; value: string; delta: string; trend: "up" | "down" | "flat" }[] = [
  { label: "Net worth", value: "$284,910", delta: "+4.2%", trend: "up" },
  { label: "Resting HR", value: "58 bpm", delta: "-3 bpm", trend: "up" },
  { label: "Tasks done", value: "12 / 15", delta: "80%", trend: "flat" },
  { label: "Sleep avg", value: "7h 42m", delta: "+18m", trend: "up" },
];

export const netWorthSeries = [
  { month: "Feb", value: 251000 },
  { month: "Mar", value: 256200 },
  { month: "Apr", value: 259800 },
  { month: "May", value: 264500 },
  { month: "Jun", value: 271100 },
  { month: "Jul", value: 284910 },
];

export const upcomingMeetings = [
  { id: "m1", title: "Design review — Aegis mobile", time: "10:00 AM", people: ["A", "R", "T"], type: "video" },
  { id: "m2", title: "1:1 with Priya", time: "1:30 PM", people: ["P"], type: "call" },
  { id: "m3", title: "Dentist — Dr. Kapoor", time: "5:00 PM", people: [], type: "in-person" },
];

export const tasksToday = [
  { id: "t1", title: "Finish Q3 investor update", done: false, priority: "high" as const, project: "Work" },
  { id: "t2", title: "Book flights to Lisbon", done: false, priority: "medium" as const, project: "Travel" },
  { id: "t3", title: "Refill sertraline prescription", done: false, priority: "high" as const, project: "Health" },
  { id: "t4", title: "Review lease renewal terms", done: true, priority: "low" as const, project: "Home" },
  { id: "t5", title: "Send birthday gift to Dad", done: true, priority: "medium" as const, project: "Personal" },
];

export const goals = [
  { id: "g1", title: "Save $50k emergency fund", progress: 72, due: "Dec 2026" },
  { id: "g2", title: "Run a sub-50min 10K", progress: 45, due: "Oct 2026" },
  { id: "g3", title: "Ship Aegis v2", progress: 88, due: "Aug 2026" },
];

export const aiSuggestions = [
  { id: "s1", text: "Your electricity bill is 22% above your 6‑month average — want me to flag it?", action: "Review bill" },
  { id: "s2", text: "You have 3 unread documents older than 30 days in Contracts.", action: "Open Documents" },
  { id: "s3", text: "Based on your sleep trend, shifting your run to 7am may suit you better than evenings.", action: "Adjust routine" },
];

export const recentDocuments = [
  { id: "d1", name: "Lease Agreement — 4B Windmill Rd.pdf", size: "2.4 MB", updated: "2026-07-22", kind: "pdf" },
  { id: "d2", name: "Q3 Investor Update.docx", size: "812 KB", updated: "2026-07-24", kind: "doc" },
  { id: "d3", name: "Annual Physical — Results.pdf", size: "1.1 MB", updated: "2026-07-18", kind: "pdf" },
  { id: "d4", name: "Passport Scan.jpg", size: "3.2 MB", updated: "2026-06-30", kind: "image" },
];

export const timeline = [
  { id: "tl1", time: "8:14 AM", label: "Morning run logged", meta: "5.2 km · 27:04", kind: "health" },
  { id: "tl2", time: "9:02 AM", label: "Paycheck deposited", meta: "+$6,200.00", kind: "finance" },
  { id: "tl3", time: "11:30 AM", label: "Memory saved", meta: '"Prefers window seats on flights"', kind: "ai" },
  { id: "tl4", time: "2:15 PM", label: "Task completed", meta: "Send birthday gift to Dad", kind: "task" },
];

// ---------- Finance ----------
export const financeSummary = {
  netWorth: 284910,
  income: 9400,
  expenses: 5210,
  savingsRate: 0.29,
};

export const spendingByCategory = [
  { name: "Housing", value: 2100, color: "var(--accent)" },
  { name: "Food", value: 860, color: "var(--apricot)" },
  { name: "Transport", value: 410, color: "#8a8a8a" },
  { name: "Subscriptions", value: 240, color: "var(--parchment)" },
  { name: "Health", value: 320, color: "#4b4b4b" },
  { name: "Other", value: 1280, color: "#d9d9d9" },
];

export const cashflowSeries = [
  { month: "Feb", income: 9100, expenses: 5400 },
  { month: "Mar", income: 9100, expenses: 5100 },
  { month: "Apr", income: 9250, expenses: 5600 },
  { month: "May", income: 9400, expenses: 4900 },
  { month: "Jun", income: 9400, expenses: 5300 },
  { month: "Jul", income: 9400, expenses: 5210 },
];

export const accounts = [
  { id: "a1", name: "Chase Total Checking", type: "Checking", balance: 12480.22, institution: "Chase" },
  { id: "a2", name: "Ally Online Savings", type: "Savings", balance: 48250.0, institution: "Ally" },
  { id: "a3", name: "Fidelity Brokerage", type: "Investment", balance: 198320.55, institution: "Fidelity" },
  { id: "a4", name: "Sapphire Preferred", type: "Credit Card", balance: -1842.1, institution: "Chase" },
];

export const transactions = [
  { id: "tx1", merchant: "Blue Bottle Coffee", category: "Food", amount: -6.75, date: "2026-07-24" },
  { id: "tx2", merchant: "Payroll — Anchorage Inc.", category: "Income", amount: 6200, date: "2026-07-24" },
  { id: "tx3", merchant: "Whole Foods Market", category: "Food", amount: -84.21, date: "2026-07-23" },
  { id: "tx4", merchant: "Con Edison", category: "Housing", amount: -142.5, date: "2026-07-22" },
  { id: "tx5", merchant: "Delta Air Lines", category: "Travel", amount: -412.0, date: "2026-07-21" },
  { id: "tx6", merchant: "Netflix", category: "Subscriptions", amount: -15.49, date: "2026-07-20" },
  { id: "tx7", merchant: "Equinox", category: "Health", amount: -210.0, date: "2026-07-19" },
];

export const budgets = [
  { category: "Housing", spent: 2100, limit: 2200 },
  { category: "Food", spent: 860, limit: 900 },
  { category: "Transport", spent: 410, limit: 500 },
  { category: "Subscriptions", spent: 240, limit: 250 },
  { category: "Fun money", spent: 380, limit: 400 },
];

export const investments = [
  { id: "i1", name: "VTI — Total Market ETF", value: 92100, allocation: 46, change: "+2.1%" },
  { id: "i2", name: "VXUS — Intl Equity ETF", value: 41200, allocation: 21, change: "+0.8%" },
  { id: "i3", name: "AAPL", value: 28600, allocation: 14, change: "+1.4%" },
  { id: "i4", name: "BND — Bond ETF", value: 24300, allocation: 12, change: "-0.2%" },
  { id: "i5", name: "Cash & Equivalents", value: 12120, allocation: 7, change: "0.0%" },
];

// ---------- Health ----------
export const vitals = [
  { label: "Resting HR", value: "58", unit: "bpm", status: "good" as const },
  { label: "HRV", value: "62", unit: "ms", status: "good" as const },
  { label: "SpO2", value: "98", unit: "%", status: "good" as const },
  { label: "Blood pressure", value: "118/76", unit: "mmHg", status: "good" as const },
  { label: "Weight", value: "68.4", unit: "kg", status: "flat" as const },
  { label: "VO2 max", value: "44", unit: "ml/kg/min", status: "good" as const },
];

export const sleepSeries = [
  { day: "Mon", hours: 7.1 },
  { day: "Tue", hours: 6.6 },
  { day: "Wed", hours: 7.8 },
  { day: "Thu", hours: 7.4 },
  { day: "Fri", hours: 6.9 },
  { day: "Sat", hours: 8.6 },
  { day: "Sun", hours: 8.1 },
];

export const heartRateSeries = [
  { time: "6a", bpm: 54 },
  { time: "9a", bpm: 78 },
  { time: "12p", bpm: 88 },
  { time: "3p", bpm: 72 },
  { time: "6p", bpm: 95 },
  { time: "9p", bpm: 66 },
  { time: "12a", bpm: 52 },
];

export const appointments = [
  { id: "ap1", title: "Annual Physical", doctor: "Dr. Anika Kapoor", date: "2026-08-03", time: "9:30 AM", location: "Wellstone Clinic" },
  { id: "ap2", title: "Dentist Cleaning", doctor: "Dr. Sam Reyes", date: "2026-07-25", time: "5:00 PM", location: "Bright Smile Dental" },
  { id: "ap3", title: "Dermatology follow-up", doctor: "Dr. Owusu", date: "2026-08-14", time: "11:15 AM", location: "Skin & Co." },
];

export const medications = [
  { id: "med1", name: "Sertraline", dosage: "50mg", schedule: "Every morning", refillIn: 6 },
  { id: "med2", name: "Vitamin D3", dosage: "2000 IU", schedule: "Every morning", refillIn: 22 },
  { id: "med3", name: "Melatonin", dosage: "3mg", schedule: "As needed, night", refillIn: 40 },
];

export const medicalRecords = [
  { id: "rec1", title: "Annual Blood Panel", date: "2026-06-12", provider: "Wellstone Clinic", kind: "Lab result" },
  { id: "rec2", title: "Chest X-ray", date: "2025-11-02", provider: "Metro Imaging", kind: "Imaging" },
  { id: "rec3", title: "Allergy Panel", date: "2025-04-18", provider: "Wellstone Clinic", kind: "Lab result" },
];

// ---------- Calendar ----------
export const calendarEvents = [
  { id: "e1", title: "Design review — Aegis mobile", date: "2026-07-25", start: "10:00", end: "11:00", color: "var(--accent)" },
  { id: "e2", title: "1:1 with Priya", date: "2026-07-25", start: "13:30", end: "14:00", color: "var(--apricot)" },
  { id: "e3", title: "Dentist — Dr. Kapoor", date: "2026-07-25", start: "17:00", end: "17:45", color: "#8a8a8a" },
  { id: "e4", title: "Lisbon trip departs", date: "2026-07-29", start: "06:00", end: "09:00", color: "var(--accent)" },
  { id: "e5", title: "Board sync", date: "2026-07-28", start: "15:00", end: "16:00", color: "var(--apricot)" },
  { id: "e6", title: "10K training run", date: "2026-07-27", start: "07:00", end: "08:00", color: "#8a8a8a" },
  { id: "e7", title: "Annual Physical", date: "2026-08-03", start: "09:30", end: "10:15", color: "var(--parchment)" },
];

// ---------- AI Chat ----------
export const conversations = [
  { id: "c1", title: "Plan the Lisbon trip", preview: "Flights are cheapest Tue/Wed...", updated: "2h ago" },
  { id: "c2", title: "Explain my cashflow drop", preview: "Your June expenses spiked because...", updated: "Yesterday" },
  { id: "c3", title: "Draft investor update", preview: "Here's a tighter version of...", updated: "2 days ago" },
  { id: "c4", title: "Sleep optimization", preview: "Based on 30 days of data...", updated: "5 days ago" },
];

export const suggestedPrompts = [
  "Summarize my week across health, money, and tasks",
  "Draft a polite decline for the Thursday meeting",
  "What's driving my spending increase this month?",
  "Plan a 3-day itinerary for Lisbon",
];

export const sampleChat = [
  { id: "msg1", role: "user" as const, content: "Summarize my week across health, money, and tasks." },
  {
    id: "msg2",
    role: "assistant" as const,
    content:
      "Here's your week at a glance:\n\n**Health** — Sleep averaged 7h 30m, up 18 minutes from last week. Resting heart rate held steady at 58 bpm.\n\n**Money** — You're pacing 4% under budget, driven mainly by lower dining spend. Net worth grew $13.8k, largely from market gains.\n\n**Tasks** — 12 of 15 items closed. The investor update and the sertraline refill are still open — want me to move either to tomorrow?",
  },
];

// ---------- Journal ----------
export const journalEntries = [
  { id: "j1", date: "2026-07-24", title: "Long week, good run", mood: "content", excerpt: "Finally broke 27 minutes on the 5K loop. Felt like the training is paying off..." },
  { id: "j2", date: "2026-07-21", title: "Investor update stress", mood: "anxious", excerpt: "Spent most of today rewriting the deck. Keep second-guessing the growth slide..." },
  { id: "j3", date: "2026-07-18", title: "Sunday reset", mood: "calm", excerpt: "No screens before noon. Made coffee slowly, read on the balcony..." },
];

// ---------- Travel ----------
export const trips = [
  { id: "tr1", destination: "Lisbon, Portugal", dates: "Jul 29 – Aug 4", status: "Upcoming", cover: "lisbon" },
  { id: "tr2", destination: "Kyoto, Japan", dates: "Nov 10 – Nov 18", status: "Planning", cover: "kyoto" },
  { id: "tr3", destination: "Big Sur, USA", dates: "Mar 14 – Mar 17", status: "Past", cover: "bigsur" },
];

// ---------- Documents ----------
export const documents = [
  { id: "doc1", name: "Lease Agreement — 4B Windmill Rd.pdf", folder: "Home", size: "2.4 MB", updated: "2026-07-22", kind: "pdf" },
  { id: "doc2", name: "Q3 Investor Update.docx", folder: "Work", size: "812 KB", updated: "2026-07-24", kind: "doc" },
  { id: "doc3", name: "Annual Physical — Results.pdf", folder: "Health", size: "1.1 MB", updated: "2026-07-18", kind: "pdf" },
  { id: "doc4", name: "Passport Scan.jpg", folder: "Travel", size: "3.2 MB", updated: "2026-06-30", kind: "image" },
  { id: "doc5", name: "Car Insurance Policy.pdf", folder: "Vehicles", size: "640 KB", updated: "2026-05-11", kind: "pdf" },
  { id: "doc6", name: "Rental Income Spreadsheet.xlsx", folder: "Finance", size: "128 KB", updated: "2026-07-02", kind: "sheet" },
];

export const folders = ["All Files", "Home", "Work", "Health", "Travel", "Vehicles", "Finance"];

// ---------- Vault ----------
export const vaultItems = [
  { id: "v1", name: "Gmail", username: "maya@gmail.com", updated: "3 weeks ago", strength: "strong" as const },
  { id: "v2", name: "Chase Bank", username: "maya.whitfield", updated: "2 months ago", strength: "strong" as const },
  { id: "v3", name: "Delta Air Lines", username: "maya@aegis.app", updated: "5 months ago", strength: "medium" as const },
  { id: "v4", name: "Old Forum Account", username: "mwhitfield92", updated: "3 years ago", strength: "weak" as const },
];

// ---------- Contacts ----------
export const contacts = [
  { id: "ct1", name: "Priya Nair", role: "Manager, Anchorage Inc.", initials: "PN" },
  { id: "ct2", name: "Dr. Anika Kapoor", role: "Primary Care Physician", initials: "AK" },
  { id: "ct3", name: "Tom Whitfield", role: "Brother", initials: "TW" },
  { id: "ct4", name: "Rosa Delgado", role: "Landlord", initials: "RD" },
];

export const emergencyContacts = [
  { id: "ec1", name: "Tom Whitfield", relation: "Brother", phone: "+1 (415) 555-0142" },
  { id: "ec2", name: "Dr. Anika Kapoor", relation: "Primary Care Physician", phone: "+1 (415) 555-0198" },
];

// ---------- Subscriptions ----------
export const subscriptions = [
  { id: "sub1", name: "Netflix", price: 15.49, cycle: "Monthly", nextBill: "2026-08-05" },
  { id: "sub2", name: "Spotify Family", price: 16.99, cycle: "Monthly", nextBill: "2026-08-02" },
  { id: "sub3", name: "iCloud+ 2TB", price: 9.99, cycle: "Monthly", nextBill: "2026-08-09" },
  { id: "sub4", name: "Equinox", price: 210.0, cycle: "Monthly", nextBill: "2026-08-01" },
  { id: "sub5", name: "Notion Plus", price: 96.0, cycle: "Yearly", nextBill: "2027-02-14" },
];

// ---------- Properties & Vehicles ----------
export const properties = [
  { id: "p1", name: "4B Windmill Rd", type: "Rental — Home", value: 0, rent: 2100, status: "Leased" },
];

export const vehicles = [
  { id: "veh1", name: "2022 Honda Civic", plate: "7XJK102", insurer: "Geico", nextService: "2026-09-01" },
];

// ---------- Notifications ----------
export const notifications = [
  { id: "n1", title: "Bill due tomorrow", body: "Con Edison — $142.50 autopay scheduled", time: "1h ago", kind: "finance" },
  { id: "n2", title: "New memory saved", body: "Aegis remembered your flight seat preference", time: "3h ago", kind: "ai" },
  { id: "n3", title: "Medication reminder", body: "Refill Sertraline within 6 days", time: "6h ago", kind: "health" },
  { id: "n4", title: "Document shared", body: "Rosa Delgado viewed Lease Agreement", time: "1d ago", kind: "document" },
];
