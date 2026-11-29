const DB_KEY = "official_school_platform_v1";
const SESSION_KEY = "official_school_session_v1";
// تم تثبيت رابط Firebase Realtime Database الخاص بمشروعك مباشرة بدون شرطة مائلة في النهاية
const DEFAULT_FIREBASE_URL = "https://school-platform-69408-default-rtdb.firebaseio.com";

const defaultData = {
  config: {
    title: "المنصة الدراسية الإلكترونية الرسمية",
    subtitle: "بوابة الخدمات الأكاديمية، المحاضرات، المودل، والشهادات",
    primaryColor: "#1e3a8a",
    accentColor: "#0284c7",
    logo: "",
    cloudEndpoint: DEFAULT_FIREBASE_URL
  },
  credentials: {
    adminPass: "admin123",
    teacherPass: "teacher123"
  },
  settings: {
    basicSync: true,
    basicCerts: true,
    basicStudentReg: true,
    secDiscussions: true,
    secSupplies: true,
    secAutoHonors: true
  },
  moodleState: "open", // open | closed | maintenance
  certificatesOpen: true,
  homerooms: [
    { grade: "الصف الأول الأساسي", teacher: "أ. رامي أبو الخير" },
    { grade: "الصف الرابع الأساسي", teacher: "أ. هدى العلي" }
  ],
  students: [
    {
      id: "1001",
      name: "محمد رائد وصفي حمد",
      grade: "الصف الرابع الأساسي",
      email: "student1@school.edu",
      permissions: { canViewCert: true, canTakeExam: true, canComment: true },
      grades: {
        first: [
          { subject: "اللغة العربية", score: 95 },
          { subject: "الرياضيات", score: 92 },
          { subject: "العلوم", score: 91 }
        ],
        second: [
          { subject: "اللغة العربية", score: 88 },
          { subject: "الرياضيات", score: 86 },
          { subject: "العلوم", score: 90 }
        ]
      }
    }
  ],
  lectures: [
    {
      id: "lec1",
      title: "مقدمة في الكسور والعمليات الحسابية",
      subject: "الرياضيات",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      notes: "يرجى مراجعة الأمثلة التطبيقية قبل اختبار المودل.",
      comments: [{ author: "المدير", text: "محاضرة موفقة وواضحة للطلبة." }]
    }
  ],
  generalDiscussions: [
    { author: "النظام", text: "أهلاً بكم في مساحة المناقشات العامة للمنصة." }
  ],
  moodleExams: [
    {
      id: "ex1",
      title: "اختبار الشهر الأول - رياضيات",
      openTime: "2026-11-29 08:00",
      closeTime: "2026-12-05 22:00",
      questions: [
        { q: "ما ناتج 25 + 35؟", options: ["50", "60", "70"], ans: 1 }
      ]
    }
  ],
  notes: ["مرحباً بالطلبة الأعزاء، يرجى متابعة الجداول والمحاضرات باستمرار."]
};

function normalizeFirebaseUrl(rawUrl) {
  const clean = (rawUrl || "").trim().replace(/\/+$/, "");
  if (!clean) return "";
  if (clean.endsWith(".json")) return clean;
  return `${clean}/platformData.json`;
}

function getActiveCloudUrl(db) {
  const candidate = (db?.config?.cloudEndpoint || "").trim();
  if (candidate && !candidate.includes("YOUR-PROJECT-ID")) {
    return normalizeFirebaseUrl(candidate);
  }
  if (DEFAULT_FIREBASE_URL && !DEFAULT_FIREBASE_URL.includes("YOUR-PROJECT-ID")) {
    return normalizeFirebaseUrl(DEFAULT_FIREBASE_URL);
  }
  return "";
}

function loadDB() {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    const initial = structuredClone(defaultData);
    localStorage.setItem(DB_KEY, JSON.stringify(initial));
    return initial;
  }
  const parsed = JSON.parse(raw);
  const mergedConfig = { ...structuredClone(defaultData.config), ...(parsed.config || {}) };
  if (!mergedConfig.cloudEndpoint || mergedConfig.cloudEndpoint.includes("YOUR-PROJECT-ID")) {
    mergedConfig.cloudEndpoint = DEFAULT_FIREBASE_URL;
  }
  return {
    ...structuredClone(defaultData),
    ...parsed,
    config: mergedConfig,
    credentials: { ...structuredClone(defaultData.credentials), ...(parsed.credentials || {}) },
    settings: { ...structuredClone(defaultData.settings), ...(parsed.settings || {}) }
  };
}

function saveDB(db, syncCloud = true) {
  if (!db.config.cloudEndpoint || db.config.cloudEndpoint.includes("YOUR-PROJECT-ID")) {
    db.config.cloudEndpoint = DEFAULT_FIREBASE_URL;
  }
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  window.dispatchEvent(new StorageEvent("storage", { key: DB_KEY }));
  updateSyncBadge("تم الحفظ محلياً");
  applyAllUI();

  if (syncCloud && db.settings?.basicSync) {
    pushToFirebase(db);
  }
}

function updateSyncBadge(text) {
  const badge = document.getElementById("syncStatus");
  if (badge) badge.textContent = text;
}

async function pushToFirebase(db) {
  const endpoint = getActiveCloudUrl(db);
  if (!endpoint) {
    updateSyncBadge("محلي (أدخل رابط Firebase)");
    return;
  }

  try {
    updateSyncBadge("جاري المزامنة مع Firebase...");
    const payload = {
      updatedAt: new Date().toISOString(),
      data: db
    };
    const res = await fetch(endpoint, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Firebase write failed");
    updateSyncBadge("متزامن مع Firebase");
  } catch {
    updateSyncBadge("محلي (تعذر الاتصال بـ Firebase)");
  }
}

async function pullFromFirebase() {
  const localDb = loadDB();
  const endpoint = getActiveCloudUrl(localDb);
  if (!endpoint) return;

  try {
    const res = await fetch(endpoint);
    if (!res.ok) return;
    const remote = await res.json();
    if (remote && remote.data) {
      const merged = {
        ...structuredClone(defaultData),
        ...remote.data,
        config: {
          ...structuredClone(defaultData.config),
          ...(remote.data.config || {}),
          cloudEndpoint: DEFAULT_FIREBASE_URL
        },
        credentials: {
          ...structuredClone(defaultData.credentials),
          ...(remote.data.credentials || {})
        },
        settings: {
          ...structuredClone(defaultData.settings),
          ...(remote.data.settings || {})
        }
      };
      localStorage.setItem(DB_KEY, JSON.stringify(merged));
      updateSyncBadge("مزامنة تلقائية من Firebase");
      applyAllUI();
    }
  } catch {
    // الإبقاء على النسخة المحلية عند انقطاع الشبكة
  }
}

window.addEventListener("storage", (e) => {
  if (e.key === DB_KEY) {
    updateSyncBadge("تحديث فوري من المنصة");
    applyAllUI();
  }
});

let session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
let pendingStaffRole = null;

function setSession(sess) {
  session = sess;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
  applyAllUI();
}

function logoutUser() {
  session = null;
  sessionStorage.removeItem(SESSION_KEY);
  applyAllUI();
}

// دخول الطالب بالاسم الرباعي ورقم الهوية فقط
document.getElementById("studentLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const name = document.getElementById("loginStudentName").value.trim();
  const id = document.getElementById("loginStudentId").value.trim();
  const found = db.students.find(
    (s) => s.id === id && s.name.trim() === name
  );
  if (!found) {
    alert("لم يتم العثور على طالب مطابق للاسم الرباعي ورقم الهوية. يمكنك تسجيل طالب جديد.");
    return;
  }
  setSession({ role: "student", studentId: found.id });
});

function toggleNewStudentBox() {
  const db = loadDB();
  if (!db.settings.basicStudentReg) {
    alert("تسجيل الطلاب الجدد متوقف حالياً من إعدادات المنصة.");
    return;
  }
  document.getElementById("newStudentForm").classList.toggle("hidden");
}

document.getElementById("newStudentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const fullName = document.getElementById("regFullName").value.trim();
  const nationalId = document.getElementById("regNationalId").value.trim();
  const grade = document.getElementById("regGrade").value;
  const email = document.getElementById("regEmail").value.trim();

  if (db.students.some((s) => s.id === nationalId)) {
    alert("رقم الهوية مسجل مسبقاً.");
    return;
  }

  db.students.push({
    id: nationalId,
    name: fullName,
    grade,
    email,
    permissions: { canViewCert: true, canTakeExam: true, canComment: true },
    grades: { first: [], second: [] }
  });
  saveDB(db);
  alert("تم تسجيل الطالب بنجاح! يمكنك الآن الدخول بالاسم الرباعي ورقم الهوية.");
  e.target.reset();
  e.target.classList.add("hidden");
});

function openStaffModal(role) {
  pendingStaffRole = role;
  document.getElementById("staffModalTitle").textContent =
    role === "admin" ? "دخول المدير" : "دخول المدرس";
  document.getElementById("staffPasswordInput").value = "";
  document.getElementById("staffModal").classList.remove("hidden");
}

function closeStaffModal() {
  pendingStaffRole = null;
  document.getElementById("staffModal").classList.add("hidden");
}

document.getElementById("staffLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const pass = document.getElementById("staffPasswordInput").value;
  const expected =
    pendingStaffRole === "admin" ? db.credentials.adminPass : db.credentials.teacherPass;
  if (pass !== expected) {
    alert("كلمة المرور غير صحيحة.");
    return;
  }
  const role = pendingStaffRole;
  closeStaffModal();
  setSession({ role });
});

// التنقل بين التبويبات
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

function switchSubService(targetId) {
  document.querySelectorAll(".subservice-box").forEach((box) => box.classList.add("hidden"));
  document.getElementById(targetId).classList.remove("hidden");
  document.querySelectorAll(".subtab-btn").forEach((b, idx) => {
    const ids = ["scheduleSub", "academicSub", "examsSub", "suppliesSub"];
    b.classList.toggle("active", ids[idx] === targetId);
  });
}

// المحاضرات والمناقشات
document.getElementById("lectureForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!session || (session.role !== "admin" && session.role !== "teacher")) return;
  const db = loadDB();
  db.lectures.unshift({
    id: "lec_" + Date.now(),
    title: document.getElementById("lectureTitle").value.trim(),
    subject: document.getElementById("lectureSubject").value.trim(),
    videoUrl: document.getElementById("lectureVideoUrl").value.trim(),
    notes: document.getElementById("lectureNotes").value.trim(),
    comments: []
  });
  saveDB(db);
  e.target.reset();
});

function addLectureComment(lecId, inputEl) {
  const db = loadDB();
  const text = inputEl.value.trim();
  if (!text) return;
  if (session?.role === "student") {
    const st = db.students.find((s) => s.id === session.studentId);
    if (!st?.permissions.canComment) {
      alert("صلاحية التعليق غير مفعلة لهذا الطالب.");
      return;
    }
  }
  const lec = db.lectures.find((l) => l.id === lecId);
  if (!lec) return;
  const author =
    session?.role === "admin"
      ? "المدير"
      : session?.role === "teacher"
      ? "المدرس"
      : db.students.find((s) => s.id === session?.studentId)?.name || "طالب";
  lec.comments.push({ author, text });
  saveDB(db);
  inputEl.value = "";
}

document.getElementById("generalDiscussionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  if (!db.settings.secDiscussions) {
    alert("المناقشات العامة معطلة حالياً.");
    return;
  }
  if (session?.role === "student") {
    const st = db.students.find((s) => s.id === session.studentId);
    if (!st?.permissions.canComment) {
      alert("صلاحية المشاركة غير مفعلة لهذا الطالب.");
      return;
    }
  }
  const input = document.getElementById("generalDiscussionInput");
  const author =
    session?.role === "admin"
      ? "المدير"
      : session?.role === "teacher"
      ? "المدرس"
      : db.students.find((s) => s.id === session?.studentId)?.name || "طالب";
  db.generalDiscussions.unshift({ author, text: input.value.trim() });
  saveDB(db);
  input.value = "";
});

// المودل
function setMoodleState(state) {
  const db = loadDB();
  db.moodleState = state;
  saveDB(db);
}

// الشهادات
function renderCertificate() {
  const db = loadDB();
  const studentId = document.getElementById("certStudentSelect").value;
  const semester = document.getElementById("certSemesterSelect").value;
  const student = db.students.find((s) => s.id === studentId);
  const sheet = document.getElementById("certificateSheet");
  if (!student) return;

  const list = student.grades[semester] || [];
  const avg = list.length
    ? (list.reduce((sum, item) => sum + Number(item.score), 0) / list.length).toFixed(2)
    : "0.00";
  const isHonor = db.settings.secAutoHonors && Number(avg) >= 90 && list.length > 0;

  sheet.innerHTML = `
    <div style="text-align:center;">
      <h3>${db.config.title}</h3>
      <h4>${isHonor ? "شهادة تفوق وتميّز رسمية" : "شهادة إنجاز أكاديمي رسمية"}</h4>
      ${isHonor ? `<div class="honor-badge">شهادة تفوق — المعدل ${avg}% (90 فأعلى)</div>` : ""}
    </div>
    <p><strong>اسم الطالب:</strong> ${student.name} | <strong>رقم الهوية:</strong> ${student.id}</p>
    <p><strong>الصف الدراسي:</strong> ${student.grade} | <strong>الفصل:</strong> ${
    semester === "first" ? "الفصل الأول" : "الفصل الثاني"
  }</p>
    <table>
      <thead><tr><th>المادة المنجزة</th><th>الدرجة</th><th>التقدير</th></tr></thead>
      <tbody>
        ${
          list.length
            ? list
                .map(
                  (g) => `<tr><td>${g.subject}</td><td>${g.score}</td><td>${
                    g.score >= 90 ? "ممتاز" : g.score >= 80 ? "جيد جداً" : g.score >= 65 ? "جيد" : "متابعة"
                  }</td></tr>`
                )
                .join("")
            : `<tr><td colspan="3" style="text-align:center;">لا توجد مواد مرصودة لهذا الفصل بعد</td></tr>`
        }
      </tbody>
    </table>
    <p class="top-space"><strong>المعدل الفصلي:</strong> ${avg}%</p>
  `;
}

// صلاحيات المدرس
document.getElementById("teacherGradeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const studentId = document.getElementById("tGradeStudent").value;
  const semester = document.getElementById("tGradeSemester").value;
  const subject = document.getElementById("tGradeSubject").value.trim();
  const score = Number(document.getElementById("tGradeScore").value);

  const student = db.students.find((s) => s.id === studentId);
  if (!student) return;
  const existing = student.grades[semester].find((g) => g.subject === subject);
  if (existing) existing.score = score;
  else student.grades[semester].push({ subject, score });
  saveDB(db);
  e.target.reset();
  alert("تم رصد الدرجة وتحديث الشهادة تلقائياً.");
});

function toggleCertificatesLock() {
  const db = loadDB();
  db.certificatesOpen = !db.certificatesOpen;
  saveDB(db);
}

document.getElementById("teacherNoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const input = document.getElementById("teacherNoteText");
  db.notes.unshift(input.value.trim());
  saveDB(db);
  input.value = "";
});

// لوحة تحكم المدير
document.getElementById("appearanceForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const db = loadDB();
  db.config.title = document.getElementById("cfgTitle").value.trim() || defaultData.config.title;
  db.config.primaryColor = document.getElementById("cfgPrimaryColor").value;
  db.config.accentColor = document.getElementById("cfgAccentColor").value;

  const fileInput = document.getElementById("cfgLogoFile");
  const urlInput = document.getElementById("cfgLogoUrl").value.trim();

  if (fileInput.files && fileInput.files[0]) {
    db.config.logo = await readFileAsDataUrl(fileInput.files[0]);
  } else if (urlInput) {
    db.config.logo = urlInput;
  }
  saveDB(db);
});

function readFileAsDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function saveAdvancedSettings() {
  const db = loadDB();
  db.settings.basicSync = document.getElementById("setBasicSync").checked;
  db.settings.basicCerts = document.getElementById("setBasicCerts").checked;
  db.settings.basicStudentReg = document.getElementById("setBasicStudentReg").checked;
  db.settings.secDiscussions = document.getElementById("setSecDiscussions").checked;
  db.settings.secSupplies = document.getElementById("setSecSupplies").checked;
  db.settings.secAutoHonors = document.getElementById("setSecAutoHonors").checked;
  saveDB(db);
  alert("تم حفظ الإعدادات وتطبيقها.");
}

document.getElementById("passwordsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const newAdmin = document.getElementById("newAdminPass").value;
  const newTeacher = document.getElementById("newTeacherPass").value;
  if (newAdmin) db.credentials.adminPass = newAdmin;
  if (newTeacher) db.credentials.teacherPass = newTeacher;
  saveDB(db);
  e.target.reset();
  alert("تم تحديث كلمات المرور بنجاح.");
});

document.getElementById("homeroomForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const db = loadDB();
  const grade = document.getElementById("hrGradeSelect").value;
  const teacher = document.getElementById("hrTeacherName").value.trim();
  const existing = db.homerooms.find((h) => h.grade === grade);
  if (existing) existing.teacher = teacher;
  else db.homerooms.push({ grade, teacher });
  saveDB(db);
  e.target.reset();
});

function loadStudentPermissions() {
  const db = loadDB();
  const id = document.getElementById("permStudentSelect").value;
  const st = db.students.find((s) => s.id === id);
  if (!st) return;
  document.getElementById("permCanViewCert").checked = st.permissions.canViewCert;
  document.getElementById("permCanTakeExam").checked = st.permissions.canTakeExam;
  document.getElementById("permCanComment").checked = st.permissions.canComment;
}

function saveStudentPermissions() {
  const db = loadDB();
  const id = document.getElementById("permStudentSelect").value;
  const st = db.students.find((s) => s.id === id);
  if (!st) return;
  st.permissions.canViewCert = document.getElementById("permCanViewCert").checked;
  st.permissions.canTakeExam = document.getElementById("permCanTakeExam").checked;
  st.permissions.canComment = document.getElementById("permCanComment").checked;
  saveDB(db);
  alert("تم تحديث صلاحيات الطالب.");
}

function saveCloudEndpoint() {
  const db = loadDB();
  db.config.cloudEndpoint = document.getElementById("cloudEndpointInput").value.trim() || DEFAULT_FIREBASE_URL;
  saveDB(db, false);
  pushToFirebase(db);
  alert("تم حفظ رابط Firebase وبدء المزامنة.");
}

function syncToCloudNow() {
  const db = loadDB();
  if (!getActiveCloudUrl(db)) {
    alert("أدخل رابط Firebase Realtime Database أولاً أو صدّر ملف JSON.");
    return;
  }
  pushToFirebase(db);
}

function exportBackupJson() {
  const db = loadDB();
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "platform-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

// عرض وتحديث كامل الواجهة
function applyAllUI() {
  const db = loadDB();

  document.documentElement.style.setProperty("--primary", db.config.primaryColor);
  document.documentElement.style.setProperty("--accent", db.config.accentColor);
  document.title = db.config.title;
  document.getElementById("platformTitle").textContent = db.config.title;
  document.getElementById("platformSubtitle").textContent = db.config.subtitle;

  const logoImg = document.getElementById("schoolLogoImg");
  if (db.config.logo) {
    logoImg.src = db.config.logo;
    logoImg.classList.remove("hidden");
  } else {
    logoImg.classList.add("hidden");
  }

  const authView = document.getElementById("authView");
  const portalView = document.getElementById("portalView");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!session) {
    authView.classList.remove("hidden");
    portalView.classList.add("hidden");
    logoutBtn.classList.add("hidden");
    return;
  }

  authView.classList.add("hidden");
  portalView.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");

  const isAdmin = session.role === "admin";
  const isTeacher = session.role === "teacher";
  const currentStudent =
    session.role === "student" ? db.students.find((s) => s.id === session.studentId) : null;

  document.getElementById("activeUserLabel").textContent = isAdmin
    ? "المدير العام للمنصة"
    : isTeacher
    ? "عضو هيئة التدريس (المدرس)"
    : `الطالب: ${currentStudent?.name || ""}`;

  document.getElementById("activeRoleBadge").textContent = isAdmin
    ? "صلاحيات كاملة"
    : isTeacher
    ? "صلاحيات مدرس"
    : `رقم الهوية: ${currentStudent?.id || ""}`;

  document.getElementById("activeGradeInfo").textContent = currentStudent
    ? `الصف: ${currentStudent.grade}`
    : "وضع الإدارة والمتابعة";

  document.getElementById("teacherTabBtn").classList.toggle("hidden", !(isAdmin || isTeacher));
  document.getElementById("adminTabBtn").classList.toggle("hidden", !isAdmin);
  document.getElementById("addLectureCard").classList.toggle("hidden", !(isAdmin || isTeacher));

  // خدمات الطلبة
  document.getElementById("classScheduleContent").innerHTML = `
    <p>الأحد - الخميس: من 07:45 صباحاً حتى 01:15 ظهراً (6 حصص يومية).</p>
    <p class="muted">آخر ملاحظات الإدارة: ${db.notes.join(" | ")}</p>
  `;
  document.getElementById("academicScheduleContent").innerHTML = `
    <p>بداية الفصل الأول — منتصف الفصل — الاختبارات النصفية — نهاية الفصل وبداية الفصل الثاني.</p>
  `;
  document.getElementById("examsScheduleContent").innerHTML = `
    <ul>${db.moodleExams.map((ex) => `<li><strong>${ex.title}</strong> (${ex.openTime} إلى ${ex.closeTime})</li>`).join("")}</ul>
  `;
  document.getElementById("suppliesList").innerHTML = db.settings.secSupplies
    ? `<li>دفتر لكل مادة دراسية</li><li>أدوات هندسية وأقلام</li><li>ملف حفظ أوراق العمل والشهادات</li>`
    : `<li>تم إخفاء قائمة المستلزمات من إعدادات المنصة.</li>`;

  // المحاضرات
  document.getElementById("lecturesContainer").innerHTML = db.lectures
    .map(
      (lec) => `
      <div class="card">
        <h4>${lec.title} <span class="role-pill">${lec.subject}</span></h4>
        <p class="muted">${lec.notes || ""}</p>
        <p><a href="${lec.videoUrl}" target="_blank">فتح / تنزيل الفيديو الشارح</a></p>
        <div class="boxed-subform top-space">
          <strong>التعليقات على المحاضرة:</strong>
          <ul class="clean-list">${lec.comments.map((c) => `<li><strong>${c.author}:</strong> ${c.text}</li>`).join("")}</ul>
          <div class="row-form top-space">
            <input type="text" placeholder="أضف تعليقاً على المحاضرة..." id="cInput_${lec.id}" />
            <button class="btn btn-outline" onclick="addLectureComment('${lec.id}', document.getElementById('cInput_${lec.id}'))">تعليق</button>
          </div>
        </div>
      </div>`
    )
    .join("");

  document.getElementById("generalDiscussionsList").innerHTML = db.generalDiscussions
    .map((d) => `<div class="boxed-subform"><strong>${d.author}:</strong> ${d.text}</div>`)
    .join("");

  // المودل
  const maintBanner = document.getElementById("moodleMaintenanceBanner");
  const closedBanner = document.getElementById("moodleClosedBanner");
  const moodleArea = document.getElementById("moodleContentArea");
  maintBanner.classList.toggle("hidden", db.moodleState !== "maintenance");
  closedBanner.classList.toggle("hidden", db.moodleState !== "closed");

  const studentExamBlocked = currentStudent && !currentStudent.permissions.canTakeExam;
  const moodleBlocked = db.moodleState !== "open" || studentExamBlocked;
  moodleArea.classList.toggle("hidden", moodleBlocked && !isAdmin && !isTeacher);

  document.getElementById("moodleExamsList").innerHTML = db.moodleExams
    .map(
      (ex) => `
      <div class="boxed-subform">
        <strong>${ex.title}</strong>
        <p class="muted">وقت الفتح: ${ex.openTime} | وقت الإغلاق: ${ex.closeTime}</p>
        <p>السؤال: ${ex.questions[0].q}</p>
      </div>`
    )
    .join("");

  // الشهادات
  const certLocked = !db.settings.basicCerts || !db.certificatesOpen || (currentStudent && !currentStudent.permissions.canViewCert);
  document.getElementById("certificatesLockedBox").classList.toggle("hidden", !certLocked && !isAdmin);
  document.getElementById("certificatesWorkspace").classList.toggle("hidden", certLocked && !isAdmin);

  const studentOptions = db.students
    .filter((s) => !currentStudent || s.id === currentStudent.id)
    .map((s) => `<option value="${s.id}">${s.name} (${s.id})</option>`)
    .join("");

  document.getElementById("certStudentSelect").innerHTML = studentOptions;
  document.getElementById("tGradeStudent").innerHTML = db.students
    .map((s) => `<option value="${s.id}">${s.name} - ${s.grade}</option>`)
    .join("");
  document.getElementById("permStudentSelect").innerHTML = db.students
    .map((s) => `<option value="${s.id}">${s.name} (${s.id})</option>`)
    .join("");

  renderCertificate();

  // لوحة المدير
  if (isAdmin) {
    document.getElementById("cfgTitle").value = db.config.title;
    document.getElementById("cfgPrimaryColor").value = db.config.primaryColor;
    document.getElementById("cfgAccentColor").value = db.config.accentColor;
    document.getElementById("cfgLogoUrl").value = db.config.logo.startsWith("data:") ? "" : db.config.logo;
    document.getElementById("cloudEndpointInput").value = db.config.cloudEndpoint || DEFAULT_FIREBASE_URL;

    document.getElementById("setBasicSync").checked = db.settings.basicSync;
    document.getElementById("setBasicCerts").checked = db.settings.basicCerts;
    document.getElementById("setBasicStudentReg").checked = db.settings.basicStudentReg;
    document.getElementById("setSecDiscussions").checked = db.settings.secDiscussions;
    document.getElementById("setSecSupplies").checked = db.settings.secSupplies;
    document.getElementById("setSecAutoHonors").checked = db.settings.secAutoHonors;

    document.getElementById("homeroomList").innerHTML = db.homerooms
      .map((h) => `<li><strong>${h.grade}:</strong> ${h.teacher}</li>`)
      .join("");

    document.getElementById("adminStudentsTableWrap").innerHTML = `
      <table>
        <thead><tr><th>الاسم الرباعي</th><th>الهوية</th><th>الصف</th><th>البريد</th></tr></thead>
        <tbody>
          ${db.students
            .map((s) => `<tr><td>${s.name}</td><td>${s.id}</td><td>${s.grade}</td><td>${s.email}</td></tr>`)
            .join("")}
        </tbody>
      </table>`;

    loadStudentPermissions();
  }
}

applyAllUI();
pullFromFirebase();
setInterval(pullFromFirebase, 15000);
