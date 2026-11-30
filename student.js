window.StudentModule = (function () {
  const CHAPTER_SUMMARIES = {
    1: {
      title: "الفصل الأول: مفاهيم وقضايا أساسية في التربية الخاصة",
      points: [
        { title: "مفهوم التربية الخاصة", desc: "برامج وخدمات تربوية وتأهيلية متخصصة لتنمية قدرات ذوي الاحتياجات الخاصة." },
        { title: "الفئات والمصطلحات", desc: "يشمل ذوي الإعاقة والموهوبين والمتفوقين؛ مع التمييز بين الضعف وضعف القدرة والإعاقة والحالات الخاصة." },
        { title: "واقع غزة وأهداف واستراتيجيات الرعاية", desc: "الشمول، اللامركزية، سهولة الوصول، الدمج (الوظيفي، المكاني، الاجتماعي)، والتنظيم الهرمي للبرامج." }
      ]
    },
    2: {
      title: "الفصل الثاني: الطفل الموهوب — قدرات عقلية تنميها الرعاية",
      points: [
        { title: "مفهوم ومبررات الرعاية", desc: "قصور المناهج الجماعية وحق الموهوب في تعليم مناسب واستثمار طاقاته." },
        { title: "الخصائص والاكتشاف", desc: "الذكاء والابتكار وحب الاستطلاع واكتشافها بالمقاييس والملاحظة والترشيح." },
        { title: "أساليب الرعاية ومعلم الموهوبين", desc: "التسريع الأكاديمي والإثراء التربوي والإرشاد وخصائص المعلم الداعم." }
      ]
    },
    3: {
      title: "الفصل الثالث: الإعاقة في ضوء القرآن والسنة",
      points: [
        { title: "التكريم الإلهي ورفض السخرية", desc: "صون الكرامة الإنسانية والنهي عن التنابز والسخرية." },
        { title: "الهدي النبوي ونماذج العباقرة", desc: "تمكين ذوي الإعاقة ونماذج بارزة من الصحابة والعلماء والقادة رغم الإعاقة." },
        { title: "الحقوق والمسؤوليات", desc: "واجب الأسرة والمجتمع والدولة في التعليم والرعاية والدمج." }
      ]
    },
    4: {
      title: "الفصل الرابع: الإعاقة العقلية",
      points: [
        { title: "المفهوم والتصنيف التربوي", desc: "قصور في الأداء العقلي والسلوك التكيفي خلال مراحل النمو، وتصنيفها تربوياً." },
        { title: "الأسباب والخصائص", desc: "الأسباب الوراثية والبيئية والخصائص النمائية والسلوكية." },
        { title: "طرق التدريس ومراكز غزة", desc: "التدرج والمحسوسات والتعزيز واللعب والقصص والتمثيل والتوجيه ودور المعلم والمراكز." }
      ]
    },
    5: {
      title: "الفصل الخامس: الإعاقة السمعية",
      points: [
        { title: "تركيب الأذن والمفهوم", desc: "الأذن الخارجية والوسطى والداخلية ومفهوم الصمم وضعف السمع." },
        { title: "الأسباب والتشخيص والتدخل المبكر", desc: "العوامل الوراثية والبيئية والتشخيص وأهمية التدخل المبكر." },
        { title: "مهارات التواصل وطرق التدريس", desc: "لغة الإشارة، قراءة الشفاه، التدريب السمعي، التواصل الكلي، وأساليب التدريس." }
      ]
    },
    6: {
      title: "الفصل السادس: الإعاقة البصرية",
      points: [
        { title: "التصنيف وأشكال ضعف البصر", desc: "المكفوفون والمبصرون جزئياً وحالات ضعف البصر." },
        { title: "التشخيص والأسباب", desc: "الفحص الطبي ولوحة سنلن ومؤشرات الملاحظة." },
        { title: "البرامج والتنقل والتعامل السليم", desc: "برايل، الخط المكبر، مهارات التوجه والحركة، وأساليب التعامل السليم." }
      ]
    },
    7: {
      title: "الفصل السابع: الإعاقة الجسمية (الحركية) والصحية",
      points: [
        { title: "الفئات والتصنيف", desc: "الشلل الدماغي، شلل الأطفال، بتر الأطراف، والأمراض المزمنة." },
        { title: "الآثار والتشخيص وكفايات المعلم", desc: "الآثار النفسية والاجتماعية والتعليمية والتشخيص متعدد التخصصات." },
        { title: "التأهيل وتكييف البيئة", desc: "التأهيل الطبي والمهني والاجتماعي وتهيئة البيئة المدرسية والمنزلية." }
      ]
    },
    8: {
      title: "الفصل الثامن: صعوبات التعلم",
      points: [
        { title: "المفهوم وتباين القدرة عن التحصيل", desc: "الفرق بين صعوبات التعلم وبطء التعلم والتأخر الدراسي." },
        { title: "الصعوبات النمائية والأكاديمية", desc: "الانتباه والذاكرة والإدراك وعسر القراءة والكتابة والحساب." },
        { title: "البرامج العلاجية وإرشادات الأسرة", desc: "البرنامج التعليمي الفردي والتدرج والوسائل متعددة الحواس وتعاون الأسرة." }
      ]
    }
  };

  function render(hostEl, ctx) {
    const perms = ctx.settings.studentPerms || {};
    const sections = Object.values(CHAPTER_SUMMARIES);
    const opts = sections.map((s, idx) => `<option value="${idx + 1}">${s.title}</option>`).join("");
    const currentTab = ctx.activeTab || "sSummaries";

    hostEl.innerHTML = `
      <div class="panel">
        <div class="row-head">
          <div>
            <h2>${ctx.session.name}</h2>
            <p class="muted">${ctx.session.uniId ? `الرقم الجامعي: ${ctx.session.uniId}` : ""}</p>
          </div>
          <div class="nav-row">
            <button class="btn ${currentTab === "sSummaries" ? "btn-primary" : "btn-role-light"} s-tab" data-s="sSummaries" type="button">الملخصات</button>
            <button class="btn ${currentTab === "sLectures" ? "btn-primary" : "btn-role-light"} s-tab" data-s="sLectures" type="button">المحاضرات</button>
            <button class="btn ${currentTab === "sQuizzes" ? "btn-primary" : "btn-role-light"} s-tab" data-s="sQuizzes" type="button">الاختبارات</button>
            <button class="btn ${currentTab === "sCerts" ? "btn-primary" : "btn-role-light"} s-tab" data-s="sCerts" type="button">الشهادات</button>
          </div>
        </div>
      </div>

      <div id="sSummaries" class="panel s-box ${currentTab === "sSummaries" ? "" : "hidden"}">
        <div class="row-head">
          <h3>ملخصات الفصول المفصلة</h3>
          <select id="stSummarySelect" class="select">${opts}</select>
        </div>
        <div id="stSummaryBody" class="content-area"></div>
      </div>

      <div id="sLectures" class="panel s-box ${currentTab === "sLectures" ? "" : "hidden"}">
        <div class="row-head">
          <h3>محاضرات الفصول</h3>
          <select id="stLectureSelect" class="select">${opts}</select>
        </div>
        <div id="stLectureBody" class="content-area"></div>
      </div>

      <div id="sQuizzes" class="panel s-box ${currentTab === "sQuizzes" ? "" : "hidden"}">
        <div class="row-head">
          <h3>الاختبارات</h3>
          <div class="quiz-toolbar">
            <select id="stQuizMode" class="select">
              <option value="chapter">اختبار فصل</option>
              <option value="manual">اختبار يدوي</option>
            </select>
            <select id="stQuizChapter" class="select">${opts}</select>
            <select id="stManualQuiz" class="select hidden"></select>
            <span id="stTimer" class="countdown hidden"></span>
          </div>
        </div>

        <div id="stSectionPicker" class="content-area">
          <label for="stSectionSelect">اختر الشعبة قبل بدء الاختبار</label>
          <select id="stSectionSelect" class="select full-select">
            <option value="شعبة 1">شعبة 1</option>
            <option value="شعبة 2">شعبة 2</option>
            <option value="شعبة 3">شعبة 3</option>
          </select>
          <button id="stStartQuizBtn" class="btn btn-teal full" type="button">بدء الاختبار</button>
        </div>

        <div id="stQuizNotice" class="msg-error hidden"></div>
        <form id="stQuizForm"></form>
        <div id="stQuizScore" class="msg-ok hidden"></div>
        <div id="stQuizCorr" class="content-area hidden"></div>
      </div>

      <div id="sCerts" class="panel s-box ${currentTab === "sCerts" ? "" : "hidden"}">
        <h3>الشهادات</h3>
        <div id="stCertsCards" class="certs-list"></div>
        <div id="stCertSheet" class="hidden"></div>
      </div>
    `;

    const drawSummary = () => {
      if (perms.canViewSummaries === false) {
        document.getElementById("stSummaryBody").innerHTML = `<div class="msg-error">تم إيقاف هذه الصلاحية من المدير.</div>`;
        return;
      }
      const id = Number(document.getElementById("stSummarySelect").value || 1);
      if (!ctx.canAccessChapter(id)) {
        document.getElementById("stSummaryBody").innerHTML = `<div class="msg-error">يجب إنجاز الفصل السابق أولاً.</div>`;
        return;
      }
      const item = CHAPTER_SUMMARIES[id];
      document.getElementById("stSummaryBody").innerHTML =
        `<h4>${item.title}</h4>` +
        item.points.map((p) => `<div class="lesson-item"><strong>${p.title}</strong><p>${p.desc}</p></div>`).join("");
    };

    const drawLecture = () => {
      if (perms.canViewLectures === false) {
        document.getElementById("stLectureBody").innerHTML = `<div class="msg-error">تم إيقاف هذه الصلاحية من المدير.</div>`;
        return;
      }
      const id = Number(document.getElementById("stLectureSelect").value || 1);
      if (!ctx.canAccessChapter(id)) {
        document.getElementById("stLectureBody").innerHTML = `<div class="msg-error">يجب إنجاز الفصل السابق أولاً.</div>`;
        return;
      }
      const cfg = (ctx.settings.chapters && ctx.settings.chapters[id]) || {};
      if (!cfg.lectureVisible) {
        document.getElementById("stLectureBody").innerHTML = `<div class="msg-error">المحاضرة مخفية حالياً.</div>`;
        return;
      }
      document.getElementById("stLectureBody").innerHTML = `
        <h4>${cfg.lectureTitle || CHAPTER_SUMMARIES[id].title}</h4>
        <p>${cfg.lectureBody || ""}</p>
        ${cfg.lectureLink ? `<p><a href="${cfg.lectureLink}" target="_blank" rel="noopener noreferrer">فتح المحاضرة</a></p>` : ""}
      `;
    };

    const manuals = ctx.settings.manualQuizzes || [];
    const manualSel = document.getElementById("stManualQuiz");
    manualSel.innerHTML = manuals.length
      ? manuals.map((m, i) => `<option value="${i}">${m.title}</option>`).join("")
      : `<option value="">لا يوجد</option>`;

    const getPayload = () => {
      if (document.getElementById("stQuizMode").value === "manual") {
        const m = manuals[Number(manualSel.value)];
        if (!m) return null;
        return {
          quizKey: `manual_${manualSel.value}`, chapterId: 0, title: m.title, questions: m.questions \vert{}\vert{} [], durationMinutes: m.durationMinutes \vert{}\vert{} 15, singleAttempt: true, showScore: true, showCorrection: true, checkSeq: false }; } const chId = Number(document.getElementById("stQuizChapter").value \vert{}\vert{} 1); const cfg = (ctx.settings.chapters && ctx.settings.chapters[chId]) \vert{}\vert{} {}; return { quizKey: `chapter_${chId}`,
        chapterId: chId,
        title: CHAPTER_SUMMARIES[chId].title,
        questions: window.QuizEngine.CHAPTER_QUIZZES[chId] || [],
        durationMinutes: cfg.durationMinutes || 20,
        openAt: cfg.openAt || "",
        closeAt: cfg.closeAt || "",
        singleAttempt: Boolean(cfg.singleAttempt),
        showScore: cfg.showScore !== false,
        showCorrection: cfg.showCorrection !== false,
        checkSeq: true
      };
    };

    const refreshLobby = () => {
      window.QuizEngine.stopTimer(document.getElementById("stTimer"));
      window.QuizEngine.setStarted(false);
      const notice = document.getElementById("stQuizNotice");
      const picker = document.getElementById("stSectionPicker");
      const form = document.getElementById("stQuizForm");
      notice.classList.add("hidden");
      picker.classList.add("hidden");
      form.innerHTML = "";
      document.getElementById("stQuizScore").classList.add("hidden");
      document.getElementById("stQuizCorr").classList.add("hidden");

      const isManual = document.getElementById("stQuizMode").value === "manual";
      document.getElementById("stQuizChapter").classList.toggle("hidden", isManual);
      manualSel.classList.toggle("hidden", !isManual);

      if (perms.canTakeQuizzes === false) {
        notice.textContent = "تم إيقاف الاختبارات من المدير.";
        notice.classList.remove("hidden");
        return;
      }

      const payload = getPayload();
      if (!payload) {
        notice.textContent = "لا يوجد اختبار متاح.";
        notice.classList.remove("hidden");
        return;
      }

      if (payload.checkSeq && !ctx.canAccessChapter(payload.chapterId)) {
        notice.textContent = "يجب إنجاز الفصل السابق أولاً.";
        notice.classList.remove("hidden");
        return;
      }

      const now = Date.now();
      if (payload.openAt && now < new Date(payload.openAt).getTime()) {
        notice.textContent = "الاختبار لم يفتح بعد.";
        notice.classList.remove("hidden");
        return;
      }
      if (payload.closeAt && now > new Date(payload.closeAt).getTime()) {
        notice.textContent = "انتهى وقت الاختبار.";
        notice.classList.remove("hidden");
        return;
      }
      if (payload.singleAttempt && ctx.hasTakenQuiz(payload.quizKey)) {
        notice.textContent = "تم أداء هذا الاختبار مسبقاً.";
        notice.classList.remove("hidden");
        return;
      }

      picker.classList.remove("hidden");
    };

    const submitCurrentQuiz = async (payload) => {
      window.QuizEngine.stopTimer(document.getElementById("stTimer"));
      window.QuizEngine.setStarted(false);
      const form = document.getElementById("stQuizForm");
      const { pct, details } = window.QuizEngine.gradeQuestions(payload.questions, form);
      const rating = ctx.rateScore(pct);
      const sectionName = document.getElementById("stSectionSelect").value;

      await ctx.recordResult({
        studentName: ctx.session.name,
        uniId: ctx.session.uniId || "",
        sectionName,
        quizKey: payload.quizKey,
        chapterId: payload.chapterId,
        chapterTitle: payload.title,
        pct,
        rating,
        hasCert: perms.canViewCertificates !== false && pct >= Number(ctx.settings.certPct ?? 90)
      });

      form.innerHTML = "";
      if (payload.showScore) {
        const sBox = document.getElementById("stQuizScore");
        sBox.textContent = `الدرجة: ${pct}\% — التقدير: ${rating}`;
        sBox.classList.remove("hidden");
      }
      if (payload.showCorrection) {
        const cBox = document.getElementById("stQuizCorr");
        cBox.innerHTML = details
          .map((d, i) => `<div class="corr-item"><div><strong>${i + 1}.${d.q}</strong></div><div>إجابتك: ${d.chosenLabel}</div><div>الصحيح: <strong>${d.rightLabel}</strong></div></div>`)
          .join("");
        cBox.classList.remove("hidden");
      }
      drawCerts();
    };

    document.getElementById("stStartQuizBtn").onclick = () => {
      const payload = getPayload();
      if (!payload || !payload.questions.length) return;
      window.QuizEngine.setStarted(true);
      document.getElementById("stSectionPicker").classList.add("hidden");
      window.QuizEngine.renderQuestions(payload.questions, document.getElementById("stQuizForm"), () =>
        submitCurrentQuiz(payload)
      );
      window.QuizEngine.startTimer(payload.durationMinutes, document.getElementById("stTimer"), () =>
        submitCurrentQuiz(payload)
      );
    };

    const drawCerts = () => {
      const wrap = document.getElementById("stCertsCards");
      const sheet = document.getElementById("stCertSheet");
      sheet.classList.add("hidden");

      if (perms.canViewCertificates === false) {
        wrap.innerHTML = `<div class="msg-error">تم إيقاف الشهادات من المدير.</div>`;
        return;
      }

      const mine = ctx.results.filter((r) => r.studentName === ctx.session.name);
      if (!mine.length) {
        wrap.innerHTML = `<p class="muted">لا توجد نتائج بعد.</p>`;
        return;
      }

      wrap.innerHTML = mine
        .map(
          (r, i) => `
          <div class="cert-card">
            <div><strong>${r.chapterTitle}</strong></div>
            <div>الشعبة: ${r.sectionName || ""}</div>
            <div>الدرجة: <strong>${r.pct}%</strong></div>
            <div>التقدير: <strong>${r.rating}</strong></div>${r.hasCert ? `<button class="btn btn-primary full cert-open-btn" data-idx="${i}" type="button">عرض الشهادة</button>` : ""}
          </div>
        `
        )
        .join("");

      wrap.querySelectorAll(".cert-open-btn").forEach((b) => {
        b.onclick = () => {
          const rec = mine[Number(b.dataset.idx)];
          const pName = ctx.settings.siteTitle || "منصة رعاية ذوي الاحتياجات الخاصة";
          sheet.classList.remove("hidden");
          sheet.innerHTML = `
            <div class="certificate-box">
              <p class="cert-verse">﴿ يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ﴾</p>
              <p class="cert-course-line">مساق رعاية ذوي الاحتياجات الخاصة</p>
              <p>تشهد منصة <strong>${pName}</strong> بأن الطالب/ة <strong>${rec.studentName}</strong> قد اجتاز اختبار <strong>${rec.chapterTitle}</strong> بدرجة <strong>${rec.pct}\%</strong> بتقدير <strong>${rec.rating}</strong></p>
              <div class="cert-closing-block">
                <div>نسأل الله المزيد من التفوق والنجاح</div>
                <div>منصة مساق رعاية ذوي الاحتياجات الخاصة</div>
                <div>إعداد أ. محمد حمد</div>
                <div>لكم منا فائق الاحترام</div>
              </div>
            </div>
          `;
        };
      });
    };

    document.querySelectorAll(".s-tab").forEach((btn) => {
      btn.onclick = () => {
        if (ctx.onTabChange) ctx.onTabChange(btn.dataset.s);
        document.querySelectorAll(".s-tab").forEach((b) => {
          b.classList.toggle("btn-primary", b === btn);
          b.classList.toggle("btn-role-light", b !== btn);
        });
        document.querySelectorAll(".s-box").forEach((box) => box.classList.add("hidden"));
        document.getElementById(btn.dataset.s).classList.remove("hidden");
      };
    });

    document.getElementById("stSummarySelect").onchange = drawSummary;
    document.getElementById("stLectureSelect").onchange = drawLecture;
    document.getElementById("stQuizMode").onchange = refreshLobby;
    document.getElementById("stQuizChapter").onchange = refreshLobby;
    manualSel.onchange = refreshLobby;

    drawSummary();
    drawLecture();
    refreshLobby();
    drawCerts();
  }

  return { render };
})();
