/* ==========================================================================
   Greenfield SMS — seed data
   In-memory demo data for the clickable prototype. No backend; mutations live
   for the session only. Exposed as the global `DB`.
   ========================================================================== */
window.DB = (function () {
  const school = {
    name: "Greenfield School",
    group: "Greenfield Group",
    session: "2026–27",
    branches: ["Main Campus", "North Wing", "Junior School"],
    admin: { name: "Asha Nair", initials: "AN", role: "Administrator" },
  };

  // ---- Students ----------------------------------------------------------
  const students = [
    { adm: "GS-1042", name: "Aarav Mehta", cls: "X", sec: "A", roll: 12, guardian: "R. Mehta", phone: "98xxx xx012", dues: 8500, status: "Active", sibling: "Anya Mehta (VI-B)", docs: { birth: true, tc: true, aadhaar: false }, attendance: 94 },
    { adm: "GS-1043", name: "Diya Sharma", cls: "X", sec: "A", roll: 11, guardian: "S. Sharma", phone: "98xxx xx045", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 97 },
    { adm: "GS-1044", name: "Kabir Rao", cls: "X", sec: "A", roll: 13, guardian: "N. Rao", phone: "98xxx xx067", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 88 },
    { adm: "GS-1045", name: "Ishita Verma", cls: "X", sec: "A", roll: 14, guardian: "A. Verma", phone: "98xxx xx089", dues: 2000, status: "Active", docs: { birth: true, tc: false, aadhaar: true }, attendance: 91 },
    { adm: "GS-1046", name: "Rohan Gupta", cls: "X", sec: "A", roll: 15, guardian: "P. Gupta", phone: "98xxx xx101", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 96 },
    { adm: "GS-1051", name: "Anya Mehta", cls: "VI", sec: "B", roll: 8, guardian: "R. Mehta", phone: "98xxx xx012", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 98 },
    { adm: "GS-1052", name: "Sana Iqbal", cls: "VIII", sec: "B", roll: 4, guardian: "M. Iqbal", phone: "98xxx xx210", dues: 1200, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 90 },
    { adm: "GS-1053", name: "Ravi Kumar", cls: "VIII", sec: "B", roll: 3, guardian: "L. Kumar", phone: "98xxx xx233", dues: 4500, status: "Active", docs: { birth: true, tc: false, aadhaar: false }, attendance: 79 },
    { adm: "GS-1054", name: "Amit Bose", cls: "VIII", sec: "B", roll: 1, guardian: "D. Bose", phone: "98xxx xx255", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 95 },
    { adm: "GS-1055", name: "Charu Das", cls: "VIII", sec: "B", roll: 2, guardian: "K. Das", phone: "98xxx xx277", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 93 },
    { adm: "GS-1056", name: "Tarun Mehra", cls: "VIII", sec: "B", roll: 5, guardian: "V. Mehra", phone: "98xxx xx299", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 92 },
    { adm: "GS-1060", name: "Zoya Hussain", cls: "III", sec: "A", roll: 6, guardian: "F. Hussain", phone: "98xxx xx321", dues: 0, status: "Active", docs: { birth: true, tc: true, aadhaar: true }, attendance: 99 },
  ];

  // ---- KPIs / dashboard --------------------------------------------------
  const kpis = {
    students: 1240, attendanceToday: 93, collectedMonth: "₹4.2L",
    pendingDues: "₹1.8L", newAdmissions: 32, collectedToday: "₹86,200",
    staffAbsent: 8, feeApprovals: 3, enquiriesNew: 7,
  };

  const feeTrend = [40, 65, 30, 80, 55, 70, 90, 45, 60, 35, 72, 58, 84, 48];
  const duesAgeing = [{ label: "<30d", pct: 80 }, { label: "30–60d", pct: 50 }, { label: ">60d", pct: 30, mg: true }];
  const admissionFunnel = [
    { label: "Enquiry", pct: 100, n: 148 }, { label: "Visit", pct: 68, n: 101 },
    { label: "Applied", pct: 44, n: 65 }, { label: "Confirmed", pct: 22, n: 33 },
  ];

  const activity = [
    { cls: "acc", text: "Receipt #R-2041 collected ₹12,500 from Aarav Mehta (X-A)" },
    { cls: "acc2", text: "Ravi Kumar (VIII-B) marked absent 3rd day — parent alert sent" },
    { cls: "", text: "2 new admission enquiries assigned to Meena" },
    { cls: "", text: "Unit Test 2 — Mathematics marks submitted for X-A" },
  ];

  // ---- Task inbox (task-first dashboard) --------------------------------
  const tasks = [
    { id: "t1", kind: "Approval", tone: "danger", text: "Discount ₹5,000 for Aarav Mehta (X-A) — requested by accountant", actions: ["Approve", "Reject"] },
    { id: "t2", kind: "Attendance", tone: "neutral", text: "VII-C not marked yet (period 1 over)", actions: ["Remind teacher"] },
    { id: "t3", kind: "Admissions", tone: "neutral", text: "4 enquiries idle > 3 days", actions: ["Open pipeline"] },
    { id: "t4", kind: "Exams", tone: "neutral", text: "Marks lock for Unit Test 2 — 2 subjects pending", actions: ["View"] },
    { id: "t5", kind: "Fees", tone: "danger", text: "6 cheques bounced this week — needs follow-up", actions: ["Review"] },
    { id: "t6", kind: "Notices", tone: "neutral", text: "PTM notice unread by 210 parents", actions: ["Resend"] },
  ];

  // ---- Branch comparison (owner view) -----------------------------------
  const branches = [
    { name: "Main Campus", students: 1240, attend: 93, collected: "₹4.2L", dues: "₹1.8L", admissions: 32 },
    { name: "North Wing", students: 860, attend: 91, collected: "₹2.9L", dues: "₹2.4L", admissions: 18 },
    { name: "Junior School", students: 410, attend: 96, collected: "₹1.1L", dues: "₹0.3L", admissions: 25 },
  ];

  // ---- Admissions pipeline ----------------------------------------------
  const pipeline = {
    stages: ["New", "Contacted", "Visit", "Applied", "Fee pending", "Confirmed"],
    cards: [
      { id: "e1", name: "Vivaan Shah", cls: "LKG", source: "walk-in", stage: "New", counselor: "Meena", note: "follow-up today", flag: true },
      { id: "e2", name: "Myra Kapoor", cls: "VI", source: "website", stage: "New", counselor: "Meena" },
      { id: "e3", name: "Advik Patel", cls: "IX", source: "phone", stage: "Contacted", counselor: "Rahul", note: "visit Thu 11am" },
      { id: "e4", name: "Sara Dutt", cls: "I", source: "referral", stage: "Visit", counselor: "Meena" },
      { id: "e5", name: "Arjun Tandon", cls: "XI-Sci", source: "website", stage: "Applied", counselor: "Rahul", note: "docs pending", flag: true },
      { id: "e6", name: "Neha Roy", cls: "IV", source: "walk-in", stage: "Applied", counselor: "Meena" },
      { id: "e7", name: "Zoya Hussain", cls: "III", source: "referral", stage: "Fee pending", counselor: "Rahul" },
      { id: "e8", name: "Ira Nanda", cls: "II", source: "website", stage: "Confirmed", counselor: "Meena", note: "adm # issued" },
      { id: "e9", name: "Kian Rao", cls: "VII", source: "phone", stage: "Confirmed", counselor: "Rahul" },
    ],
  };

  // ---- Fees --------------------------------------------------------------
  const feeHeads = [
    { id: "f1", head: "Tuition — Q2", due: "10 Jul", overdue: true, amount: 6000, checked: true },
    { id: "f2", head: "Late fee", due: "auto", amount: 200, checked: true },
    { id: "f3", head: "Transport — Jul", due: "10 Jul", amount: 1500, checked: true },
    { id: "f4", head: "Exam fee — T2", due: "1 Aug", amount: 800, checked: false },
  ];
  const concession = { label: "Sibling concession", amount: 500, approved: true };
  const payMethods = ["UPI", "Cash", "Card", "Cheque", "Bank"];

  // ---- Exams -------------------------------------------------------------
  const exam = {
    title: "Unit Test 2", cls: "X-A", subject: "Mathematics", max: 40, pass: 13,
    rows: [
      { roll: 11, name: "Diya Sharma", marks: 36, absent: false, remark: "good" },
      { roll: 12, name: "Aarav Mehta", marks: 28, absent: false, remark: "" },
      { roll: 13, name: "Kabir Rao", marks: null, absent: true, remark: "absent" },
      { roll: 14, name: "Ishita Verma", marks: 9, absent: false, remark: "below pass" },
      { roll: 15, name: "Rohan Gupta", marks: 31, absent: false, remark: "" },
    ],
  };
  const reportCard = {
    student: "Aarav Mehta", cls: "X-A", term: "Term 1 · 2026–27", attendance: 94, remarks: "consistent effort",
    subjects: [
      { subject: "Mathematics", marks: 72, grade: "B1" },
      { subject: "Science", marks: 81, grade: "A2" },
      { subject: "English", marks: 88, grade: "A1" },
      { subject: "Social Science", marks: 76, grade: "B1" },
      { subject: "Hindi", marks: 84, grade: "A2" },
    ],
  };

  // ---- Onboarding wizard -------------------------------------------------
  const onboarding = {
    steps: ["School", "Session", "Classes", "Fees", "Grading", "Invite staff"],
    presets: ["Preschool", "K–12 CBSE", "Coaching"],
    preview: ["Nursery — A", "Grade 1 — A, B", "Grade 2 — A, B", "…", "Grade 11 — Science / Commerce"],
  };

  // ---- Platform super-admin ---------------------------------------------
  const platform = {
    kpis: { activeSchools: 214, onTrial: 31, overdue: 6, mrr: "₹9.4L" },
    tenants: [
      { name: "Greenfield Group", meta: "3 branches", plan: "Pro", students: "2,510 / 3,000", usage: 80, status: "Active", tone: "neutral" },
      { name: "Sunrise Academy", meta: "Trial · 9d left", plan: "Trial", students: "340", usage: 30, status: "Trial", tone: "accent" },
      { name: "Little Steps Preschool", meta: "Basic", plan: "Basic", students: "120", usage: 15, status: "Suspended", tone: "danger" },
      { name: "Nova International", meta: "5 branches", plan: "Pro", students: "4,120 / 5,000", usage: 82, status: "Active", tone: "neutral" },
      { name: "Bright Beginnings", meta: "Trial · 2d left", plan: "Trial", students: "95", usage: 12, status: "Trial", tone: "accent" },
    ],
  };

  // ---- Teacher portal ----------------------------------------------------
  const teacher = {
    name: "Priya", initials: "PR", notifications: 3,
    now: { period: "Period 3", subject: "Mathematics", cls: "VIII-B", room: "Room 12" },
    today: [
      { p: "P4", subject: "English", cls: "VII-A" },
      { p: "P5", subject: "Substitute", cls: "IX-C", flag: true },
    ],
    marksDue: "UT-2 Math · Fri",
    leaveRequests: 2,
    roster: [
      { roll: 1, name: "Amit Bose", status: "P" },
      { roll: 2, name: "Charu Das", status: "P" },
      { roll: 3, name: "Ravi Kumar", status: "A", flag: "3rd absence in a row → parent alert + admin flag" },
      { roll: 4, name: "Sana Iqbal", status: "L" },
      { roll: 5, name: "Tarun Mehra", status: "P" },
      { roll: 6, name: "Neha Roy", status: "P" },
      { roll: 7, name: "Ishaan Roy", status: "P" },
      { roll: 8, name: "Kavya Nair", status: "P" },
    ],
  };

  // ---- Parent portal -----------------------------------------------------
  const parent = {
    family: "Mehta family", notifications: 2,
    children: [
      {
        name: "Aarav", cls: "X-A", dues: 8500, dueDate: "10 Jul", presentToday: true, reached: "7:52am",
        homework: [
          { subject: "Math", task: "Ex 4.2", when: "due tomorrow" },
          { subject: "Science", task: "Cell diagram", when: "overdue", overdue: true },
        ],
        notice: "PTM Sat 26 Jul, 9am",
        result: "Unit Test 2 published",
      },
      {
        name: "Anya", cls: "VI-B", dues: 0, presentToday: true, reached: "7:48am",
        homework: [{ subject: "English", task: "Read Ch. 3", when: "due Fri" }],
        notice: "Sports day trials Mon",
        result: "Unit Test 2 published",
      },
    ],
  };

  return {
    school, students, kpis, feeTrend, duesAgeing, admissionFunnel, activity,
    tasks, branches, pipeline, feeHeads, concession, payMethods, exam, reportCard,
    onboarding, platform, teacher, parent,
  };
})();
