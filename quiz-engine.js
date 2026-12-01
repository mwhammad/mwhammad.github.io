window.QuizEngine = (function () {
  let activeTimer = null;
  let quizInProgress = false;
  let safeGuardHandlers = null;

  const CHAPTER_QUIZZES = {
    1: [
      { type: "tf", q: "تشمل التربية الخاصة المعوقين والموهوبين والمتفوقين.", answer: true, manualGrade: false },
      { type: "tf", q: "الضعف والإعاقة مصطلحان متطابقان تماماً.", answer: false, manualGrade: false },
      { type: "tf", q: "الدمج المكاني يكون داخل صف خاص في مدرسة عادية.", answer: true, manualGrade: false },
      { type: "mcq", q: "محدودية أداء مهمة معينة نتيجة قصور وظيفي تسمى:", options: ["ضعف القدرة", "التسريع", "اللامركزية"], answer: 0, manualGrade: false },
      { type: "mcq", q: "من أنواع الدمج:", options: ["الوظيفي والمكاني والاجتماعي", "العسكري", "العزل"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: من أنواع الدمج في التربية الخاصة الدمج الوظيفي والمكاني و____.", answer: "الاجتماعي", manualGrade: false },
      { type: "essay", q: "وضح بأسلوبك أهمية الدمج التربوي لذوي الاحتياجات الخاصة.", answer: "", manualGrade: true }
    ],
    2: [
      { type: "tf", q: "من مبررات رعاية الموهوبين قصور المناهج الجماعية.", answer: true, manualGrade: false },
      { type: "tf", q: "يكتفي اكتشاف الموهوبين بالسن الزمني فقط.", answer: false, manualGrade: false },
      { type: "mcq", q: "من أساليب رعاية الموهوبين:", options: ["التسريع والإثراء والإرشاد", "العزل والتهميش", "منع القراءة"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: تعميق وتوسيع الخبرات التعليمية للموهوبين يسمى ____ التربوي.", answer: "الإثراء", manualGrade: false },
      { type: "essay", q: "اذكر ثلاث صفات ترى أنها ضرورية لمعلم الموهوبين.", answer: "", manualGrade: true }
    ],
    3: [
      { type: "tf", q: "نهى الإسلام عن السخرية واللمز والتنابز بالألقاب.", answer: true, manualGrade: false },
      { type: "mcq", q: "تقوم مسؤولية رعاية ذوي الإعاقة على:", options: ["الأسرة والمجتمع والدولة", "جهة واحدة فقط", "إهمال الفئة"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: الميزان في الإسلام هو التقوى والعمل ____.", answer: "الصالح", manualGrade: false },
      { type: "essay", q: "كيف تجسد نماذج الصحابة والعلماء في التاريخ الإسلامي تمكين ذوي الإعاقة؟", answer: "", manualGrade: true }
    ],
    4: [
      { type: "tf", q: "تظهر الإعاقة العقلية خلال مراحل النمو.", answer: true, manualGrade: false },
      { type: "mcq", q: "من التصنيف التربوي للإعاقة العقلية:", options: ["القابلون للتعلم والتدريب والاعتماديون", "الموهوبون", "المتفوقون"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: يشير السلوك ____ إلى المهارات الحياتية والاجتماعية اليومية.", answer: "التكيفي", manualGrade: false },
      { type: "essay", q: "لخص أبرز أساليب التدريس المناسبة للطلاب ذوي الإعاقة العقلية.", answer: "", manualGrade: true }
    ],
    5: [
      { type: "tf", q: "تتكون الأذن من أذن خارجية ووسطى وداخلية.", answer: true, manualGrade: false },
      { type: "mcq", q: "من مهارات التواصل للمعوقين سمعياً:", options: ["لغة الإشارة وقراءة الشفاه والتواصل الكلي", "التلميح الصوتي فقط", "تجنب النظر"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: الأسلوب الذي يجمع بين الوسائل اللفظية والإشارية والبصرية يسمى التواصل ____.", answer: "الكلي", manualGrade: false },
      { type: "essay", q: "ما أهمية التدخل المبكر في حالات الإعاقة السمعية؟", answer: "", manualGrade: true }
    ],
    6: [
      { type: "tf", q: "طريقة برايل نظام لمسي للقراءة والكتابة.", answer: true, manualGrade: false },
      { type: "mcq", q: "الوسيلة الأساسية للقراءة والكتابة للكفيف هي:", options: ["طريقة برايل", "لغة الإشارة", "لوحة سنلن"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: تُستخدم لوحة ____ لقياس حدة الإبصار.", answer: "سنلن", manualGrade: false },
      { type: "essay", q: "وضح آداب التعامل السليم مع الشخص الكفيف أثناء السير والتحدث.", answer: "", manualGrade: true }
    ],
    7: [
      { type: "tf", q: "إزالة العوائق المعمارية وتكييف المقاعد يسهّلان التعلم.", answer: true, manualGrade: false },
      { type: "mcq", q: "من فئات الفصل السابع:", options: ["الشلل الدماغي وشلل الأطفال وبتر الأطراف والأمراض المزمنة", "عسر القراءة فقط", "ضعف السمع الطفيف"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: يشمل التأهيل الجوانب الطبية والمهنية و____.", answer: "الاجتماعية", manualGrade: false },
      { type: "essay", q: "كيف يمكن تكييف البيئة المدرسية لاستقبال ذوي الإعاقة الحركية؟", answer: "", manualGrade: true }
    ],
    8: [
      { type: "tf", q: "تظهر لدى ذوي صعوبات التعلم فجوة بين القدرة العقلية والتحصيل الفعلي.", answer: true, manualGrade: false },
      { type: "mcq", q: "صعوبة القراءة وفك الرموز تسمى:", options: ["عسر القراءة (Dyslexia)", "الدمج المكاني", "الترفيع"], answer: 0, manualGrade: false },
      { type: "fill", q: "أكمل: صعوبة الحساب والمفاهيم العددية تسمى عسر ____.", answer: "الحساب", manualGrade: false },
      { type: "essay", q: "ما الفرق الأساسي بين صعوبات التعلم وبطء التعلم؟", answer: "", manualGrade: true }
    ]
  };

  function isStarted() {
    return quizInProgress;
  }

  function detachSafeGuard() {
    if (!safeGuardHandlers) return;
    document.removeEventListener("visibilitychange", safeGuardHandlers.onVis);
    window.removeEventListener("blur", safeGuardHandlers.onBlur);
    window.removeEventListener("keydown", safeGuardHandlers.onKey);
    safeGuardHandlers = null;
  }

  function stopTimer(badgeEl) {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    quizInProgress = false;
    detachSafeGuard();
    if (badgeEl) badgeEl.classList.add("hidden");
  }

  function startTimer(minutes, badgeEl, onExpire) {
    stopTimer(badgeEl);
    quizInProgress = true;
    let sec = Math.max(1, Number(minutes || 20)) * 60;
    if (badgeEl) badgeEl.classList.remove("hidden");
    const tick = () => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      if (badgeEl) badgeEl.textContent = `${m}:${s}`;
      if (sec <= 0) {
        stopTimer(badgeEl);
        onExpire("انتهى الوقت المحدد");
        return;
      }
      sec -= 1;
    };
    tick();
    activeTimer = setInterval(tick, 1000);
  }

  function enableSafeMode(enabled, badgeEl, onViolation) {
    detachSafeGuard();
    if (!enabled) return;

    let triggered = false;
    const fire = (reason) => {
      if (!quizInProgress || triggered) return;
      triggered = true;
      stopTimer(badgeEl);
      onViolation(reason);
    };

    const onVis = () => {
      if (document.hidden) fire("محاولة لقط شاشة / خروج من صفحة الاختبار");
    };
    const onBlur = () => {
      fire("محاولة لقط شاشة / خروج من نافذة الاختبار");
    };
    const onKey = (e) => {
      if (e.key === "PrintScreen" || (e.metaKey && e.shiftKey)) {
        e.preventDefault();
        fire("محاولة لقط شاشة أثناء الاختبار");
      }
    };

    safeGuardHandlers = { onVis, onBlur, onKey };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", onBlur);
    window.addEventListener("keydown", onKey);
  }

  function renderQuestions(questions, formEl, onSubmitCallback) {
    formEl.innerHTML =
      questions.map((item, idx) => {
        const modeTag = item.manualGrade ? " [تصحيح يدوي]" : " [تصحيح تلقائي]";
        if (item.type === "tf") {
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted">${modeTag}</span></div>
              <label class="opt-row"><input type="radio" name="q_${idx}" value="true" /> صح</label>
              <label class="opt-row"><input type="radio" name="q_${idx}" value="false" /> خطأ</label>
            </div>
          `;
        }
        if (item.type === "mcq") {
          const opts = Array.isArray(item.options) ? item.options : [];
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted">${modeTag}</span></div>
              ${opts.map((op, oIdx) => `<label class="opt-row"><input type="radio" name="q_${idx}" value="${oIdx}" /> ${op}</label>`).join("")}
            </div>
          `;
        }
        if (item.type === "fill") {
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted">${modeTag}</span></div>
              <input type="text" name="q_${idx}" placeholder="اكتب الإجابة هنا..." />
            </div>
          `;
        }
        return `
          <div class="q-box">
            <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted"> [مقالي — تصحيح يدوي]</span></div>
            <textarea name="q_${idx}" rows="3" placeholder="اكتب إجابتك المقالية هنا..."></textarea>
          </div>
        `;
      }).join("") + `<button class="btn btn-primary full" type="submit">تسليم الاختبار</button>`;

    formEl.onsubmit = (e) => {
      e.preventDefault();
      onSubmitCallback("");
    };
  }

  function normalizeText(v) {
    return String(v || "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function gradeQuestions(questions, formEl, options = {}) {
    const forceManual = Boolean(options.forceManualGrading);
    let autoRight = 0;
    let autoTotal = 0;
    let hasPendingManual = false;

    const details = questions.map((item, idx) => {
      const isManual = forceManual || Boolean(item.manualGrade) || item.type === "essay";

      if (item.type === "tf") {
        const picked = formEl.querySelector(`input[name="q_${idx}"]:checked`);
        const val = picked ? picked.value : null;
        const chosenLabel = val === null ? "بدون إجابة" : val === "true" ? "صح" : "خطأ";
        const rightLabel = item.answer ? "صح" : "خطأ";
        const ok = val !== null && String(item.answer) === val;

        if (isManual) {
          hasPendingManual = true;
          return { q: item.q, chosenLabel, rightLabel: `${rightLabel} (بانتظار تصحيح المدرس)`, ok: false, pendingManual: true };
        }
        autoTotal += 1;
        if (ok) autoRight += 1;
        return { q: item.q, chosenLabel, rightLabel, ok, pendingManual: false };
      }

      if (item.type === "mcq") {
        const opts = Array.isArray(item.options) ? item.options : [];
        const picked = formEl.querySelector(`input[name="q_${idx}"]:checked`);
        const val = picked ? picked.value : null;
        const chosenLabel = val === null ? "بدون إجابة" : (opts[Number(val)] ?? "");
        const rightLabel = opts[Number(item.answer)] ?? "";
        const ok = val !== null && Number(item.answer) === Number(val);

        if (isManual) {
          hasPendingManual = true;
          return { q: item.q, chosenLabel, rightLabel: `${rightLabel} (بانتظار تصحيح المدرس)`, ok: false, pendingManual: true };
        }
        autoTotal += 1;
        if (ok) autoRight += 1;
        return { q: item.q, chosenLabel, rightLabel, ok, pendingManual: false };
      }

      if (item.type === "fill") {
        const inp = formEl.querySelector(`[name="q_${idx}"]`);
        const rawVal = inp ? inp.value.trim() : "";
        const chosenLabel = rawVal || "بدون إجابة";
        const rightLabel = item.answer || "";
        const ok = Boolean(rawVal) && normalizeText(rawVal) === normalizeText(item.answer);

        if (isManual) {
          hasPendingManual = true;
          return { q: item.q, chosenLabel, rightLabel: `${rightLabel} (بانتظار تصحيح المدرس)`, ok: false, pendingManual: true };
        }
        autoTotal += 1;
        if (ok) autoRight += 1;
        return { q: item.q, chosenLabel, rightLabel, ok, pendingManual: false };
      }

      const ta = formEl.querySelector(`[name="q_${idx}"]`);
      const essayAns = ta ? ta.value.trim() : "";
      hasPendingManual = true;
      return {
        q: item.q,
        chosenLabel: essayAns || "بدون إجابة",
        rightLabel: "يُصحّح يدوياً من المدرس/المدير",
        ok: false,
        pendingManual: true
      };
    });

    const pct = autoTotal > 0 ? Math.round((autoRight / autoTotal) * 100) : 0;
    return { pct, details, hasPendingManual, autoTotal };
  }

  return {
    CHAPTER_QUIZZES,
    isStarted,
    stopTimer,
    startTimer,
    enableSafeMode,
    renderQuestions,
    gradeQuestions
  };
})();
