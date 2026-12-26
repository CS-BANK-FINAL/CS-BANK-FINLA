// Auto-exported static data for اللغة العربية ومهاراتها (360 questions + 8 mind maps)
(function (global) {
  const UNITS = [
  {
    "id": "irab",
    "name": "الإعراب والبناء",
    "shortName": "الإعراب والبناء",
    "weight": 18,
    "mcqRatio": 0.5
  },
  {
    "id": "kalima",
    "name": "الكلمة والكلام والجملة",
    "shortName": "الكلمة والكلام",
    "weight": 13,
    "mcqRatio": 0.47
  },
  {
    "id": "tawasul",
    "name": "التواصل اللغوي وعناصره وأنواعه",
    "shortName": "التواصل اللغوي",
    "weight": 13,
    "mcqRatio": 0.75
  },
  {
    "id": "kitaba",
    "name": "الكتابة العربية وتاريخها ومصطلحاتها",
    "shortName": "الكتابة العربية",
    "weight": 11,
    "mcqRatio": 0.7
  },
  {
    "id": "maajim",
    "name": "المعاجم ومعجم العين",
    "shortName": "المعاجم والعين",
    "weight": 10,
    "mcqRatio": 0.27
  },
  {
    "id": "istimaa",
    "name": "مهارة الاستماع ودرجاته",
    "shortName": "الاستماع",
    "weight": 9,
    "mcqRatio": 0.45
  },
  {
    "id": "tarqeem",
    "name": "علامات الترقيم",
    "shortName": "علامات الترقيم",
    "weight": 9,
    "mcqRatio": 0.05
  },
  {
    "id": "ism",
    "name": "الاسم وعلاماته والتنوين",
    "shortName": "الاسم والتنوين",
    "weight": 7,
    "mcqRatio": 0.44
  },
  {
    "id": "fil",
    "name": "الفعل وعلاماته والحرف",
    "shortName": "الفعل والحرف",
    "weight": 7,
    "mcqRatio": 0.2
  },
  {
    "id": "mushaf",
    "name": "تدوين المصحف والرسم العثماني",
    "shortName": "الرسم العثماني",
    "weight": 3,
    "mcqRatio": 0.25
  }
];
  const UNIT_MAP = {
  "irab": {
    "id": "irab",
    "name": "الإعراب والبناء",
    "shortName": "الإعراب والبناء",
    "weight": 18,
    "mcqRatio": 0.5
  },
  "kalima": {
    "id": "kalima",
    "name": "الكلمة والكلام والجملة",
    "shortName": "الكلمة والكلام",
    "weight": 13,
    "mcqRatio": 0.47
  },
  "tawasul": {
    "id": "tawasul",
    "name": "التواصل اللغوي وعناصره وأنواعه",
    "shortName": "التواصل اللغوي",
    "weight": 13,
    "mcqRatio": 0.75
  },
  "kitaba": {
    "id": "kitaba",
    "name": "الكتابة العربية وتاريخها ومصطلحاتها",
    "shortName": "الكتابة العربية",
    "weight": 11,
    "mcqRatio": 0.7
  },
  "maajim": {
    "id": "maajim",
    "name": "المعاجم ومعجم العين",
    "shortName": "المعاجم والعين",
    "weight": 10,
    "mcqRatio": 0.27
  },
  "istimaa": {
    "id": "istimaa",
    "name": "مهارة الاستماع ودرجاته",
    "shortName": "الاستماع",
    "weight": 9,
    "mcqRatio": 0.45
  },
  "tarqeem": {
    "id": "tarqeem",
    "name": "علامات الترقيم",
    "shortName": "علامات الترقيم",
    "weight": 9,
    "mcqRatio": 0.05
  },
  "ism": {
    "id": "ism",
    "name": "الاسم وعلاماته والتنوين",
    "shortName": "الاسم والتنوين",
    "weight": 7,
    "mcqRatio": 0.44
  },
  "fil": {
    "id": "fil",
    "name": "الفعل وعلاماته والحرف",
    "shortName": "الفعل والحرف",
    "weight": 7,
    "mcqRatio": 0.2
  },
  "mushaf": {
    "id": "mushaf",
    "name": "تدوين المصحف والرسم العثماني",
    "shortName": "الرسم العثماني",
    "weight": 3,
    "mcqRatio": 0.25
  }
};
  const TRAP_LABELS = {
  "definition": "تبديل تعريفات",
  "negation": "عكس/نفي خفي",
  "evidence": "شاهد متكرر",
  "numbers": "أرقام وحدود"
};
  const SOURCE_LABELS = {
  "past": "سنوات سابقة",
  "frequent": "متكرر ×2",
  "predicted": "متوقع ★"
};
  const TF_OPTIONS = [
  "صح ✓",
  "خطأ ✕"
];
  const MCQ_LETTERS = [
  "أ",
  "ب",
  "ج",
  "د"
];
  const ALL_QUESTIONS = [
  {
    "id": "b1-k-m1",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "كل حرف من حروف الهجاء لا يدل على نفسه إلا إذا:",
    "options": [
      "استقل بنفسه",
      "اتصل بغيره",
      "اتصل بحرف واحد",
      "اتصل بحرف مثله"
    ],
    "correctIndex": 1,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m2",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "ضبط العرب البنية العادية للكلمة، فلا تزيد أحرف الاسم على:",
    "options": [
      "أربعة أحرف",
      "خمسة أحرف",
      "ستة أحرف",
      "سبعة أحرف"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b1-k-m3",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الكلمة التي لا تزيد أحرف بنيتها على ستة أحرف تسمى عند النحاة:",
    "options": [
      "اسمًا",
      "فعلًا",
      "حرفًا",
      "اسم فعل"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b1-k-m4",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الكلمة التي لا تزيد أحرف بنيتها على خمسة أحرف تسمى عند النحاة:",
    "options": [
      "اسمًا",
      "فعلًا",
      "حرفًا",
      "اسم فعل"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b1-k-m5",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "إذا رُكِّبت الكلمة مع غيرها من الكلمات:",
    "options": [
      "اتسع المعنى",
      "ضاق المعنى",
      "اختلط المعنى",
      "اتضح المعنى"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m6",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الكلمة قبل أن تُركَّب مع غيرها من الكلمات يمكن أن توصف بأنها:",
    "options": [
      "معربة",
      "مبنية",
      "لا مبنية ولا معربة",
      "المزيدة والمجردة"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m7",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "اللفظة التي تتركب من بعض حروف الهجاء وتدل على معنى مفرد بالوضع تسمى عند النحاة:",
    "options": [
      "كلمة",
      "صوتًا",
      "قولًا",
      "تركيبًا"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m8",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الكلمة إن لم تدل على معنى وُضعت له كانت:",
    "options": [
      "حرفًا",
      "صوتًا",
      "فعلًا",
      "اسمًا"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m9",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الكلام المركب الدال على معنى يسمى عند النحاة:",
    "options": [
      "جملة",
      "حرفًا",
      "قولًا",
      "لفظًا"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m10",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "المعنى المستفاد من تركيب الكلمات مع بعضها بصورة يحسن السكوت عليها يسمى عند النحاة:",
    "options": [
      "المعنى المخصوص",
      "المعنى الكلي",
      "المعنى الجزئي",
      "المعنى التام"
    ],
    "correctIndex": 3,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m11",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "يشترط في الكلام عند النحاة أن يتحقق فيه:",
    "options": [
      "الإفادة",
      "التركيب",
      "التركيب والإفادة",
      "الإفراد"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m12",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "يشترط النحاة للكلام المفيد أن يكون مركبًا من:",
    "options": [
      "كلمة واحدة",
      "كلمتين ظاهرتين فقط",
      "كلمتين ظاهرتين أو إحداهما ظاهرة والأخرى غير ظاهرة",
      "ثلاث كلمات"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m13",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الجمل التي صارت علمًا على مسمى بعينه مثل «فتح الله» و«زاد المجد» تسمى عند النحاة:",
    "options": [
      "جملة خبرية",
      "جملة إنشائية",
      "شبه جملة",
      "مفردًا بالوضع"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m14",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الجملة التي تقتصر على ركني الإسناد (المبتدأ والخبر المفرد) تسمى:",
    "options": [
      "أصلية",
      "كبرى",
      "صغرى",
      "طلبية"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m15",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الجملة الكبرى عند النحاة هي التي:",
    "options": [
      "تقتصر على ركني الإسناد",
      "تتركب من مبتدأ خبره جملة اسمية فقط",
      "تتركب من مبتدأ خبره جملة فعلية فقط",
      "تتركب من مبتدأ خبره جملة اسمية أو فعلية"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-m16",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الجملة الصغرى عند النحاة هي:",
    "options": [
      "التي تقتصر على ركني الإسناد",
      "التي تتركب من مبتدأ خبره جملة اسمية",
      "التي تتركب من مبتدأ خبره جملة فعلية",
      "الجملة الاسمية أو الفعلية إذا وقعت خبرًا لمبتدأ"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t1",
    "unitId": "kalima",
    "type": "tf",
    "stem": "كل حرف من حروف الهجاء يدل على معنى ما لم يتصل بغيره.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لا يدل الحرف على معنى إلا إذا اتصل بغيره.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-k-t2",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الكلمة عند النحاة يدل جزؤها على جزء معناها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الكلمة لا يدل جزؤها على جزء معناها.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-k-t3",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الكلمة عند النحاة هي اللفظة الدالة على معنى مفرد بالوضع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t4",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الكلمة المفردة يُفهم منها أنها اسم لشيء معين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-k-t5",
    "unitId": "kalima",
    "type": "tf",
    "stem": "إذا ركبت الكلمة مع غيرها من كلمات اللغة اتسع المعنى.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-k-t6",
    "unitId": "kalima",
    "type": "tf",
    "stem": "يشترط في الكلام المفيد أن يكون مركبًا من كلمتين ظاهرتين نطقًا وكتابة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يكفي أن تكون إحداهما ظاهرة والأخرى غير ظاهرة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-k-t7",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الأصلية عند النحاة هي التي تقتصر على ركني الإسناد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t8",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الأصلية عند النحاة هي الجملة الاسمية أو الفعلية التي تقع خبرًا لمبتدأ.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذا تعريف الجملة الصغرى.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t9",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الأصلية تتركب من مبتدأ خبره جملة اسمية أو فعلية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذا تعريف الجملة الكبرى.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t10",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الكبرى عند النحاة هي التي تقتصر على ركني الإسناد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذا تعريف الجملة الأصلية.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t11",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الكبرى هي التي تتركب من مبتدأ خبره جملة اسمية أو فعلية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t12",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الصغرى تقتصر على ركني الإسناد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذا تعريف الجملة الأصلية.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t13",
    "unitId": "kalima",
    "type": "tf",
    "stem": "الجملة الصغرى هي الجملة الاسمية أو الفعلية إذا وقعت إحداهما خبرًا لمبتدأ.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t14",
    "unitId": "kalima",
    "type": "tf",
    "stem": "مصطلح الكَلِم عند النحاة هو ما تركب من ثلاث كلمات فأكثر بشرط أن يفيد معنى.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الكَلِم لا يُشترط فيه الإفادة.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t15",
    "unitId": "kalima",
    "type": "tf",
    "stem": "مصطلح القول هو كل لفظ نطق به الإنسان مفردًا أو مركبًا بشرط أن يفيد معنى.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "القول يشمل المفيد وغير المفيد.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t16",
    "unitId": "kalima",
    "type": "tf",
    "stem": "مصطلح القول هو كل لفظ نطق به الإنسان مفردًا كان أم مركبًا، مفيدًا أم غير مفيد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t17",
    "unitId": "kalima",
    "type": "tf",
    "stem": "يطلق مصطلح القول على كل تركيب يشتمل على كلمتين لا تتم بهما الفائدة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-k-t18",
    "unitId": "kalima",
    "type": "tf",
    "stem": "قدّم النحاة تعريفات لأقسام الكلمة في البدايات الأولى لنشأة النحو العربي.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لم تظهر التعريفات في البدايات الأولى، وإنما حددوا علامات لكل قسم.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-i-m1",
    "unitId": "ism",
    "type": "mcq",
    "stem": "الاسم عند النحاة كلمة تدل بذاتها على:",
    "options": [
      "معنى مقترن بزمن",
      "شيء محسوس أو غير محسوس",
      "معنى في غيرها",
      "طلب حدوث الفعل"
    ],
    "correctIndex": 1,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-m2",
    "unitId": "ism",
    "type": "mcq",
    "stem": "الشاهد في قول الشاعر: «الخيل والليل والبيداء تعرفني ... والسيف والرمح والقرطاس والقلم» هو:",
    "options": [
      "دخول «أل» غير الموصولة على الاسم",
      "دخول «أل» الموصولة على الاسم",
      "العطف بين الأسماء",
      "الجر في الأسماء"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-i-m3",
    "unitId": "ism",
    "type": "mcq",
    "stem": "نوع الجر في قول العرب: «هذا جحرُ ضبٍّ خربٍ»:",
    "options": [
      "بالحرف",
      "بالجوار",
      "بالتبعية",
      "بالإضافة"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-i-m4",
    "unitId": "ism",
    "type": "mcq",
    "stem": "تنوين التمكين يدل على:",
    "options": [
      "خفة الاسم وتمكنه في باب الاسمية",
      "ثقل الاسم",
      "عدم تمكن الاسم",
      "بناء الاسم"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-m5",
    "unitId": "ism",
    "type": "mcq",
    "stem": "يلحق تنوين التمكين:",
    "options": [
      "الأسماء المعربة المنصرفة",
      "الأسماء غير المنصرفة",
      "الأسماء المبنية",
      "الأفعال"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-m6",
    "unitId": "ism",
    "type": "mcq",
    "stem": "يلحق تنوين التنكير:",
    "options": [
      "الأسماء المتصرفة",
      "بعض الأسماء المبنية",
      "الأسماء المعربة",
      "الأفعال المبنية"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-i-m7",
    "unitId": "ism",
    "type": "mcq",
    "stem": "تنوين المقابلة يلحق:",
    "options": [
      "جمع المذكر السالم",
      "جمع المؤنث السالم",
      "المثنى",
      "جمع التكسير"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-i-m8",
    "unitId": "ism",
    "type": "mcq",
    "stem": "يكثر تنوين العوض عن كلمة بعد:",
    "options": [
      "كل وبعض",
      "إذ المسبوقة بحين",
      "الأسماء المقصورة",
      "جمع التكسير"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-i-m9",
    "unitId": "ism",
    "type": "mcq",
    "stem": "الشاهد في قول الشاعر: «فيا ربَّما بات الفتى وهو آمن ... وأصبح قد سُدّت عليه المطالع»:",
    "options": [
      "دخول حرف النداء على الاسم",
      "دخول حرف النداء على الفعل",
      "دخول حرف النداء على الحرف",
      "دخول حرف النداء على مثله"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-i-m10",
    "unitId": "ism",
    "type": "mcq",
    "stem": "الشاهد في قول الشاعر: «يا حبذا ... وحبذا المساء فيه والسَّحَر»:",
    "options": [
      "دخول حرف النداء على الاسم",
      "دخول حرف النداء على الفعل",
      "دخول حرف النداء على الحرف",
      "دخول حرف النداء على مثله"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-i-m11",
    "unitId": "ism",
    "type": "mcq",
    "stem": "الشاهد في قول الشاعر: «قل لمن حصّل مالًا واقتنى ... أقرضِ الله فيا نعم المدين»:",
    "options": [
      "دخول حرف النداء على الاسم",
      "دخول حرف النداء على الفعل",
      "دخول حرف النداء على الحرف",
      "دخول حرف النداء على مثله"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-i-t1",
    "unitId": "ism",
    "type": "tf",
    "stem": "الاسم كلمة تدل بذاتها على شيء محسوس أو على شيء غير محسوس.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t2",
    "unitId": "ism",
    "type": "tf",
    "stem": "الاسم عند النحاة يقترن بزمن.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الاسم لا يقترن بزمن.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-i-t3",
    "unitId": "ism",
    "type": "tf",
    "stem": "كلما ابتعد الاسم عن مشابهة الحرف أو الفعل في البناء وعدم التنوين كان أكثر أصالة في باب الاسمية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-i-t4",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين التنكير يلحق الأسماء المعربة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يلحق بعض الأسماء المبنية.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t5",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين التنكير يلحق بعض الأسماء المبنية ليفرّق به بين المعرفة والنكرة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t6",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين المقابلة يلحق جمع المذكر السالم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يلحق جمع المؤنث السالم.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t7",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين المقابلة يلحق جمع التكسير.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يلحق جمع المؤنث السالم.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t8",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين التعويض يلحق الأسماء المقصورة المنصرفة في حالتي الرفع والنصب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تنوين العوض عن حرف يلحق الاسم المنقوص الممنوع من الصرف في حالتي الرفع والجر.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-i-t9",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين العوض عن حرف يلحق الاسم المنقوص الممنوع من الصرف في حالتي الرفع والجر مثل: «جوارٍ».",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t10",
    "unitId": "ism",
    "type": "tf",
    "stem": "تنوين التعويض يلحق الأسماء المنقوصة في حالتي الرفع والنصب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "في حالتي الرفع والجر (لا النصب).",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-i-t11",
    "unitId": "ism",
    "type": "tf",
    "stem": "يكثر تنوين العوض عن كلمة بحذف المضاف إليه بعد لفظ «كل» أو «بعض».",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t12",
    "unitId": "ism",
    "type": "tf",
    "stem": "يكثر تنوين العوض عن كلمة بعد «إذ» المضافة المسبوقة بـ«حين» أو «ساعة».",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "التنوين بعد «إذ» عوض عن جملة لا عن كلمة.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-i-t13",
    "unitId": "ism",
    "type": "tf",
    "stem": "يقل تنوين العوض بعد «إذ» المسبوقة بـ«حين» أو «ساعة».",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يكثر (وهو عوض عن جملة).",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-i-t14",
    "unitId": "ism",
    "type": "tf",
    "stem": "المنادى في أصل وضعه اللغوي مفعول معه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "المنادى في أصله مفعول به.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-f-m1",
    "unitId": "fil",
    "type": "mcq",
    "stem": "الفعل كلمة تدل على:",
    "options": [
      "معنى فقط",
      "زمن فقط",
      "معنى مقترن بزمن",
      "شيء محسوس"
    ],
    "correctIndex": 2,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-m2",
    "unitId": "fil",
    "type": "mcq",
    "stem": "دخول تاء الفاعل المتحركة على كلمة يدل على أنها:",
    "options": [
      "اسم",
      "فعل أمر",
      "فعل مضارع",
      "فعل ماضٍ"
    ],
    "correctIndex": 3,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-m3",
    "unitId": "fil",
    "type": "mcq",
    "stem": "استشهد النحاة بقول الله تعالى: «فسوف يأتي الله بقوم يحبهم ويحبونه» على:",
    "options": [
      "رفع الفعل المضارع",
      "دلالة المضارع على الحال",
      "دلالة الفعل على الاستقبال",
      "دخول «سوف» على الفعل المضارع"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-f-m4",
    "unitId": "fil",
    "type": "mcq",
    "stem": "استشهد النحاة بقول الشاعر: «سيكثر المال ...» على:",
    "options": [
      "دخول السين على الفعل المضارع",
      "دلالة المضارع على الاستقبال",
      "رفع الفعل المضارع",
      "جزم الفعل المضارع"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "evidence"
  },
  {
    "id": "b1-f-m5",
    "unitId": "fil",
    "type": "mcq",
    "stem": "الحرف عند النحاة كلمة تدل على:",
    "options": [
      "معنى في نفسها",
      "معنى في غيرها",
      "معنى مقترن بزمن",
      "شيء محسوس"
    ],
    "correctIndex": 1,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t1",
    "unitId": "fil",
    "type": "tf",
    "stem": "الفعل المضارع كلمة تدل على معنى في نفسها وتقترن بزمن يحتمل الحال أو الاستقبال.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t2",
    "unitId": "fil",
    "type": "tf",
    "stem": "للفعل أقسام ثلاثة تشترك جميعها في علاماتها الدالة عليها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لكل قسم علامات خاصة به.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-f-t3",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات الفعل الماضي أن يقبل دخول تاء الفاعل المتحركة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-f-t4",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات الفعل الماضي أن يقبل تاء التأنيث المتحركة المسبوقة بساكن.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يقبل تاء التأنيث الساكنة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-f-t5",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات الفعل الماضي أن يقبل دخول «سوف».",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "«سوف» من علامات المضارع.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t6",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات الفعل الماضي أن يقبل ياء المخاطبة مع الدلالة على الطلب بصيغته.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذه من علامات فعل الأمر.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t7",
    "unitId": "fil",
    "type": "tf",
    "stem": "إذا اتصلت السين أو سوف بالفعل المضارع جعلت زمنه الحاضر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تجعل زمنه للاستقبال.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-f-t8",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات المضارع أن يقبل دخول «لم» وأخواتها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-f-t9",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات المضارع أن يقبل نون التوكيد مع دلالته على الطلب بصيغته.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذه علامة فعل الأمر.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t10",
    "unitId": "fil",
    "type": "tf",
    "stem": "من علامات فعل الأمر أن يقبل نون التوكيد مع دلالته على الطلب بصيغته.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-f-t11",
    "unitId": "fil",
    "type": "tf",
    "stem": "فعل الأمر كلمة تدل بصيغتها على طلب الفعل بعد زمن التكلم باستعمال لام الأمر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يدل على الطلب بصيغته دون لام الأمر.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-f-t12",
    "unitId": "fil",
    "type": "tf",
    "stem": "الحرف كلمة تدل على معنى في نفسها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يدل على معنى في غيره.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t13",
    "unitId": "fil",
    "type": "tf",
    "stem": "الحرف عند النحاة كلمة تدل على معنى في غيرها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t14",
    "unitId": "fil",
    "type": "tf",
    "stem": "حرف الاستفهام «هل» من الحروف المختصة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "«هل» غير مختص؛ يدخل على الأسماء والأفعال.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-f-t15",
    "unitId": "fil",
    "type": "tf",
    "stem": "حرف الاستفهام «هل» يدخل على الأفعال والأسماء.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-f-t16",
    "unitId": "fil",
    "type": "tf",
    "stem": "تختص حروف الجر بالدخول على الأسماء دون الأفعال.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-f-t17",
    "unitId": "fil",
    "type": "tf",
    "stem": "تختص حروف النصب بالدخول على الأسماء.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تختص بالدخول على الفعل المضارع.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-f-t18",
    "unitId": "fil",
    "type": "tf",
    "stem": "الحروف لا محل لها من الإعراب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-f-t19",
    "unitId": "fil",
    "type": "tf",
    "stem": "تقبل أسماء الأفعال علامات الفعل وتدخل عليها عوامل تؤثر فيها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لا تقبل علامات الفعل، لكنها تعمل عمله.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-f-t20",
    "unitId": "fil",
    "type": "tf",
    "stem": "«آهٍ» اسم فعل مضارع بمعنى أتضجّر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "«آهٍ» بمعنى أتوجّع، أما «أفٍّ» فبمعنى أتضجّر.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-m1",
    "unitId": "irab",
    "type": "mcq",
    "stem": "الإعراب عند النحاة هو تغير:",
    "options": [
      "الحروف الثواني من الكلم",
      "الحروف الأوائل من الكلم",
      "أواخر الكلم",
      "أوساط الكلم"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-m2",
    "unitId": "irab",
    "type": "mcq",
    "stem": "يُبنى الفعل الماضي على الضم إذا اتصلت به:",
    "options": [
      "ألف الاثنين",
      "ياء المخاطبة",
      "واو الجماعة",
      "نون النسوة"
    ],
    "correctIndex": 2,
    "source": "past"
  },
  {
    "id": "b1-ir-m3",
    "unitId": "irab",
    "type": "mcq",
    "stem": "يُبنى الفعل المضارع على السكون إذا اتصلت به:",
    "options": [
      "نون التوكيد",
      "نون النسوة",
      "واو الجماعة",
      "ياء المخاطبة"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b1-ir-m4",
    "unitId": "irab",
    "type": "mcq",
    "stem": "يُبنى الفعل المضارع على الفتح إذا اتصلت به:",
    "options": [
      "نون النسوة",
      "نون التوكيد الخفيفة أو الثقيلة",
      "واو الجماعة",
      "ياء المخاطبة"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b1-ir-m5",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إذا اتصلت نون التوكيد الخفيفة بفعل الأمر فإنه:",
    "options": [
      "يُبنى على السكون",
      "يُبنى على الفتح",
      "يُبنى على الضم",
      "يُبنى على الكسر"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b1-ir-m6",
    "unitId": "irab",
    "type": "mcq",
    "stem": "يُبنى فعل الأمر على السكون إذا اتصلت به:",
    "options": [
      "نون التوكيد",
      "نون النسوة",
      "واو الجماعة",
      "ياء المخاطبة"
    ],
    "correctIndex": 1,
    "source": "past"
  },
  {
    "id": "b1-ir-m7",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إذا اتصلت واو الجماعة بفعل الأمر فإنه يُبنى على:",
    "options": [
      "السكون",
      "الفتح",
      "حذف حرف العلة",
      "حذف النون"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b1-ir-m8",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «تكلّمي» في قول الشاعر: «يا دار عبلة بالجواء تكلّمي»:",
    "options": [
      "فعل أمر مبني على حذف حرف العلة",
      "فعل أمر مبني على حذف النون",
      "فعل أمر مبني على السكون المقدر",
      "فعل أمر مبني على الفتح"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m9",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب الفعل «نسي» في قوله تعالى: «ولقد عهدنا إلى آدم من قبل فنسي ولم نجد له عزمًا»:",
    "options": [
      "فعل ماضٍ مبني على السكون",
      "فعل ماضٍ مبني على الفتح",
      "فعل ماضٍ مبني على الضم",
      "فعل ماضٍ مبني على الكسر"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m10",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «صدق» في «صدقتَنا» من قوله تعالى: «ونعلمَ أن قد صدقتنا ونكون عليها من الشاهدين»:",
    "options": [
      "فعل ماضٍ مبني على السكون",
      "فعل ماضٍ مبني على الفتح",
      "فعل مضارع مرفوع",
      "فعل أمر مبني على السكون"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m11",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «كتب» في «كتبتَ» من قوله تعالى: «وقالوا ربنا لِمَ كتبتَ علينا القتال»:",
    "options": [
      "فعل مضارع مجزوم بالسكون",
      "فعل أمر مبني على السكون",
      "فعل ماضٍ مبني على الفتح",
      "فعل ماضٍ مبني على السكون"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m12",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «أيّد» في «أيّدتُك» من قوله تعالى: «إذ أيّدتك بروح القدس»:",
    "options": [
      "فعل مضارع مرفوع بضمة ظاهرة",
      "فعل ماضٍ مبني على الفتح",
      "فعل ماضٍ مبني على السكون",
      "فعل مضارع مرفوع"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m13",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب الفعل «يأتي» في قوله تعالى: «فسوف يأتي الله بقوم يحبهم ويحبونه»:",
    "options": [
      "مضارع مرفوع بضمة مقدرة",
      "مضارع مرفوع بضمة ظاهرة",
      "مضارع منصوب بفتحة ظاهرة",
      "مضارع منصوب بفتحة مقدرة"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m14",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب الفعل «ندخل» في قوله تعالى: «إنا لن ندخلها حتى يخرجوا منها»:",
    "options": [
      "مضارع مبني على السكون",
      "مضارع منصوب بالفتحة الظاهرة",
      "مضارع مجزوم بالسكون",
      "مضارع مجزوم بحذف حرف العلة"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m15",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «حذامِ» في قول الشاعر: «إذا قالت حذامِ فصدّقوها ... فإن القول ما قالت حذامِ»:",
    "options": [
      "فاعل مرفوع",
      "فاعل مبني على الفتح في محل رفع",
      "فاعل مبني على الكسر في محل رفع",
      "نائب فاعل"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m16",
    "unitId": "irab",
    "type": "mcq",
    "stem": "العلم المؤنث الذي يأتي على وزن «فَعالِ» مثل «حذامِ»:",
    "options": [
      "يُبنى",
      "يُعرب",
      "يُرفع فقط",
      "يُنصب فقط"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m17",
    "unitId": "irab",
    "type": "mcq",
    "stem": "العلم المركب تركيبًا مزجيًا إذا كان جزؤه الثاني «ويه» كما في «سيبويه» يُبنى على:",
    "options": [
      "الفتح",
      "الكسر",
      "السكون",
      "الضم"
    ],
    "correctIndex": 1,
    "source": "past"
  },
  {
    "id": "b1-ir-m18",
    "unitId": "irab",
    "type": "mcq",
    "stem": "استشهد النحاة بقول الشاعر: «آتٍ الرزقُ يومَ يومَ فأجملْ طلبًا» على:",
    "options": [
      "تقديم المفعول على فعله",
      "بناء العدد المركب",
      "بناء الظرف المركب",
      "تقديم الخبر على المبتدأ"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m19",
    "unitId": "irab",
    "type": "mcq",
    "stem": "استشهد النحاة بقول الشاعر: «ومن لا يصرف الواشين عنه ... صباحَ مساءَ يبغوه خبالا» على:",
    "options": [
      "بناء الظرف المركب تركيبًا مزجيًا",
      "إعراب العدد المركب",
      "إعراب الظرف المركب",
      "تقديم الخبر على المبتدأ"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m20",
    "unitId": "irab",
    "type": "mcq",
    "stem": "موضع الشاهد في قول الشاعر «ومن لا يصرف الواشين عنه ... صباحَ مساءَ يبغوه خبالا» هو:",
    "options": [
      "من لا يصرف",
      "يصرف الواشين",
      "صباحَ مساءَ",
      "يبغوه خبالا"
    ],
    "correctIndex": 2,
    "source": "past",
    "trapType": "evidence"
  },
  {
    "id": "b1-ir-m21",
    "unitId": "irab",
    "type": "mcq",
    "stem": "الأسماء التي تنتهي بحرف واو أو ياء مسبوقين بساكن (مثل: دَلْو، ظبْي):",
    "options": [
      "تُقدَّر عليها علامة الإعراب",
      "تظهر عليها علامة الإعراب",
      "تُقدَّر عليها الضمة والكسرة",
      "تُقدَّر عليها الفتحة والكسرة"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b1-ir-m22",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إذا أضيفت أسماء الاستفهام إلى المفرد كانت:",
    "options": [
      "مبنية",
      "معربة",
      "لا مبنية ولا معربة",
      "كل ما سبق صحيح"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b1-ir-t1",
    "unitId": "irab",
    "type": "tf",
    "stem": "الإعراب عند النحاة هو تغير أواخر الكلم بتغير موقعها في الجملة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t2",
    "unitId": "irab",
    "type": "tf",
    "stem": "الإعراب عند النحاة هو تغير الحروف الثواني من الكلم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هو تغير أواخر الكلم.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t3",
    "unitId": "irab",
    "type": "tf",
    "stem": "تغير العلامة الإعرابية في أواخر الكلمات يسمى عند النحاة البناء.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يسمى الإعراب.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t4",
    "unitId": "irab",
    "type": "tf",
    "stem": "لزوم آخر الكلمة حالة واحدة يسمى عند النحاة إعرابًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يسمى بناءً.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t5",
    "unitId": "irab",
    "type": "tf",
    "stem": "الاسم المبني هو الذي لا يتغير شكل آخره بتغير وظيفته في الجملة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t6",
    "unitId": "irab",
    "type": "tf",
    "stem": "الاسم المبني يتغير آخره بتغير العوامل الداخلة عليه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "المبني يلزم آخره حالة واحدة.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t7",
    "unitId": "irab",
    "type": "tf",
    "stem": "من الأسماء ما يظهر فيه الإعراب على آخر الكلمة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-ir-t8",
    "unitId": "irab",
    "type": "tf",
    "stem": "كل الضمائر مبنية ما عدا ما وُضع منها على حرف هجائي واحد فهو معرب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "كل الضمائر مبنية بلا استثناء.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-ir-t9",
    "unitId": "irab",
    "type": "tf",
    "stem": "من الأسماء المعربة أسماء الإشارة المثناة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-ir-t10",
    "unitId": "irab",
    "type": "tf",
    "stem": "من الأسماء المبنية الأسماء الموصولة المثناة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الأسماء الموصولة المثناة معربة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-ir-t11",
    "unitId": "irab",
    "type": "tf",
    "stem": "يشترط في بناء أسماء الاستفهام ألّا تضاف إلى مفرد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-ir-t12",
    "unitId": "irab",
    "type": "tf",
    "stem": "المعتل من الأسماء إما أن يكون مقصورًا وإما أن يكون ممدودًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "المعتل الآخر إما مقصور وإما منقوص.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t13",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُعرب الاسم المقصور بحركات ظاهرة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُعرب بحركات مقدرة.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-ir-t14",
    "unitId": "irab",
    "type": "tf",
    "stem": "الاسم المنقوص اسم معرب آخره ياء عارضة مكسور ما قبلها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "آخره ياء لازمة (غير عارضة).",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t15",
    "unitId": "irab",
    "type": "tf",
    "stem": "الاسم المنقوص اسم مبني آخره ياء لازمة مكسور ما قبلها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "المنقوص اسم معرب.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t16",
    "unitId": "irab",
    "type": "tf",
    "stem": "إذا ورد الاسم المنقوص نكرة مجردة من «أل» والإضافة حذفت منه الياء في حالتي النصب والرفع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تحذف الياء في حالتي الرفع والجر.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-ir-t17",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُبنى الفعل الماضي على الضم إذا اتصلت به واو الجماعة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-ir-t18",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُبنى الفعل المضارع على الفتح إذا اتصلت به ألف الاثنين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "مع ألف الاثنين يكون معربًا (من الأفعال الخمسة)، ويُبنى على الفتح مع نون التوكيد المباشرة.",
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t19",
    "unitId": "irab",
    "type": "tf",
    "stem": "الفعل المضارع من الأفعال المعربة دائمًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُبنى إذا اتصلت به نون التوكيد أو نون النسوة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b1-ir-t20",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُعرب الفعل المضارع إذا لم يُسبق بناصب ولا جازم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُرفع إذا لم يُسبق بناصب ولا جازم.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b1-ir-t21",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُجزم الفعل المضارع إذا سُبق بـ«لم» وأخواتها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b1-ir-t22",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُنصب الفعل المضارع إذا سُبق بـ«لم» وأخواتها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُجزم بـ«لم» وأخواتها.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b1-ir-t23",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُبنى فعل الأمر على الفتح إذا اتصلت به نون التوكيد الخفيفة دون الثقيلة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُبنى على الفتح مع الخفيفة والثقيلة كلتيهما.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tw-m1",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "وسيلة التواصل الأساسية بين بني البشر هي:",
    "options": [
      "الكتابة",
      "القراءة",
      "العلوم",
      "اللغة"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b2-tw-m2",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "أدق الأدوات للتعبير عن المشاعر والأفكار هي:",
    "options": [
      "الأفلام",
      "الصور",
      "الرسوم",
      "اللغة"
    ],
    "correctIndex": 3,
    "source": "frequent"
  },
  {
    "id": "b2-tw-m3",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "أسرع الأدوات استعمالًا للتعبير عن الأفكار والمشاعر والأحاسيس:",
    "options": [
      "الصور",
      "الخرائط",
      "الإيحاءات",
      "اللغة"
    ],
    "correctIndex": 3,
    "source": "frequent"
  },
  {
    "id": "b2-tw-m4",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "يمكن للإنسان التواصل مع غيره من بني جنسه باستعمال مهارة:",
    "options": [
      "الحديث",
      "القراءة",
      "الكتابة",
      "كل ما سبق"
    ],
    "correctIndex": 3,
    "source": "frequent"
  },
  {
    "id": "b2-tw-m5",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الأصل في اللغة أن تكون:",
    "options": [
      "مسموعة",
      "مقروءة",
      "مكتوبة",
      "متحدثًا بها"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m6",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تطوير اللغة المنطوقة عند الإنسان يحتاج إلى:",
    "options": [
      "القراءة والكتابة",
      "التحدث والاستماع",
      "العقل والعاطفة",
      "القلب واللسان"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b2-tw-m7",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تعتبر مهارة التحدث فنًّا يتعامل مع:",
    "options": [
      "العاطفة",
      "العقل",
      "العاطفة والعقل معًا",
      "الأذن"
    ],
    "correctIndex": 2,
    "source": "past"
  },
  {
    "id": "b2-tw-m8",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "من أهداف التواصل اللغوي بين الإنسان وغيره:",
    "options": [
      "اكتشاف العالم",
      "اكتشاف المعادن",
      "اكتشاف الماء",
      "اكتشاف الأصدقاء"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tw-m9",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "مصطلح التواصل من المصطلحات الغامضة بسبب:",
    "options": [
      "قلة وروده في المعاجم",
      "اشتراكه مع مصطلحات أخرى في الدلالة",
      "عدم وجوده في المعاجم",
      "قلة استعماله بين البشر"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b2-tw-m10",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الجهة التي تؤثر في الآخرين بشكل معين في التواصل:",
    "options": [
      "المستقبل",
      "المرسل",
      "قناة الاتصال",
      "الرسالة"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m11",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الجهة التي يقع عليها فعل الإرسال في عملية التواصل اللغوي:",
    "options": [
      "المرسل",
      "المستقبل",
      "بيئة الاتصال",
      "الرسالة"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m12",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الوسيلة المعتمدة لنقل الرسالة بين طرفي التواصل اللغوي:",
    "options": [
      "قناة الاتصال",
      "التغذية الراجعة",
      "عناصر التشويش",
      "الصياغة"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m13",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "يشير مصطلح التغذية الراجعة في عملية التواصل اللغوي إلى:",
    "options": [
      "الكلمات المستعملة في الرسالة",
      "رد فعل المرسل",
      "رد فعل المستقبل",
      "وسيلة نقل المعلومات"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m14",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الكلمات المستعملة لنقل الرسالة من المرسل إلى المستقبل يشير إليها مصطلح:",
    "options": [
      "عناصر التشويش",
      "قناة الاتصال",
      "الصياغة",
      "التغذية الراجعة"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m15",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تشير الظروف المحيطة بعملية التواصل اللغوي إلى عنصر:",
    "options": [
      "الرسالة",
      "المستقبل",
      "بيئة الاتصال",
      "المرسل"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m16",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "يشير مصطلح الرسالة في عملية التواصل اللغوي إلى:",
    "options": [
      "بيئة الاتصال",
      "جودة الكلام",
      "المعلومات والأفكار",
      "حسن الإصغاء"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m17",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تتمثل الرسالة في الاتصال الذاتي في:",
    "options": [
      "الأقوال المكتوبة",
      "الأقوال المسموعة",
      "الأفكار والمشاعر",
      "الرسائل المشفرة"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m18",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تتمثل وسيلة الاتصال في الاتصال الذاتي في:",
    "options": [
      "الجهاز العصبي",
      "اللسان",
      "المشاعر والأحاسيس",
      "كل ما سبق"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m19",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تُعد المحاضرة من الاتصال:",
    "options": [
      "الذاتي",
      "العام",
      "الشخصي",
      "الجماهيري"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m20",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الاتصال من خلال الوسائل الإلكترونية يسمى اتصالًا:",
    "options": [
      "عامًا",
      "ثقافيًا",
      "جماهيريًا",
      "شخصيًا"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m21",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "نوع من الاتصال يتجاوز الحدود الجغرافية:",
    "options": [
      "الاتصال العام",
      "الاتصال الذاتي",
      "الاتصال الجماهيري",
      "الاتصال الثقافي"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m22",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "نوع من الاتصال يراعي فيه المتصل اختلاف العادات والقيم والأعراف:",
    "options": [
      "الاتصال الثقافي",
      "الاتصال الجماهيري",
      "الاتصال الذاتي",
      "الاتصال الشخصي"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-m23",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "يتحدد نوع الاتصال اللغوي بناءً على:",
    "options": [
      "النوع",
      "الجنس",
      "اللغة",
      "عدد المشتركين والوسيلة المستعملة"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b2-tw-m24",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تتطور عملية التواصل اللغوي وتتغير بشكل:",
    "options": [
      "يمكن التنبؤ به",
      "لا يمكن التنبؤ به",
      "سريع",
      "بطيء"
    ],
    "correctIndex": 1,
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b2-tw-t1",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "يركز المتحدث على العاطفة لرغبته في إقناع الطرف الآخر بموضوع حديثه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-tw-t2",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "التواصل اللغوي عملية مهمة لكل عمليات الفهم والتوافق مع الآخرين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-tw-t3",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "التواصل المبني على اللغة من أهم المفاهيم المرتبطة بالإنسان دون غيره من الكائنات.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-tw-t4",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "الشخص الذي يتواصل مع غيره إما أن يكون مرسلًا فيتكلم أو مستقبلًا فيستمع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-tw-t5",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "النشاط اللغوي نشاط خارجي فقط.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هو نشاط خارجي وفكري معًا.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tw-t6",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "الاتصال الذاتي نوع من التفكير يسبق عملية التواصل مع الآخرين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-tw-t7",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "الأصل في اللغة أن تكون مكتوبة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الأصل أن تكون مسموعة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-is-m1",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "الاستماع عملية إنسانية:",
    "options": [
      "واعية مقصودة",
      "عشوائية",
      "بسيطة",
      "معقدة"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-is-m2",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "تعتمد عملية الاستماع في إدراك الرموز اللغوية المنطوقة على:",
    "options": [
      "التمييز الكتابي",
      "التمييز السمعي",
      "التمييز القرائي",
      "اكتساب المعارف"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b2-is-m3",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "يُشار إلى عملية الاستماع بأنها:",
    "options": [
      "قراءة بالعين",
      "قراءة باللسان",
      "قراءة بالجوارح",
      "قراءة بالأذن"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-is-m4",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "الاستماع هو الطريق الطبيعي للاستقبال:",
    "options": [
      "الداخلي",
      "الخارجي",
      "المقروء",
      "المكتوب"
    ],
    "correctIndex": 1,
    "source": "past"
  },
  {
    "id": "b2-is-m5",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "فن التواصل الأول مع الآخرين هو:",
    "options": [
      "الاستماع",
      "التحدث",
      "القراءة",
      "الكتابة"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-is-m6",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "يعتبر الاستماع ركنًا أساسيًا في عملية:",
    "options": [
      "نشر الكتب",
      "التفكير الناقد",
      "ممارسة الكتابة",
      "الاستيعاب والتحصيل"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b2-is-m7",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "يتم التواصل اللغوي في أي لغة من خلال:",
    "options": [
      "مهارتين",
      "ثلاث مهارات",
      "أربع مهارات",
      "خمس مهارات"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-is-m8",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "تُحلَّل الأصوات في عملية الاستماع إلى:",
    "options": [
      "ظاهرها المنطوق",
      "باطنها المعنوي",
      "ظاهرها المنطوق وباطنها المعنوي معًا",
      "لا شيء مما سبق"
    ],
    "correctIndex": 2,
    "source": "past"
  },
  {
    "id": "b2-is-m9",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "يستغرق الإنسان في الاستماع ...... ما يستغرقه في الكتابة:",
    "options": [
      "ضعف",
      "ثلاثة أمثال",
      "مثل",
      "نصف"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-is-t1",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع أسبق وسائل الاتصال اللغوي عند الإنسان.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-is-t2",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "مهارة الاستماع مهارة مستقلة عن مهارات اللغة الأخرى.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "ترتبط بمهارات اللغة الأخرى.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-is-t3",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يعين الاستماع المستمع على تذوق جماليات اللغة والدقة في أدائها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-is-t4",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الإنصات أقل درجات الاستماع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "السماع أقل الدرجات، والإنصات أعلاها.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-is-t5",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "من معوقات عملية الاستماع التشتت وعدم القدرة على التركيز.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-is-t6",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يشكّل الاستماع نصف النشاط اللغوي الذي يمارسه الإنسان يوميًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-is-t7",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع عملية تتم من الفرد دون قصد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "السماع قد يكون دون قصد، أما الاستماع فمقصود.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-is-t8",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع تدبر وإنصات مع استخلاص الفائدة وأخذ العبرة والحكمة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-kt-m1",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "أقدم شكل للكتابة عرفه الإنسان هو الكتابة:",
    "options": [
      "الأبجدية",
      "المقطعية",
      "الألفبائية",
      "التصويرية"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m2",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "تتفق آراء الدارسين على أن الكتابة بدأت بصورة:",
    "options": [
      "رمزية",
      "أبجدية",
      "ألفبائية",
      "تصويرية"
    ],
    "correctIndex": 3,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m3",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "استطاع الإنسان في الكتابة المقطعية أن يحلل ألفاظ اللغة إلى:",
    "options": [
      "مقاطع",
      "أصوات",
      "رموز",
      "كلمات"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m4",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "تقوم الكتابة المقطعية على أساس التعبير عن المقطع الصوتي:",
    "options": [
      "بصورة",
      "بحرف",
      "برمز",
      "برمزين"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m5",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من أشهر الكتابات المقطعية القديمة الكتابة:",
    "options": [
      "المصرية",
      "الهيروغليفية",
      "المسمارية",
      "الأبجدية"
    ],
    "correctIndex": 2,
    "source": "frequent"
  },
  {
    "id": "b2-kt-m6",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "الصورة المثلى للكتابة الهجائية هي وجود:",
    "options": [
      "رمز واحد لعدة أصوات",
      "رمز لكل صوت",
      "رسم لكل رمز",
      "صوت لكل رمز"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m7",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "يُعد نظام الكتابة العربية نظامًا مثاليًا لأنه:",
    "options": [
      "يمثَّل فيه كل صوت بحرف",
      "يمثَّل فيه كل صوت بحرفين",
      "توجد النقط على الحروف",
      "لا شيء مما سبق"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m8",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من رواد تطور الكتابة الأبجدية:",
    "options": [
      "الفراعنة",
      "الآشوريون",
      "السومريون",
      "الكنعانيون"
    ],
    "correctIndex": 3,
    "source": "frequent"
  },
  {
    "id": "b2-kt-m9",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "تشير الدراسات المقارنة إلى أن العرب نقلوا الكتابة عن:",
    "options": [
      "الفرس",
      "الأنباط",
      "الفراعنة",
      "أهل اليمن"
    ],
    "correctIndex": 1,
    "source": "frequent"
  },
  {
    "id": "b2-kt-m10",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "استُخدم مصطلح «الرسم» في الكتابة العربية للدلالة على:",
    "options": [
      "رسم الحروف",
      "كتابة آيات المصحف الشريف",
      "كتابة النثر",
      "كتابة الشعر"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m11",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من المصطلحات التي استُخدمت قديمًا للتعبير عن الكتابة مصطلح:",
    "options": [
      "الإدغام",
      "الإمالة",
      "الإظهار",
      "الهجاء"
    ],
    "correctIndex": 3,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m12",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "يهتم البحث الفني الجمالي للكتابة العربية بدراسة:",
    "options": [
      "تحسين شكل الحروف",
      "العلاقة بين الرموز",
      "العلاقة بين الأصوات",
      "نطق الحروف"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-kt-m13",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من أهم مجالات الكتابة لدى العرب قديمًا:",
    "options": [
      "الكتب الدينية",
      "السير الذاتية",
      "أخبار الحروب",
      "أخبار الملوك"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-kt-m14",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "يشير قول علباء بن أرقم: «أخذتُ لدَيني مطمئنَّ صحيفة ... وخالفتُ فيها كل من جار أو ظلم» إلى:",
    "options": [
      "كتابة الكتب الدينية",
      "كتابة العهود والمواثيق",
      "كتابة الصكوك",
      "كل ما سبق"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b2-kt-m15",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من الدوافع التي دفعت العربي لتعلم القراءة والكتابة قديمًا:",
    "options": [
      "الدوافع السياسية",
      "الدوافع التجارية",
      "الدوافع الدينية",
      "دوافع الشعر"
    ],
    "correctIndex": 1,
    "source": "past"
  },
  {
    "id": "b2-kt-m16",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "أصبحت الكتابة وظيفة من وظائف الدولة منذ أواخر العصر:",
    "options": [
      "الجاهلي",
      "الإسلامي",
      "الأموي",
      "العباسي"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-kt-m17",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "ظهر التدوين المنظم لعلوم العربية في:",
    "options": [
      "القرن الثاني الهجري",
      "القرن الأول الهجري",
      "العصر الجاهلي",
      "العصر الحديث"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-ms-m18",
    "unitId": "mushaf",
    "type": "mcq",
    "stem": "أولى علامات الترقيم في الكتابة العربية:",
    "options": [
      "علامة التعجب",
      "علامة الاستفهام",
      "النقطة في آخر الكلام",
      "الدائرة التي يوضع فيها رقم الآية"
    ],
    "correctIndex": 3,
    "source": "frequent"
  },
  {
    "id": "b2-ms-t1",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "الرسم العثماني للمصحف الشريف رسم توقيفي.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-ms-t2",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "ارتبطت الكتابة في عصر صدر الدولة الإسلامية بقواعد ثابتة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لم تكن لها قواعد ثابتة في ذلك العصر.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-m1",
    "unitId": "tarqeem",
    "type": "mcq",
    "stem": "توضع النقطة في:",
    "options": [
      "بداية الجملة",
      "وسط الجملة",
      "آخر الجملة الناقصة",
      "آخر الجملة التامة المستقلة"
    ],
    "correctIndex": 3,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-tr-t1",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "علامات الترقيم لا فائدة لها في ضبط دلالات النصوص والجمل.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لها فائدة كبيرة في ضبط الدلالات.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t2",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع علامات الترقيم داخل الكلام فقط للدلالة على المعاني والانفعالات.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "توضع داخل الكلام وفي نهايته.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t3",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع النقطة من علامات الترقيم في بداية الفقرة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "توضع في نهاية الفقرة.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t4",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع النقطتان الرأسيتان بين القول والمقول وما يشبههما.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t5",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع النقطتان الرأسيتان بين الشيء وأقسامه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t6",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "لا نستعمل النقطتين الرأسيتين قبل الأمثلة التي توضح القاعدة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تُستعمل قبل الأمثلة الموضحة للقاعدة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t7",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "علامة الحذف (...) توضع مكان كلمة أو كلام محذوف تنبيهًا للقارئ.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t8",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "علامة الحذف (...) توضع لحذف ما يُستحسن من الكلام.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "توضع لحذف ما يُستقبح من الكلام.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t9",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "القوسان الهلاليان يوضع بينهما وسط الكلام ما ليس من أركانه كالتفسير والاحتراز.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t10",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "يُستخدم القوسان الهلاليان في وسط الكلام للتوضيح أو لذكر الأرقام.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t11",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "لا يستعمل المحققون في كتبهم القوسين المعقوفين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يستعملهما المحققون.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t12",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "القوسان المزركشان أو المزينان يستخدمان لتمييز الآيات القرآنية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t13",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "علامتا الاعتراض (- -) يوضع بينهما الجمل الاعتراضية التي توضح بعض المعاني.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t14",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع علامتا الاعتراض في أسلوب الاختصاص فيوضع بينهما الاسم المختص.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t15",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "علامتا التنصيص (« ») يوضع بينهما كل كلام نُقل نصه من مصدر آخر دون تغيير.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t16",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع الفاصلة (،) بعد الاسم المنادى.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t17",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع الفاصلة بين الجمل التي يتكون من مجموعها كلام تام الفائدة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t18",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع الفاصلة بين أقسام الشيء وأنواعه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t19",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "لا توضع الفاصلة بين الكلمات التي تشبه الجمل في الطول.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "توضع الفاصلة بينها.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t20",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "لا توضع الفاصلة المنقوطة بين جملتين تكون الثانية سببًا في الأولى أو الأولى سببًا في الثانية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "توضع الفاصلة المنقوطة بينهما.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-tr-t21",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع علامة الاستفهام في نهاية الجملة التي تعبر عن الانفعال والتأثر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هذه علامة التعجب.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-tr-t22",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع علامة الاستفهام في نهاية جملة الاستفهام التي يُقصد بها السؤال.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-tr-t23",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "توضع الشرطة بين ركني الجملة إذا طال الركن الأول.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-m1",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "كتاب مرتب ترتيبًا خاصًا يضم أكبر عدد من مفردات اللغة مقرونة بالشرح والتفسير:",
    "options": [
      "المعجم",
      "الديوان",
      "المسرح",
      "القصة"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-m2",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "كتاب يضم مجموعة من الكلمات العربية مشمولة بالشرح والضبط وبيان البنية والاستشهاد وبيان المهمل والمستعمل:",
    "options": [
      "المعجم",
      "المسرح",
      "القصة",
      "الرواية"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-m3",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "من أشهر المعاجم العربية قديمًا كتاب «العين» ومؤلفه:",
    "options": [
      "ابن منظور",
      "ابن سيده",
      "الخليل بن أحمد الفراهيدي",
      "الفيروزابادي"
    ],
    "correctIndex": 2,
    "source": "frequent"
  },
  {
    "id": "b2-mj-m4",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "رتّب الخليل بن أحمد معجم العين على أساس:",
    "options": [
      "صوتي",
      "هجائي",
      "أبجدي",
      "كل ما سبق صحيح"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-m5",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "رتّب الخليل معجم العين ترتيبًا صوتيًا وبدأ بمجموعة الأصوات:",
    "options": [
      "الشفوية",
      "الأسنانية اللثوية",
      "الجوفية",
      "الحلقية"
    ],
    "correctIndex": 3,
    "source": "frequent"
  },
  {
    "id": "b2-mj-m6",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "أقدم ترتيب عرفته اللغة العربية لحروفها هو الترتيب:",
    "options": [
      "الأبجدي",
      "الألفبائي",
      "الهجائي",
      "الصوتي"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-m7",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "من خطوات الوصول إلى أصل الكلمة للبحث عنها في المعجم أن تُرد الكلمة إلى:",
    "options": [
      "المضارع إن كانت أمرًا",
      "الجمع إن كانت مفردة",
      "الماضي إن كانت مضارعًا",
      "اسم الفاعل إن كانت مصدرًا"
    ],
    "correctIndex": 2,
    "source": "past"
  },
  {
    "id": "b2-mj-t1",
    "unitId": "maajim",
    "type": "tf",
    "stem": "نظام التقليبات الصوتية اخترعه الصاحب بن عباد.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "اخترعه الخليل بن أحمد الفراهيدي.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-t2",
    "unitId": "maajim",
    "type": "tf",
    "stem": "نُقل الترتيب الأبجدي للحروف عن طريق الفينيقيين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b2-mj-t3",
    "unitId": "maajim",
    "type": "tf",
    "stem": "عُرف الترتيب الألفبائي منذ عصر الخليل بن أحمد وربما كان قبله.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t4",
    "unitId": "maajim",
    "type": "tf",
    "stem": "سار الخليل بن أحمد في ترتيب معجمه على أساس ألفبائي.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "رتّبه على أساس صوتي.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-t5",
    "unitId": "maajim",
    "type": "tf",
    "stem": "ينتمي معجم الخليل بن أحمد إلى مدرسة الترتيب الأبجدي.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "ينتمي إلى مدرسة الترتيب الصوتي.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-t6",
    "unitId": "maajim",
    "type": "tf",
    "stem": "بدأ الخليل ترتيب معجمه بمجموعة الأصوات الأسنانية اللثوية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "بدأ بالأصوات الحلقية (بحرف العين).",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b2-mj-t7",
    "unitId": "maajim",
    "type": "tf",
    "stem": "بدأ الخليل بن أحمد ترتيب معجمه بحرف العين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t8",
    "unitId": "maajim",
    "type": "tf",
    "stem": "اتبع الخليل بن أحمد في ترتيب معجمه نظام التقليبات الصوتية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t9",
    "unitId": "maajim",
    "type": "tf",
    "stem": "من الأسس التي اعتمد عليها الخليل في كتاب العين التقليبات الصوتية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t10",
    "unitId": "maajim",
    "type": "tf",
    "stem": "اعتمد الخليل على تغيير مواقع أحرف الكلمة لتكوين ثروة لغوية لمعجمه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t11",
    "unitId": "maajim",
    "type": "tf",
    "stem": "مكّن نظام التقليبات الصوتية الخليل من حصر عدد قليل من الكلمات.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "مكّنه من حصر عدد كبير من الكلمات (نحو 12 مليون كلمة).",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-mj-t12",
    "unitId": "maajim",
    "type": "tf",
    "stem": "إذا كانت أصول الكلمة رباعية أمكن للخليل توليد 100 كلمة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الرباعي يولّد 24 كلمة.",
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-mj-t13",
    "unitId": "maajim",
    "type": "tf",
    "stem": "الأصل الخماسي مكّن الخليل من توليد 120 كلمة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b2-mj-t14",
    "unitId": "maajim",
    "type": "tf",
    "stem": "لم يهتم الخليل في كتاب العين بضبط البنية الأساسية للكلمات.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "اهتم بضبط البنية.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b2-mj-t15",
    "unitId": "maajim",
    "type": "tf",
    "stem": "اقتصر استشهاد الخليل في كتاب العين على ما ورد بالشعر دون غيره.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "استشهد بالقرآن والحديث والشعر وفصيح الكلام.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b2-mj-t16",
    "unitId": "maajim",
    "type": "tf",
    "stem": "لم يلقَ معجم العين رواجًا ولا انتشارًا بين أهل اللغة القدامى والمحدثين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لقي ذيوعًا وانتشارًا حتى عصرنا الحديث.",
    "source": "past",
    "trapType": "negation"
  },
  {
    "id": "b2-mj-t17",
    "unitId": "maajim",
    "type": "tf",
    "stem": "لقي كتاب العين ذيوعًا وانتشارًا بين العلماء حتى عصرنا الحديث.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t18",
    "unitId": "maajim",
    "type": "tf",
    "stem": "سار على نهج الخليل عدد غير قليل من علماء العربية في ترتيب معاجمهم على أساس صوتي.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b2-mj-t19",
    "unitId": "maajim",
    "type": "tf",
    "stem": "الترتيب الصوتي في المعاجم هو الأكثر شيوعًا في العصر الحديث.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الترتيب الألفبائي (الهجائي) هو الأكثر شيوعًا.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q4",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تعريف ابن جني للغة بأنها «أصوات يعبّر بها كل قوم عن أغراضهم» يشير إلى وظيفة اللغة:",
    "options": [
      "الصوتية",
      "التواصلية",
      "المقروءة",
      "المكتوبة"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q5",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "من أكثر أنواع التواصل اللغوي بين البشر:",
    "options": [
      "التواصل المقروء",
      "التواصل الكتابي",
      "التواصل المرسوم",
      "التواصل الشفوي"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b111-q8",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "من أهداف التواصل اللغوي:",
    "options": [
      "الاكتشاف",
      "التقارب",
      "الاقتناع",
      "كل ما سبق صحيح"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b111-q11",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "تتجلى أهمية اللغة في وظائفها التي تؤديها للإنسان.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q13",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "يستطيع الإنسان عن طريق تطوير مهارتي التحدث والاستماع أن يعبر عن احتياجاته وفهم الآخرين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q21",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "كل ما يعيق عملية التواصل اللغوي ويحول دون أن تتم هذه العملية بشكل جيد يسمى عند العلماء:",
    "options": [
      "بيئة الاتصال",
      "الصياغة",
      "التغذية الراجعة",
      "عناصر التشويش"
    ],
    "correctIndex": 3,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q25",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "نوع من أنواع الاتصال يتركز داخل الإنسان ويسبق عملية التواصل مع الآخرين، هو:",
    "options": [
      "الاتصال الجماهيري",
      "الاتصال الشخصي",
      "الاتصال الذاتي",
      "الاتصال العام"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q26",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تمثل الأفكار والمشاعر والأحاسيس الرسالة في التفكير:",
    "options": [
      "العام",
      "الذاتي",
      "الثقافي",
      "الشخصي"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q29",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "الرسالة التي تنتقل من شخص واحد إلى عدد من الأفراد أو المستمعين تسمى:",
    "options": [
      "اتصالًا شخصيًا",
      "اتصالًا ذاتيًا",
      "اتصالًا عامًا",
      "اتصالًا جماهيريًا"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q33",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "يشير مصطلح «التغذية الراجعة» في عملية التواصل اللغوي إلى رد فعل المرسل.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تشير التغذية الراجعة إلى رد فعل المستقبل لا المرسل.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q39",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "تعتبر اللغة هي ميدان ممارسة المهارات اللغوية كلها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q40",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يُنظر إلى تعلم مهارات اللغة بصورة منفصلة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تُعلَّم مهارات اللغة بصورة متكاملة ومترابطة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q41",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "تنبع أهمية مهارة الاستماع من أنه فن التواصل الأول مع الآخرين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q42",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع عملية إنسانية واعية غير مدبّرة لاكتساب المعرفة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الاستماع عملية إنسانية واعية مدبّرة ومقصودة.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q43",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع عملية بسيطة في طبيعتها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الاستماع عملية معقدة ومركبة في طبيعتها.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q44",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يشير مصطلح «الإنصات» إلى الاستماع مع ترك الكلام.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b111-q45",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع هو الطريق الطبيعي لاستقبال الأصوات الخارجية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q46",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يمكن تدريب الطلاب من خلال مهارة الاستماع على سرعة الفهم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q47",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يمكن عن طريق الاستماع نقل التراث الثقافي والحضاري من جيل إلى جيل آخر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q48",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الرواية الشفهية للعلوم ساهمت في ضياع كثير من تراث الأمم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "ساهمت الرواية الشفهية في حفظ كثير من تراث الأمم ونقله.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q49",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "لمهارة الاستماع دور مهم في تعليم فاقدي النطق.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لمهارة الاستماع دور مهم في تعليم فاقدي البصر (لا فاقدي النطق).",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q50",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "لمهارة الاستماع دور مهم في تعليم فاقدي البصر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q51",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يُعتبر الاستماع ركنًا ثانويًا في عملية الاستيعاب والتحصيل عند الطلاب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُعتبر الاستماع ركنًا أساسيًا في عملية الاستيعاب والتحصيل.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q52",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يوجد ارتباط قوي بين مهارة الاستماع وبين التحصيل الدراسي عند الطلاب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q53",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع شرط أساسي لتكوين عملية نطق الكلمات عند الإنسان في سن صغيرة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q54",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يمكن للمستمع الجيد أن يحلل الموضوعات التي استمع إليها دون أن يتمكن من تقييمها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يتمكن المستمع الجيد من تحليل الموضوعات وتقييمها معًا.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q55",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "أسبق وسائل الاتصال عند الإنسان هي العين.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "أسبق وسائل الاتصال عند الإنسان هي الأذن (الاستماع).",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q56",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يبدأ الإنسان مراحل تطوره اللغوي متحدثًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يبدأ الإنسان مراحل تطوره اللغوي مستمعًا لا متحدثًا.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q57",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "الاستماع فن ترتكز عليه مهارات اللغة بأكملها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q58",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "يشكل الاستماع من النشاط اللغوي اليومي بنسبة:",
    "options": [
      "30%",
      "40%",
      "50%",
      "60%"
    ],
    "correctIndex": 2,
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b111-q63",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "لا يمكن تنمية التخيل والتفكير لدى الطلاب بالاستماع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يمكن تنمية التخيل والتفكير لدى الطلاب عن طريق الاستماع.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q64",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "يعين الاستماع على تذوق جماليات اللغة وإدراك بديع الألفاظ.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b111-q66",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "في الإصغاء يتفاعل قلب المستمع ومشاعره مع المسموع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q68",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "عرف العرب قديمًا الكتابة بالحروف:",
    "options": [
      "العربية",
      "السريانية",
      "الفارسية",
      "كل ما سبق صحيح"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b111-q69",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من الدوافع التي دفعت العربي قديمًا لتعلم الكتابة والقراءة:",
    "options": [
      "الدوافع السياسية",
      "الدوافع التجارية",
      "الدوافع الدينية",
      "كل ما سبق صحيح"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b111-q70",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "يُرجّح أن تكون الكتب الدينية لدى أتباع الديانة اليهودية أو النصرانية قبل ظهور الإسلام قد كتبت باللغة:",
    "options": [
      "العربية",
      "العبرية",
      "الآرامية",
      "كل ما سبق صحيح"
    ],
    "correctIndex": 3,
    "source": "past"
  },
  {
    "id": "b111-q72",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "من المصطلحات التي عُرفت عند العرب للدلالة على الكتابة:",
    "options": [
      "مصطلح الكِتاب",
      "مصطلح الكُتّاب",
      "مصطلح المكتبة",
      "مصطلح المكتوب"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q73",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "أقدم المصطلحات المستعملة للدلالة على الكتابة من بين ما يلي مصطلح:",
    "options": [
      "الهجاء",
      "الإملاء",
      "الرسم",
      "التعبير"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q75",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "استخدم مصطلح «الإملاء» للدلالة على:",
    "options": [
      "قواعد الكتابة",
      "كتابة المصحف",
      "كتابة المواثيق",
      "كتابة الديون"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q83",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "لم تكن الكتابة العربية موجودة لدى العرب في عصر ما قبل الإسلام.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "كانت الكتابة العربية موجودة قبل الإسلام، بدليل ما ورد في أشعارهم.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q84",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "البحث اللغوي في مجال الكتابة العربية يهتم بالعلاقة بين الرمز المكتوب والصوت المسموع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b111-q85",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "يهتم البحث الفني الجمالي في مجال الكتابة بتحسين أشكال الحروف وإظهارها بشكل جميل.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b111-q86",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "تدوين القرآن الكريم بالخط العربي مثل انطلاقة إلى مجال أوسع بالنسبة للكتابة العربية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q87",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "لكل أمة من الأمم كتابتها التي اصطنعتها لنفسها واستخدمتها في التعامل بين بني جنسها.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q88",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "الصورة المثالية للكتابة أن يكون هناك رمز كتابي واحد لكل صوتين في اللغة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الصورة المثالية هي وجود رمز كتابي واحد لكل صوت واحد.",
    "source": "frequent",
    "trapType": "numbers"
  },
  {
    "id": "b111-q89",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "تختل الصورة المثالية للكتابة بفعل التطور الذي يلحق باللغة المنطوقة عبر الزمن.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q90",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "يشير مصطلح «المصادر الأساسية» في علم الكتابة إلى الكتب المؤلفة في بيان قواعد الكتابة العربية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q91",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "الكتابة العربية قديمًا كانت خالية من نقاط الإعجام وكذلك علامات الضبط الممثلة في الفتحة والضمة والكسرة والسكون.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q92",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "يشير مصطلح «المصادر الثانوية» إلى المصادر التي تتحدث عن قواعد الإملاء.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "كتب قواعد الإملاء هي المصادر الأساسية، أما الثانوية فمثل النقوش وكتب رسم المصحف.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q93",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "من المصادر الثانوية في الكتابة العربية كتب رسم المصحف.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past",
    "trapType": "definition"
  },
  {
    "id": "b111-q94",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "من المصطلحات التي استُعملت قديمًا للتعبير عن الكتابة مصطلح «الهجاء».",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q95",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "تعدد لهجات القبائل العربية قديمًا كان سببًا في اختلاف كلماتها في الإطار العام للغة العربية.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q96",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "كانت لهجة قريش أقل اللهجات انتشارًا بين القبائل العربية قديمًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "كانت لهجة قريش أكثر اللهجات انتشارًا وفصاحة بين القبائل.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q98",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "يشير قول الحارث بن حلزة اليشكري إلى:",
    "options": [
      "كتابة الكتب الدينية",
      "كتابة العهود والمواثيق",
      "كتابة الصكوك",
      "لا شيء مما سبق"
    ],
    "correctIndex": 1,
    "source": "frequent",
    "trapType": "evidence"
  },
  {
    "id": "b111-q99",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "نقل العرب الترتيب الأبجدي عن طريق:",
    "options": [
      "الأنباط",
      "السومريين",
      "الفينيقيين",
      "المصريين القدماء"
    ],
    "correctIndex": 2,
    "source": "frequent"
  },
  {
    "id": "b111-q101",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "استطاع الإنسان في الكتابة المقطعية أن يحلل ألفاظ اللغة إلى رموز.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "استطاع في الكتابة المقطعية تحليل ألفاظ اللغة إلى مقاطع صوتية.",
    "source": "frequent",
    "trapType": "definition"
  },
  {
    "id": "b111-q103",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "ظل تدوين المصحف الشريف مفرَّقًا طوال عهد النبوة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q104",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "لم تستقرّ الكتابة في عهد النبوة على قواعد ثابتة يُكتب بها المصحف الشريف.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q105",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "سُجّل القرآن كله بين دفتي كتاب في عهد عثمان بن عفان رضي الله عنه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "frequent"
  },
  {
    "id": "b111-q106",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "جمع عثمان بن عفان رضي الله عنه للقرآن الكريم كان بسبب موت كثير من حفاظ القرآن الكريم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "كان جمع عثمان لتوحيد القراءة، أما جمع أبي بكر فكان بسبب موت كثير من الحفاظ.",
    "source": "frequent",
    "trapType": "negation"
  },
  {
    "id": "b111-q107",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "من الفوارق بين الرسم العثماني وقواعد الإملاء ما يتصل بعلامات الترقيم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q108",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "لم يلتزم كتّاب القرآن الكريم بعلامات الترقيم التي تعارف عليها العلماء.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "b111-q110",
    "unitId": "mushaf",
    "type": "tf",
    "stem": "الضبط الكامل لكل حرف من حروف الكلمة في القرآن الكريم خاصية لا تشترك مع القرآن الكريم فيها كتابة أخرى.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "past"
  },
  {
    "id": "pred-01",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "الذي عرّف الكلمة بأنها «اللفظة الدالة على معنى مفرد بالوضع» هو:",
    "options": [
      "الزمخشري",
      "الخضري",
      "ابن جني",
      "الخليل بن أحمد"
    ],
    "correctIndex": 0,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-02",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "العالم الذي نصّ في حاشيته على أن «الكلمة قبل التركيب لا معربة ولا مبنية» هو:",
    "options": [
      "ابن مالك",
      "الخضري",
      "ابن السراج",
      "ابن درستويه"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-03",
    "unitId": "kalima",
    "type": "tf",
    "stem": "عدد حروف الهجاء في اللغة العربية تسعة وعشرون حرفًا بالهمزة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "بحسب المقرر: حروف الهجاء ثمانية وعشرون حرفًا (28 صوتًا صامتًا بإزائها 28 رمزًا).",
    "source": "predicted",
    "trapType": "numbers"
  },
  {
    "id": "pred-04",
    "unitId": "kalima",
    "type": "mcq",
    "stem": "التركيب «إن حضر» و«إنَّ محمدًا» يُسمى عند النحاة:",
    "options": [
      "كلامًا مفيدًا",
      "كَلِمًا غير مفيد",
      "قولًا فقط",
      "جملة أصلية"
    ],
    "correctIndex": 2,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-05",
    "unitId": "kalima",
    "type": "tf",
    "stem": "مثال «إن قام زيد» يُعدّ كلامًا عند النحاة لأنه مركب من ثلاث كلمات.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُعدّ كَلِمًا غير مفيد (وقولًا)؛ ولا يُعدّ كلامًا لعدم تحقق الإفادة.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-06",
    "unitId": "ism",
    "type": "mcq",
    "stem": "أدلّ علامات الاسم على الاسمية لأنها دلّت على اسمية الضمائر هي:",
    "options": [
      "الجر",
      "التنوين",
      "النداء",
      "الإسناد إليه"
    ],
    "correctIndex": 3,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-07",
    "unitId": "ism",
    "type": "mcq",
    "stem": "الفرق الدلالي بين «صهْ» بلا تنوين و«صهٍ» بالتنوين هو أن «صهْ» بلا تنوين تعني:",
    "options": [
      "اسكت عن الكلام كله",
      "اسكت عن هذا الحديث المعيّن ولك أن تتكلم في غيره",
      "زدني من الحديث المعهود بيننا",
      "زدني من حديث ما"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-08",
    "unitId": "ism",
    "type": "mcq",
    "stem": "التوجيه الإعرابي لـ «يا» الداخلة على الفعل أو الحرف مثل «ألا يا اسجدوا» و«يا ليتنا نُرَدّ» يحتمل وجهين، أحدهما حذف المنادى، والثاني أن «يا»:",
    "options": [
      "حرف جر زائد",
      "حرف تنبيه مبني على السكون لا حرف نداء",
      "اسم فعل أمر",
      "حرف عطف مبني على الفتح"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-09",
    "unitId": "ism",
    "type": "mcq",
    "stem": "استشهد النحاة بقول الفرزدق: «ما أنت بالحكم التُّرضى حكومته» على:",
    "options": [
      "دخول «أل» المعرّفة على الاسم",
      "دخول «أل» الموصولة على الفعل المضارع للضرورة الشعرية",
      "الجر بالجوار في الشعر",
      "دخول حرف النداء على الفعل"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-10",
    "unitId": "ism",
    "type": "tf",
    "stem": "«إيهِ» بكسر الهاء بلا تنوين معناها: زدني من حديثٍ ما غير معيّن.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "«إيهِ» بلا تنوين: زدني من الحديث المعهود بيننا؛ أما «إيهٍ» بالتنوين: زدني من حديثٍ ما.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-11",
    "unitId": "fil",
    "type": "mcq",
    "stem": "تُصنَّف كلمتا «هيهات» (بمعنى بَعُد) و«شتّان» (بمعنى افترق) عند النحاة ضمن:",
    "options": [
      "الأفعال الماضية",
      "أسماء الأفعال الماضية",
      "أسماء الأفعال المضارعة",
      "الحروف غير المختصة"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-12",
    "unitId": "fil",
    "type": "tf",
    "stem": "«نِعم، بئس، عسى، ليس» تُعدّ حروفًا عند النحاة لأنها جامدة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "هي أفعال ماضية لقبولها التاء (لستُ، نِعمتْ، عستْ).",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-13",
    "unitId": "fil",
    "type": "tf",
    "stem": "الفعل في قولنا «لِتكتبْ» يُعدّ فعل أمر لأنه دلّ على الطلب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "«لِتكتبْ» فعل مضارع مجزوم بلام الأمر، وليس فعل أمر لأنه لم يدل على الطلب بصيغته.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-14",
    "unitId": "fil",
    "type": "mcq",
    "stem": "من الحروف المختصة بالأسماء فقط:",
    "options": [
      "هل الاستفهامية",
      "حروف الجر و«إنّ» وأخواتها",
      "جوازم المضارع ونواصبه",
      "لام الأمر ولا الناهية"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-15",
    "unitId": "fil",
    "type": "tf",
    "stem": "«صهْ» فعل أمر مبني على السكون لأنه يدل على الطلب.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "«صهْ» اسم فعل أمر بمعنى اسكت؛ لأنه يدل على الطلب ولا يقبل علامة الأمر.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-16",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «جاء» في قوله تعالى: «لقد جئتِ شيئًا فريًّا»:",
    "options": [
      "فعل ماضٍ مبني على الفتح",
      "فعل ماضٍ مبني على السكون، والتاء ضمير مبني على الكسر في محل رفع فاعل",
      "فعل ماضٍ مبني على الكسر",
      "فعل مضارع مجزوم بالسكون"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-17",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب التاء في قوله تعالى: «فاتخذتْ من دونهم حجابًا»:",
    "options": [
      "ضمير متصل في محل رفع فاعل",
      "تاء التأنيث الساكنة حرف لا محل له من الإعراب",
      "ضمير متصل في محل نصب مفعول به",
      "تاء الفاعل المتحركة للمخاطبة"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-18",
    "unitId": "irab",
    "type": "mcq",
    "stem": "إعراب «نغادر» في قوله تعالى: «فلم نغادرْ منهم أحدًا»:",
    "options": [
      "مضارع مرفوع بالضمة",
      "مضارع منصوب بالفتحة",
      "مضارع مجزوم بـ«لم» وعلامة جزمه السكون",
      "فعل ماضٍ مبني على السكون"
    ],
    "correctIndex": 2,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-19",
    "unitId": "irab",
    "type": "tf",
    "stem": "يُبنى فعل الأمر على السكون إذا اتصلت به ألف الاثنين أو ياء المخاطبة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يُبنى على حذف النون مع واو الجماعة وألف الاثنين وياء المخاطبة.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-20",
    "unitId": "irab",
    "type": "tf",
    "stem": "الفعل «يأتي» في قوله تعالى «فسوف يأتي الله بقوم» مرفوع بضمة مقدرة للتعذر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "مرفوع بضمة مقدرة على الياء للثقل (لا للتعذر).",
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-21",
    "unitId": "irab",
    "type": "mcq",
    "stem": "تُعرَب كلمة «فكُلي» في قوله تعالى «فكُلي واشربي وقرّي عينًا»:",
    "options": [
      "فعل أمر مبني على السكون",
      "فعل أمر مبني على حذف النون لاتصاله بياء المخاطبة",
      "فعل أمر مبني على حذف حرف العلة",
      "فعل مضارع مجزوم بحذف النون"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-22",
    "unitId": "irab",
    "type": "tf",
    "stem": "في الاسم المنقوص النكرة المجرّد من «أل» والإضافة، تُحذف ياؤه في حالة النصب أيضًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "تُحذف ياؤه رفعًا وجرًّا فقط، أما في النصب فتبقى الياء وتظهر عليها الفتحة.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-23",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "إذا لم يُسجَّل ردّ فعل (تغذية راجعة) من المستقبل، فإن العملية تُعدّ إعلامًا لا تواصلًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-24",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "يمكن للإنسان التراجع عن الفعل التواصلي ومحو وقوعه بعد حدوثه.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الفعل التواصلي لا يمكن التراجع عنه، لكن يمكن تدارك آثاره كالاعتذار.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-25",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "ينقسم الاتصال الشخصي إلى نوعين هما:",
    "options": [
      "ذاتي وعام",
      "ثنائي (بين شخصين) وفي مجموعات صغيرة",
      "جماهيري وثقافي",
      "شفوي وإلكتروني فقط"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-26",
    "unitId": "tawasul",
    "type": "tf",
    "stem": "يبدأ الإنسان التواصل مع الأصوات التي يسمعها منذ كان جنينًا.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "predicted"
  },
  {
    "id": "pred-27",
    "unitId": "tawasul",
    "type": "mcq",
    "stem": "تُسمى الوسائل التي تنقل الأفكار كالصور والرسوم والجداول وتعبير الوجه بـ:",
    "options": [
      "التواصل اللغوي",
      "التواصل غير اللغوي",
      "الاتصال الذاتي",
      "الصياغة اللغوية"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-28",
    "unitId": "istimaa",
    "type": "mcq",
    "stem": "الترتيب التصاعدي الصحيح لدرجات الاستماع الأربع من الأدنى إلى الأعلى هو:",
    "options": [
      "الإنصات ← الإصغاء ← الاستماع ← السماع",
      "السماع ← الاستماع ← الإصغاء ← الإنصات والتدبر",
      "الاستماع ← السماع ← الإنصات ← الإصغاء",
      "السماع ← الإصغاء ← الاستماع ← الإنصات"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-29",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "تطوير اللغة المكتوبة عند الإنسان يتمثل في مهارتي التحدث والاستماع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "اللغة المكتوبة تمثلها القراءة والكتابة، أما المنطوقة فالتحدث والاستماع.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-30",
    "unitId": "istimaa",
    "type": "tf",
    "stem": "في درجة «السماع» يكون الفرد منتبهًا متفاعل القلب مع كل ما يسمع.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "السماع أقل الدرجات ويحدث بلا قصد، أما تفاعل القلب ففي الإصغاء.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-31",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "كان العرب قديمًا يطلقون لقب «الكَمَلة» على من يُحسن:",
    "options": [
      "الشعر والخطابة والرواية",
      "العوم والرمي والكتابة",
      "التجارة والفروسية والخط",
      "القراءة والإملاء والنحو"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-32",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "صاحب أشمل خطة لدراسة الكتابة العربية في كتابه «المطالع النصرية» هو:",
    "options": [
      "ابن السراج",
      "ابن درستويه",
      "نصر الهوريني",
      "ابن بابشاذ"
    ],
    "correctIndex": 2,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-33",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "صاحب أقدم كتاب مستقل وصل إلينا في قواعد الكتابة العربية («كتاب الخط») هو:",
    "options": [
      "ابن السراج",
      "الكسائي",
      "ابن وثيق",
      "القلقشندي"
    ],
    "correctIndex": 0,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-34",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "مؤلف «كتاب الكُتّاب» الذي بيّن أن الكتّاب يكتبون الكلمة على لفظها وعلى معناها هو:",
    "options": [
      "ابن قتيبة",
      "ابن درستويه",
      "الفراء",
      "المبرد"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-35",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "نقل العرب الكتابة عن الأنباط عن طريق الحيرة ودومة الجندل.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "predicted"
  },
  {
    "id": "pred-36",
    "unitId": "kitaba",
    "type": "mcq",
    "stem": "الصحابي الذي كان يحمل صحيفة فيها حكمة لقمان وعرضها على الرسول ﷺ وفق سيرة ابن هشام هو:",
    "options": [
      "علباء بن أرقم",
      "سويد بن الصامت",
      "أكثم بن صيفي",
      "الحارث بن حلزة"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-37",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "يرى الدكتور طه حسين أن أخبار الجاهليين وأشعارهم وصلت إلينا بطرق وثائقية مكتوبة صحيحة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "ينكر د. طه حسين وصولها بطرق وثائقية ويرى أنها وصلت بالرواية.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-38",
    "unitId": "kitaba",
    "type": "tf",
    "stem": "مصطلح «الكِتاب» هو أقدم المصطلحات استخدامًا للدلالة على الكتابة منذ القرن الأول الهجري قبل تدوين العلوم.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-39",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "يُستخدم القوسان الهلاليان لتمييز الآيات القرآنية الكريمة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "الآيات القرآنية تُميَّز بالقوسين المزركشين ﴿ ﴾، أما الهلاليان فللتفسير والاحتراز والأرقام.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-40",
    "unitId": "tarqeem",
    "type": "tf",
    "stem": "يوضع بين علامتي التنصيص (« ») كل كلام أُعيدت صياغته بتصرف من مصدر آخر.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "يوضع بينهما الكلام المنقول بنصه الحرفي دون تغيير.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-41",
    "unitId": "tarqeem",
    "type": "mcq",
    "stem": "العلامة التي تُوضع بين جملتين إحداهما سبب في الأخرى هي:",
    "options": [
      "الفاصلة (،)",
      "الفاصلة المنقوطة (؛)",
      "النقطتان الرأسيتان (:)",
      "الشرطة (-)"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-42",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "العالم الذي قام بـ«الإعجام» (النقط للتمييز بين الحروف المتشابهة) والترتيب الهجائي على الأشباه والنظائر هو:",
    "options": [
      "أبو الأسود الدؤلي",
      "نصر بن عاصم الليثي",
      "الخليل بن أحمد الفراهيدي",
      "إسماعيل بن حماد الجوهري"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-43",
    "unitId": "maajim",
    "type": "tf",
    "stem": "أبو الأسود الدؤلي هو من قام بوضع نقط الإعجام للتمييز بين الحروف المتشابهة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "أبو الأسود الدؤلي ضبط أواخر الكلم (التشكيل)، أما الإعجام فنصر بن عاصم الليثي.",
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-44",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "قسّم الخليل بن أحمد كل باب في معجم العين إلى:",
    "options": [
      "أربعة أقسام",
      "خمسة أقسام",
      "ستة أقسام",
      "سبعة أقسام"
    ],
    "correctIndex": 2,
    "source": "predicted",
    "trapType": "numbers"
  },
  {
    "id": "pred-45",
    "unitId": "maajim",
    "type": "mcq",
    "stem": "يُعدّ أبرز معاجم مدرسة معجم العين التي سارت على طريقته معجم:",
    "options": [
      "لسان العرب لابن منظور",
      "تهذيب اللغة للأزهري",
      "الصحاح للجوهري",
      "المصباح المنير للفيومي"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  },
  {
    "id": "pred-46",
    "unitId": "maajim",
    "type": "tf",
    "stem": "يُستخدم الترتيب الأبجدي (أبجد هوز...) في ترتيب المعاجم العربية الحديثة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 1,
    "correction": "لم يُستخدم الأبجدي في المعاجم، بل في ترقيم الصفحات والفقرات والفصول والأبواب.",
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-47",
    "unitId": "maajim",
    "type": "tf",
    "stem": "تُسمّى فكرة التقليبات الصوتية في معجم العين «الاشتقاق الأكبر»، وقد مكّنت الخليل من حصر نحو 12 مليون كلمة.",
    "options": [
      "صح ✓",
      "خطأ ✕"
    ],
    "correctIndex": 0,
    "source": "predicted",
    "trapType": "numbers"
  },
  {
    "id": "pred-48",
    "unitId": "mushaf",
    "type": "mcq",
    "stem": "السورة التي نزلت تاليةً لسورة العلق وحثّت على الكتابة بقوله تعالى «ن والقلم وما يسطرون» هي سورة:",
    "options": [
      "البقرة",
      "القلم",
      "المدثر",
      "المزمل"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "evidence"
  },
  {
    "id": "pred-49",
    "unitId": "mushaf",
    "type": "mcq",
    "stem": "السبب الرئيس لجمع القرآن الكريم بين دفتي مصحف واحد في عهد عثمان بن عفان رضي الله عنه هو:",
    "options": [
      "موت كثير من حفاظ القرآن في حروب الردة",
      "توحيد القراءة وجمع الناس على حرف واحد",
      "تطوير علامات الترقيم الحديثة",
      "إدخال الخط الكوفي في الدواوين"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "negation"
  },
  {
    "id": "pred-50",
    "unitId": "mushaf",
    "type": "mcq",
    "stem": "تُصنَّف كتب رسم المصحف (مثل كتب الداني وابن وثيق) ضمن مصادر دراسة الكتابة العربية:",
    "options": [
      "الأساسية",
      "الثانوية",
      "المعجمية",
      "النحوية"
    ],
    "correctIndex": 1,
    "source": "predicted",
    "trapType": "definition"
  }
];
  const QUESTION_BY_ID = {};
  for (let i = 0; i < ALL_QUESTIONS.length; i++) {
    QUESTION_BY_ID[ALL_QUESTIONS[i].id] = ALL_QUESTIONS[i];
  }
  const MIND_MAPS = [
  {
    "id": "map-kalima",
    "title": "الكلمة والكلام والجملة",
    "subtitle": "الوزن 13% • حدود البنية والتعريفات",
    "linkedUnitId": "kalima",
    "root": {
      "nodeId": "k-root",
      "title": "الكلمة والكلام والجملة",
      "tag": "13%",
      "children": [
        {
          "nodeId": "k-limits",
          "title": "حدود البنية العددية",
          "tag": "أرقام",
          "children": [
            {
              "nodeId": "k-lim-1",
              "title": "الاسم ≤ 7 أحرف",
              "tag": "استكبار"
            },
            {
              "nodeId": "k-lim-2",
              "title": "الفعل ≤ 6 أحرف",
              "tag": "استغفر"
            },
            {
              "nodeId": "k-lim-3",
              "title": "الحرف ≤ 5 أحرف",
              "tag": "لكنّ"
            },
            {
              "nodeId": "k-lim-4",
              "title": "حروف الهجاء: 28 حرفًا"
            }
          ]
        },
        {
          "nodeId": "k-word",
          "title": "الكلمة والحرف",
          "children": [
            {
              "nodeId": "k-w-1",
              "title": "الحرف: لا يدل إلا باتصاله"
            },
            {
              "nodeId": "k-w-2",
              "title": "قبل التركيب: لا معربة ولا مبنية",
              "tag": "فخ"
            },
            {
              "nodeId": "k-w-3",
              "title": "بلا معنى موضوع = صوت",
              "tag": "فخ"
            },
            {
              "nodeId": "k-w-4",
              "title": "جزؤها لا يدل على جزء معناها"
            },
            {
              "nodeId": "k-w-5",
              "title": "بالتركيب يتسع المعنى"
            }
          ]
        },
        {
          "nodeId": "k-speech",
          "title": "الكلام vs الكَلِم vs القول",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "k-s-1",
              "title": "الكلام: تركيب + إفادة تامة"
            },
            {
              "nodeId": "k-s-2",
              "title": "لا يشترط ظهور الكلمتين معًا",
              "tag": "فخ"
            },
            {
              "nodeId": "k-s-3",
              "title": "الكَلِم: 3+ كلمات، مفيد أو لا",
              "tag": "فخ"
            },
            {
              "nodeId": "k-s-4",
              "title": "القول: الأعم (مفرد/مركب، مفيد/لا)"
            },
            {
              "nodeId": "k-s-5",
              "title": "كلمتان بلا فائدة = قول فقط",
              "tag": "إن حضر"
            }
          ]
        },
        {
          "nodeId": "k-sent",
          "title": "أنواع الجمل والعَلَم",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "k-sn-1",
              "title": "أصلية: تقتصر على ركني الإسناد"
            },
            {
              "nodeId": "k-sn-2",
              "title": "كبرى: مبتدأ خبره جملة"
            },
            {
              "nodeId": "k-sn-3",
              "title": "صغرى: الجملة الواقعة خبرًا لمبتدأ"
            },
            {
              "nodeId": "k-sn-4",
              "title": "الجملة العَلَم: مفرد بالوضع",
              "tag": "فتح الله"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-ism",
    "title": "الاسم وعلاماته والتنوين",
    "subtitle": "الوزن 7% • العلامات الخمس وأنواع التنوين",
    "linkedUnitId": "ism",
    "root": {
      "nodeId": "i-root",
      "title": "الاسم وعلاماته والتنوين",
      "tag": "7%",
      "children": [
        {
          "nodeId": "i-signs",
          "title": "العلامات الخمس للاسم",
          "children": [
            {
              "nodeId": "i-s-1",
              "title": "الجر: بالحرف / التبعية / الجوار"
            },
            {
              "nodeId": "i-s-2",
              "title": "الجوار: «جحرُ ضبٍّ خربٍ»",
              "tag": "شاهد"
            },
            {
              "nodeId": "i-s-3",
              "title": "النداء: المنادى أصله مفعول به",
              "tag": "فخ"
            },
            {
              "nodeId": "i-s-4",
              "title": "«أل» غير الموصولة: بيت المتنبي",
              "tag": "شاهد"
            },
            {
              "nodeId": "i-s-5",
              "title": "الإسناد إليه: أدلّها (الضمائر)",
              "tag": "مهم"
            }
          ]
        },
        {
          "nodeId": "i-tanween",
          "title": "أنواع التنوين",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "i-t-1",
              "title": "تمكين: معرب منصرف (خفة وتمكن)"
            },
            {
              "nodeId": "i-t-2",
              "title": "تنكير: بعض المبني «سيبويهٍ/صهٍ»",
              "tag": "فخ"
            },
            {
              "nodeId": "i-t-3",
              "title": "مقابلة: جمع المؤنث السالم فقط",
              "tag": "فخ"
            },
            {
              "nodeId": "i-t-4",
              "title": "عوض عن حرف: منقوص ممنوع رفعًا وجرًّا",
              "tag": "جوارٍ"
            },
            {
              "nodeId": "i-t-5",
              "title": "عوض عن كلمة: بعد «كل وبعض»"
            },
            {
              "nodeId": "i-t-6",
              "title": "عوض عن جملة: بعد «حينئذٍ»",
              "tag": "فخ"
            }
          ]
        },
        {
          "nodeId": "i-nida",
          "title": "دخول «يا» على غير الاسم",
          "tag": "شواهد",
          "children": [
            {
              "nodeId": "i-n-1",
              "title": "على فعل: يا حبذا / يا نعم / ألا يا اسجدوا"
            },
            {
              "nodeId": "i-n-2",
              "title": "على حرف: يا ربّما / يا ليتنا"
            },
            {
              "nodeId": "i-n-3",
              "title": "التوجيه 1: المنادى محذوف"
            },
            {
              "nodeId": "i-n-4",
              "title": "التوجيه 2: «يا» حرف تنبيه ساكن"
            },
            {
              "nodeId": "i-n-5",
              "title": "«أل» على الفعل للضرورة: الفرزدق",
              "tag": "الترضى"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-fil",
    "title": "الفعل والحرف وأسماء الأفعال",
    "subtitle": "الوزن 7% • علامات الأفعال والحروف",
    "linkedUnitId": "fil",
    "root": {
      "nodeId": "f-root",
      "title": "الفعل والحرف وأسماء الأفعال",
      "tag": "7%",
      "children": [
        {
          "nodeId": "f-past",
          "title": "الفعل الماضي",
          "children": [
            {
              "nodeId": "f-p-1",
              "title": "تاء الفاعل المتحركة (تُ/تَ/تِ)"
            },
            {
              "nodeId": "f-p-2",
              "title": "تاء التأنيث الساكنة لا المتحركة",
              "tag": "فخ"
            },
            {
              "nodeId": "f-p-3",
              "title": "نعم/بئس/عسى/ليس: أفعال ماضية"
            }
          ]
        },
        {
          "nodeId": "f-pres",
          "title": "الفعل المضارع",
          "children": [
            {
              "nodeId": "f-pr-1",
              "title": "يحتمل الحال أو الاستقبال"
            },
            {
              "nodeId": "f-pr-2",
              "title": "يقبل: لم / لن / س / سوف"
            },
            {
              "nodeId": "f-pr-3",
              "title": "س وسوف للاستقبال لا الحاضر",
              "tag": "فخ"
            },
            {
              "nodeId": "f-pr-4",
              "title": "شاهد سوف: «فسوف يأتي الله»",
              "tag": "شاهد"
            }
          ]
        },
        {
          "nodeId": "f-imp",
          "title": "فعل الأمر",
          "children": [
            {
              "nodeId": "f-im-1",
              "title": "طلب بصيغته + ياء مخاطبة/توكيد"
            },
            {
              "nodeId": "f-im-2",
              "title": "«لِتكتبْ»: مضارع مجزوم لا أمر",
              "tag": "فخ"
            },
            {
              "nodeId": "f-im-3",
              "title": "شاهد الياء: «فكلي واشربي»"
            }
          ]
        },
        {
          "nodeId": "f-harf",
          "title": "الحرف وأنواعه",
          "children": [
            {
              "nodeId": "f-h-1",
              "title": "معنى في غيره • مبني لا محل له"
            },
            {
              "nodeId": "f-h-2",
              "title": "غير مختص: «هل» (أسماء وأفعال)",
              "tag": "فخ"
            },
            {
              "nodeId": "f-h-3",
              "title": "بالأسماء: حروف الجر وإنّ وأخواتها"
            },
            {
              "nodeId": "f-h-4",
              "title": "بالأفعال: نواصب وجوازم المضارع"
            }
          ]
        },
        {
          "nodeId": "f-asm",
          "title": "أسماء الأفعال",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "f-a-1",
              "title": "تعمل عمل الفعل ولا تقبل علامته"
            },
            {
              "nodeId": "f-a-2",
              "title": "ماضٍ: هيهات (بَعُد) / شتّان (افترق)"
            },
            {
              "nodeId": "f-a-3",
              "title": "مضارع: آهٍ (أتوجع) • أفٍّ (أتضجر)",
              "tag": "فخ"
            },
            {
              "nodeId": "f-a-4",
              "title": "أمر: صهْ (اسكت)"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-irab",
    "title": "الإعراب والبناء",
    "subtitle": "الأعلى وزنًا 18% • قواعد البناء والشواهد",
    "linkedUnitId": "irab",
    "root": {
      "nodeId": "ir-root",
      "title": "الإعراب والبناء",
      "tag": "18% الأهم",
      "children": [
        {
          "nodeId": "ir-core",
          "title": "المعرب vs المبني",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "ir-c-1",
              "title": "الإعراب: تغيّر أواخر الكلم لا الثواني",
              "tag": "فخ"
            },
            {
              "nodeId": "ir-c-2",
              "title": "البناء: لزوم الآخر حالة واحدة"
            },
            {
              "nodeId": "ir-c-3",
              "title": "كل الضمائر مبنية بلا استثناء",
              "tag": "فخ"
            },
            {
              "nodeId": "ir-c-4",
              "title": "مثنى الإشارة والموصول: معرب",
              "tag": "فخ"
            },
            {
              "nodeId": "ir-c-5",
              "title": "الاستفهام المضاف لمفرد: معرب"
            }
          ]
        },
        {
          "nodeId": "ir-verbs",
          "title": "بناء الأفعال وإعرابها",
          "tag": "شواهد",
          "children": [
            {
              "nodeId": "ir-v-1",
              "title": "الماضي: فتح «نسيَ» | ضم (واو الجماعة)"
            },
            {
              "nodeId": "ir-v-2",
              "title": "الماضي بالسكون: صدقتَنا / كتبتَ / أيّدتُك",
              "tag": "شاهد"
            },
            {
              "nodeId": "ir-v-3",
              "title": "المضارع: معرب إلا نون نسوة=سكون، توكيد=فتح"
            },
            {
              "nodeId": "ir-v-4",
              "title": "المضارع: «يأتي» ضمة مقدرة • «لن ندخلَها» فتحة ظاهرة"
            },
            {
              "nodeId": "ir-v-5",
              "title": "الأمر: على ما يُجزم به مضارعه «تكلّمي=حذف النون»",
              "tag": "شاهد"
            },
            {
              "nodeId": "ir-v-6",
              "title": "الأمر مع التوكيد (خفيفة وثقيلة) = فتح",
              "tag": "فخ"
            }
          ]
        },
        {
          "nodeId": "ir-nouns",
          "title": "المعتل والأسماء المبنية",
          "tag": "فخاخ",
          "children": [
            {
              "nodeId": "ir-n-1",
              "title": "المعتل: مقصور أو منقوص (لا ممدود)",
              "tag": "فخ"
            },
            {
              "nodeId": "ir-n-2",
              "title": "المقصور: حركات مقدرة دائمًا"
            },
            {
              "nodeId": "ir-n-3",
              "title": "المنقوص: معرب، ياء لازمة، تحذف رفعًا وجرًّا لا نصبًا",
              "tag": "فخ"
            },
            {
              "nodeId": "ir-n-4",
              "title": "دَلْو وظَبْي: حركات ظاهرة (قبلها ساكن)"
            },
            {
              "nodeId": "ir-n-5",
              "title": "وزن فَعالِ «حذامِ» و«سيبويه»: مبني على الكسر",
              "tag": "شاهد"
            },
            {
              "nodeId": "ir-n-6",
              "title": "الظرف المركب «يومَ يومَ / صباحَ مساءَ»: مبني",
              "tag": "شاهد"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-tawasul",
    "title": "التواصل اللغوي والاستماع",
    "subtitle": "الوزن 22% (13% + 9%) • العناصر والدرجات",
    "linkedUnitId": "tawasul",
    "secondaryUnitIds": [
      "istimaa"
    ],
    "root": {
      "nodeId": "tw-root",
      "title": "التواصل اللغوي والاستماع",
      "tag": "22%",
      "children": [
        {
          "nodeId": "tw-lang",
          "title": "اللغة وخصائصها",
          "children": [
            {
              "nodeId": "tw-l-1",
              "title": "أدق وأسرع أداة تواصل بشري"
            },
            {
              "nodeId": "tw-l-2",
              "title": "الأصل مسموعة لا مكتوبة",
              "tag": "متكرر ×2"
            },
            {
              "nodeId": "tw-l-3",
              "title": "نشاط فكري وخارجي معًا",
              "tag": "فخ"
            },
            {
              "nodeId": "tw-l-4",
              "title": "التحدث: عقل وعاطفة (تركيز عاطفة للإقناع)"
            },
            {
              "nodeId": "tw-l-5",
              "title": "تعريف ابن جني → الوظيفة التواصلية"
            }
          ]
        },
        {
          "nodeId": "tw-elems",
          "title": "العناصر الثمانية للتواصل",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "tw-e-1",
              "title": "المرسل: المؤثر • المستقبل: يقع عليه الإرسال"
            },
            {
              "nodeId": "tw-e-2",
              "title": "الرسالة: المعلومات والأفكار"
            },
            {
              "nodeId": "tw-e-3",
              "title": "القناة: الوسيلة • البيئة: الظروف المحيطة"
            },
            {
              "nodeId": "tw-e-4",
              "title": "الصياغة: الكلمات والأسلوب • التشويش: العوائق"
            },
            {
              "nodeId": "tw-e-5",
              "title": "التغذية الراجعة: رد فعل المستقبل لا المرسل",
              "tag": "فخ"
            }
          ]
        },
        {
          "nodeId": "tw-types",
          "title": "أنواع الاتصال الخمسة",
          "children": [
            {
              "nodeId": "tw-ty-1",
              "title": "ذاتي: الجهاز العصبي + أفكار ومشاعر"
            },
            {
              "nodeId": "tw-ty-2",
              "title": "شخصي: ثنائي ومجموعات صغيرة"
            },
            {
              "nodeId": "tw-ty-3",
              "title": "عام (جمعي): المحاضرة والخطبة"
            },
            {
              "nodeId": "tw-ty-4",
              "title": "جماهيري: إلكتروني يتجاوز الحدود"
            },
            {
              "nodeId": "tw-ty-5",
              "title": "ثقافي: يراعي اختلاف العادات والقيم"
            }
          ]
        },
        {
          "nodeId": "tw-listen",
          "title": "الاستماع ودرجاته الأربع",
          "tag": "أرقام",
          "children": [
            {
              "nodeId": "tw-li-1",
              "title": "فن التواصل الأول • قراءة بالأذن"
            },
            {
              "nodeId": "tw-li-2",
              "title": "50% من النشاط • 3 أمثال الكتابة",
              "tag": "أرقام"
            },
            {
              "nodeId": "tw-li-3",
              "title": "يعلّم فاقدي البصر لا النطق",
              "tag": "فخ"
            },
            {
              "nodeId": "tw-li-4",
              "title": "1. السماع: الأقل بلا قصد"
            },
            {
              "nodeId": "tw-li-5",
              "title": "2. الاستماع: واعٍ مقصود • 3. الإصغاء: تفاعل القلب"
            },
            {
              "nodeId": "tw-li-6",
              "title": "4. الإنصات والتدبر: الأعلى مع ترك الكلام",
              "tag": "فخ"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-kitaba",
    "title": "تاريخ الكتابة وتدوين المصحف",
    "subtitle": "الوزن 14% (11% + 3%) • المراحل والمصطلحات",
    "linkedUnitId": "kitaba",
    "secondaryUnitIds": [
      "mushaf"
    ],
    "root": {
      "nodeId": "kt-root",
      "title": "تاريخ الكتابة وتدوين المصحف",
      "tag": "14%",
      "children": [
        {
          "nodeId": "kt-stages",
          "title": "مراحل تطور الكتابة",
          "children": [
            {
              "nodeId": "kt-st-1",
              "title": "تصويرية: الأقدم (الهيروغليفية)"
            },
            {
              "nodeId": "kt-st-2",
              "title": "مقطعية: مقطع برمز (المسمارية)"
            },
            {
              "nodeId": "kt-st-3",
              "title": "أبجدية: رمز لكل صوت (الكنعانيون)"
            },
            {
              "nodeId": "kt-st-4",
              "title": "الكتابة العربية مثالية: رمز لكل صوت"
            }
          ]
        },
        {
          "nodeId": "kt-arabs",
          "title": "العرب والكتابة والتواريخ",
          "tag": "أرقام",
          "children": [
            {
              "nodeId": "kt-ar-1",
              "title": "نقلوها عن الأنباط (الحيرة ودومة الجندل)",
              "tag": "متكرر ×2"
            },
            {
              "nodeId": "kt-ar-2",
              "title": "الترتيب الأبجدي عن الفينيقيين"
            },
            {
              "nodeId": "kt-ar-3",
              "title": "قبل الإسلام: كتب دينية • صكوك «علباء» • عهود «الحارث»"
            },
            {
              "nodeId": "kt-ar-4",
              "title": "وظيفة دولة: أواخر الأموي • التدوين: القرن 2 هـ",
              "tag": "أرقام"
            },
            {
              "nodeId": "kt-ar-5",
              "title": "«الكَمَلة»: العوم والرمي والكتابة"
            }
          ]
        },
        {
          "nodeId": "kt-terms",
          "title": "المصطلحات والبحث والمصادر",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "kt-tm-1",
              "title": "الكِتاب: الأقدم • الهجاء: الأشيع قديمًا"
            },
            {
              "nodeId": "kt-tm-2",
              "title": "الرسم: المصحف • الإملاء: القواعد • الخط: التجميل"
            },
            {
              "nodeId": "kt-tm-3",
              "title": "فني جمالي: تحسين الحروف • لغوي: رمز وصوت"
            },
            {
              "nodeId": "kt-tm-4",
              "title": "مصادر أساسية: كتب الإملاء (ابن السراج، الهوريني)"
            },
            {
              "nodeId": "kt-tm-5",
              "title": "مصادر ثانوية: رسم المصحف والنقوش",
              "tag": "فخ"
            }
          ]
        },
        {
          "nodeId": "kt-mushaf",
          "title": "المصحف والرسم العثماني",
          "tag": "3%",
          "children": [
            {
              "nodeId": "kt-ms-1",
              "title": "مفرَّقًا طوال عهد النبوة بلا قواعد ثابتة"
            },
            {
              "nodeId": "kt-ms-2",
              "title": "جمع عثمان لتوحيد القراءة لا موت الحفاظ",
              "tag": "فخ"
            },
            {
              "nodeId": "kt-ms-3",
              "title": "الرسم العثماني: رسم توقيفي"
            },
            {
              "nodeId": "kt-ms-4",
              "title": "الضبط الكامل لكل حرف: خاصية فريدة"
            },
            {
              "nodeId": "kt-ms-5",
              "title": "أول علامة ترقيم: دائرة رقم الآية"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-tarqeem",
    "title": "علامات الترقيم",
    "subtitle": "الوزن 9% • خريطة فخاخ الصح والخطأ (~95%)",
    "linkedUnitId": "tarqeem",
    "root": {
      "nodeId": "tr-root",
      "title": "علامات الترقيم",
      "tag": "9% صح/خطأ",
      "children": [
        {
          "nodeId": "tr-stops",
          "title": "النقطة والفواصل",
          "children": [
            {
              "nodeId": "tr-s-1",
              "title": "النقطة (.): نهاية الجملة التامة والفقرة"
            },
            {
              "nodeId": "tr-s-2",
              "title": "الفاصلة (،): بعد المنادى • أقسام الشيء • الشبيهة بالجمل"
            },
            {
              "nodeId": "tr-s-3",
              "title": "المنقوطة (؛): جملتان إحداهما سبب للأخرى",
              "tag": "فخ نفي"
            }
          ]
        },
        {
          "nodeId": "tr-colon",
          "title": "النقطتان والحذف والشرطة",
          "children": [
            {
              "nodeId": "tr-c-1",
              "title": "النقطتان (:): القول والمقول • الشيء وأقسامه • قبل الأمثلة"
            },
            {
              "nodeId": "tr-c-2",
              "title": "الحذف (...): كلام محذوف أو يُستقبح (لا يُستحسن!)",
              "tag": "فخ"
            },
            {
              "nodeId": "tr-c-3",
              "title": "الشرطة (-): بين ركني الجملة إذا طال الأول"
            }
          ]
        },
        {
          "nodeId": "tr-brackets",
          "title": "الأقواس والاعتراض والتنصيص",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "tr-b-1",
              "title": "الهلاليان ( ): تفسير • احتراز • أرقام"
            },
            {
              "nodeId": "tr-b-2",
              "title": "المعقوفان [ ]: يستعملهما المحققون",
              "tag": "فخ نفي"
            },
            {
              "nodeId": "tr-b-3",
              "title": "المزركشان ﴿ ﴾: تمييز الآيات القرآنية"
            },
            {
              "nodeId": "tr-b-4",
              "title": "الاعتراض (- -): الجمل الاعتراضية وأسلوب الاختصاص"
            },
            {
              "nodeId": "tr-b-5",
              "title": "التنصيص (« »): النقل الحرفي دون تغيير"
            }
          ]
        },
        {
          "nodeId": "tr-tone",
          "title": "الاستفهام والتعجب",
          "children": [
            {
              "nodeId": "tr-t-1",
              "title": "الاستفهام (؟): نهاية جملة السؤال"
            },
            {
              "nodeId": "tr-t-2",
              "title": "التعجب (!): نهاية جملة الانفعال والتأثر",
              "tag": "فخ تبديل"
            },
            {
              "nodeId": "tr-t-3",
              "title": "توضع داخل الكلام وفي نهايته لا داخله فقط"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "map-maajim",
    "title": "المعاجم ومعجم العين",
    "subtitle": "الوزن 10% • طرق الترتيب وتقاليب الخليل",
    "linkedUnitId": "maajim",
    "root": {
      "nodeId": "mj-root",
      "title": "المعاجم ومعجم العين",
      "tag": "10%",
      "children": [
        {
          "nodeId": "mj-origin",
          "title": "البحث وأصل الكلمة",
          "children": [
            {
              "nodeId": "mj-o-1",
              "title": "تُرد الكلمة للمفرد وللماضي المجرد"
            },
            {
              "nodeId": "mj-o-2",
              "title": "معجم من «أعجم» = أزال العجمة والإبهام"
            }
          ]
        },
        {
          "nodeId": "mj-orders",
          "title": "طرق الترتيب الثلاث",
          "tag": "تبديل",
          "children": [
            {
              "nodeId": "mj-or-1",
              "title": "الأبجدي: الأقدم (الفينيقيون) • لا يُستخدم بالمعاجم",
              "tag": "فخ"
            },
            {
              "nodeId": "mj-or-2",
              "title": "الهجائي/الألفبائي: الأشيع حديثًا (نصر بن عاصم)"
            },
            {
              "nodeId": "mj-or-3",
              "title": "أبو الأسود الدؤلي: ضبط الأواخر • نصر: الإعجام",
              "tag": "فخ"
            },
            {
              "nodeId": "mj-or-4",
              "title": "الصوتي: ابتكره الخليل (القرن 2 هـ)"
            }
          ]
        },
        {
          "nodeId": "mj-ain",
          "title": "معجم العين (الخليل الفراهيدي)",
          "tag": "أرقام",
          "children": [
            {
              "nodeId": "mj-a-1",
              "title": "أول معجم • صوتي من الحلق «العين» للهمزة"
            },
            {
              "nodeId": "mj-a-2",
              "title": "3 أسس: المخارج • الأبنية الستة • التقليبات"
            },
            {
              "nodeId": "mj-a-3",
              "title": "تقاليب: ثنائي 2 | ثلاثي 6 | رباعي 24 (لا 100!) | خماسي 120",
              "tag": "أرقام"
            },
            {
              "nodeId": "mj-a-4",
              "title": "الاشتقاق الأكبر: حصر ~12 مليون كلمة"
            },
            {
              "nodeId": "mj-a-5",
              "title": "استشهد بالقرآن والحديث والشعر لا الشعر فقط",
              "tag": "فخ"
            }
          ]
        },
        {
          "nodeId": "mj-school",
          "title": "مدرسة العين والمعاجم الشهيرة",
          "children": [
            {
              "nodeId": "mj-sc-1",
              "title": "البارع (أبو علي القالي) • تهذيب اللغة (الأزهري)"
            },
            {
              "nodeId": "mj-sc-2",
              "title": "المحيط (الصاحب بن عباد) • المحكم (ابن سيده)"
            },
            {
              "nodeId": "mj-sc-3",
              "title": "طباعته: الكرملي 1914م • عبد الله درويش 1967م"
            }
          ]
        }
      ]
    }
  }
];
  global.APP_DATA = {
    UNITS,
    UNIT_MAP,
    TRAP_LABELS,
    SOURCE_LABELS,
    TF_OPTIONS,
    MCQ_LETTERS,
    ALL_QUESTIONS,
    QUESTION_BY_ID,
    MIND_MAPS,
  };
})(window);
