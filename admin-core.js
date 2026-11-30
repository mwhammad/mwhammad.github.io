const FIREBASE_DB_URL = "https://school-platform-69408-default-rtdb.europe-west1.firebasedatabase.app";
const ADMIN_PASSCODE = "admin2026";
const STORAGE_KEY = "special_ed_modular_v4";

function defaultChaptersCfg() {
  const obj = {};
  for (let i = 1; i <= 8; i += 1) {
    obj[i] = {
      openAt: "",
      closeAt: "",
      durationMinutes: 20,
      singleAttempt: true,
      showScore: true,
      showCorrection: true,
      lectureTitle: `محاضرة الفصل ${i}`,
      lectureLink: "",
      lectureBody: "",
      lectureVisible: true
    };
  }
  return obj;
}

const DEFAULT_DB = {
  settings: {
    siteTitle: "منصة رعاية ذوي الاحتياجات الخاصة",
    announcement: "البوابة التعليمية الإلكترونية — إعداد أ. محمد حمد",
    studentPass: "2026",
    teacherPass: "teacher2026",
    studentMoodleClosed: false,
    studentMoodleText: "المودل متوقف مؤقتاً للطلاب حالياً، يرجى المحاولة لاحقاً.",
    sequentialLock: true,
    primaryColor: "#0f4c81",
    secondaryColor: "#0f766e",
    bgUrl: "",
    logoRightUrl: "",
    logoLeftUrl: "",
    failPct: 60,
    passPct: 60,
    certPct: 90,
    studentPerms: {
      canLogin: true,
      canViewSummaries: true,
      canViewLectures: true,
      canTakeQuizzes: true,
      canViewCertificates: true
    },
    teacherPerms: {
      canAccessTeacherPortal: true,
      canRecordGrades: true,
      canViewGrades: true
    },
    chapters: defaultChaptersCfg(),
    manualQuizzes: [],
    kickedStudents: [],
    lastStudentEntry: null
  },
  results: [],
  session: null
};

let db = JSON.parse(JSON.stringify(DEFAULT_DB));
let draftQs = [];
let seenStamp = "";
let activeStudentTab = "sSummaries";
let isAdminBusy = false;
let adminBuiltOnce = false;
const dom = {};

function loadLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (raw && typeof raw === "object") {
      db = {
        ...JSON.parse(JSON.stringify(DEFAULT_DB)),
        ...raw,
        settings: {
          ...JSON.parse(JSON.stringify(DEFAULT_DB.settings)),
          ...(raw.settings || {}),
          studentPerms: {
            ...DEFAULT_DB.settings.studentPerms,
            ...((raw.settings && raw.settings.studentPerms) || {})
          },
          teacherPerms: {
            ...DEFAULT_DB.settings.teacherPerms,
            ...((raw.settings && raw.settings.teacherPerms) || {})
          },
          chapters: {
            ...defaultChaptersCfg(),
            ...((raw.settings && raw.settings.chapters) || {})
          },
          manualQuizzes: Array.isArray(raw.settings && raw.settings.manualQuizzes)
            ? raw.settings.manualQuizzes
            : [],
          kickedStudents: Array.isArray(raw.settings && raw.settings.kickedStudents)
            ? raw.settings.kickedStudents
            : []
        },
        results: Array.isArray(raw.results) ? raw.results : []
      };
    }
  } catch (_) {}
}

function saveLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (_) {}
}

async function pullCloud() {
  try {
    const [sRes, rRes] = await Promise.all([
      fetch(`${FIREBASE_DB_URL}/settings.json`),
      fetch(`${FIREBASE_DB_URL}/results.json`)
    ]);
    if (!sRes.ok || !rRes.ok) return;
    const cS = await sRes.json();
    const cR = await rRes.json();

    if (cS && typeof cS === "object") {
      db.settings = {
        ...JSON.parse(JSON.stringify(DEFAULT_DB.settings)),
        ...cS,
        studentPerms: { ...DEFAULT_DB.settings.studentPerms, ...(cS.studentPerms || {}) },
        teacherPerms: { ...DEFAULT_DB.settings.teacherPerms, ...(cS.teacherPerms || {}) },
        chapters: { ...defaultChaptersCfg(), ...(cS.chapters || {}) },
        manualQuizzes: Array.isArray(cS.manualQuizzes) ? cS.manualQuizzes : [],
        kickedStudents: Array.isArray(cS.kickedStudents) ? cS.kickedStudents : []
      };
    }
    if (cR && typeof cR === "object") {
      db.results = Array.isArray(cR) ? cR : Object.values(cR);
    }

    saveLocal();
    checkAlert();
    applyTheme();

    const liveBanner = document.getElementById("admLiveEntry");
    if (liveBanner && db.settings.lastStudentEntry) {
      liveBanner.textContent = `آخر دخول طالب: ${db.settings.lastStudentEntry.name}`;
    }

    const quizStarted = window.QuizEngine && typeof window.QuizEngine.isStarted === "function" && window.QuizEngine.isStarted();
    const studentOnQuiz =
      db.session && db.session.role === "student" && activeStudentTab === "sQuizzes";
    const adminActive = db.session && db.session.role === "admin";

    if (!quizStarted && !studentOnQuiz && !adminActive) {
      renderAll();
    }
  } catch (_) {}
}

async function pushSettings() {
  saveLocal();
  try {
    await fetch(`${FIREBASE_DB_URL}/settings.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(db.settings)
    });
  } catch (_) {}
}

async function pushResults() {
  saveLocal();
  try {
    await fetch(`${FIREBASE_DB_URL}/results.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(db.results)
    });
  } catch (_) {}
}

function checkAlert() {
  const entry = db.settings.lastStudentEntry;
  if (!entry || !entry.stamp || entry.stamp === seenStamp) return;
  seenStamp = entry.stamp;
  if (db.session && db.session.role === "admin" && dom.inAppAlert) {
    dom.inAppAlert.textContent = `دخول طالب: ${entry.name}`;
    dom.inAppAlert.classList.remove("hidden");
  }
}

function rateScore(pct) {
  const fail = Number(db.settings.failPct ?? 60);
  const pass = Number(db.settings.passPct ?? 60);
  const cert = Number(db.settings.certPct ?? 90);
  if (pct >= cert) return "امتياز";
  if (pct >= pass) return "ناجح";
  if (pct < fail) return "راسب";
  return "مقبول";
}

function canAccessChapter(chId) {
  if (!db.settings.sequentialLock || chId <= 1) return true;
  if (!db.session || db.session.role !== "student") return true;
  return db.results.some((r) => r.studentName === db.session.name && Number(r.chapterId) === chId - 1);
}

function hasTakenQuiz(quizKey) {
  if (!db.session || db.session.role !== "student") return false;
  return db.results.some((r) => r.studentName === db.session.name && String(r.quizKey) === String(quizKey));
}

async function recordResult(entry) {
  db.results.unshift(entry);
  saveLocal();
  try {
    await fetch(`${FIREBASE_DB_URL}/results.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
  } catch (_) {}
}

function applyTheme() {
  const s = db.settings;
  document.documentElement.style.setProperty("--primary", s.primaryColor || "#0f4c81");
  document.documentElement.style.setProperty("--secondary", s.secondaryColor || "#0f766e");
  if (dom.siteTitle) dom.siteTitle.textContent = s.siteTitle || DEFAULT_DB.settings.siteTitle;
  if (dom.announcementText) dom.announcementText.textContent = s.announcement || DEFAULT_DB.settings.announcement;

  if (dom.bgLayer) {
    dom.bgLayer.style.backgroundImage = s.bgUrl && s.bgUrl.trim() ? `url("${s.bgUrl.trim()}")` : "none";
  }

  if (dom.logoRight) {
    if (s.logoRightUrl && s.logoRightUrl.trim()) {
      dom.logoRight.src = s.logoRightUrl.trim();
      dom.logoRight.classList.remove("hidden");
    } else {
      dom.logoRight.classList.add("hidden");
    }
  }

  if (dom.logoLeft) {
    if (s.logoLeftUrl && s.logoLeftUrl.trim()) {
      dom.logoLeft.src = s.logoLeftUrl.trim();
      dom.logoLeft.classList.remove("hidden");
    } else {
      dom.logoLeft.classList.add("hidden");
    }
  }
}

function switchGateRole(mode) {
  if (dom.studentLoginBox) dom.studentLoginBox.classList.toggle("hidden", mode !== "student");
  if (dom.teacherLoginBox) dom.teacherLoginBox.classList.toggle("hidden", mode !== "teacher");
  if (dom.adminLoginBox) dom.adminLoginBox.classList.toggle("hidden", mode !== "admin");
  if (dom.chooseStudentBtn) dom.chooseStudentBtn.classList.toggle("hidden", mode === "student");
  if (dom.chooseTeacherBtn) dom.chooseTeacherBtn.classList.toggle("hidden", mode === "teacher");
  if (dom.chooseAdminBtn) dom.chooseAdminBtn.classList.toggle("hidden", mode === "admin");
  if (dom.activeRoleChip) {
    dom.activeRoleChip.textContent =
      mode === "admin" ? "بوابة دخول المدير" : mode === "teacher" ? "بوابة دخول المدرس" : "بوابة دخول الطالب";
  }
  if (dom.gateError) dom.gateError.classList.add("hidden");
}

function syncAdminFormFields() {
  const s = db.settings;
  const sp = s.studentPerms || {};
  const tp = s.teacherPerms || {};

  if (document.getElementById("admStudentMoodleClosed")) {
    document.getElementById("admStudentMoodleClosed").checked = Boolean(s.studentMoodleClosed);
  }
  if (document.getElementById("admStudentMoodleText")) {
    document.getElementById("admStudentMoodleText").value = s.studentMoodleText || "";
  }
  if (document.getElementById("admSeq")) {
    document.getElementById("admSeq").checked = Boolean(s.sequentialLock);
  }
  if (document.getElementById("spLogin")) document.getElementById("spLogin").checked = sp.canLogin !== false;
  if (document.getElementById("spSum")) document.getElementById("spSum").checked = sp.canViewSummaries !== false;
  if (document.getElementById("spLec")) document.getElementById("spLec").checked = sp.canViewLectures !== false;
  if (document.getElementById("spQuiz")) document.getElementById("spQuiz").checked = sp.canTakeQuizzes !== false;
  if (document.getElementById("spCert")) document.getElementById("spCert").checked = sp.canViewCertificates !== false;

  if (document.getElementById("tpPortal")) document.getElementById("tpPortal").checked = tp.canAccessTeacherPortal !== false;
  if (document.getElementById("tpRecord")) document.getElementById("tpRecord").checked = tp.canRecordGrades !== false;
  if (document.getElementById("tpView")) document.getElementById("tpView").checked = tp.canViewGrades !== false;

  if (document.getElementById("admStudentPass")) document.getElementById("admStudentPass").value = s.studentPass || "";
  if (document.getElementById("admTeacherPass")) document.getElementById("admTeacherPass").value = s.teacherPass || "";
  if (document.getElementById("admFail")) document.getElementById("admFail").value = s.failPct ?? 60;
  if (document.getElementById("admPass")) document.getElementById("admPass").value = s.passPct ?? 60;
  if (document.getElementById("admCert")) document.getElementById("admCert").value = s.certPct ?? 90;
  if (document.getElementById("admTitle")) document.getElementById("admTitle").value = s.siteTitle || "";
  if (document.getElementById("admAnn")) document.getElementById("admAnn").value = s.announcement || "";
  if (document.getElementById("admPCol")) document.getElementById("admPCol").value = s.primaryColor || "#0f4c81";
  if (document.getElementById("admSCol")) document.getElementById("admSCol").value = s.secondaryColor || "#0f766e";
  if (document.getElementById("admBg")) document.getElementById("admBg").value = s.bgUrl || "";
  if (document.getElementById("admLogoR")) document.getElementById("admLogoR").value = s.logoRightUrl || "";
  if (document.getElementById("admLogoL")) document.getElementById("admLogoL").value = s.logoLeftUrl || "";
}

function renderAdminConsole() {
  if (adminBuiltOnce || isAdminBusy || !dom.adminWorkspace) return;
  adminBuiltOnce = true;

  const s = db.settings;
  const sp = s.studentPerms || {};
  const tp = s.teacherPerms || {};

  dom.adminWorkspace.innerHTML = `
    <div class="panel">
      <h2>لوحة تحكم المدير وصلاحيات المدرس والطالب</h2>
      <div id="admLiveEntry" class="content-area">${
        s.lastStudentEntry ? `آخر دخول طالب: ${s.lastStudentEntry.name}` : "لا يوجد دخول مسجل"
      }</div>

      <label class="check-row"><input id="admStudentMoodleClosed" type="checkbox" ${s.studentMoodleClosed ? "checked" : ""} /><span>إغلاق / فتح المودل على الطالب فقط (دون إغلاق المنصة أو المدرس أو المدير)</span></label>
      <label for="admStudentMoodleText">رسالة إغلاق المودل للطالب</label>
      <input id="admStudentMoodleText" type="text" value="${s.studentMoodleText || ""}" />

      <label class="check-row"><input id="admSeq" type="checkbox" ${s.sequentialLock ? "checked" : ""} /><span>قفل الانتقال للفصل التالي إلا بعد إنجاز الفصل السابق</span></label>

      <h4>صلاحيات الطالب (بيد المدير)</h4>
      <label class="check-row"><input id="spLogin" type="checkbox" ${sp.canLogin !== false ? "checked" : ""} /><span>السماح بدخول الطالب</span></label>
      <label class="check-row"><input id="spSum" type="checkbox" ${sp.canViewSummaries !== false ? "checked" : ""} /><span>إتاحة الملخصات</span></label>
      <label class="check-row"><input id="spLec" type="checkbox" ${sp.canViewLectures !== false ? "checked" : ""} /><span>إتاحة المحاضرات</span></label>
      <label class="check-row"><input id="spQuiz" type="checkbox" ${sp.canTakeQuizzes !== false ? "checked" : ""} /><span>إتاحة الاختبارات</span></label>
      <label class="check-row"><input id="spCert" type="checkbox" ${sp.canViewCertificates !== false ? "checked" : ""} /><span>إتاحة الشهادات</span></label>

      <h4>صلاحيات المدرس (بيد المدير)</h4>
      <label class="check-row"><input id="tpPortal" type="checkbox" ${tp.canAccessTeacherPortal !== false ? "checked" : ""} /><span>السماح بدخول المدرس</span></label>
      <label class="check-row"><input id="tpRecord" type="checkbox" ${tp.canRecordGrades !== false ? "checked" : ""} /><span>السماح للمدرس برصد الدرجات</span></label>
      <label class="check-row"><input id="tpView" type="checkbox" ${tp.canViewGrades !== false ? "checked" : ""} /><span>السماح للمدرس بعرض النتائج</span></label>

      <div class="grid-2">
        <div>
          <label for="admStudentPass">كلمة مرور الطلاب</label>
          <input id="admStudentPass" type="text" value="${s.studentPass || ""}" />
        </div>
        <div>
          <label for="admTeacherPass">كلمة مرور المدرس</label>
          <input id="admTeacherPass" type="text" value="${s.teacherPass || ""}" />
        </div>
      </div>

      <div class="grid-3">
        <div><label for="admFail">نسبة الرسوب (%)</label><input id="admFail" type="number" min="0" max="100" value="${s.failPct ?? 60}" /></div>
        <div><label for="admPass">نسبة النجاح (%)</label><input id="admPass" type="number" min="0" max="100" value="${s.passPct ?? 60}" /></div>
        <div><label for="admCert">علامة الشهادة (%)</label><input id="admCert" type="number" min="0" max="100" value="${s.certPct ?? 90}" /></div>
      </div>

      <h4>مظهر البوابة والشعارات</h4>
      <label for="admTitle">اسم المنصة</label>
      <input id="admTitle" type="text" value="${s.siteTitle || ""}" />
      <label for="admAnn">الإعلان</label>
      <input id="admAnn" type="text" value="${s.announcement || ""}" />

      <div class="grid-2">
        <div><label for="admPCol">اللون الرئيسي</label><input id="admPCol" type="color" value="${s.primaryColor || "#0f4c81"}" /></div>
        <div><label for="admSCol">اللون الثانوي</label><input id="admSCol" type="color" value="${s.secondaryColor || "#0f766e"}" /></div>
      </div>

      <label for="admBg">رابط صورة الخلفية</label>
      <input id="admBg" type="text" value="${s.bgUrl || ""}" />
      <label for="admLogoR">رابط الشعار الأيمن</label>
      <input id="admLogoR" type="text" value="${s.logoRightUrl || ""}" />
      <label for="admLogoL">رابط الشعار الأيسر</label>
      <input id="admLogoL" type="text" value="${s.logoLeftUrl || ""}" />

      <div class="row-head" style="margin-top: 14px;">
        <button id="admSaveMainBtn" class="btn btn-primary" type="button">حفظ إعدادات وصلاحيات المدير</button>
        <button id="admResetDefaultsBtn" class="btn btn-dark" type="button">إعادة ضبط الإعدادات والألوان الرئيسية</button>
      </div>
      <div id="admMsg" class="msg-ok hidden"></div>
    </div>

    <div class="panel">
      <h3>إعدادات الفصل والمحاضرة والاختبار اليدوي والطرد والدرجات</h3>
      <label for="admChSel">اختر الفصل</label>
      <select id="admChSel" class="select full-select">
        ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}">الفصل ${n}</option>`).join("")}
      </select>

      <label for="admOpen">وقت فتح الاختبار</label>
      <input id="admOpen" type="datetime-local" />
      <label for="admClose">وقت إغلاق الاختبار</label>
      <input id="admClose" type="datetime-local" />
      <label for="admDur">المدة (بالدقائق)</label>
      <input id="admDur" type="number" min="1" max="300" value="20" />

      <label class="check-row"><input id="admOnce" type="checkbox" /><span>فتح الاختبار لمرة واحدة فقط</span></label>
      <label class="check-row"><input id="admShowSc" type="checkbox" /><span>إظهار النتيجة للطالب</span></label>
      <label class="check-row"><input id="admShowCo" type="checkbox" /><span>إظهار التصحيح للطالب</span></label>

      <label for="admLecTitle">عنوان المحاضرة</label>
      <input id="admLecTitle" type="text" />
      <label for="admLecLink">رابط المحاضرة</label>
      <input id="admLecLink" type="text" />
      <label for="admLecBody">شرح المحاضرة</label>
      <input id="admLecBody" type="text" />

      <button id="admToggleLecBtn" class="btn btn-dark full" type="button">إخفاء / إظهار المحاضرة لدى الطلاب</button>
      <button id="admSaveChBtn" class="btn btn-primary full" type="button">حفظ إعدادات الفصل</button>

      <h4>إضافة اختبار يدوي</h4>
      <label for="mQuizTitle">عنوان الاختبار اليدوي</label>
      <input id="mQuizTitle" type="text" />
      <label for="mQuizDur">مدة الاختبار اليدوي (دقائق)</label>
      <input id="mQuizDur" type="number" min="1" max="300" value="15" />
      <label for="mQText">نص السؤال</label>
      <input id="mQText" type="text" />
      <label for="mQType">نوع السؤال</label>
      <select id="mQType" class="select full-select">
        <option value="tf">صح وخطأ</option>
        <option value="mcq">اختيار من متعدد</option>
      </select>
      <div id="mTfBox">
        <label for="mTfAns">الإجابة الصحيحة</label>
        <select id="mTfAns" class="select full-select">
          <option value="true">صح</option>
          <option value="false">خطأ</option>
        </select>
      </div>
      <div id="mMcqBox" class="hidden">
        <label for="mMcqOpts">الخيارات مفصولة بـ |</label>
        <input id="mMcqOpts" type="text" />
        <label for="mMcqIdx">رقم الخيار الصحيح (يبدأ من 1)</label>
        <input id="mMcqIdx" type="number" min="1" value="1" />
      </div>
      <button id="mAddQBtn" class="btn btn-dark full" type="button">إضافة سؤال</button>
      <div id="mDraftList" class="content-area"></div>
      <button id="mSaveQuizBtn" class="btn btn-primary full" type="button">حفظ الاختبار اليدوي</button>

      <h4>إدارة الطلاب وتعديل الدرجات ومحو السجل</h4>
      <label for="admTargetStudent">اختر الطالب</label>
      <select id="admTargetStudent" class="select full-select">
        ${[...new Set(db.results.map((r) => r.studentName).filter(Boolean))]
          .map((nm) => `<option value="${nm}">${nm}</option>`)
          .join("")}
      </select>
      <label for="admNewPct">الدرجة الجديدة لآخر نتيجة للطالب (%)</label>
      <input id="admNewPct" type="number" min="0" max="100" />
      <div class="row-head">
        <button id="admEditPctBtn" class="btn btn-primary" type="button">تعديل الدرجة</button>
        <button id="admKickBtn" class="btn btn-danger" type="button">طرد الطالب</button>
        <button id="admWipeBtn" class="btn btn-dark" type="button">محو سجل الدرجات</button>
      </div>
    </div>
  `;

  dom.adminWorkspace.addEventListener("focusin", () => {
    isAdminBusy = true;
  });
  dom.adminWorkspace.addEventListener("focusout", (e) => {
    if (!dom.adminWorkspace.contains(e.relatedTarget)) {
      isAdminBusy = false;
    }
  });

  const loadCh = () => {
    const chId = Number(document.getElementById("admChSel").value || 1);
    const c = db.settings.chapters[chId] || defaultChaptersCfg()[chId];
    document.getElementById("admOpen").value = c.openAt || "";
    document.getElementById("admClose").value = c.closeAt || "";
    document.getElementById("admDur").value = c.durationMinutes || 20;
    document.getElementById("admOnce").checked = Boolean(c.singleAttempt);
    document.getElementById("admShowSc").checked = c.showScore !== false;
    document.getElementById("admShowCo").checked = c.showCorrection !== false;
    document.getElementById("admLecTitle").value = c.lectureTitle || "";
    document.getElementById("admLecLink").value = c.lectureLink || "";
    document.getElementById("admLecBody").value = c.lectureBody || "";
  };

  loadCh();
  document.getElementById("admChSel").onchange = loadCh;

  const notify = (txt) => {
    const msgEl = document.getElementById("admMsg");
    if (!msgEl) return;
    msgEl.textContent = txt;
    msgEl.classList.remove("hidden");
  };

  document.getElementById("admSaveMainBtn").onclick = async () => {
    db.settings.studentMoodleClosed = document.getElementById("admStudentMoodleClosed").checked;
    db.settings.studentMoodleText =
      document.getElementById("admStudentMoodleText").value.trim() || DEFAULT_DB.settings.studentMoodleText;
    db.settings.sequentialLock = document.getElementById("admSeq").checked;
    db.settings.studentPerms = {
      canLogin: document.getElementById("spLogin").checked,
      canViewSummaries: document.getElementById("spSum").checked,
      canViewLectures: document.getElementById("spLec").checked,
      canTakeQuizzes: document.getElementById("spQuiz").checked,
      canViewCertificates: document.getElementById("spCert").checked
    };
    db.settings.teacherPerms = {
      canAccessTeacherPortal: document.getElementById("tpPortal").checked,
      canRecordGrades: document.getElementById("tpRecord").checked,
      canViewGrades: document.getElementById("tpView").checked
    };
    db.settings.studentPass = document.getElementById("admStudentPass").value;
    db.settings.teacherPass = document.getElementById("admTeacherPass").value;
    db.settings.failPct = Number(document.getElementById("admFail").value);
    db.settings.passPct = Number(document.getElementById("admPass").value);
    db.settings.certPct = Number(document.getElementById("admCert").value);
    db.settings.siteTitle = document.getElementById("admTitle").value.trim() || DEFAULT_DB.settings.siteTitle;
    db.settings.announcement = document.getElementById("admAnn").value.trim() || DEFAULT_DB.settings.announcement;
    db.settings.primaryColor = document.getElementById("admPCol").value;
    db.settings.secondaryColor = document.getElementById("admSCol").value;
    db.settings.bgUrl = document.getElementById("admBg").value.trim();
    db.settings.logoRightUrl = document.getElementById("admLogoR").value.trim();
    db.settings.logoLeftUrl = document.getElementById("admLogoL").value.trim();

    await pushSettings();
    applyTheme();
    notify("تم الحفظ");
  };

  document.getElementById("admResetDefaultsBtn").onclick = async () => {
    const keepChapters = db.settings.chapters || defaultChaptersCfg();
    const keepManual = db.settings.manualQuizzes || [];
    const keepKicked = db.settings.kickedStudents || [];
    const keepEntry = db.settings.lastStudentEntry || null;

    db.settings = {
      ...JSON.parse(JSON.stringify(DEFAULT_DB.settings)),
      chapters: keepChapters,
      manualQuizzes: keepManual,
      kickedStudents: keepKicked,
      lastStudentEntry: keepEntry
    };

    syncAdminFormFields();
    loadCh();
    await pushSettings();
    applyTheme();
    notify("تمت إعادة ضبط الإعدادات والألوان الرئيسية بنجاح");
  };

  document.getElementById("admToggleLecBtn").onclick = async () => {
    const chId = Number(document.getElementById("admChSel").value || 1);
    const c = db.settings.chapters[chId] || defaultChaptersCfg()[chId];
    c.lectureVisible = !c.lectureVisible;
    db.settings.chapters[chId] = c;
    await pushSettings();
    notify(c.lectureVisible ? "المحاضرة ظاهرة للطلاب" : "المحاضرة مخفية لدى الطلاب");
  };

  document.getElementById("admSaveChBtn").onclick = async () => {
    const chId = Number(document.getElementById("admChSel").value || 1);
    const prev = db.settings.chapters[chId] || defaultChaptersCfg()[chId];
    db.settings.chapters[chId] = {
      ...prev,
      openAt: document.getElementById("admOpen").value,
      closeAt: document.getElementById("admClose").value,
      durationMinutes: Number(document.getElementById("admDur").value) || 20,
      singleAttempt: document.getElementById("admOnce").checked,
      showScore: document.getElementById("admShowSc").checked,
      showCorrection: document.getElementById("admShowCo").checked,
      lectureTitle: document.getElementById("admLecTitle").value.trim(),
      lectureLink: document.getElementById("admLecLink").value.trim(),
      lectureBody: document.getElementById("admLecBody").value.trim()
    };
    await pushSettings();
    notify("تم حفظ إعدادات الفصل");
  };

  document.getElementById("mQType").onchange = () => {
    const isMcq = document.getElementById("mQType").value === "mcq";
    document.getElementById("mTfBox").classList.toggle("hidden", isMcq);
    document.getElementById("mMcqBox").classList.toggle("hidden", !isMcq);
  };

  document.getElementById("mAddQBtn").onclick = () => {
    const qText = document.getElementById("mQText").value.trim();
    if (!qText) return;
    if (document.getElementById("mQType").value === "tf") {
      draftQs.push({ type: "tf", q: qText, answer: document.getElementById("mTfAns").value === "true" });
    } else {
      const opts = document.getElementById("mMcqOpts").value.split("|").map((x) => x.trim()).filter(Boolean);
      const ans = Math.max(0, Number(document.getElementById("mMcqIdx").value || 1) - 1);
      if (opts.length < 2) return;
      draftQs.push({ type: "mcq", q: qText, options: opts, answer: Math.min(ans, opts.length - 1) });
    }
    document.getElementById("mQText").value = "";
    document.getElementById("mMcqOpts").value = "";
    document.getElementById("mDraftList").innerHTML = draftQs.map((x, i) => `<div>${i + 1}. ${x.q}</div>`).join("");
  };

  document.getElementById("mSaveQuizBtn").onclick = async () => {
    const title = document.getElementById("mQuizTitle").value.trim();
    if (!title || !draftQs.length) return;
    db.settings.manualQuizzes.push({
      title,
      durationMinutes: Number(document.getElementById("mQuizDur").value) || 15,
      questions: [...draftQs]
    });
    draftQs = [];
    document.getElementById("mQuizTitle").value = "";
    document.getElementById("mDraftList").innerHTML = "";
    await pushSettings();
    notify("تم حفظ الاختبار اليدوي");
  };

  document.getElementById("admEditPctBtn").onclick = async () => {
    const stName = document.getElementById("admTargetStudent").value;
    const pct = Math.max(0, Math.min(100, Number(document.getElementById("admNewPct").value)));
    const idx = db.results.findIndex((r) => r.studentName === stName);
    if (idx === -1 || Number.isNaN(pct)) return;
    db.results[idx].pct = pct;
    db.results[idx].rating = rateScore(pct);
    db.results[idx].hasCert =
      (db.settings.studentPerms && db.settings.studentPerms.canViewCertificates !== false) &&
      pct >= Number(db.settings.certPct ?? 90);
    await pushResults();
    notify("تم تعديل الدرجة");
  };

  document.getElementById("admKickBtn").onclick = async () => {
    const stName = document.getElementById("admTargetStudent").value;
    if (!stName) return;
    if (!db.settings.kickedStudents.includes(stName)) db.settings.kickedStudents.push(stName);
    await pushSettings();
    notify(`تم طرد ${stName}`);
  };

  document.getElementById("admWipeBtn").onclick = async () => {
    db.results = [];
    await pushResults();
    notify("تم محو سجل الدرجات");
  };
}

function renderAll() {
  applyTheme();

  if (db.session && db.session.role === "student" && db.settings.kickedStudents.includes(db.session.name)) {
    db.session = null;
    saveLocal();
    if (dom.gateError) {
      dom.gateError.textContent = "تم استبعاد الحساب.";
      dom.gateError.classList.remove("hidden");
    }
  }

  if (dom.maintenanceBox) dom.maintenanceBox.classList.add("hidden");
  if (dom.portalGateSection) dom.portalGateSection.classList.add("hidden");
  if (dom.studentWorkspace) dom.studentWorkspace.classList.add("hidden");
  if (dom.teacherWorkspace) dom.teacherWorkspace.classList.add("hidden");
  if (dom.adminWorkspace) dom.adminWorkspace.classList.add("hidden");
  if (dom.logoutBtn) dom.logoutBtn.classList.add("hidden");

  if (!db.session) {
    adminBuiltOnce = false;
    if (dom.portalGateSection) dom.portalGateSection.classList.remove("hidden");
    return;
  }

  if (dom.logoutBtn) dom.logoutBtn.classList.remove("hidden");

  const api = {
    settings: db.settings,
    results: db.results,
    session: db.session,
    activeTab: activeStudentTab,
    onTabChange: (tabId) => {
      activeStudentTab = tabId;
    },
    rateScore,
    canAccessChapter,
    hasTakenQuiz,
    recordResult
  };

  if (db.session.role === "admin") {
    if (dom.adminWorkspace) dom.adminWorkspace.classList.remove("hidden");
    renderAdminConsole();
  } else if (db.session.role === "teacher") {
    adminBuiltOnce = false;
    if (dom.teacherWorkspace) {
      dom.teacherWorkspace.classList.remove("hidden");
      if (window.TeacherModule && typeof window.TeacherModule.render === "function") {
        window.TeacherModule.render(dom.teacherWorkspace, api);
      }
    }
  } else {
    adminBuiltOnce = false;
    if (dom.studentWorkspace) {
      dom.studentWorkspace.classList.remove("hidden");
      if (window.StudentModule && typeof window.StudentModule.render === "function") {
        window.StudentModule.render(dom.studentWorkspace, api);
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[id]").forEach((node) => {
    dom[node.id] = node;
  });

  loadLocal();

  if (dom.chooseAdminBtn) dom.chooseAdminBtn.onclick = () => switchGateRole("admin");
  if (dom.chooseTeacherBtn) dom.chooseTeacherBtn.onclick = () => switchGateRole("teacher");
  if (dom.chooseStudentBtn) dom.chooseStudentBtn.onclick = () => switchGateRole("student");

  if (dom.studentLoginForm) {
    dom.studentLoginForm.onsubmit = async (e) => {
      e.preventDefault();
      if (db.settings.studentPerms && db.settings.studentPerms.canLogin === false) {
        if (dom.gateError) {
          dom.gateError.textContent = "دخول الطلاب متوقف حالياً.";
          dom.gateError.classList.remove("hidden");
        }
        return;
      }
      const name = dom.studentQuadName ? dom.studentQuadName.value.trim() : "";
      if (db.settings.kickedStudents.includes(name)) {
        if (dom.gateError) {
          dom.gateError.textContent = "تم استبعاد الحساب.";
          dom.gateError.classList.remove("hidden");
        }
        return;
      }
      if (dom.studentPassword && dom.studentPassword.value !== String(db.settings.studentPass)) {
        if (dom.gateError) {
          dom.gateError.textContent = "بيانات الدخول غير صحيحة.";
          dom.gateError.classList.remove("hidden");
        }
        return;
      }
      activeStudentTab = "sSummaries";
      const stamp = `${Date.now()}_${Math.random()}`;
      db.session = {
        role: "student",
        name,
        uniId: dom.studentUniId ? dom.studentUniId.value.trim() : ""
      };
      db.settings.lastStudentEntry = { name, stamp };
      seenStamp = stamp;
      await pushSettings();
      renderAll();
    };
  }

  if (dom.teacherLoginForm) {
    dom.teacherLoginForm.onsubmit = (e) => {
      e.preventDefault();
      if (db.settings.teacherPerms && db.settings.teacherPerms.canAccessTeacherPortal === false) {
        if (dom.gateError) {
          dom.gateError.textContent = "دخول المدرس متوقف حالياً.";
          dom.gateError.classList.remove("hidden");
        }
        return;
      }
      if (dom.teacherPassword && dom.teacherPassword.value !== String(db.settings.teacherPass)) {
        if (dom.gateError) {
          dom.gateError.textContent = "بيانات الدخول غير صحيحة.";
          dom.gateError.classList.remove("hidden");
        }
        return;
      }
      db.session = {
        role: "teacher",
        name: (dom.teacherNameInput && dom.teacherNameInput.value.trim()) || "المدرس"
      };
      saveLocal();
      renderAll();
    };
  }

  if (dom.adminLoginForm) {
    dom.adminLoginForm.onsubmit = (e) => {
      e.preventDefault();
      if (dom.adminPassword && dom.adminPassword.value !== ADMIN_PASSCODE) {
        if (dom.gateError) {
          dom.gateError.textContent = "بيانات الدخول غير صحيحة.";
          dom.gateError.classList.remove("hidden");
        }
        return;
      }
      adminBuiltOnce = false;
      db.session = { role: "admin", name: "المدير" };
      saveLocal();
      renderAll();
    };
  }

  if (dom.logoutBtn) {
    dom.logoutBtn.onclick = () => {
      if (window.QuizEngine && typeof window.QuizEngine.stopTimer === "function") {
        window.QuizEngine.stopTimer(document.getElementById("stTimer"));
      }
      if (window.QuizEngine && typeof window.QuizEngine.setStarted === "function") {
        window.QuizEngine.setStarted(false);
      }
      adminBuiltOnce = false;
      activeStudentTab = "sSummaries";
      db.session = null;
      saveLocal();
      renderAll();
    };
  }

  renderAll();
  pullCloud();
  setInterval(pullCloud, 5000);
});
