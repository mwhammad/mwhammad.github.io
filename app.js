const FIREBASE_DB_URL = "https://school-platform-69408-default-rtdb.europe-west1.firebasedatabase.app";
const ADMIN_PASSCODE = "admin2026";
const STORAGE_KEYS = {
  settings: "special_ed_platform_settings_v1",
  results: "special_ed_platform_results_v1",
  session: "special_ed_platform_session_v1"
};

const DEFAULT_SETTINGS = {
  siteTitle: "منصة رعاية ذوي الاحتياجات الخاصة",
  announcement: "أهلاً بكم في منصة مساق «رعاية ذوي الاحتياجات الخاصة» — إعداد أ. محمد حمد (طالب بالكلية الجامعية للعلوم التطبيقية).",
  studentPass: "2026",
  passScore: 60,
  excellenceScore: 90,
  allowLogin: true,
  allowSummaries: true,
  allowChapterQuizzes: true,
  allowFinalExam: true,
  allowCertificates: true
};

const CHAPTERS_DATA = [
  {
    id: 1,
    title: "الفصل الأول: مفاهيم وقضايا أساسية في التربية الخاصة",
    summary: "يناقش الفصل مفهوم التربية الخاصة وتعريفاتها، وفئات الأطفال غير العاديين، والمصطلحات الأساسية (الضعف Impairment، ضعف القدرة Disability، الإعاقة Handicap، الحالات الخاصة Exceptionalities)، وواقع ذوي الإعاقة في فلسطين ومحافظات غزة، وأهداف التربية الخاصة واستراتيجياتها (الشمول، اللامركزية، سهولة الوصول، الدمج، التنسيق، الواقعية، التكاملية، توفر المهنيين)، ومراحل التنظيم الهرمي لبرامج التربية الخاصة، ومشاركة أولياء الأمور وتقنيات التدريس.",
    points: [
      "يشمل الأطفال ذوي الاحتياجات الخاصة المعوقين والموهوبين والمتفوقين الذين ينحرفون انحرافاً ملحوظاً عن المتوسط العام.",
      "الدمج أنواع: وظيفي، ومكاني (صف خاص في مدرسة عادية)، واجتماعي.",
      "التنظيم الهرمي للبرامج يبدأ من مراكز الإقامة الكاملة ثم النهارية والصفوف الخاصة ثم الدمج الأكاديمي والدمج الاجتماعي."
    ],
    questions: [
      { type: "tf", q: "التربية الخاصة تهتم بالمعوقين فقط ولا تشمل الموهوبين والمتفوقين.", answer: false },
      { type: "tf", q: "الدمج المكاني يأخذ شكل صف خاص ملحق بالمدرسة العادية.", answer: true },
      { type: "mcq", q: "أي مما يلي يُعد من استراتيجيات التربية الخاصة الواردة في الفصل الأول؟", options: ["الشمول واللامركزية", "المركزية المطلقة", "العزل الدائم"], answer: 0 },
      { type: "mcq", q: "المصطلح الذي يشير إلى محدودية الوظيفة وبخاصة الحالات الحسية هو:", options: ["الضعف (Impairment)", "التسريع الأكاديمي", "الدمج الوظيفي"], answer: 0 }
    ]
  },
  {
    id: 2,
    title: "الفصل الثاني: الطفل الموهوب — قدرات عقلية تنميها الرعاية",
    summary: "يتناول الفصل تعريف الموهبة لغوياً واصطلاحياً ومبررات رعاية الموهوبين (قصور المناهج الجماعية، حق الطفل الموهوب في التربية الخاصة، رفاه المجتمع، تكافؤ الفرص، النمو المتوازن)، وأهداف رعايتهم، وخصائصهم السلوكية والمعرفية والانفعالية والاجتماعية والإبداعية، وأساليب اكتشافهم، وأساليب رعايتهم (التسريع الأكاديمي، الإثراء التربوي، الإرشاد)، ومشكلاتهم المدرسية، وخصائص معلم الموهوبين والمؤسسات الداعمة.",
    points: [
      "تُعد الدرجات المرتفعة على مقاييس الذكاء مثل ستانفورد-بينيه (130 فأكثر) أو الوقوع ضمن أعلى النسب من المؤشرات الكمية للموهبة.",
      "تشمل أساليب رعاية الموهوبين: التسريع الأكاديمي، والإثراء التربوي، والإرشاد النفسي والأكاديمي والمهني.",
      "يحتاج الموهوب إلى بيئة داعمة تتجنب الروتين الممل وتنمي التفكير الناقد والابتكاري."
    ],
    questions: [
      { type: "tf", q: "من مبررات رعاية الموهوبين قصور المناهج المدرسية الجماعية عن تلبية قدراتهم المتمايزة.", answer: true },
      { type: "tf", q: "الطفل الموهوب لا يواجه أي مشكلات تكيفية أو انفعالية إطلاقاً.", answer: false },
      { type: "mcq", q: "أي مما يلي يُعد من الأساليب الرئيسية لرعاية الموهوبين؟", options: ["التسريع الأكاديمي والإثراء التربوي", "الإقصاء عن الأنشطة", "إلغاء الإرشاد"], answer: 0 },
      { type: "mcq", q: "من الجهات المسؤولة عن الاكتشاف المبكر للموهوبين:", options: ["أولياء الأمور والمعلمون والأخصائيون النفسيون", "حراس المدرسة فقط", "الطلاب فقط"], answer: 0 }
    ]
  },
  {
    id: 3,
    title: "الفصل الثالث: الإعاقة في ضوء القرآن والسنة",
    summary: "يبرز الفصل عناية الإسلام بالمعوقين ورفضه لعزلهم أو السخرية منهم، وتكريم الرسول ﷺ ومواساته لهم وزيارته لهم وقضاء حوائجهم، ونماذج من عباقرة الإسلام رغم الإعاقة (مثل عبد الله بن عباس، عبد الله بن أم مكتوم، طلحة بن عبيد الله، موسى بن نصير، معاذ بن جبل، عمرو بن الجموح)، وحقوق الطفل المعوق ومتطلباته التربوية ومسؤولية الدولة وولي الأمر في رعايته.",
    points: [
      "حرّم الإسلام السخرية واللمز والتنابز بالألقاب، وأكد كرامة الإنسان وحقه في المشاركة الاجتماعية.",
      "أثبت التاريخ الإسلامي نماذج بارزة أبدعت في العلم والقيادة والحديث رغم الإعاقة.",
      "تقع على الدولة وولي الأمر مسؤولية الرعاية والتمكين وتوفير سبل العيش الكريم دون ذل السؤال."
    ],
    questions: [
      { type: "tf", q: "أقرّ الإسلام السخرية من أصحاب الإعاقات وعزلهم عن المجتمع.", answer: false },
      { type: "tf", q: "من الصحابة والعلماء الذين برزوا في التاريخ الإسلامي رغم الإعاقة عبد الله بن عباس رضي الله عنهما.", answer: true },
      { type: "mcq", q: "من المتطلبات التربوية لرعاية الطفل المعوق في التصور الإسلامي:", options: ["توعية المجتمع وتوفير التعليم والعلاج والعيش الكريم", "منعه من التعلم", "إهمال دمجه الاجتماعي"], answer: 0 },
      { type: "mcq", q: "من الصحابة الذين ورد ذكرهم في الفصل ضمن عباقرة الإسلام رغم الإعاقة:", options: ["معاذ بن جبل", "أبو لهب", "مسلمة الكذاب"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "الفصل الرابع: الإعاقة العقلية",
    summary: "يعرض الفصل مفهوم الإعاقة العقلية وتعريفاتها (الطبي، السيكومتري، الاجتماعي، التربوي، والجمعية الأمريكية)، وتصنيفاتها حسب درجة الذكاء والبعد التربوي (القابلون للتعلم، القابلون للتدريب، الاعتماديون)، وأسبابها الوراثية والبيئية، وخصائص المعاقين عقلياً، وطرق التدريس (الحوار، التوجيه اللفظي والبدني، التمثيل، المحاكاة، اللعب، القصص)، وصفات المعلم وواقع المراكز في غزة.",
    points: [
      "تظهر الإعاقة العقلية في مراحل العمر النمائية وتصاحبها محدودية في الأداء العقلي والسلوك التكيفي.",
      "تربوياً تُصنف إلى: القابلين للتعلم، والقابلين للتدريب، والاعتماديين.",
      "يعتمد التدريس الفعال على التدرج من السهل إلى الصعب، وتقليل المشتتات، والتعزيز الفوري، واستخدام المحسوسات."
    ],
    questions: [
      { type: "tf", q: "تُصنف الإعاقة العقلية تربوياً إلى القابلين للتعلم والقابلين للتدريب والاعتماديين.", answer: true },
      { type: "tf", q: "الأطفال ذوو الإعاقة العقلية لا يحتاجون إلى تعزيز فوري أو تبسيط للمهارات.", answer: false },
      { type: "mcq", q: "من طرق التدريس المناسبة لفئة الإعاقة العقلية الواردة في الفصل:", options: ["التعلم باللعب والقصص والتوجيه اللفظي والبدني", "المحاضرات النظرية المجردة الطويلة", "الاختبارات الكتابية المعقدة فقط"], answer: 0 },
      { type: "mcq", q: "تنقسم الأسباب البيئية للإعاقة العقلية إلى مراحل:", options: ["ما قبل الولادة وأثناء الولادة وما بعدها", "المرحلة الجامعية فقط", "مرحلة الشيخوخة فقط"], answer: 0 }
    ]
  },
  {
    id: 5,
    title: "الفصل الخامس: الإعاقة السمعية",
    summary: "يشرح الفصل أجزاء الأذن (الخارجية، الوسطى، الداخلية) وآلية السمع، وتعريف الإعاقة السمعية (الصمم وضعف السمع) وأسبابها الوراثية والبيئية، وطرق القياس والتشخيص التقليدية والحديثة، ومؤشرات التدخل المبكر، وخصائص المعوقين سمعياً، ومهارات التواصل (التدريب السمعي، التواصل اللفظي، قراءة الشفاه، لغة الإشارة وأبجدية الأصابع، التواصل الكلي)، وطرق التدريس ومراكز التأهيل في غزة.",
    points: [
      "تتكون الأذن من ثلاثة أجزاء رئيسية هي الأذن الخارجية والوسطى والداخلية، ولكل منها دور محدد في نقل الصوت وتحويله.",
      "يُعد التدخل المبكر حاسماً للحد من الآثار اللغوية والاجتماعية للفقدان السمعي.",
      "من أساليب التدريس المناسبة للمعوقين سمعياً: التدريس من خلال البيئة، والأسلوب التمثيلي، والطريقة الفردية."
    ],
    questions: [
      { type: "tf", q: "تتكون الأذن من أذن خارجية وأذن وسطى وأذن داخلية.", answer: true },
      { type: "tf", q: "التدخل المبكر في الإعاقة السمعية ليس له أثر في الحد من صعوبات التواصل.", answer: false },
      { type: "mcq", q: "أي مما يلي يُعد من مهارات التواصل لدى المعوقين سمعياً؟", options: ["لغة الإشارة وقراءة الشفاه والتواصل الكلي", "الكتابة السرية فقط", "الامتناع عن التفاعل البصري"], answer: 0 },
      { type: "mcq", q: "من طرق التدريس المناسبة للمعوقين سمعياً الواردة في الفصل:", options: ["التدريس من خلال البيئة والأسلوب التمثيلي والطريقة الفردية", "الاعتماد على الإملاء الصوتي فقط", "تجاهل الفروق الفردية"], answer: 0 }
    ]
  },
  {
    id: 6,
    title: "الفصل السادس: الإعاقة البصرية",
    summary: "يتناول الفصل تعريف الإعاقة البصرية (القانوني والتربوي) وأهمية حاسة البصر وآلية الإبصار، وأعراض ومؤشرات التشخيص ولوحة سنلن، وتصنيف المعوقين بصرياً (المكفوفون والمبصرون جزئياً)، وأشكال ضعف البصر (طول النظر، قصر البصر، اللابؤرية، الجلاكوما، الماء الأبيض، الحول، انفصال الشبكية، الرأرأة، وغيرها)، وأسبابها، وخصائصهم، والبرامج التربوية ومهارات التنقل والتعرف والتوجه وأساليب التعامل السليم ومراكز التأهيل في غزة.",
    points: [
      "يُصنف المعوقون بصرياً إلى فئتين رئيسيتين: المكفوفين (قارئي برايل) والمبصرين جزئياً (قارئي الكلمات المكبرة).",
      "يشمل التدريب على التنقل والتعرف والتوجه علامات الطريق، والإيماءات، والتنظيمات الداخلية والخارجية، والاتجاهات.",
      "من أساليب التعامل السليم مع الكفيف مخاطبته باسمه وبأسلوب طبيعي دون شفقة مبالغ فيها أو رفع الصوت."
    ],
    questions: [
      { type: "tf", q: "يُصنف المعوقون بصرياً إلى فئتين رئيسيتين هما المكفوفون والمبصرون جزئياً.", answer: true },
      { type: "tf", q: "من المناسب رفع الصوت بشدة عند التحدث مع الشخص الكفيف.", answer: false },
      { type: "mcq", q: "من أشكال ضعف البصر الواردة في الفصل السادس:", options: ["طول النظر وقصر البصر والجلاكوما والماء الأبيض", "التهاب القناة السمعية", "انحناء العمود الفقري"], answer: 0 },
      { type: "mcq", q: "من عناصر التدريب على مهارات التنقل والتعرف والتوجه للكفيف:", options: ["علامات الطريق والتنظيمات الداخلية والخارجية ومعرفة الاتجاهات", "تجنب معرفة الاتجاهات", "الاعتماد على التخمين فقط"], answer: 0 }
    ]
  },
  {
    id: 7,
    title: "الفصل السابع: الإعاقة الجسمية (الحركية) والصحية",
    summary: "يوضح الفصل مفهوم الإعاقة الجسمية والحركية والصحية وتصنيفاتها (الشلل الدماغي، شلل الأطفال، بتر الأطراف، سوء التغذية، الأمراض العصبية-العضلية، تشوهات الهيئة)، وآثارها النفسية والاجتماعية والتحصيلية، وقياسها وتشخيصها، وخصائص الأطفال حركياً وتعليمياً، وكفايات المعلم، والبرامج التربوية والتأهيلية (الطبي، المهني، الاجتماعي)، وتكييف المنزل والمدرسة وإزالة العوائق، وطرق التعليم والإرشاد الأسري والفردي.",
    points: [
      "لا تعني الإعاقة الجسمية عدم القدرة على التعلم، بل تتطلب تكييف المواد والبيئة وإزالة العوائق المادية والنفسية.",
      "تشمل برامج التأهيل: التأهيل الطبي، والتأهيل المهني، والتأهيل الاجتماعي.",
      "من طرق تعليم المعوقين حركياً: التنويع، وتحليل المهارات وتبسيطها، والتسلسل من السهل إلى الصعب، والتعليم التعاوني."
    ],
    questions: [
      { type: "tf", q: "الإعاقة الجسمية تعني بالضرورة انعدام قدرة الطفل على التعلم.", answer: false },
      { type: "tf", q: "تشمل برامج تأهيل الأفراد المعوقين حركياً التأهيل الطبي والمهني والاجتماعي.", answer: true },
      { type: "mcq", q: "من أمثلة تكييف البيئة المدرسية والمنزلية للأفراد ذوي الإعاقة الحركية:", options: ["الأسطح المائلة وتوسيع الممرات وتوفير مرافق مناسبة", "زيادة العوائق والدرج دون ممر", "تضييق الأبواب"], answer: 0 },
      { type: "mcq", q: "من فئات الإعاقة الحركية الواردة في الفصل السابع:", options: ["المصابون بالشلل الدماغي أو شلل الأطفال أو بتر الأطراف", "ضعاف البصر فقط", "ذوو اضطرابات النطق فقط"], answer: 0 }
    ]
  },
  {
    id: 8,
    title: "الفصل الثامن: صعوبات التعلم",
    summary: "يناقش الفصل طبيعة صعوبات التعلم ومفهومها وتباين القدرة عن التحصيل، وتعريفاتها (كيرك، مايكل بست، ليرنر)، والفرق بين صعوبات التعلم وبطء التعلم والتأخر الدراسي، وتصنيفها إلى صعوبات نمائية وأكاديمية (عسر القراءة Dyslexia، صعوبة الكتابة Dysgraphia، اضطرابات الانتباه والتركيز، صعوبة الحساب Discalculia، صعوبة الحركة Dyspraxia)، وعلاماتها حسب المراحل العمرية، وأسبابها وعلاجها وبرامجها التربوية وإرشادات المعلمين والأسرة.",
    points: [
      "يتميز ذوو صعوبات التعلم بوجود تباين واضح بين قدراتهم العقلية ومستوى تحصيلهم الفعلي في مهارات محددة كالقراءة أو الكتابة أو الحساب.",
      "تُصنف إلى صعوبات تعلم نمائية وصعوبات تعلم أكاديمية، ولا تعود لإعاقة حسية أو تخلف عقلي أو حرمان بيئي.",
      "يقوم العلاج على التشخيص المبكر، والبرنامج التعليمي الفردي، والتدرج، وتعزيز الإيجابيات، وتعاون الأسرة والمدرسة."
    ],
    questions: [
      { type: "tf", q: "صعوبات التعلم تعود إلى إعاقة سمعية أو بصرية أو تخلف عقلي.", answer: false },
      { type: "tf", q: "تُصنف صعوبات التعلم إلى صعوبات تعلم نمائية وصعوبات تعلم أكاديمية.", answer: true },
      { type: "mcq", q: "المصطلح الذي يشير إلى صعوبة اكتساب المهارات الحسابية وفهم العلاقة بين الأرقام هو:", options: ["عسر الحساب (Discalculia)", "الدمج الاجتماعي", "الترفيع الاستثنائي"], answer: 0 },
      { type: "mcq", q: "من الإرشادات المهمة للمعلم عند التعامل مع طالب لديه صعوبات تعلم:", options: ["التدرج من المحسوس إلى المجرد وتعزيز المحاولات الناجحة", "السخرية من أخطائه أمام الزملاء", "إهمال الفروق الفردية"], answer: 0 }
    ]
  }
];

const FINAL_EXAM_QUESTIONS = [
  { type: "tf", q: "تهدف التربية الخاصة إلى مساعدة ذوي الاحتياجات الخاصة على تنمية قدراتهم إلى أقصى حد ممكن.", answer: true },
  { type: "tf", q: "يُعد التسريع الأكاديمي والإثراء التربوي من أساليب رعاية الموهوبين والمتفوقين.", answer: true },
  { type: "tf", q: "أقرّ الإسلام عزل ذوي الإعاقة ومنعهم من المشاركة في الحياة الاجتماعية.", answer: false },
  { type: "tf", q: "يُصنف الأطفال القابلون للتعلم والقابلون للتدريب والاعتماديون ضمن التصنيف التربوي للإعاقة العقلية.", answer: true },
  { type: "tf", q: "قراءة الشفاه ولغة الإشارة والتواصل الكلي من مهارات التواصل لدى المعوقين سمعياً.", answer: true },
  { type: "tf", q: "طريقة برايل تُستخدم للقراءة والكتابة لدى فئة المكفوفين.", answer: true },
  { type: "tf", q: "تكييف البيئة المدرسية وإزالة العوائق المعمارية يساعد الطلبة ذوي الإعاقة الحركية.", answer: true },
  { type: "tf", q: "يظهر لدى ذوي صعوبات التعلم تباين بين القدرة العقلية والتحصيل الأكاديمي الفعلي.", answer: true },
  { type: "mcq", q: "مؤلف كتاب «رعاية ذوي الاحتياجات الخاصة» المعتمد في المنصة هو:", options: ["أ. عائشة يوسف السيد", "أ. محمد حمد", "د. فتحي جروان"], answer: 0 },
  { type: "mcq", q: "معد هذه المنصة الأكاديمية هو:", options: ["أ. محمد حمد — طالب بالكلية الجامعية للعلوم التطبيقية", "وزارة الشؤون الاجتماعية", "مؤسسة غير تابعة للكلية"], answer: 0 },
  { type: "mcq", q: "من أجزاء الأذن التي تنقل الذبذبات الصوتية عبر العظيمات الثلاث (المطرقة، السندان، الركاب):", options: ["الأذن الوسطى", "القرنية", "الشبكية"], answer: 0 },
  { type: "mcq", q: "أي مما يلي يُعد من أشكال ضعف البصر؟", options: ["قصر البصر وطول النظر والماء الأبيض", "فقدان حاسة الشم فقط", "تصلب الأوتار الصوتية"], answer: 0 }
];

let state = {
  settings: { ...DEFAULT_SETTINGS },
  results: [],
  session: null,
  cloudConnected: false
};

const els = {};

function cacheElements() {
  const ids = [
    "siteTitle", "siteSubtitle", "syncStatus", "logoutBtn", "announcementBar",
    "loginView", "studentView", "adminView", "studentLoginForm", "adminLoginForm",
    "studentNameInput", "studentIdInput", "studentPassInput", "studentLoginBtn",
    "studentAccessBadge", "adminPassInput", "loginMessage",
    "studentWelcomeTitle", "studentInfoSub", "studentFeaturesSummary",
    "chapterSummarySelect", "chapterSummaryContent",
    "chapterQuizSelect", "chapterQuizForm", "chapterQuizResult",
    "finalExamStatusBadge", "finalExamLockNotice", "finalExamForm", "finalExamResult",
    "studentResultsList", "certificatePreviewArea",
    "resetDemoDataBtn", "adminSettingsForm", "cfgSiteTitle", "cfgAnnouncement",
    "cfgStudentPass", "cfgPassScore", "cfgExcellenceScore",
    "cfgAllowLogin", "cfgAllowSummaries", "cfgAllowChapterQuizzes",
    "cfgAllowFinalExam", "cfgAllowCertificates", "adminSaveMsg",
    "clearResultsBtn", "adminResultsBody"
  ];
  ids.forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function loadLocalData() {
  try {
    const savedSettings = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || "null");
    if (savedSettings) {
      state.settings = { ...DEFAULT_SETTINGS, ...savedSettings };
    }
    const savedResults = JSON.parse(localStorage.getItem(STORAGE_KEYS.results) || "[]");
    if (Array.isArray(savedResults)) {
      state.results = savedResults;
    }
    const savedSession = JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || "null");
    if (savedSession) {
      state.session = savedSession;
    }
  } catch (err) {
    console.warn("تعذر قراءة التخزين المحلي:", err);
  }
}

function saveLocalData() {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
    localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(state.results));
    if (state.session) {
      localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(state.session));
    } else {
      localStorage.removeItem(STORAGE_KEYS.session);
    }
  } catch (err) {
    console.warn("تعذر حفظ التخزين المحلي:", err);
  }
}

function updateSyncBadge(connected) {
  state.cloudConnected = connected;
  if (!els.syncStatus) return;
  if (connected) {
    els.syncStatus.textContent = "● متزامن مع قاعدة البيانات السحابية";
    els.syncStatus.className = "sync-badge sync-cloud";
  } else {
    els.syncStatus.textContent = "● مزامنة محلية (تحقق من صلاحيات قاعدة البيانات)";
    els.syncStatus.className = "sync-badge sync-local";
  }
}

async function syncFromCloud() {
  try {
    const [settingsRes, resultsRes] = await Promise.all([
      fetch(`${FIREBASE_DB_URL}/settings.json`),
      fetch(`${FIREBASE_DB_URL}/results.json`)
    ]);
    if (!settingsRes.ok || !resultsRes.ok) {
      updateSyncBadge(false);
      return;
    }
    const cloudSettings = await settingsRes.json();
    const cloudResults = await resultsRes.json();

    if (cloudSettings && typeof cloudSettings === "object") {
      state.settings = { ...DEFAULT_SETTINGS, ...cloudSettings };
    }
    if (cloudResults && typeof cloudResults === "object") {
      state.results = Array.isArray(cloudResults) ? cloudResults : Object.values(cloudResults);
    }
    saveLocalData();
    updateSyncBadge(true);
    renderAll();
  } catch (err) {
    updateSyncBadge(false);
  }
}

async function pushSettingsToCloud() {
  saveLocalData();
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/settings.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.settings)
    });
    updateSyncBadge(res.ok);
  } catch (err) {
    updateSyncBadge(false);
  }
}

async function pushResultToCloud(record) {
  state.results.unshift(record);
  saveLocalData();
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/results.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record)
    });
    updateSyncBadge(res.ok);
  } catch (err) {
    updateSyncBadge(false);
  }
}

async function clearAllResults() {
  state.results = [];
  saveLocalData();
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/results.json`, { method: "DELETE" });
    updateSyncBadge(res.ok);
  } catch (err) {
    updateSyncBadge(false);
  }
  renderAdminResults();
  renderStudentResults();
}

function renderHeaderAndGate() {
  els.siteTitle.textContent = state.settings.siteTitle || DEFAULT_SETTINGS.siteTitle;
  els.announcementBar.textContent = state.settings.announcement || DEFAULT_SETTINGS.announcement;

  const loginAllowed = Boolean(state.settings.allowLogin);
  els.studentAccessBadge.textContent = loginAllowed ? "متاح" : "مغلق من المدير";
  els.studentAccessBadge.className = `status-pill ${loginAllowed ? "pill-open" : "pill-locked"}`;
  els.studentLoginBtn.disabled = !loginAllowed;
}

function showMessage(targetEl, text) {
  targetEl.textContent = text;
  targetEl.classList.remove("hidden");
}

function renderViewBySession() {
  els.loginView.classList.add("hidden");
  els.studentView.classList.add("hidden");
  els.adminView.classList.add("hidden");
  els.logoutBtn.classList.add("hidden");

  if (!state.session) {
    els.loginView.classList.remove("hidden");
    return;
  }

  els.logoutBtn.classList.remove("hidden");

  if (state.session.role === "admin") {
    els.adminView.classList.remove("hidden");
    populateAdminForm();
    renderAdminResults();
  } else {
    if (!state.settings.allowLogin) {
      state.session = null;
      saveLocalData();
      els.loginView.classList.remove("hidden");
      els.logoutBtn.classList.add("hidden");
      showMessage(els.loginMessage, "قام المدير بإيقاف دخول الطلاب مؤقتاً.");
      return;
    }
    els.studentView.classList.remove("hidden");
    renderStudentWorkspace();
  }
}

function renderStudentWorkspace() {
  const { name, studentId } = state.session;
  els.studentWelcomeTitle.textContent = `مرحباً بك يا ${name}`;
  els.studentInfoSub.textContent = studentId
    ? `الرقم الجامعي: ${studentId} • إعداد أ. محمد حمد (الكلية الجامعية للعلوم التطبيقية)`
    : "إعداد أ. محمد حمد (الكلية الجامعية للعلوم التطبيقية)";

  const features = [];
  if (state.settings.allowSummaries) features.push("ملخصات الفصول متاحة");
  if (state.settings.allowChapterQuizzes) features.push("اختبارات الفصول متاحة");
  if (state.settings.allowFinalExam) features.push("الاختبار النهائي متاح");
  if (state.settings.allowCertificates) features.push(`التفوق: ${state.settings.excellenceScore}%+`);

  els.studentFeaturesSummary.innerHTML = features
    .map((f) => `<span class="feature-chip">${f}</span>`)
    .join("");

  renderChapterSummary();
  renderChapterQuiz();
  renderFinalExam();
  renderStudentResults();
}

function populateChapterSelects() {
  const optionsHtml = CHAPTERS_DATA.map(
    (ch) => `<option value="${ch.id}">${ch.title}</option>`
  ).join("");
  els.chapterSummarySelect.innerHTML = optionsHtml;
  els.chapterQuizSelect.innerHTML = optionsHtml;
}

function renderChapterSummary() {
  if (!state.settings.allowSummaries) {
    els.chapterSummaryContent.innerHTML = `<div class="notice-box">قام المدير بإخفاء خانة ملخصات الفصول حالياً.</div>`;
    return;
  }
  const chId = Number(els.chapterSummarySelect.value || 1);
  const chapter = CHAPTERS_DATA.find((c) => c.id === chId) || CHAPTERS_DATA[0];
  els.chapterSummaryContent.innerHTML = `
    <h4>${chapter.title}</h4>
    <p>${chapter.summary}</p>
    <ul>
      ${chapter.points.map((pt) => `<li>${pt}</li>`).join("")}
    </ul>
  `;
}

function buildQuestionsHtml(questions, prefix) {
  return questions
    .map((item, idx) => {
      const qName = `${prefix}_q_${idx}`;
      if (item.type === "tf") {
        return `
          <div class="question-card">
            <div class="question-title">${idx + 1}. (صح / خطأ) ${item.q}</div>
            <label class="option-label">
              <input type="radio" name="${qName}" value="true" required /> صح
            </label>
            <label class="option-label">
              <input type="radio" name="${qName}" value="false" required /> خطأ
            </label>
          </div>
        `;
      }
      return `
        <div class="question-card">
          <div class="question-title">${idx + 1}. (اختيار من متعدد) ${item.q}</div>
          ${item.options
            .map(
              (opt, oIdx) => `
            <label class="option-label">
              <input type="radio" name="${qName}" value="${oIdx}" required /> ${opt}
            </label>
          `
            )
            .join("")}
        </div>
      `;
    })
    .join("");
}

function renderChapterQuiz() {
  els.chapterQuizResult.classList.add("hidden");
  if (!state.settings.allowChapterQuizzes) {
    els.chapterQuizForm.innerHTML = `<div class="notice-box">قام المدير بإيقاف اختبارات الفصول مؤقتاً.</div>`;
    return;
  }
  const chId = Number(els.chapterQuizSelect.value || 1);
  const chapter = CHAPTERS_DATA.find((c) => c.id === chId) || CHAPTERS_DATA[0];
  els.chapterQuizForm.innerHTML = `
    ${buildQuestionsHtml(chapter.questions, `ch${chapter.id}`)}
    <button class="btn btn-primary full-width" type="submit">اعتماد الإجابة ومزامنة النتيجة</button>
  `;
}

function renderFinalExam() {
  els.finalExamResult.classList.add("hidden");
  const allowed = Boolean(state.settings.allowFinalExam);
  els.finalExamStatusBadge.textContent = allowed ? "متاح" : "مغلق من المدير";
  els.finalExamStatusBadge.className = `status-pill ${allowed ? "pill-open" : "pill-locked"}`;

  if (!allowed) {
    els.finalExamLockNotice.textContent = "الاختبار النهائي للمساق غير متاح حالياً بقرار من المدير.";
    els.finalExamLockNotice.classList.remove("hidden");
    els.finalExamForm.innerHTML = "";
    return;
  }

  els.finalExamLockNotice.classList.add("hidden");
  els.finalExamForm.innerHTML = `
    ${buildQuestionsHtml(FINAL_EXAM_QUESTIONS, "final")}
    <button class="btn btn-primary full-width" type="submit">تسليم الاختبار النهائي وإصدار النتيجة</button>
  `;
}

function evaluateQuestions(questions, prefix, formEl) {
  let correct = 0;
  questions.forEach((item, idx) => {
    const chosen = formEl.querySelector(`input[name="${prefix}_q_${idx}"]:checked`);
    if (!chosen) return;
    if (item.type === "tf") {
      if (String(item.answer) === chosen.value) correct += 1;
    } else if (Number(item.answer) === Number(chosen.value)) {
      correct += 1;
    }
  });
  return Math.round((correct / questions.length) * 100);
}

function classifyScore(score, isFinalExam) {
  const passScore = Number(state.settings.passScore) || 60;
  const excScore = Number(state.settings.excellenceScore) || 90;

  if (score >= excScore) {
    return { status: "تفوق امتياز", certType: "excellence" };
  }
  if (score >= passScore) {
    return {
      status: isFinalExam ? "ناجح — شهادة الاختبار النهائي" : "ناجح",
      certType: isFinalExam ? "final" : "none"
    };
  }
  return { status: "يحتاج إعادة المحاولة", certType: "none" };
}

function renderStudentResults() {
  if (!state.session || state.session.role !== "student") return;
  const studentName = state.session.name;
  const mine = state.results.filter((r) => r.studentName === studentName);

  if (!mine.length) {
    els.studentResultsList.innerHTML = `<p class="muted">لم تقم بتسليم أي اختبار بعد.</p>`;
    els.certificatePreviewArea.classList.add("hidden");
    return;
  }

  els.studentResultsList.innerHTML = mine
    .map(
      (r, index) => `
      <div class="result-card">
        <div><strong>${r.sectionTitle}</strong></div>
        <div>الدرجة: <strong>${r.score}%</strong></div>
        <div>الحالة: <strong>${r.status}</strong></div>
        <div class="muted">${r.date || ""}</div>
        ${
          state.settings.allowCertificates && r.certType !== "none"
            ? `<button class="btn btn-primary full-width" type="button" onclick="openCertificate(${index})">عرض الشهادة</button>`
            : ""
        }
      </div>
    `
    )
    .join("");
}

window.openCertificate = function (index) {
  if (!state.settings.allowCertificates) {
    alert("إصدار الشهادات متوقف حالياً من قبل المدير.");
    return;
  }
  const mine = state.results.filter((r) => r.studentName === state.session.name);
  const rec = mine[index];
  if (!rec || rec.certType === "none") return;

  const isExcellence = rec.certType === "excellence";
  const certTitle = isExcellence
    ? "شهادة تفوق أكاديمي (90% فأعلى)"
    : "شهادة اجتياز الاختبار النهائي للمساق";

  els.certificatePreviewArea.classList.remove("hidden");
  els.certificatePreviewArea.innerHTML = `
    <div class="certificate-sheet ${isExcellence ? "excellence" : ""}">
      <div class="cert-badge">${certTitle}</div>
      <h3>${state.settings.siteTitle}</h3>
      <p>تُمنح هذه الشهادة تقديراً لأداء الطالب / الطالبة:</p>
      <div class="cert-student-name">${rec.studentName}</div>
      <p>عن اجتياز <strong>${rec.sectionTitle}</strong> بنسبة <strong>${rec.score}%</strong> ضمن مساق «رعاية ذوي الاحتياجات الخاصة».</p>
      <div class="cert-footer">
        <span>إعداد: أ. محمد حمد — طالب بالكلية الجامعية للعلوم التطبيقية</span>
        <span>التاريخ: ${rec.date || new Date().toLocaleDateString("ar-EG")}</span>
      </div>
      <button class="btn btn-dark no-print" style="margin-top:16px" type="button" onclick="window.print()">طباعة الشهادة</button>
    </div>
  `;
};

function populateAdminForm() {
  els.cfgSiteTitle.value = state.settings.siteTitle;
  els.cfgAnnouncement.value = state.settings.announcement;
  els.cfgStudentPass.value = state.settings.studentPass;
  els.cfgPassScore.value = state.settings.passScore;
  els.cfgExcellenceScore.value = state.settings.excellenceScore;
  els.cfgAllowLogin.checked = Boolean(state.settings.allowLogin);
  els.cfgAllowSummaries.checked = Boolean(state.settings.allowSummaries);
  els.cfgAllowChapterQuizzes.checked = Boolean(state.settings.allowChapterQuizzes);
  els.cfgAllowFinalExam.checked = Boolean(state.settings.allowFinalExam);
  els.cfgAllowCertificates.checked = Boolean(state.settings.allowCertificates);
}

function renderAdminResults() {
  if (!state.results.length) {
    els.adminResultsBody.innerHTML = `<tr><td colspan="4">لا توجد نتائج مسجلة حتى الآن.</td></tr>`;
    return;
  }
  els.adminResultsBody.innerHTML = state.results
    .map(
      (r) => `
      <tr>
        <td>${r.studentName} ${r.studentId ? `(${r.studentId})` : ""}</td>
        <td>${r.sectionTitle}</td>
        <td><strong>${r.score}%</strong></td>
        <td>${r.status}</td>
      </tr>
    `
    )
    .join("");
}

function renderAll() {
  renderHeaderAndGate();
  renderViewBySession();
}

function bindEvents() {
  els.studentLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.settings.allowLogin) {
      showMessage(els.loginMessage, "دخول الطلاب معطل حالياً من قبل المدير.");
      return;
    }
    const pass = els.studentPassInput.value.trim();
    if (pass !== String(state.settings.studentPass)) {
      showMessage(els.loginMessage, "كلمة سر الطلاب غير صحيحة.");
      return;
    }
    state.session = {
      role: "student",
      name: els.studentNameInput.value.trim(),
      studentId: els.studentIdInput.value.trim()
    };
    saveLocalData();
    els.loginMessage.classList.add("hidden");
    renderViewBySession();
  });

  els.adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = els.adminPassInput.value.trim();
    if (pass !== ADMIN_PASSCODE) {
      showMessage(els.loginMessage, "كلمة سر المدير غير صحيحة.");
      return;
    }
    state.session = { role: "admin", name: "المدير" };
    saveLocalData();
    els.loginMessage.classList.add("hidden");
    renderViewBySession();
  });

  els.logoutBtn.addEventListener("click", () => {
    state.session = null;
    saveLocalData();
    renderViewBySession();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      document.getElementById(targetId).classList.add("active");
    });
  });

  els.chapterSummarySelect.addEventListener("change", renderChapterSummary);
  els.chapterQuizSelect.addEventListener("change", renderChapterQuiz);

  els.chapterQuizForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const chId = Number(els.chapterQuizSelect.value || 1);
    const chapter = CHAPTERS_DATA.find((c) => c.id === chId) || CHAPTERS_DATA[0];
    const score = evaluateQuestions(chapter.questions, `ch${chapter.id}`, els.chapterQuizForm);
    const info = classifyScore(score, false);

    const record = {
      studentName: state.session.name,
      studentId: state.session.studentId || "",
      sectionTitle: `اختبار ${chapter.title}`,
      score,
      status: info.status,
      certType: info.certType,
      date: new Date().toLocaleDateString("ar-EG")
    };

    await pushResultToCloud(record);
    els.chapterQuizResult.textContent = `نتيجتك في ${chapter.title}: ${score}% — ${info.status}`;
    els.chapterQuizResult.classList.remove("hidden");
    renderStudentResults();
  });

  els.finalExamForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const score = evaluateQuestions(FINAL_EXAM_QUESTIONS, "final", els.finalExamForm);
    const info = classifyScore(score, true);

    const record = {
      studentName: state.session.name,
      studentId: state.session.studentId || "",
      sectionTitle: "الاختبار النهائي الشامل للمساق",
      score,
      status: info.status,
      certType: info.certType,
      date: new Date().toLocaleDateString("ar-EG")
    };

    await pushResultToCloud(record);
    els.finalExamResult.textContent = `نتيجتك في الاختبار النهائي الشامل: ${score}% — ${info.status}`;
    els.finalExamResult.classList.remove("hidden");
    renderStudentResults();
  });

  els.adminSettingsForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    state.settings = {
      siteTitle: els.cfgSiteTitle.value.trim() || DEFAULT_SETTINGS.siteTitle,
      announcement: els.cfgAnnouncement.value.trim() || DEFAULT_SETTINGS.announcement,
      studentPass: els.cfgStudentPass.value.trim() || DEFAULT_SETTINGS.studentPass,
      passScore: Number(els.cfgPassScore.value) || DEFAULT_SETTINGS.passScore,
      excellenceScore: Number(els.cfgExcellenceScore.value) || DEFAULT_SETTINGS.excellenceScore,
      allowLogin: els.cfgAllowLogin.checked,
      allowSummaries: els.cfgAllowSummaries.checked,
      allowChapterQuizzes: els.cfgAllowChapterQuizzes.checked,
      allowFinalExam: els.cfgAllowFinalExam.checked,
      allowCertificates: els.cfgAllowCertificates.checked
    };
    await pushSettingsToCloud();
    renderHeaderAndGate();
    showMessage(els.adminSaveMsg, "تم حفظ ومزامنة إعدادات الصفحة وصلاحيات الطلاب بنجاح.");
  });

  els.resetDemoDataBtn.addEventListener("click", async () => {
    state.settings = { ...DEFAULT_SETTINGS };
    await pushSettingsToCloud();
    populateAdminForm();
    renderHeaderAndGate();
    showMessage(els.adminSaveMsg, "تمت إعادة ضبط الإعدادات إلى القيم الافتراضية.");
  });

  els.clearResultsBtn.addEventListener("click", async () => {
    await clearAllResults();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  loadLocalData();
  populateChapterSelects();
  bindEvents();
  renderAll();
  syncFromCloud();
});
