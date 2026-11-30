const FIREBASE_DB_URL = "https://school-platform-69408-default-rtdb.europe-west1.firebasedatabase.app";
const ADMIN_PASSCODE = "admin2026";
const STORAGE_KEY = "special_ed_portal_state_v3";

function buildDefaultChaptersMap() {
  const map = {};
  for (let i = 1; i <= 8; i += 1) {
    map[i] = {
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
  return map;
}

const DEFAULT_STATE = {
  settings: {
    siteTitle: "منصة رعاية ذوي الاحتياجات الخاصة",
    announcement: "أهلاً بكم في منصة مساق رعاية ذوي الاحتياجات الخاصة — إعداد أ. محمد حمد",
    studentPass: "2026",
    maintenanceMode: false,
    maintenanceText: "يرجى المحاولة لاحقاً، المنصة قيد الصيانة حالياً.",
    sequentialLock: true,
    primaryColor: "#0f4c81",
    secondaryColor: "#0d9488",
    bgUrl: "",
    logoRightUrl: "",
    logoLeftUrl: "",
    failPct: 60,
    passPct: 60,
    certPct: 90,
    chapters: buildDefaultChaptersMap()
  },
  results: [],
  session: null
};

const CHAPTERS = [
  {
    id: 1,
    title: "الفصل الأول: مفاهيم وقضايا أساسية في التربية الخاصة",
    points: [
      { title: "مفهوم التربية الخاصة", desc: "خدمات تربوية وتأهيلية وتدريبية متخصصة لتلبية احتياجات الأفراد غير العاديين وتنمية قدراتهم." },
      { title: "فئات الأطفال ذوي الاحتياجات الخاصة", desc: "تشمل فئات الإعاقة المختلفة وكذلك الأطفال الموهوبين والمتفوقين." },
      { title: "الضعف وضعف القدرة والإعاقة والحالات الخاصة", desc: "الضعف قصور عضوي أو وظيفي، وضعف القدرة محدودية أداء مهمة، والإعاقة عائق اجتماعي أو بيئي، والحالات الخاصة مظلة تجمع الإعاقة والموهبة." },
      { title: "واقع الإعاقة في فلسطين وغزة", desc: "التحديات المعيشية والخدمية والتربوية والحاجة لتعزيز الدمج والخدمات التأهيلية." },
      { title: "أهداف واستراتيجيات التربية الخاصة", desc: "الشمول، اللامركزية، سهولة الوصول، الدمج (الوظيفي والمكاني والاجتماعي)، التنسيق، والتكاملية." },
      { title: "التنظيم الهرمي للبرامج ومشاركة الأسرة", desc: "تدرج البرامج من مراكز الإقامة الكاملة ثم النهارية والصفوف الخاصة وصولاً للدمج بمشاركة الأسرة وتقنيات التدريس." }
    ],
    questions: [
      { type: "tf", q: "تشمل التربية الخاصة المعوقين والموهوبين والمتفوقين.", answer: true },
      { type: "tf", q: "الضعف والإعاقة لهما نفس المعنى تماماً.", answer: false },
      { type: "tf", q: "الدمج المكاني يكون داخل صف خاص في مدرسة عادية.", answer: true },
      { type: "tf", q: "مشاركة الأسرة عنصر مهم في نجاح برامج التربية الخاصة.", answer: true },
      { type: "tf", q: "التنظيم الهرمي يلغي الحاجة إلى الخدمات المساندة.", answer: false },
      { type: "mcq", q: "محدودية أداء مهمة معينة نتيجة قصور وظيفي تسمى:", options: ["ضعف القدرة", "التسريع", "اللامركزية"], answer: 0 },
      { type: "mcq", q: "من أنواع الدمج:", options: ["الوظيفي والمكاني والاجتماعي", "العسكري", "العزل"], answer: 0 },
      { type: "mcq", q: "من استراتيجيات التربية الخاصة:", options: ["الشمول واللامركزية", "المركزية المطلقة", "الإقصاء"], answer: 0 },
      { type: "mcq", q: "المظلة التي تشمل الإعاقة والموهبة معاً هي:", options: ["الحالات الخاصة", "الضعف الحسي", "التأخر الدراسي"], answer: 0 },
      { type: "mcq", q: "يهدف الدمج الاجتماعي إلى:", options: ["تفاعل الطلبة في أنشطة مشتركة وبناء علاقات طبيعية", "عزل الطالب", "إلغاء المنهاج"], answer: 0 },
      { type: "mcq", q: "من قضايا واقع الإعاقة في غزة:", options: ["الحاجة لتطوير الدمج والخدمات رغم الصعوبات", "انعدام الحاجة للتأهيل", "الاكتفاء بالعزل"], answer: 0 },
      { type: "mcq", q: "إعداد هذه المنصة يعود إلى:", options: ["أ. محمد حمد", "د. طه حسين", "أ. ساطع الحصري"], answer: 0 },
      { type: "mcq", q: "المرجع العلمي المعتمد في المنصة هو كتاب:", options: ["رعاية ذوي الاحتياجات الخاصة لأ. عائشة يوسف السيد", "علم النفس الصناعي", "تاريخ العمارة"], answer: 0 },
      { type: "mcq", q: "تتدرج برامج التربية الخاصة هرمياً لتناسب:", options: ["احتياجات كل طفل ومستوى دعمه", "شكلاً واحداً للجميع", "العزل الدائم فقط"], answer: 0 },
      { type: "mcq", q: "تعتمد فاعلية التربية الخاصة على:", options: ["التكامل بين الأسرة والمدرسة والمختصين", "الفرد وحده", "إهمال التقويم"], answer: 0 }
    ]
  },
  {
    id: 2,
    title: "الفصل الثاني: الطفل الموهوب — قدرات عقلية تنميها الرعاية",
    points: [
      { title: "مفهوم الموهبة", desc: "امتلاك قدرات واستعدادات عقلية وإبداعية عالية تفوق المتوسط العام." },
      { title: "مبررات وأهداف رعاية الموهوبين", desc: "قصور المناهج الجماعية، حق الموهوب في تعليم يناسبه، وتنمية الطاقات الإبداعية لخدمة المجتمع." },
      { title: "خصائص الموهوبين وأساليب اكتشافهم", desc: "الذكاء المرتفع، حب الاستطلاع، الابتكار، مع احتمال وجود تحديات انفعالية أو اجتماعية، واكتشافهم بالمقاييس والملاحظة والترشيح." },
      { title: "أساليب الرعاية التربوية", desc: "التسريع الأكاديمي، الإثراء التربوي، والإرشاد التربوي والنفسي والمهني." },
      { title: "معلم الموهوبين والمؤسسات الداعمة", desc: "خصائص المعلم القادر على تحفيز التفكير العليا ودور المؤسسات التربوية والمجتمعية." }
    ],
    questions: [
      { type: "tf", q: "من مبررات رعاية الموهوبين قصور المناهج الجماعية.", answer: true },
      { type: "tf", q: "الطفل الموهوب لا يواجه أي مشكلات انفعالية أو اجتماعية أبداً.", answer: false },
      { type: "tf", q: "الإثراء التربوي يعمّق ويوسّع الخبرات التعليمية.", answer: true },
      { type: "tf", q: "التسريع الأكاديمي من أساليب رعاية الموهوبين.", answer: true },
      { type: "tf", q: "يكتفي اكتشاف الموهوبين بالسن الزمني فقط.", answer: false },
      { type: "mcq", q: "من أساليب رعاية الموهوبين:", options: ["التسريع والإثراء والإرشاد", "العزل والتهميش", "منع القراءة"], answer: 0 },
      { type: "mcq", q: "من خصائص الموهوبين:", options: ["سرعة التعلم وحب الاستطلاع والابتكار", "الجمود الفكري", "تجنب التفكير"], answer: 0 },
      { type: "mcq", q: "من أساليب اكتشاف الموهوبين:", options: ["المقاييس المقننة والملاحظة والترشيحات", "القرعة", "الصدفة فقط"], answer: 0 },
      { type: "mcq", q: "يهدف الإثراء التربوي إلى:", options: ["تعميق المعرفة والمهارات البحثية والإبداعية", "تقليل التعلم", "الحفظ فقط"], answer: 0 },
      { type: "mcq", q: "يتسم معلم الموهوبين بـ:", options: ["المرونة وتشجيع التفكير الإبداعي والناقد", "التلقين الجامد", "إحباط المبادرات"], answer: 0 },
      { type: "mcq", q: "قد يواجه الموهوب أحياناً:", options: ["الملل من التكرار أو الحساسية المفرطة", "فقدان القدرة على التفكير", "ضعف الفهم العام"], answer: 0 },
      { type: "mcq", q: "يشمل إرشاد الموهوبين الجوانب:", options: ["الأكاديمية والنفسية والمهنية", "المالية فقط", "البدنية فقط"], answer: 0 },
      { type: "mcq", q: "رعاية الموهوبين تعود بالنفع على:", options: ["الفرد والمجتمع معاً", "الفرد وحده", "لا أحد"], answer: 0 },
      { type: "mcq", q: "من عناصر التفكير الإبداعي:", options: ["الطلاقة والمرونة والأصالة", "التكرار الأعمى", "الجمود"], answer: 0 },
      { type: "mcq", q: "تحتاج رعاية الموهوبين إلى:", options: ["بيئة محفزة ومناهج مرنة", "بيئة مقيدة", "منع الأسئلة"], answer: 0 }
    ]
  },
  {
    id: 3,
    title: "الفصل الثالث: الإعاقة في ضوء القرآن والسنة",
    points: [
      { title: "التكريم الإلهي ورفض السخرية والتنابز", desc: "صون كرامة الإنسان ونهي الإسلام عن السخرية واللمز والتنابز بالألقاب." },
      { title: "هدي النبي ﷺ وعباقرة الإسلام رغم الإعاقة", desc: "إكرام ذوي الإعاقة وتمكينهم ونماذج بارزة مثل عبد الله بن عباس وابن أم مكتوم وطلحة بن عبيد الله وموسى بن نصير ومعاذ بن جبل." },
      { title: "الحقوق التربوية ومسؤولية الأسرة والدولة والمجتمع", desc: "حق الرعاية والتعليم والعيش الكريم وواجب الأسرة والدولة والمجتمع في الدعم والدمج." }
    ],
    questions: [
      { type: "tf", q: "نهى الإسلام عن السخرية واللمز والتنابز بالألقاب.", answer: true },
      { type: "tf", q: "أقرّ الإسلام عزل أصحاب الإعاقة ومنعهم من المشاركة.", answer: false },
      { type: "tf", q: "برز في التاريخ الإسلامي علماء وقادة رغم الإعاقة.", answer: true },
      { type: "tf", q: "الميزان في الإسلام هو التقوى والعمل الصالح.", answer: true },
      { type: "tf", q: "رعاية ذوي الإعاقة مسؤولية مشتركة.", answer: true },
      { type: "mcq", q: "من الصحابة والعلماء الوارد ذكرهم في الفصل:", options: ["عبد الله بن عباس ومعاذ بن جبل", "أبو جهل", "مسلمة الكذاب"], answer: 0 },
      { type: "mcq", q: "من الحقوق التي أكدها الإسلام لذوي الإعاقة:", options: ["التعليم والرعاية والعيش الكريم", "الحرمان من التعلم", "الاستبعاد"], answer: 0 },
      { type: "mcq", q: "تقوم مسؤولية رعاية ذوي الإعاقة على:", options: ["الأسرة والمجتمع والدولة", "جهة واحدة فقط", "إهمال الفئة"], answer: 0 },
      { type: "mcq", q: "من القيم الإسلامية في التعامل مع ذوي الإعاقة:", options: ["الرحمة والاحترام والتمكين", "السخرية", "التهميش"], answer: 0 },
      { type: "mcq", q: "تدل نماذج عباقرة الإسلام رغم الإعاقة على أن:", options: ["الإعاقة لا تمنع النبوغ والعطاء", "التميز محصور في الأصحاء بدنياً", "القدرات تتوقف"], answer: 0 },
      { type: "mcq", q: "من الصحابة الذين ذُكروا في الفصل أيضاً:", options: ["عبد الله بن أم مكتوم وطلحة بن عبيد الله", "عمر بن الخطاب فقط", "خالد بن الوليد فقط"], answer: 0 },
      { type: "mcq", q: "واجب المجتمع نحو ذوي الإعاقة يتمثل في:", options: ["التوعية وتذليل الصعاب والدمج", "الوصم بالألقاب", "العزل"], answer: 0 },
      { type: "mcq", q: "التمكين في الهدي النبوي يقوم على:", options: ["تقدير الكفاءة وإسناد الأدوار المناسبة", "إقصاء أصحاب الأعذار", "إهمالهم"], answer: 0 },
      { type: "mcq", q: "تهدف التربية الدينية في هذا الفصل إلى:", options: ["ترسيخ الكرامة الإنسانية والقبول", "تكريس الشفقة السلبية", "التمييز"], answer: 0 },
      { type: "mcq", q: "يتساوى الناس في الكرامة الإنسانية في الإسلام:", options: ["بغض النظر عن الهيئة أو القدرة البدنية", "حسب الشكل فقط", "حسب القوة البدنية فقط"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "الفصل الرابع: الإعاقة العقلية",
    points: [
      { title: "مفهوم الإعاقة العقلية وتعريفاتها", desc: "قصور في الأداء العقلي والسلوك التكيفي يظهر خلال مراحل النمو." },
      { title: "التصنيف والأسباب والخصائص", desc: "التصنيف التربوي (قابلون للتعلم، قابلون للتدريب، اعتماديون)، والأسباب الوراثية والبيئية، والخصائص النمائية والسلوكية." },
      { title: "طرق التدريس وصفات المعلم ومراكز الرعاية في غزة", desc: "التدريس بالمحسوسات والتدرج والتعزيز واللعب والقصص والتمثيل والتوجيه، ودور المعلم ومراكز غزة." }
    ],
    questions: [
      { type: "tf", q: "تظهر الإعاقة العقلية خلال مراحل النمو.", answer: true },
      { type: "tf", q: "لا توجد فروق فردية بين الأفراد ذوي الإعاقة العقلية.", answer: false },
      { type: "tf", q: "من فئات التصنيف التربوي القابلون للتعلم والقابلون للتدريب والاعتماديون.", answer: true },
      { type: "tf", q: "التعزيز الفوري والتدرج يساعدان في تعلم ذوي الإعاقة العقلية.", answer: true },
      { type: "tf", q: "الأسباب البيئية تقتصر على ما بعد الولادة فقط.", answer: false },
      { type: "mcq", q: "من التصنيف التربوي للإعاقة العقلية:", options: ["القابلون للتعلم والتدريب والاعتماديون", "الموهوبون", "المتفوقون"], answer: 0 },
      { type: "mcq", q: "من طرق التدريس المناسبة للإعاقة العقلية:", options: ["اللعب والقصص والتمثيل والتوجيه البدني واللفظي", "التجريد المجرد الصعب", "السرعة دون تكرار"], answer: 0 },
      { type: "mcq", q: "يشير السلوك التكيفي إلى:", options: ["المهارات الحياتية والاجتماعية اليومية", "الرياضيات المتقدمة", "الحفظ فقط"], answer: 0 },
      { type: "mcq", q: "من الأسباب أثناء الولادة:", options: ["نقص الأكسجين أو تعسر الولادة", "المذاكرة", "اللعب"], answer: 0 },
      { type: "mcq", q: "من صفات معلم الإعاقة العقلية:", options: ["الصبر والتدرج وتجزئة المهارات", "التسرع", "الإهمال"], answer: 0 },
      { type: "mcq", q: "تهدف مراكز الرعاية إلى:", options: ["تنمية الاستقلالية والمهارات اليومية", "عزل الطفل", "إيقاف النشاط"], answer: 0 },
      { type: "mcq", q: "من خصائص ذوي الإعاقة العقلية:", options: ["صعوبة التعميم والتجريد دون تدريب منظم", "القدرة الفائقة على التجريد", "الاستغناء عن التكرار"], answer: 0 },
      { type: "mcq", q: "من الأسباب الوراثية:", options: ["الاضطرابات الجينية والصبغية", "تغير الفصول", "الرياضة"], answer: 0 },
      { type: "mcq", q: "تقليل المشتتات في الصف يساعد على:", options: ["تركيز الانتباه", "زيادة الضوضاء", "تشتيت الذهن"], answer: 0 },
      { type: "mcq", q: "تؤدي مراكز الرعاية في غزة دوراً:", options: ["تربوياً وتأهيلياً مهماً", "هامشياً فقط", "إيوائياً مغلقاً فقط"], answer: 0 }
    ]
  },
  {
    id: 5,
    title: "الفصل الخامس: الإعاقة السمعية",
    points: [
      { title: "تركيب الأذن وآلية السمع ومفهوم الإعاقة السمعية", desc: "الأذن الخارجية والوسطى والداخلية، ونقل الصوت، ومفهوم الصمم وضعف السمع." },
      { title: "الأسباب والتشخيص والتدخل المبكر والخصائص", desc: "الأسباب الوراثية والبيئية، والقياس والتشخيص، وأهمية التدخل المبكر للنمو اللغوي والاجتماعي." },
      { title: "مهارات التواصل وطرق التدريس ومراكز التأهيل في غزة", desc: "التدريب السمعي، قراءة الشفاه، لغة الإشارة وأبجدية الأصابع، التواصل الكلي، وطرق التدريس ومراكز غزة." }
    ],
    questions: [
      { type: "tf", q: "تتكون الأذن من أذن خارجية ووسطى وداخلية.", answer: true },
      { type: "tf", q: "التدخل المبكر لا يفيد في الإعاقة السمعية.", answer: false },
      { type: "tf", q: "التواصل الكلي يجمع بين الوسائل اللفظية والإشارية والبصرية.", answer: true },
      { type: "tf", q: "قراءة الشفاه تعتمد على متابعة حركات الشفاه والوجه.", answer: true },
      { type: "tf", q: "الوسائل البصرية غير مفيدة للمعوقين سمعياً.", answer: false },
      { type: "mcq", q: "توجد العظيمات السمعية الثلاث في:", options: ["الأذن الوسطى", "الشبكية", "الأنف"], answer: 0 },
      { type: "mcq", q: "من مهارات التواصل للمعوقين سمعياً:", options: ["لغة الإشارة وقراءة الشفاه والتواصل الكلي", "التلميح الصوتي فقط", "تجنب النظر"], answer: 0 },
      { type: "mcq", q: "من طرق التدريس للمعوقين سمعياً:", options: ["التدريس من خلال البيئة والأسلوب التمثيلي والطريقة الفردية", "الإلقاء دون إيضاح", "تغطية الفم"], answer: 0 },
      { type: "mcq", q: "الصمم يعني:", options: ["فقدان السمع الذي يحول دون فهم الكلام عبر السمع حتى مع المعينات", "ضعفاً بسيطاً مؤقتاً", "إصابة عينية"], answer: 0 },
      { type: "mcq", q: "يساعد التدخل المبكر في:", options: ["دعم اكتساب اللغة والتواصل", "تأخير النمو", "إهمال السمع"], answer: 0 },
      { type: "mcq", q: "عند مخاطبة من يعتمد على قراءة الشفاه يُنصح بـ:", options: ["مواجهة الوجه بوضوح وإضاءة جيدة", "الحديث من الخلف", "تغطية الوجه"], answer: 0 },
      { type: "mcq", q: "من الأسباب البيئية للإعاقة السمعية:", options: ["الالتهابات وبعض الأدوية والإصابات", "القراءة", "الرسم"], answer: 0 },
      { type: "mcq", q: "تُعد الوسائل البصرية للمعوق سمعياً:", options: ["ضرورة لتوضيح المفاهيم", "غير مهمة", "عائقاً"], answer: 0 },
      { type: "mcq", q: "تقدم مراكز التأهيل في غزة:", options: ["التأهيل السمعي واللغوي والتربوي", "العزل فقط", "إلغاء المعينات"], answer: 0 },
      { type: "mcq", q: "أبجدية الأصابع تُستخدم لـ:", options: ["تهجئة الحروف والكلمات بالإشارة", "قياس النظر", "فحص السمع الطبي"], answer: 0 }
    ]
  },
  {
    id: 6,
    title: "الفصل السادس: الإعاقة البصرية",
    points: [
      { title: "مفهوم الإعاقة البصرية والتصنيف وأشكال ضعف البصر", desc: "التعريف القانوني والتربوي، والمكفوفون والمبصرون جزئياً، وقصر وطول النظر واللابؤرية والجلاكوما والماء الأبيض والحول والرأرأة." },
      { title: "التشخيص والأسباب والخصائص", desc: "الفحص الطبي ولوحة سنلن ومؤشرات الملاحظة، والأسباب والخصائص النمائية." },
      { title: "البرامج التربوية والتنقل والتوجه والتعامل السليم", desc: "برايل والخط المكبر والمواد السمعية، والتنقل والتعرف والتوجه والاتجاهات، وأساليب التعامل السليم ومراكز غزة." }
    ],
    questions: [
      { type: "tf", q: "يُصنف المعوقون بصرياً إلى مكفوفين ومبصرين جزئياً.", answer: true },
      { type: "tf", q: "طريقة برايل نظام لمسي للقراءة والكتابة.", answer: true },
      { type: "tf", q: "من الصواب جر الكفيف فجأة دون استئذان أو توضيح.", answer: false },
      { type: "tf", q: "قصر النظر وطول النظر والماء الأبيض من المشكلات البصرية.", answer: true },
      { type: "tf", q: "يمكن للمبصر جزئياً الإفادة من بقايا البصر والخط المكبر.", answer: true },
      { type: "mcq", q: "الوسيلة الأساسية للقراءة والكتابة للكفيف هي:", options: ["طريقة برايل", "لغة الإشارة", "لوحة سنلن"], answer: 0 },
      { type: "mcq", q: "تشمل مهارات التنقل والتوجه للكفيف:", options: ["الاتجاهات والعلامات والتنظيمات المكانية والعصا البيضاء", "تجنب معرفة الاتجاهات", "السير دون تنبيه"], answer: 0 },
      { type: "mcq", q: "من أشكال ضعف البصر:", options: ["قصر النظر وطول النظر واللابؤرية والماء الأبيض", "التهاب الأذن", "ضعف النطق"], answer: 0 },
      { type: "mcq", q: "عند إرشاد الكفيف في السير:", options: ["يُمسك بذراع المرشد مع التنبيه المسبق للعوائق", "يُدفع للأمام", "يُترك في الزحام"], answer: 0 },
      { type: "mcq", q: "تُستخدم لوحة سنلن لـ:", options: ["قياس حدة الإبصار", "قياس السمع", "قياس الذكاء"], answer: 0 },
      { type: "mcq", q: "من التعامل السليم مع الكفيف:", options: ["مخاطبته باسمه وبنبرة طبيعية", "رفع الصوت بشدة", "تجاهله"], answer: 0 },
      { type: "mcq", q: "من وسائل المبصرين جزئياً:", options: ["الخط المكبر والعدسات والإضاءة المناسبة", "إطفاء النور", "حجب النصوص"], answer: 0 },
      { type: "mcq", q: "تهدف مهارات التوجه والحركة إلى:", options: ["الحركة الآمنة والمستقلة", "تقييد الحركة", "الاعتماد الكلي"], answer: 0 },
      { type: "mcq", q: "من مؤشرات المشكلة البصرية:", options: ["تقريب الكتاب جداً أو فرك العينين أو تضييق العينين", "الوضوح التام", "عدم الإجهاد"], answer: 0 },
      { type: "mcq", q: "يتطلب دمج المعوقين بصرياً:", options: ["مناهج ميسرة ووسائل لمسية وسمعية", "إهمال التجهيزات", "العزل"], answer: 0 }
    ]
  },
  {
    id: 7,
    title: "الفصل السابع: الإعاقة الجسمية (الحركية) والصحية",
    points: [
      { title: "مفهوم الإعاقة الجسمية والحركية والصحية وتصنيفاتها", desc: "الشلل الدماغي، شلل الأطفال، بتر الأطراف، الأمراض العصبية والعضلية، تشوهات الهيئة، وسوء التغذية." },
      { title: "الآثار والقياس والتشخيص والخصائص وكفايات المعلم", desc: "الآثار النفسية والاجتماعية والتعليمية، والتشخيص متعدد التخصصات، وكفايات المعلم." },
      { title: "التأهيل وتكييف البيئة وطرق التعليم والإرشاد", desc: "التأهيل الطبي والمهني والاجتماعي، وتكييف المدرسة والمنزل وإزالة العوائق، والتدرج والتعلم التعاوني والإرشاد الأسري." }
    ],
    questions: [
      { type: "tf", q: "الإعاقة الجسمية تعني دائماً وجود إعاقة عقلية.", answer: false },
      { type: "tf", q: "يشمل التأهيل الجوانب الطبية والمهنية والاجتماعية.", answer: true },
      { type: "tf", q: "إزالة العوائق المعمارية وتكييف المقاعد يسهّلان التعلم.", answer: true },
      { type: "tf", q: "التعلم التعاوني وتجزئة المهارات من طرق التعليم المناسبة.", answer: true },
      { type: "tf", q: "الإرشاد الأسري غير مهم لذوي الإعاقة الحركية.", answer: false },
      { type: "mcq", q: "من فئات الفصل السابع:", options: ["الشلل الدماغي وشلل الأطفال وبتر الأطراف والأمراض المزمنة", "عسر القراءة فقط", "ضعف السمع الطفيف"], answer: 0 },
      { type: "mcq", q: "من تكييف البيئة المدرسية:", options: ["المنحدرات وتوسيع الممرات وتهيئة المقاعد", "وضع العوائق", "صعوبة الوصول"], answer: 0 },
      { type: "mcq", q: "يهدف التأهيل المهني إلى:", options: ["إعداد الفرد لعمل أو مهنة مناسبة لقدراته", "منع العمل", "إلغاء التدريب"], answer: 0 },
      { type: "mcq", q: "عند تعليم ذوي الإعاقة الحركية يُراعى:", options: ["مراعاة الإجهاد والوضعية المناسبة وتنويع الأنشطة", "إرهاقهم بدنياً", "تجاهل الأجهزة المساعدة"], answer: 0 },
      { type: "mcq", q: "يركز التأهيل الاجتماعي على:", options: ["التكيف الاجتماعي والمشاركة المجتمعية", "العزلة", "القطيعة"], answer: 0 },
      { type: "mcq", q: "يتم التشخيص غالباً عبر:", options: ["فريق متعدد التخصصات", "شخص واحد دون تقارير", "التخمين"], answer: 0 },
      { type: "mcq", q: "من الآثار النفسية المحتملة عند غياب الدعم:", options: ["الإحباط أو تدني تقدير الذات", "انعدام المشاعر", "تحسن تلقائي دون دعم"], answer: 0 },
      { type: "mcq", q: "تساعد الأجهزة المساعدة في:", options: ["تعزيز الاستقلالية وتسهيل الأداء", "تعقيد الحركة", "إلغاء التكييف"], answer: 0 },
      { type: "mcq", q: "من كفايات المعلم:", options: ["تعديل الأنشطة والتعاون مع الأسرة والمختصين", "الجمود", "إهمال السلامة"], answer: 0 },
      { type: "mcq", q: "من الحالات الصحية المزمنة:", options: ["الربو أو السكري أو أمراض القلب أو فقر الدم المزمن", "زكام ليوم واحد", "تغير لون الملابس"], answer: 0 }
    ]
  },
  {
    id: 8,
    title: "الفصل الثامن: صعوبات التعلم",
    points: [
      { title: "مفهوم صعوبات التعلم وتباين القدرة عن التحصيل", desc: "اضطراب في العمليات النفسية المرتبطة باللغة والفهم وتباين القدرة عن التحصيل والفرق عن بطء التعلم والتأخر الدراسي." },
      { title: "التصنيف (النمائية والأكاديمية) والعلامات والأسباب", desc: "الصعوبات النمائية (الانتباه، الذاكرة، الإدراك، التفكير) والأكاديمية (القراءة Dyslexia، الكتابة Dysgraphia، الحساب Dyscalculia)." },
      { title: "التشخيص والبرامج التربوية وإرشادات المعلم والأسرة", desc: "التشخيص الدقيق، البرنامج الفردي، التدرج والوسائل متعددة الحواس، وتعزيز الثقة وتعاون الأسرة والمدرسة." }
    ],
    questions: [
      { type: "tf", q: "تظهر لدى ذوي صعوبات التعلم فجوة بين القدرة العقلية والتحصيل الفعلي.", answer: true },
      { type: "tf", q: "صعوبات التعلم تعود إلى تخلف عقلي عام أو إعاقة حسية.", answer: false },
      { type: "tf", q: "تُصنف صعوبات التعلم إلى نمائية وأكاديمية.", answer: true },
      { type: "tf", q: "عسر القراءة وعسر الحساب من صعوبات التعلم الأكاديمية.", answer: true },
      { type: "tf", q: "البرنامج التعليمي الفردي يخدم الطالب ذي صعوبات التعلم.", answer: true },
      { type: "mcq", q: "صعوبة القراءة وفك الرموز تسمى:", options: ["عسر القراءة (Dyslexia)", "الدمج المكاني", "الترفيع"], answer: 0 },
      { type: "mcq", q: "صعوبة الحساب والمفاهيم العددية تسمى:", options: ["عسر الحساب (Dyscalculia)", "الضعف السمعي", "التسريع"], answer: 0 },
      { type: "mcq", q: "من الصعوبات النمائية:", options: ["صعوبات الانتباه والذاكرة والإدراك والتفكير", "بتر الأطراف", "الماء الأبيض"], answer: 0 },
      { type: "mcq", q: "من أساليب تدريس صعوبات التعلم:", options: ["التدرج وتجزئة المهام والوسائل متعددة الحواس", "تكديس الواجبات دون توجيه", "الإحباط"], answer: 0 },
      { type: "mcq", q: "تختلف صعوبات التعلم عن بطء التعلم بأنها:", options: ["نوعية في مهارات محددة مع تباين عن القدرة", "انخفاض عام شامل", "قلة دافعية فقط"], answer: 0 },
      { type: "mcq", q: "من إرشادات الأسرة:", options: ["توفير جو هادئ وداعم وتنظيم الوقت والتعاون مع المعلم", "السخرية", "الإهمال"], answer: 0 },
      { type: "mcq", q: "صعوبة الكتابة والتعبير الكتابي تسمى:", options: ["عسر الكتابة (Dysgraphia)", "التدريب السمعي", "التأهيل المهني"], answer: 0 },
      { type: "mcq", q: "يفيد التشخيص المبكر في:", options: ["تقليل الفجوات الأكاديمية والمشكلات الانفعالية", "تأخير التدخل", "زيادة الإحباط"], answer: 0 },
      { type: "mcq", q: "تُقدم التعليمات لمن لديه صعوبة انتباه بأسلوب:", options: ["واضح ومختصر ومباشر", "طويل ومعقد", "متداخل"], answer: 0 },
      { type: "mcq", q: "تعتمد خطة العلاج الفعالة على:", options: ["تكامل المعلم والاختصاصي والأسرة والبرنامج الفردي", "التخمين", "إهمال نقاط القوة"], answer: 0 }
    ]
  }
];

let appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
let timerId = null;
const el = {};

function cacheDom() {
  document.querySelectorAll("[id]").forEach((node) => {
    el[node.id] = node;
  });
}

function loadStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (raw && typeof raw === "object") {
      appState = {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
        ...raw,
        settings: {
          ...JSON.parse(JSON.stringify(DEFAULT_STATE.settings)),
          ...(raw.settings || {}),
          chapters: {
            ...buildDefaultChaptersMap(),
            ...((raw.settings && raw.settings.chapters) || {})
          }
        },
        results: Array.isArray(raw.results) ? raw.results : []
      };
    }
  } catch (_) {}
}

function saveStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (_) {}
}

async function pullCloud() {
  try {
    const [sResp, rResp] = await Promise.all([
      fetch(`${FIREBASE_DB_URL}/settings.json`),
      fetch(`${FIREBASE_DB_URL}/results.json`)
    ]);
    if (!sResp.ok || !rResp.ok) return;
    const cSettings = await sResp.json();
    const cResults = await rResp.json();

    if (cSettings && typeof cSettings === "object") {
      appState.settings = {
        ...JSON.parse(JSON.stringify(DEFAULT_STATE.settings)),
        ...cSettings,
        chapters: {
          ...buildDefaultChaptersMap(),
          ...(cSettings.chapters || {})
        }
      };
    }
    if (cResults && typeof cResults === "object") {
      appState.results = Array.isArray(cResults) ? cResults : Object.values(cResults);
    }
    saveStorage();
    renderPortal();
  } catch (_) {}
}

async function pushSettingsCloud() {
  saveStorage();
  try {
    await fetch(`${FIREBASE_DB_URL}/settings.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appState.settings)
    });
  } catch (_) {}
}

async function pushResultCloud(entry) {
  appState.results.unshift(entry);
  saveStorage();
  try {
    await fetch(`${FIREBASE_DB_URL}/results.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    });
  } catch (_) {}
}

function applyAppearance() {
  const s = appState.settings;
  document.documentElement.style.setProperty("--primary", s.primaryColor || "#0f4c81");
  document.documentElement.style.setProperty("--secondary", s.secondaryColor || "#0d9488");
  el.siteTitle.textContent = s.siteTitle || DEFAULT_STATE.settings.siteTitle;
  el.announcementText.textContent = s.announcement || DEFAULT_STATE.settings.announcement;

  if (s.bgUrl && s.bgUrl.trim()) {
    el.bgLayer.style.backgroundImage = `url("${s.bgUrl.trim()}")`;
  } else {
    el.bgLayer.style.backgroundImage = "none";
  }

  if (s.logoRightUrl && s.logoRightUrl.trim()) {
    el.logoRight.src = s.logoRightUrl.trim();
    el.logoRight.classList.remove("hidden");
  } else {
    el.logoRight.classList.add("hidden");
  }

  if (s.logoLeftUrl && s.logoLeftUrl.trim()) {
    el.logoLeft.src = s.logoLeftUrl.trim();
    el.logoLeft.classList.remove("hidden");
  } else {
    el.logoLeft.classList.add("hidden");
  }
}

function canOpenChapter(chapterId) {
  if (!appState.settings.sequentialLock || chapterId <= 1) return true;
  if (!appState.session || appState.session.role !== "student") return true;
  return appState.results.some(
    (r) => r.studentName === appState.session.name && Number(r.chapterId) === chapterId - 1
  );
}

function alreadySubmittedChapter(chapterId) {
  if (!appState.session || appState.session.role !== "student") return false;
  return appState.results.some(
    (r) => r.studentName === appState.session.name && Number(r.chapterId) === Number(chapterId)
  );
}

function fillSelects() {
  const html = CHAPTERS.map((c) => `<option value="${c.id}">${c.title}</option>`).join("");
  el.summaryChapterSelect.innerHTML = html;
  el.lectureChapterSelect.innerHTML = html;
  el.quizChapterSelect.innerHTML = html;
  el.adminTargetChapter.innerHTML = html;
}

function renderPortal() {
  applyAppearance();

  const isAdmin = appState.session && appState.session.role === "admin";
  if (appState.settings.maintenanceMode && !isAdmin) {
    el.maintenanceBox.classList.remove("hidden");
    el.maintenanceDesc.textContent =
      appState.settings.maintenanceText || DEFAULT_STATE.settings.maintenanceText;
    el.authSection.classList.add("hidden");
    el.studentSection.classList.add("hidden");
    el.adminSection.classList.add("hidden");
    el.logoutBtn.classList.add("hidden");
    return;
  }

  el.maintenanceBox.classList.add("hidden");
  el.authSection.classList.add("hidden");
  el.studentSection.classList.add("hidden");
  el.adminSection.classList.add("hidden");
  el.logoutBtn.classList.add("hidden");

  if (!appState.session) {
    el.authSection.classList.remove("hidden");
    return;
  }

  el.logoutBtn.classList.remove("hidden");

  if (isAdmin) {
    el.adminSection.classList.remove("hidden");
    fillAdminFields();
    renderAdminResults();
  } else {
    el.studentSection.classList.remove("hidden");
    el.studentGreeting.textContent = appState.session.name;
    el.studentMeta.textContent = appState.session.uniId ? `الرقم الجامعي: ${appState.session.uniId}` : "";
    renderSummary();
    renderLecture();
    renderQuiz();
    renderStudentCerts();
  }
}

function renderSummary() {
  const chId = Number(el.summaryChapterSelect.value || 1);
  const ch = CHAPTERS.find((c) => c.id === chId) || CHAPTERS[0];

  if (!canOpenChapter(ch.id)) {
    el.summaryContent.innerHTML = `<div class="msg-error">يجب إنجاز الفصل السابق أولاً قبل فتح هذا الفصل.</div>`;
    return;
  }

  el.summaryContent.innerHTML =
    `<h4>${ch.title}</h4>` +
    ch.points
      .map(
        (p) => `
      <div class="lesson-item">
        <strong>${p.title}</strong>
        <p>${p.desc}</p>
      </div>
    `
      )
      .join("");
}

function renderLecture() {
  const chId = Number(el.lectureChapterSelect.value || 1);
  const ch = CHAPTERS.find((c) => c.id === chId) || CHAPTERS[0];
  const cfg = appState.settings.chapters[ch.id] || {};

  if (!canOpenChapter(ch.id)) {
    el.lectureContent.innerHTML = `<div class="msg-error">يجب إنجاز الفصل السابق أولاً قبل فتح محاضرة هذا الفصل.</div>`;
    return;
  }

  if (!cfg.lectureVisible) {
    el.lectureContent.innerHTML = `<div class="msg-error">المحاضرة مخفية حالياً.</div>`;
    return;
  }

  el.lectureContent.innerHTML = `
    <h4>${cfg.lectureTitle || ch.title}</h4>
    <p>${cfg.lectureBody || ""}</p>
    ${cfg.lectureLink ? `<p><a href="${cfg.lectureLink}" target="_blank" rel="noopener noreferrer">فتح المحاضرة</a></p>` : ""}
  `;
}

function clearTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  el.quizCountdown.classList.add("hidden");
}

function runTimer(minutes, onTimeUp) {
  clearTimer();
  let sec = Math.max(1, Number(minutes || 20)) * 60;
  el.quizCountdown.classList.remove("hidden");

  const tick = () => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    el.quizCountdown.textContent = `${m}:${s}`;
    if (sec <= 0) {
      clearTimer();
      onTimeUp();
      return;
    }
    sec -= 1;
  };

  tick();
  timerId = setInterval(tick, 1000);
}

function renderQuiz() {
  clearTimer();
  el.quizStatusMsg.classList.add("hidden");
  el.quizForm.innerHTML = "";
  el.quizScoreBox.classList.add("hidden");
  el.quizCorrectionBox.classList.add("hidden");

  const chId = Number(el.quizChapterSelect.value || 1);
  const ch = CHAPTERS.find((c) => c.id === chId) || CHAPTERS[0];
  const cfg = appState.settings.chapters[ch.id] || {};

  if (!canOpenChapter(ch.id)) {
    el.quizStatusMsg.textContent = "لا يمكنك دخول هذا الاختبار قبل إنجاز الفصل السابق.";
    el.quizStatusMsg.classList.remove("hidden");
    return;
  }

  const now = Date.now();
  const openMs = cfg.openAt ? new Date(cfg.openAt).getTime() : null;
  const closeMs = cfg.closeAt ? new Date(cfg.closeAt).getTime() : null;

  if (openMs && now < openMs) {
    el.quizStatusMsg.textContent = `يفتح الاختبار في: ${new Date(openMs).toLocaleString("ar-EG")}`;
    el.quizStatusMsg.classList.remove("hidden");
    return;
  }

  if (closeMs && now > closeMs) {
    el.quizStatusMsg.textContent = "انتهى وقت فتح الاختبار.";
    el.quizStatusMsg.classList.remove("hidden");
    return;
  }

  if (cfg.singleAttempt && alreadySubmittedChapter(ch.id)) {
    el.quizStatusMsg.textContent = "تم أداء هذا الاختبار مسبقاً (مسموح بمرة واحدة فقط).";
    el.quizStatusMsg.classList.remove("hidden");
    return;
  }

  el.quizForm.innerHTML =
    ch.questions
      .map((item, idx) => {
        if (item.type === "tf") {
          return `
            <div class="q-box">
              <div><strong>${idx + 1}. ${item.q}</strong></div>
              <label class="opt-row"><input type="radio" name="item_${idx}" value="true" /> صح</label>
              <label class="opt-row"><input type="radio" name="item_${idx}" value="false" /> خطأ</label>
            </div>
          `;
        }
        return `
          <div class="q-box">
            <div><strong>${idx + 1}. ${item.q}</strong></div>
            ${item.options
              .map(
                (op, oIdx) => `
              <label class="opt-row"><input type="radio" name="item_${idx}" value="${oIdx}" /> ${op}</label>
            `
              )
              .join("")}
          </div>
        `;
      })
      .join("") + `<button class="btn btn-primary full" type="submit">تسليم الاختبار</button>`;

  runTimer(cfg.durationMinutes || 20, () => finishQuiz(ch, cfg));
}

function getRating(pct) {
  const fail = Number(appState.settings.failPct ?? 60);
  const pass = Number(appState.settings.passPct ?? 60);
  const cert = Number(appState.settings.certPct ?? 90);

  if (pct >= cert) return "امتياز";
  if (pct >= pass) return "ناجح";
  if (pct < fail) return "راسب";
  return "مقبول";
}

async function finishQuiz(ch, cfg) {
  clearTimer();

  let rightCount = 0;
  const details = ch.questions.map((item, idx) => {
    const picked = el.quizForm.querySelector(`input[name="item_${idx}"]:checked`);
    const val = picked ? picked.value : null;
    let ok = false;
    let rightLabel = "";
    let chosenLabel = "";

    if (item.type === "tf") {
      ok = val !== null && String(item.answer) === val;
      rightLabel = item.answer ? "صح" : "خطأ";
      chosenLabel = val === null ? "بدون إجابة" : val === "true" ? "صح" : "خطأ";
    } else {
      ok = val !== null && Number(item.answer) === Number(val);
      rightLabel = item.options[Number(item.answer)];
      chosenLabel = val === null ? "بدون إجابة" : item.options[Number(val)];
    }

    if (ok) rightCount += 1;
    return { q: item.q, chosenLabel, rightLabel, ok };
  });

  const pct = Math.round((rightCount / ch.questions.length) * 100);
  const rating = getRating(pct);
  const certThreshold = Number(appState.settings.certPct ?? 90);

  const entry = {
    studentName: appState.session.name,
    uniId: appState.session.uniId || "",
    chapterId: ch.id,
    chapterTitle: ch.title,
    pct,
    rating,
    hasCert: pct >= certThreshold
  };

  await pushResultCloud(entry);
  el.quizForm.innerHTML = "";

  if (cfg.showScore !== false) {
    el.quizScoreBox.textContent = `الدرجة: ${pct}% — التقدير: ${rating}`;
    el.quizScoreBox.classList.remove("hidden");
  }

  if (cfg.showCorrection !== false) {
    el.quizCorrectionBox.innerHTML = details
      .map(
        (d, i) => `
      <div class="corr-item">
        <div><strong>${i + 1}. ${d.q}</strong></div>
        <div>إجابتك: ${d.chosenLabel} (${d.ok ? "صحيح" : "خطأ"})</div>
        <div>الصحيح: <strong>${d.rightLabel}</strong></div>
      </div>
    `
      )
      .join("");
    el.quizCorrectionBox.classList.remove("hidden");
  }

  renderStudentCerts();
  renderSummary();
  renderLecture();
}

function renderStudentCerts() {
  if (!appState.session || appState.session.role !== "student") return;
  const mine = appState.results.filter((r) => r.studentName === appState.session.name);

  if (!mine.length) {
    el.studentCertsList.innerHTML = `<p class="muted">لا توجد نتائج بعد.</p>`;
    el.certificateSheetWrap.classList.add("hidden");
    return;
  }

  el.studentCertsList.innerHTML = mine
    .map(
      (r, index) => `
      <div class="cert-card">
        <div><strong>${r.chapterTitle}</strong></div>
        <div>الدرجة: <strong>${r.pct}%</strong></div>
        <div>التقدير: <strong>${r.rating}</strong></div>
        ${
          r.hasCert
            ? `<button class="btn btn-primary full" type="button" onclick="openCert(${index})">إظهار الشهادة</button>`
            : ""
        }
      </div>
    `
    )
    .join("");
}

window.openCert = function (idx) {
  const mine = appState.results.filter((r) => r.studentName === appState.session.name);
  const item = mine[idx];
  if (!item || !item.hasCert) return;

  const platformTitle = appState.settings.siteTitle || DEFAULT_STATE.settings.siteTitle;

  el.certificateSheetWrap.classList.remove("hidden");
  el.certificateSheetWrap.innerHTML = `
    <div class="certificate-box">
      <p class="cert-verse">﴿ يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ﴾</p>
      <p class="cert-course-line">مساق رعاية ذوي الاحتياجات الخاصة</p>
      <p class="cert-body-text">
        تشهد منصة <strong>${platformTitle}</strong> بأن الطالب/ة <strong>${item.studentName}</strong> قد اجتاز اختبار <strong>${item.chapterTitle}</strong> بدرجة <strong>${item.pct}%</strong> بتقدير <strong>${item.rating}</strong>
      </p>
      <div class="cert-closing-block">
        <div>نسأل الله المزيد من التفوق والنجاح</div>
        <div>منصة مساق رعاية ذوي الاحتياجات الخاصة</div>
        <div>إعداد أ. محمد حمد</div>
        <div>لكم منا فائق الاحترام</div>
      </div>
    </div>
  `;
};

function fillAdminFields() {
  const s = appState.settings;
  el.adminMaintenanceToggle.checked = Boolean(s.maintenanceMode);
  el.adminMaintenanceText.value = s.maintenanceText || "";
  el.adminSequentialToggle.checked = Boolean(s.sequentialLock);
  el.adminSiteTitle.value = s.siteTitle || "";
  el.adminAnnouncement.value = s.announcement || "";
  el.adminPrimaryColor.value = s.primaryColor || "#0f4c81";
  el.adminSecondaryColor.value = s.secondaryColor || "#0d9488";
  el.adminBgUrl.value = s.bgUrl || "";
  el.adminLogoRightUrl.value = s.logoRightUrl || "";
  el.adminLogoLeftUrl.value = s.logoLeftUrl || "";

  el.adminStudentPass.value = s.studentPass || "";
  el.adminFailPct.value = s.failPct ?? 60;
  el.adminPassPct.value = s.passPct ?? 60;
  el.adminCertPct.value = s.certPct ?? 90;

  fillAdminChapterFields();
}

function fillAdminChapterFields() {
  const chId = Number(el.adminTargetChapter.value || 1);
  const cfg = appState.settings.chapters[chId] || buildDefaultChaptersMap()[chId];

  el.adminOpenTime.value = cfg.openAt || "";
  el.adminCloseTime.value = cfg.closeAt || "";
  el.adminDurationMin.value = cfg.durationMinutes || 20;
  el.adminSingleAttempt.checked = Boolean(cfg.singleAttempt);
  el.adminShowScore.checked = cfg.showScore !== false;
  el.adminShowCorrection.checked = cfg.showCorrection !== false;

  el.adminLectureTitle.value = cfg.lectureTitle || "";
  el.adminLectureLink.value = cfg.lectureLink || "";
  el.adminLectureBody.value = cfg.lectureBody || "";
  el.lectureVisibilityState.textContent = cfg.lectureVisible ? "الحالة الحالية: ظاهر للطلاب" : "الحالة الحالية: مخفي لدى الطلاب";
}

function renderAdminResults() {
  if (!appState.results.length) {
    el.adminResultsTbody.innerHTML = `<tr><td colspan="4">لا توجد نتائج</td></tr>`;
    return;
  }
  el.adminResultsTbody.innerHTML = appState.results
    .map(
      (r) => `
      <tr>
        <td>${r.studentName}</td>
        <td>${r.chapterTitle}</td>
        <td>${r.pct}%</td>
        <td>${r.rating}</td>
      </tr>
    `
    )
    .join("");
}

function showAdminSaved(msg) {
  el.adminSavedMsg.textContent = msg;
  el.adminSavedMsg.classList.remove("hidden");
}

function bindAll() {
  el.studentLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (el.studentPassword.value !== String(appState.settings.studentPass)) {
      el.authError.textContent = "بيانات الدخول غير صحيحة.";
      el.authError.classList.remove("hidden");
      return;
    }
    appState.session = {
      role: "student",
      name: el.studentQuadName.value.trim(),
      uniId: el.studentUniId.value.trim()
    };
    saveStorage();
    el.authError.classList.add("hidden");
    renderPortal();
  });

  el.adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (el.adminPassword.value !== ADMIN_PASSCODE) {
      el.authError.textContent = "بيانات الدخول غير صحيحة.";
      el.authError.classList.remove("hidden");
      return;
    }
    appState.session = { role: "admin", name: "المدير" };
    saveStorage();
    el.authError.classList.add("hidden");
    renderPortal();
  });

  el.logoutBtn.addEventListener("click", () => {
    clearTimer();
    appState.session = null;
    saveStorage();
    renderPortal();
  });

  document.querySelectorAll(".btn-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".student-panel").forEach((p) => p.classList.add("hidden"));
      btn.classList.add("active");
      el[btn.dataset.panel].classList.remove("hidden");
    });
  });

  el.summaryChapterSelect.addEventListener("change", renderSummary);
  el.lectureChapterSelect.addEventListener("change", renderLecture);
  el.quizChapterSelect.addEventListener("change", renderQuiz);
  el.adminTargetChapter.addEventListener("change", fillAdminChapterFields);

  el.quizForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const chId = Number(el.quizChapterSelect.value || 1);
    const ch = CHAPTERS.find((c) => c.id === chId) || CHAPTERS[0];
    const cfg = appState.settings.chapters[ch.id] || {};
    finishQuiz(ch, cfg);
  });

  el.savePortalBtn.addEventListener("click", async () => {
    appState.settings.maintenanceMode = el.adminMaintenanceToggle.checked;
    appState.settings.maintenanceText =
      el.adminMaintenanceText.value.trim() || DEFAULT_STATE.settings.maintenanceText;
    appState.settings.sequentialLock = el.adminSequentialToggle.checked;
    appState.settings.siteTitle = el.adminSiteTitle.value.trim() || DEFAULT_STATE.settings.siteTitle;
    appState.settings.announcement =
      el.adminAnnouncement.value.trim() || DEFAULT_STATE.settings.announcement;
    appState.settings.primaryColor = el.adminPrimaryColor.value;
    appState.settings.secondaryColor = el.adminSecondaryColor.value;
    appState.settings.bgUrl = el.adminBgUrl.value.trim();
    appState.settings.logoRightUrl = el.adminLogoRightUrl.value.trim();
    appState.settings.logoLeftUrl = el.adminLogoLeftUrl.value.trim();

    await pushSettingsCloud();
    applyAppearance();
    showAdminSaved("تم الحفظ");
  });

  el.toggleLectureVisibilityBtn.addEventListener("click", async () => {
    const chId = Number(el.adminTargetChapter.value || 1);
    const cur = appState.settings.chapters[chId] || buildDefaultChaptersMap()[chId];
    cur.lectureVisible = !cur.lectureVisible;
    appState.settings.chapters[chId] = cur;
    fillAdminChapterFields();
    await pushSettingsCloud();
    showAdminSaved("تم الحفظ");
  });

  el.saveChapterAndGradesBtn.addEventListener("click", async () => {
    appState.settings.studentPass = el.adminStudentPass.value || DEFAULT_STATE.settings.studentPass;
    appState.settings.failPct = Number(el.adminFailPct.value);
    appState.settings.passPct = Number(el.adminPassPct.value);
    appState.settings.certPct = Number(el.adminCertPct.value);

    const chId = Number(el.adminTargetChapter.value || 1);
    const prevCfg = appState.settings.chapters[chId] || buildDefaultChaptersMap()[chId];

    appState.settings.chapters[chId] = {
      ...prevCfg,
      openAt: el.adminOpenTime.value,
      closeAt: el.adminCloseTime.value,
      durationMinutes: Number(el.adminDurationMin.value) || 20,
      singleAttempt: el.adminSingleAttempt.checked,
      showScore: el.adminShowScore.checked,
      showCorrection: el.adminShowCorrection.checked,
      lectureTitle: el.adminLectureTitle.value.trim(),
      lectureLink: el.adminLectureLink.value.trim(),
      lectureBody: el.adminLectureBody.value.trim()
    };

    await pushSettingsCloud();
    showAdminSaved("تم الحفظ");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cacheDom();
  loadStorage();
  fillSelects();
  bindAll();
  renderPortal();
  pullCloud();
});
