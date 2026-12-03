window.QuizEngine = (function () {
  let activeTimer = null;
  let quizInProgress = false;
  let safeGuardHandlers = null;
  let quizStartTimestamp = 0;
  let currentSubmitCallback = null;
  let currentBadgeEl = null;
  let currentSafeEnabled = true;
  let isHandlingCheatOrExit = false;

  const CHAPTER_QUIZZES = {
    1: [
      { type: "tf", q: "تشمل التربية الخاصة المعوقين والموهوبين والمتفوقين.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "الضعف والإعاقة مصطلحان متطابقان تماماً.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "الدمج المكاني يكون داخل صف خاص في مدرسة عادية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "مشاركة الأسرة عنصر مهم في نجاح برامج التربية الخاصة.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "التنظيم الهرمي يلغي الحاجة إلى الخدمات المساندة.", answer: false, points: 2, manualGrade: false },
      { type: "mcq", q: "محدودية أداء مهمة معينة نتيجة قصور وظيفي تسمى:", options: ["ضعف القدرة", "التسريع", "اللامركزية"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من أنواع الدمج:", options: ["الوظيفي والمكاني والاجتماعي", "العسكري", "العزل"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من استراتيجيات التربية الخاصة:", options: ["الشمول واللامركزية", "المركزية المطلقة", "الإقصاء"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "المظلة التي تشمل الإعاقة والموهبة معاً هي:", options: ["الحالات الخاصة", "الضعف الحسي", "التأخر الدراسي"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يهدف الدمج الاجتماعي إلى:", options: ["تفاعل الطلبة في أنشطة مشتركة وبناء علاقات طبيعية", "عزل الطالب", "إلغاء المنهاج"], answer: 0, points: 4, manualGrade: false }
    ],
    2: [
      { type: "tf", q: "من مبررات رعاية الموهوبين قصور المناهج الجماعية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "الطفل الموهوب لا يواجه أي مشكلات انفعالية أو اجتماعية أبداً.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "الإثراء التربوي يعمّق ويوسّع الخبرات التعليمية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "التسريع الأكاديمي من أساليب رعاية الموهوبين.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "يكتفي اكتشاف الموهوبين بالسن الزمني فقط.", answer: false, points: 2, manualGrade: false },
      { type: "mcq", q: "من أساليب رعاية الموهوبين:", options: ["التسريع والإثراء والإرشاد", "العزل والتهميش", "منع القراءة"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من خصائص الموهوبين:", options: ["سرعة التعلم وحب الاستطلاع والابتكار", "الجمود الفكري", "تجنب التفكير"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من أساليب اكتشاف الموهوبين:", options: ["المقاييس المقننة والملاحظة والترشيحات", "القرعة", "الصدفة فقط"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يهدف الإثراء التربوي إلى:", options: ["تعميق المعرفة والمهارات البحثية والإبداعية", "تقليل التعلم", "الحفظ فقط"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يتسم معلم الموهوبين بـ:", options: ["المرونة وتشجيع التفكير الإبداعي والناقد", "التلقين الجامد", "إحباط المبادرات"], answer: 0, points: 4, manualGrade: false }
    ],
    3: [
      { type: "tf", q: "نهى الإسلام عن السخرية واللمز والتنابز بالألقاب.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "أقرّ الإسلام عزل أصحاب الإعاقة ومنعهم من المشاركة.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "برز في التاريخ الإسلامي علماء وقادة رغم الإعاقة.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "الميزان في الإسلام هو التقوى والعمل الصالح.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "رعاية ذوي الإعاقة مسؤولية مشتركة.", answer: true, points: 2, manualGrade: false },
      { type: "mcq", q: "من الصحابة والعلماء الوارد ذكرهم في الفصل:", options: ["عبد الله بن عباس ومعاذ بن جبل", "أبو جهل", "مسلمة الكذاب"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من الحقوق التي أكدها الإسلام لذوي الإعاقة:", options: ["التعليم والرعاية والعيش الكريم", "الحرمان من التعلم", "الاستبعاد"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "تقوم مسؤولية رعاية ذوي الإعاقة على:", options: ["الأسرة والمجتمع والدولة", "جهة واحدة فقط", "إهمال الفئة"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من القيم الإسلامية في التعامل مع ذوي الإعاقة:", options: ["الرحمة والاحترام والتمكين", "السخرية", "التهميش"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من الصحابة الذين ذُكروا في الفصل أيضاً:", options: ["عبد الله بن أم مكتوم وطلحة بن عبيد الله", "عمر بن الخطاب فقط", "خالد بن الوليد فقط"], answer: 0, points: 4, manualGrade: false }
    ],
    4: [
      { type: "tf", q: "تظهر الإعاقة العقلية خلال مراحل النمو.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "لا توجد فروق فردية بين الأفراد ذوي الإعاقة العقلية.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "من فئات التصنيف التربوي القابلون للتعلم والقابلون للتدريب والاعتماديون.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "التعزيز الفوري والتدرج يساعدان في تعلم ذوي الإعاقة العقلية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "الأسباب البيئية تقتصر على ما بعد الولادة فقط.", answer: false, points: 2, manualGrade: false },
      { type: "mcq", q: "من التصنيف التربوي للإعاقة العقلية:", options: ["القابلون للتعلم والتدريب والاعتماديون", "الموهوبون", "المتفوقون"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من طرق التدريس المناسبة للإعاقة العقلية:", options: ["اللعب والقصص والتمثيل والتوجيه البدني واللفظي", "التجريد المجرد الصعب", "السرعة دون تكرار"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يشير السلوك التكيفي إلى:", options: ["المهارات الحياتية والاجتماعية اليومية", "الرياضيات المتقدمة", "الحفظ فقط"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من الأسباب أثناء الولادة:", options: ["نقص الأكسجين أو تعسر الولادة", "المذاكرة", "اللعب"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من صفات معلم الإعاقة العقلية:", options: ["الصبر والتدرج وتجزئة المهارات", "التسرع", "الإهمال"], answer: 0, points: 4, manualGrade: false }
    ],
    5: [
      { type: "tf", q: "تتكون الأذن من أذن خارجية ووسطى وداخلية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "التدخل المبكر لا يفيد في الإعاقة السمعية.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "التواصل الكلي يجمع بين الوسائل اللفظية والإشارية والبصرية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "قراءة الشفاه تعتمد على متابعة حركات الشفاه والوجه.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "الوسائل البصرية غير مفيدة للمعوقين سمعياً.", answer: false, points: 2, manualGrade: false },
      { type: "mcq", q: "توجد العظيمات السمعية الثلاث في:", options: ["الأذن الوسطى", "الشبكية", "الأنف"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من مهارات التواصل للمعوقين سمعياً:", options: ["لغة الإشارة وقراءة الشفاه والتواصل الكلي", "التلميح الصوتي فقط", "تجنب النظر"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من طرق التدريس للمعوقين سمعياً:", options: ["التدريس من خلال البيئة والأسلوب التمثيلي والطريقة الفردية", "الإلقاء دون إيضاح", "تغطية الفم"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "الصمم يعني:", options: ["فقدان السمع الذي يحول دون فهم الكلام عبر السمع حتى مع المعينات", "ضعفاً بسيطاً مؤقتاً", "إصابة عينية"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يساعد التدخل المبكر في:", options: ["دعم اكتساب اللغة والتواصل", "تأخير النمو", "إهمال السمع"], answer: 0, points: 4, manualGrade: false }
    ],
    6: [
      { type: "tf", q: "يُصنف المعوقون بصرياً إلى مكفوفين ومبصرين جزئياً.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "طريقة برايل نظام لمسي للقراءة والكتابة.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "من الصواب جر الكفيف فجأة دون استئذان أو توضيح.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "قصر النظر وطول النظر والماء الأبيض من المشكلات البصرية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "يمكن للمبصر جزئياً الإفادة من بقايا البصر والخط المكبر.", answer: true, points: 2, manualGrade: false },
      { type: "mcq", q: "الوسيلة الأساسية للقراءة والكتابة للكفيف هي:", options: ["طريقة برايل", "لغة الإشارة", "لوحة سنلن"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "تشمل مهارات التنقل والتوجه للكفيف:", options: ["الاتجاهات والعلامات والتنظيمات المكانية والعصا البيضاء", "تجنب معرفة الاتجاهات", "السير دون تنبيه"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من أشكال ضعف البصر:", options: ["قصر النظر وطول النظر واللابؤرية والماء الأبيض", "التهاب الأذن", "ضعف النطق"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "عند إرشاد الكفيف في السير:", options: ["يُمسك بذراع المرشد مع التنبيه المسبق للعوائق", "يُدفع للأمام", "يُترك في الزحام"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "تُستخدم لوحة سنلن لـ:", options: ["قياس حدة الإبصار", "قياس السمع", "قياس الذكاء"], answer: 0, points: 4, manualGrade: false }
    ],
    7: [
      { type: "tf", q: "الإعاقة الجسمية تعني دائماً وجود إعاقة عقلية.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "يشمل التأهيل الجوانب الطبية والمهنية والاجتماعية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "إزالة العوائق المعمارية وتكييف المقاعد يسهّلان التعلم.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "التعلم التعاوني وتجزئة المهارات من طرق التعليم المناسبة.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "الإرشاد الأسري غير مهم لذوي الإعاقة الحركية.", answer: false, points: 2, manualGrade: false },
      { type: "mcq", q: "من فئات الفصل السابع:", options: ["الشلل الدماغي وشلل الأطفال وبتر الأطراف والأمراض المزمنة", "عسر القراءة فقط", "ضعف السمع الطفيف"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من تكييف البيئة المدرسية:", options: ["المنحدرات وتوسيع الممرات وتهيئة المقاعد", "وضع العوائق", "صعوبة الوصول"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يهدف التأهيل المهني إلى:", options: ["إعداد الفرد لعمل أو مهنة مناسبة لقدراته", "منع العمل", "إلغاء التدريب"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "عند تعليم ذوي الإعاقة الحركية يُراعى:", options: ["مراعاة الإجهاد والوضعية المناسبة وتنويع الأنشطة", "إرهاقهم بدنياً", "تجاهل الأجهزة المساعدة"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "يركز التأهيل الاجتماعي على:", options: ["التكيف الاجتماعي والمشاركة المجتمعية", "العزلة", "القطيعة"], answer: 0, points: 4, manualGrade: false }
    ],
    8: [
      { type: "tf", q: "تظهر لدى ذوي صعوبات التعلم فجوة بين القدرة العقلية والتحصيل الفعلي.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "صعوبات التعلم تعود إلى تخلف عقلي عام أو إعاقة حسية.", answer: false, points: 2, manualGrade: false },
      { type: "tf", q: "تُصنف صعوبات التعلم إلى نمائية وأكاديمية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "عسر القراءة وعسر الحساب من صعوبات التعلم الأكاديمية.", answer: true, points: 2, manualGrade: false },
      { type: "tf", q: "البرنامج التعليمي الفردي يخدم الطالب ذي صعوبات التعلم.", answer: true, points: 2, manualGrade: false },
      { type: "mcq", q: "صعوبة القراءة وفك الرموز تسمى:", options: ["عسر القراءة (Dyslexia)", "الدمج المكاني", "الترفيع"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "صعوبة الحساب والمفاهيم العددية تسمى:", options: ["عسر الحساب (Dyscalculia)", "الضعف السمعي", "التسريع"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من الصعوبات النمائية:", options: ["صعوبات الانتباه والذاكرة والإدراك والتفكير", "بتر الأطراف", "الماء الأبيض"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "من أساليب تدريس صعوبات التعلم:", options: ["التدرج وتجزئة المهام والوسائل متعددة الحواس", "تكديس الواجبات دون توجيه", "الإحباط"], answer: 0, points: 4, manualGrade: false },
      { type: "mcq", q: "تختلف صعوبات التعلم عن بطء التعلم بأنها:", options: ["نوعية في مهارات محددة مع تباين عن القدرة", "انخفاض عام شامل", "قلة دافعية فقط"], answer: 0, points: 4, manualGrade: false }
    ]
  };

  function generateSmartQuestions(promptText, count = 5, mode = "auto", defaultPoints = 2) {
    const clean = String(promptText || "").trim();
    if (!clean) return [];
    const manualGrade = mode === "manual";
    const pts = Math.max(0.5, Number(defaultPoints) || 2);
    const lines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const parsed = [];

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i].replace(/^[\d\-•*.)\s]+/, "").trim();
      if (!line) continue;

      if (line.includes("|")) {
        const parts = line.split("|").map((p) => p.trim()).filter(Boolean);
        if (parts.length >= 3) {
          const q = parts[0];
          const rawAns = parts[parts.length - 1];
          const opts = parts.slice(1, parts.length - 1);
          let ansIdx = Number(rawAns) - 1;
          if (Number.isNaN(ansIdx) || ansIdx < 0 || ansIdx >= opts.length) {
            ansIdx = Math.max(0, opts.findIndex((o) => o === rawAns));
          }
          parsed.push({ type: "mcq", q, options: opts, answer: ansIdx, points: pts, manualGrade });
          continue;
        }
      }

      if (/\((صح|خطأ|true|false)\)\s*$/i.test(line)) {
        const m = line.match(/\((صح|خطأ|true|false)\)\s*$/i);
        const q = line.replace(/\((صح|خطأ|true|false)\)\s*$/i, "").trim();
        const isTrue = m[1] === "صح" || m[1].toLowerCase() === "true";
        parsed.push({ type: "tf", q, answer: isTrue, points: pts, manualGrade });
        continue;
      }

      if (/^(أكمل|اكمل)\s*[:：]/.test(line)) {
        const parts = line.split(/[:：]/);
        const q = parts.slice(0, 2).join(": ").trim();
        const ans = (parts[2] || "").trim();
        parsed.push({ type: "fill", q, answer: ans, points: pts, manualGrade: !ans || manualGrade });
        continue;
      }

      if (/^(علل|اشرح|وضح|ما هو|ما هي|اذكر|قارن|تكلم)/.test(line) || line.endsWith("؟")) {
        parsed.push({ type: "essay", q: line, answer: "", points: pts, manualGrade: true });
      }
    }

    if (parsed.length > 0) {
      return parsed.slice(0, Math.max(1, Number(count) || parsed.length));
    }

    const sentences = clean.split(/[.،؛\n]+/).map((s) => s.trim()).filter((s) => s.length > 8);
    const topic = sentences[0] || clean;
    const generated = [
      {
        type: "tf",
        q: `يُعدّ فهم أساسيات "${topic}" ركيزة أساسية في التخطيط التربوي السليم.`,
        answer: true,
        points: pts,
        manualGrade
      },
      {
        type: "mcq",
        q: `الهدف التربوي الأبرز المرتبط بـ "${topic}" هو:`,
        options: [
          "تنمية قدرات المتعلم وتكييف البيئة التعليمية بما يناسب احتياجاته",
          "الاقتصار على التلقين دون مراعاة الفروق الفردية",
          "إهمال المتابعة والتقويم المستمر"
        ],
        answer: 0,
        points: pts,
        manualGrade
      },
      {
        type: "fill",
        q: `أكمل: يتطلب التطبيق الناجح لموضوع "${topic}" مراعاة الفروق ____ بين الطلبة.`,
        answer: "الفردية",
        points: pts,
        manualGrade
      },
      {
        type: "essay",
        q: `اشرح بأسلوبك أهم التطبيقات التربوية لموضوع: ${topic}.`,
        answer: "",
        points: pts,
        manualGrade: true
      }
    ];

    return generated.slice(0, Math.max(1, Number(count) || 4));
  }

  function isStarted() {
    return quizInProgress;
  }

  function detachSafeGuard() {
    if (!safeGuardHandlers) return;
    document.removeEventListener("visibilitychange", safeGuardHandlers.onVis);
    window.removeEventListener("pagehide", safeGuardHandlers.onPageHide);
    window.removeEventListener("popstate", safeGuardHandlers.onPopState);
    window.removeEventListener("keydown", safeGuardHandlers.onKey);
    safeGuardHandlers = null;
  }

  function stopTimer(badgeEl) {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    quizInProgress = false;
    isHandlingCheatOrExit = false;
    currentSubmitCallback = null;
    currentBadgeEl = null;
    detachSafeGuard();
    if (badgeEl) badgeEl.classList.add("hidden");
  }

  function startTimer(minutes, badgeEl, onExpire) {
    stopTimer(badgeEl);
    quizInProgress = true;
    isHandlingCheatOrExit = false;
    quizStartTimestamp = Date.now();
    currentSubmitCallback = onExpire;
    currentBadgeEl = badgeEl;

    let sec = Math.max(1, Number(minutes || 20)) * 60;
    if (badgeEl) badgeEl.classList.remove("hidden");
    const tick = () => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      if (badgeEl) badgeEl.textContent = `${m}:${s}`;
      if (sec <= 0) {
        const cb = currentSubmitCallback;
        stopTimer(badgeEl);
        if (cb) cb("انتهى الوقت المحدد");
        return;
      }
      sec -= 1;
    };
    tick();
    activeTimer = setInterval(tick, 1000);
  }

  function executeViolationSubmit(reason) {
    if (!quizInProgress || isHandlingCheatOrExit) return;
    if (Date.now() - quizStartTimestamp < 1000) return;
    isHandlingCheatOrExit = true;
    const cb = currentSubmitCallback;
    const badge = currentBadgeEl;
    stopTimer(badge);
    if (cb) cb(reason || "تم التسليم — محاولة غش: لقط الشاشة / الخروج من الاختبار");
  }

  function confirmAndLeaveQuiz(customReason) {
    if (!quizInProgress) return true;
    const agreed = window.confirm(
      "هل توافق على الخروج من الاختبار علماً سيتم تسليم الاختبار مباشرة؟"
    );
    if (!agreed) {
      try {
        window.history.pushState({ quizGuard: true, ts: Date.now() }, "", window.location.href);
      } catch (_) {}
      return false;
    }
    const cb = currentSubmitCallback;
    const badge = currentBadgeEl;
    stopTimer(badge);
    if (cb) cb(customReason || "تم التسليم — محاولة غش: لقط الشاشة / الخروج من الاختبار");
    return true;
  }

  function enableSafeMode(enabled, badgeEl, onViolation) {
    detachSafeGuard();
    currentSafeEnabled = Boolean(enabled);
    currentSubmitCallback = onViolation;
    currentBadgeEl = badgeEl;

    try {
      window.history.pushState({ quizGuard: true, ts: Date.now() }, "", window.location.href);
    } catch (_) {}

    const onVis = () => {
      if (!quizInProgress || isHandlingCheatOrExit) return;
      if (document.hidden) {
        executeViolationSubmit("تم التسليم — محاولة غش: لقط الشاشة / الخروج من الاختبار");
      }
    };

    const onPageHide = () => {
      if (!quizInProgress || isHandlingCheatOrExit) return;
      executeViolationSubmit("تم التسليم — محاولة غش: لقط الشاشة / الخروج من الاختبار");
    };

    const onPopState = () => {
      if (!quizInProgress || isHandlingCheatOrExit) return;
      const agreed = window.confirm(
        "هل توافق على الخروج من الاختبار علماً سيتم تسليم الاختبار مباشرة؟"
      );
      if (agreed) {
        const cb = currentSubmitCallback;
        const badge = currentBadgeEl;
        stopTimer(badge);
        if (cb) cb("تم التسليم — محاولة غش: لقط الشاشة / الخروج من الاختبار");
      } else {
        try {
          window.history.pushState({ quizGuard: true, ts: Date.now() }, "", window.location.href);
        } catch (_) {}
      }
    };

    const onKey = (e) => {
      if (!quizInProgress || isHandlingCheatOrExit) return;
      const isPrintScreen = e.key === "PrintScreen" || e.code === "PrintScreen";
      const isWinShiftS = (e.metaKey || e.ctrlKey) && e.shiftKey && String(e.key || "").toLowerCase() === "s";
      if (isPrintScreen || isWinShiftS) {
        e.preventDefault();
        executeViolationSubmit("تم التسليم — محاولة غش: لقط الشاشة / الخروج من الاختبار");
      }
    };

    safeGuardHandlers = { onVis, onPageHide, onPopState, onKey };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKey);
  }

  function renderQuestions(questions, formEl, onSubmitCallback, options = {}) {
    currentSubmitCallback = onSubmitCallback;
    const draftKey = options.draftKey || "";

    formEl.innerHTML =
      questions.map((item, idx) => {
        const pts = Number(item.points ?? 1);
        const badge = ` [${pts} ${pts === 1 ? "نقطة" : "نقاط"} — ${item.manualGrade ? "تصحيح يدوي" : "تصحيح تلقائي"}]`;
        if (item.type === "tf") {
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted">${badge}</span></div>
              <label class="opt-row"><input type="radio" name="q_${idx}" value="true" /> صح</label>
              <label class="opt-row"><input type="radio" name="q_${idx}" value="false" /> خطأ</label>
            </div>
          `;
        }
        if (item.type === "mcq") {
          const opts = Array.isArray(item.options) ? item.options : [];
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted">${badge}</span></div>
              ${opts.map((op, oIdx) => `<label class="opt-row"><input type="radio" name="q_${idx}" value="${oIdx}" /> ${op}</label>`).join("")}
            </div>
          `;
        }
        if (item.type === "fill") {
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted">${badge}</span></div>
              <input type="text" name="q_${idx}" placeholder="اكتب الإجابة هنا..." />
            </div>
          `;
        }
        return `
          <div class="q-box">
            <div><strong>${idx + 1}. ${item.q}</strong> <span class="muted"> [${pts} نقاط — مقالي / تصحيح يدوي]</span></div>
            <textarea name="q_${idx}" rows="3" placeholder="اكتب إجابتك المقالية هنا..."></textarea>
          </div>
        `;
      }).join("") + `<button class="btn btn-gold full" type="submit">تسليم الاختبار</button>`;

    if (draftKey) {
      try {
        const saved = JSON.parse(localStorage.getItem(draftKey) || "null");
        if (saved && typeof saved === "object") {
          questions.forEach((item, idx) => {
            const val = saved[`q_${idx}`];
            if (val === undefined || val === null || val === "") return;
            if (item.type === "tf" || item.type === "mcq") {
              const r = formEl.querySelector(`input[name="q_${idx}"][value="${val}"]`);
              if (r) r.checked = true;
            } else {
              const inp = formEl.querySelector(`[name="q_${idx}"]`);
              if (inp) inp.value = val;
            }
          });
        }
      } catch (_) {}

      const persistDraft = () => {
        try {
          const data = {};
          questions.forEach((item, idx) => {
            if (item.type === "tf" || item.type === "mcq") {
              const picked = formEl.querySelector(`input[name="q_${idx}"]:checked`);
              if (picked) data[`q_${idx}`] = picked.value;
            } else {
              const inp = formEl.querySelector(`[name="q_${idx}"]`);
              if (inp && inp.value.trim()) data[`q_${idx}`] = inp.value;
            }
          });
          localStorage.setItem(draftKey, JSON.stringify(data));
        } catch (_) {}
      };
      formEl.addEventListener("input", persistDraft);
      formEl.addEventListener("change", persistDraft);
    }

    formEl.onsubmit = (e) => {
      e.preventDefault();
      let unanswered = 0;
      questions.forEach((item, idx) => {
        if (item.type === "tf" || item.type === "mcq") {
          if (!formEl.querySelector(`input[name="q_${idx}"]:checked`)) unanswered += 1;
        } else {
          const inp = formEl.querySelector(`[name="q_${idx}"]`);
          if (!inp || !inp.value.trim()) unanswered += 1;
        }
      });

      if (unanswered > 0) {
        const go = window.confirm(`يوجد (${unanswered}) سؤال غير محلول. هل تريد المتابعة وتسليم الاختبار الآن؟`);
        if (!go) return;
      }

      if (draftKey) {
        try { localStorage.removeItem(draftKey); } catch (_) {}
      }

      const cb = currentSubmitCallback;
      stopTimer(currentBadgeEl);
      if (cb) cb("");
    };
  }

  function normalizeText(v) {
    return String(v || "").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function gradeQuestions(questions, formEl, options = {}) {
    const forceManual = Boolean(options.forceManualGrading);
    const hasExplicitScale = options.totalScale !== undefined && options.totalScale !== null && options.totalScale !== "";
    const explicitScale = hasExplicitScale ? Math.max(0.5, Number(options.totalScale)) : null;

    let earnedPoints = 0;
    let totalQuestionPoints = 0;
    let hasPendingManual = false;

    const details = questions.map((item, idx) => {
      const pts = Number(item.points ?? 1);
      totalQuestionPoints += pts;
      const isManual = forceManual || Boolean(item.manualGrade) || item.type === "essay";

      if (item.type === "tf") {
        const picked = formEl ? formEl.querySelector(`input[name="q_${idx}"]:checked`) : null;
        const val = picked ? picked.value : null;
        const chosenLabel = val === null ? "بدون إجابة" : val === "true" ? "صح" : "خطأ";
        const rightLabel = item.answer ? "صح" : "خطأ";
        const ok = val !== null && String(item.answer) === val;

        if (isManual) {
          hasPendingManual = true;
          return { q: item.q, chosenLabel, rightLabel: `${rightLabel} (بانتظار التصحيح اليدوي)`, ok: false, pts, awardedPts: 0, pendingManual: true };
        }
        const awardedPts = ok ? pts : 0;
        earnedPoints += awardedPts;
        return { q: item.q, chosenLabel, rightLabel, ok, pts, awardedPts, pendingManual: false };
      }

      if (item.type === "mcq") {
        const opts = Array.isArray(item.options) ? item.options : [];
        const picked = formEl ? formEl.querySelector(`input[name="q_${idx}"]:checked`) : null;
        const val = picked ? picked.value : null;
        const chosenLabel = val === null ? "بدون إجابة" : (opts[Number(val)] ?? "");
        const rightLabel = opts[Number(item.answer)] ?? "";
        const ok = val !== null && Number(item.answer) === Number(val);

        if (isManual) {
          hasPendingManual = true;
          return { q: item.q, chosenLabel, rightLabel: `${rightLabel} (بانتظار التصحيح اليدوي)`, ok: false, pts, awardedPts: 0, pendingManual: true };
        }
        const awardedPts = ok ? pts : 0;
        earnedPoints += awardedPts;
        return { q: item.q, chosenLabel, rightLabel, ok, pts, awardedPts, pendingManual: false };
      }

      if (item.type === "fill") {
        const inp = formEl ? formEl.querySelector(`[name="q_${idx}"]`) : null;
        const rawVal = inp ? inp.value.trim() : "";
        const chosenLabel = rawVal || "بدون إجابة";
        const rightLabel = item.answer || "";
        const ok = Boolean(rawVal) && normalizeText(rawVal) === normalizeText(item.answer);

        if (isManual) {
          hasPendingManual = true;
          return { q: item.q, chosenLabel, rightLabel: `${rightLabel} (بانتظار التصحيح اليدوي)`, ok: false, pts, awardedPts: 0, pendingManual: true };
        }
        const awardedPts = ok ? pts : 0;
        earnedPoints += awardedPts;
        return { q: item.q, chosenLabel, rightLabel, ok, pts, awardedPts, pendingManual: false };
      }

      const ta = formEl ? formEl.querySelector(`[name="q_${idx}"]`) : null;
      const essayAns = ta ? ta.value.trim() : "";
      hasPendingManual = true;
      return {
        q: item.q,
        chosenLabel: essayAns || "بدون إجابة",
        rightLabel: "يُصحّح يدوياً من المدرس/المدير",
        ok: false,
        pts,
        awardedPts: 0,
        pendingManual: true
      };
    });

    const finalScale = explicitScale || (totalQuestionPoints > 0 ? totalQuestionPoints : 1);
    const ratio = totalQuestionPoints > 0 ? earnedPoints / totalQuestionPoints : 0;
    const score = explicitScale
      ? Number((ratio * explicitScale).toFixed(2))
      : Number(earnedPoints.toFixed(2));
    const pct = totalQuestionPoints > 0 ? Math.round((earnedPoints / totalQuestionPoints) * 100) : 0;

    return {
      score,
      earnedPoints,
      totalQuestionPoints,
      finalScale,
      pct,
      details,
      hasPendingManual
    };
  }

  return {
    CHAPTER_QUIZZES,
    generateSmartQuestions,
    isStarted,
    stopTimer,
    startTimer,
    enableSafeMode,
    confirmAndLeaveQuiz,
    renderQuestions,
    gradeQuestions
  };
})();
