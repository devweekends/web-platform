/**
 * Every word on the Qantara page, in English and Arabic. The two pages share
 * one layout, so a fact changed here must be changed in both languages.
 */
const en = {
  lang: "en" as "en" | "ar",
  dir: "ltr" as "ltr" | "rtl",
  other: { label: "العربية", href: "/qantara/ar", lang: "ar" },
  pause: "Pause motion",
  play: "Play motion",
  status: "Selection is under way. EmpactUs shares any news about applications on its own page.",
  partnerPage: "Qantara at EmpactUs",
  share: "Share on WhatsApp",

  place: "Gaza, Palestine",
  name: "Qantara.",
  title: "The Palestinian AI Fellowship.",
  intro: "Qantara means bridge. Thirty fellows in Gaza spend six months building AI projects with Dev Weekends mentors, fully funded.",
  seeCurriculum: "See the curriculum",
  globe: "A globe with Gaza marked. Lines of light run from Gaza to cities on every continent.",
  nameOther: "قنطرة",
  bridge: "30 bars, one for each fellow. The pattern below is from the keffiyeh: olive leaves and a fishing net.",
  rotate: "Rotate the globe",

  storyKicker: "How one project could travel",
  stories: [
    { city: "Gaza", text: "A fellow builds a tool that turns recorded lessons into Arabic study notes." },
    { city: "Lahore", text: "A teacher finds the open-source project. Together, they add support for Urdu." },
    { city: "Nairobi", text: "The fellow mentors a student who adapts the tool for classmates learning in Swahili." },
  ],
  storyNote: "An example to show the idea, not a project that exists yet.",

  perksKicker: "Fully funded",
  perksTitle: "What’s covered.",
  perks: [
    { big: "$300", title: "Every month", text: "A stipend for all six months." },
    { big: "$0", title: "To join", text: "Dev Weekends engineers teach and review your projects for free." },
    { big: "1", title: "Laptop", text: "If you don’t have a computer, the fellowship can provide one." },
    { big: "30", title: "Fellows", text: "One cohort, with a workspace that has electricity and internet access." },
  ],

  journeyKicker: "Curriculum",
  journeyTitle: "Six months of building.",
  journeyText: "Meet in a small mentor group each week, join a live session on Saturday and submit work for review.",
  month: "Month",
  months: [
    {
      title: "JavaScript, React and Node.js",
      text: "Write your first JavaScript functions, build a React interface and connect it to a Node.js server.",
    },
    {
      title: "Build a marketplace",
      text: "Create a marketplace for multiple sellers. Connect product pages to a database and make the full application work together.",
    },
    {
      title: "Cloud, DevOps and AI",
      text: "Deploy your application, study system design and start working with large language models and AI agents.",
    },
    {
      title: "Choose a problem",
      text: "Pick a problem you understand, perhaps from daily life in Gaza, and build the first version of your own AI project.",
    },
    {
      title: "Test and launch",
      text: "Review the code with a mentor, test how it behaves and put a working version online.",
    },
    {
      title: "Meet employers",
      text: "Practice interviews, refine your CV and LinkedIn profile and present your project at a virtual career fair.",
    },
  ],
  stitchNote: "Each month has its own tatreez pattern, the cross stitch Palestinian women have passed down for generations.",

  payKicker: "Pay it forward",
  payTitle: "Cross the bridge.",
  payTitleMore: "Bring others with you.",
  payText: "There is no fee and nothing to repay. When you’re ready, help two or three other learners: review a pull request, debug a project together or run a mock interview.",
  payGroups: [
    { title: "1 fellow", text: "learns with a mentor" },
    { title: "3 learners", text: "helped by that fellow" },
    { title: "9 more", text: "helped by those learners" },
  ],
  payNote: "An example of what could happen, not a result.",

  photoAlt: "Engineers working together at a Dev Weekends session",
  photoCaption: "A Dev Weekends community session.",

  communityText: "Your mentors come from Dev Weekends, a free, international community of engineers. These numbers cover all our programs.",
  community: [
    { value: "30,000+", label: "community members" },
    { value: "2,100+", label: "fellows trained" },
    { value: "30", label: "countries" },
  ],

  applyKicker: "How selection works",
  applyTitle: "Is Qantara for you?",
  applyText:
    "You live in Gaza, are 18 to 30 years old and can hold a conversation in English. You’re a student or early in your engineering career, and you can commit to the full six months. Self-taught engineers are welcome.",
  steps: [
    { title: "Complete the form", text: "Set aside 30 to 60 minutes for the EmpactUs application." },
    {
      title: "Take short assessments",
      text: "If you’re shortlisted: analytical reasoning, a basic technical check and English readiness.",
    },
    {
      title: "Talk with the team",
      text: "An interview or follow-up call helps the team understand how you think and how much time you can commit.",
    },
    { title: "Join your cohort", text: "EmpactUs handles selection. The cohort has 30 places." },
  ],

  faqKicker: "FAQ",
  faqTitle: "Good to know.",
  faqs: [
    {
      q: "What does the fellowship cover?",
      a: "Training and mentorship are free. Fellows receive $300 every month, a laptop if they need one and access to a workspace with electricity and internet.",
    },
    {
      q: "Do I need a degree?",
      a: "No. You can be self-taught. You don’t need advanced programming experience, but you do need time for weekly assignments and mentor meetings.",
    },
    { q: "How many fellows are accepted?", a: "30 fellows join this cohort." },
    {
      q: "Who runs Qantara?",
      a: "EmpactUs manages applications and selection. Dev Weekends provides the engineering curriculum, mentors and code reviews.",
    },
    {
      q: "Do I have to repay the stipend?",
      a: "No. There’s no fee or repayment. When you’re ready, we ask you to help two or three new learners.",
    },
    {
      q: "Is a job guaranteed?",
      a: "No. You’ll build a portfolio and meet employers at the career fair. Each employer makes its own hiring decisions.",
    },
    {
      q: "Can I still apply?",
      a: "Selection is under way. Check the Qantara page at EmpactUs for any news about applications. EmpactUs also handles questions about selection and eligibility.",
    },
  ],

  closeTitle: "What would you build?",
  closeText:
    "Start with a problem you know. Work with a mentor each week and show employers what you built at the virtual career fair.",
  partners: "Fellowship partners",
}

export type QantaraCopy = typeof en

const ar: QantaraCopy = {
  lang: "ar",
  dir: "rtl",
  other: { label: "English", href: "/qantara", lang: "en" },
  pause: "إيقاف الحركة",
  play: "تشغيل الحركة",
  status: "عملية الاختيار جارية الآن. تنشر إمباكت أس أي مستجدات عن التقديم على صفحتها.",
  partnerPage: "صفحة قنطرة لدى إمباكت أس",
  share: "شارك عبر واتساب",

  place: "غزة، فلسطين",
  name: "قنطرة",
  title: "زمالة فلسطينية للذكاء الاصطناعي",
  intro: "القنطرة جسر. يبني ثلاثون زميلًا وزميلة في غزة مشاريع ذكاء اصطناعي على مدى ستة أشهر مع مرشدين من ديف ويكندز، بتمويل كامل.",
  seeCurriculum: "استكشف المنهج",
  globe: "كرة أرضية عليها موقع غزة، وخطوط من الضوء تمتد من غزة إلى مدن في كل القارات.",
  nameOther: "Qantara",
  bridge: "30 عمودًا، عمود لكل زميل وزميلة. والنقشة في الأسفل من الكوفية: أوراق الزيتون وشبكة الصيد.",
  rotate: "تدوير الكرة الأرضية",

  storyKicker: "كيف يمكن لمشروع واحد أن يعبر الحدود؟",
  stories: [
    { city: "غزة", text: "تبني زميلة أداة تحوّل تسجيلات الدروس إلى ملخصات دراسية باللغة العربية." },
    { city: "لاهور", text: "يكتشف معلّم المشروع المفتوح المصدر، ويتعاون مع الزميلة لإضافة دعم اللغة الأردية." },
    { city: "نيروبي", text: "ترشد الزميلة طالبًا يكيّف الأداة لزملائه الذين يدرسون باللغة السواحيلية." },
  ],
  storyNote: "مثال لتوضيح الفكرة، وليس مشروعًا قائمًا بعد.",

  perksKicker: "تمويل كامل",
  perksTitle: "ماذا توفر لك الزمالة؟",
  perks: [
    { big: "$300", title: "كل شهر", text: "مخصص شهري طوال الأشهر الستة." },
    { big: "$0", title: "للانضمام", text: "يدرّسك مهندسو ديف ويكندز ويراجعون مشاريعك مجانًا." },
    { big: "1", title: "حاسوب محمول", text: "يمكن للزمالة توفير حاسوب لك إذا لم يكن لديك واحد." },
    { big: "30", title: "زميلًا وزميلة", text: "دفعة واحدة، مع مساحة عمل تتوفر فيها الكهرباء والإنترنت." },
  ],

  journeyKicker: "المنهج",
  journeyTitle: "ستة أشهر من البناء",
  journeyText: "تلتقي كل أسبوع بمجموعة صغيرة مع مرشدك، وتحضر لقاءً مباشرًا يوم السبت، وتسلّم مهامك للمراجعة.",
  month: "الشهر",
  months: [
    {
      title: "جافاسكريبت وReact وNode.js",
      text: "اكتب أولى دوالك بجافاسكريبت، وابنِ واجهة بتقنية React، واربطها بخادم Node.js.",
    },
    {
      title: "بناء سوق إلكتروني",
      text: "ابنِ سوقًا لعدة بائعين، واربط صفحات المنتجات بقاعدة بيانات لتعمل أجزاء التطبيق معًا.",
    },
    {
      title: "السحابة وDevOps والذكاء الاصطناعي",
      text: "انشر تطبيقك، وتعلّم تصميم الأنظمة، وابدأ العمل مع النماذج اللغوية الكبيرة ووكلاء الذكاء الاصطناعي.",
    },
    {
      title: "اختر مشكلة",
      text: "اختر مشكلة تعرفها جيدًا، ربما من حياتك اليومية في غزة، وابنِ النسخة الأولى من مشروعك الخاص بالذكاء الاصطناعي.",
    },
    { title: "الاختبار والإطلاق", text: "راجع الشيفرة مع مرشدك واختبر أداء المشروع ثم انشر نسخة تعمل على الإنترنت." },
    {
      title: "لقاء أصحاب العمل",
      text: "تدرّب على المقابلات وحسّن سيرتك الذاتية وصفحتك على لينكدإن، ثم اعرض مشروعك في معرض توظيف افتراضي.",
    },
  ],
  stitchNote: "لكل شهر نقشة من التطريز الفلسطيني الذي تتوارثه النساء جيلًا بعد جيل.",

  payKicker: "مرّر العطاء",
  payTitle: "اعبر القنطرة.",
  payTitleMore: "وساعد غيرك على العبور.",
  payText: "لا توجد رسوم أو مبالغ عليك ردها. حين تكون مستعدًا، ساعد اثنين أو ثلاثة من المتعلمين: راجع شيفرتهم أو ساعدهم في حلّ مشكلة برمجية أو تدرّب معهم على مقابلة عمل.",
  payGroups: [
    { title: "زميل واحد", text: "يتعلم مع مرشد" },
    { title: "3 متعلمين", text: "يساعدهم ذلك الزميل" },
    { title: "9 آخرون", text: "يساعدهم أولئك المتعلمون" },
  ],
  payNote: "مثال لما قد يحدث، وليس نتيجة محققة.",

  photoAlt: "مهندسون يعملون معًا في لقاء لديف ويكندز",
  photoCaption: "لقاء من لقاءات مجتمع ديف ويكندز.",

  communityText: "يأتي مرشدوك من ديف ويكندز، وهو مجتمع دولي مجاني من المهندسين. تشمل هذه الأرقام جميع برامجنا.",
  community: [
    { value: "30,000+", label: "عضو في المجتمع" },
    { value: "2,100+", label: "زميل وزميلة تدرّبوا معنا" },
    { value: "30", label: "دولة" },
  ],

  applyKicker: "كيف تتم عملية الاختيار",
  applyTitle: "هل قنطرة مناسبة لك؟",
  applyText:
    "إذا كنت تعيش في غزة، وعمرك بين 18 و30 عامًا، وتستطيع إجراء محادثة بالإنجليزية، وكنت طالبًا أو في بداية مسيرتك الهندسية وقادرًا على الالتزام بالأشهر الستة، فقنطرة لك. ونرحب بك حتى لو تعلمت بنفسك.",
  steps: [
    { title: "املأ الاستمارة", text: "خصّص من 30 إلى 60 دقيقة لتعبئة استمارة إمباكت أس." },
    {
      title: "تقييمات قصيرة",
      text: "إذا تأهلت للقائمة القصيرة: التفكير التحليلي، واختبار تقني أساسي، والجاهزية في اللغة الإنجليزية.",
    },
    { title: "تحدّث مع الفريق", text: "تساعد المقابلة أو المكالمة الفريق على فهم طريقة تفكيرك والوقت الذي تستطيع تخصيصه." },
    { title: "انضم إلى دفعتك", text: "تتولى إمباكت أس عملية الاختيار. تضم الدفعة 30 مقعدًا." },
  ],

  faqKicker: "الأسئلة الشائعة",
  faqTitle: "معلومات تهمك",
  faqs: [
    {
      q: "ماذا تغطي الزمالة؟",
      a: "التدريب والإرشاد مجانيان. يحصل الزملاء على 300 دولار كل شهر، وحاسوب محمول لمن يحتاجه، ومساحة عمل تتوفر فيها الكهرباء والإنترنت.",
    },
    {
      q: "هل أحتاج إلى شهادة جامعية؟",
      a: "لا. نرحب بمن تعلّموا ذاتيًا. لا نطلب خبرة برمجية متقدمة، لكن عليك تخصيص وقت للمهام الأسبوعية واجتماعات الإرشاد.",
    },
    { q: "كم عدد المقبولين؟", a: "ينضم 30 زميلًا وزميلة إلى هذه الدفعة." },
    {
      q: "من يدير قنطرة؟",
      a: "تدير إمباكت أس الطلبات والاختيار. وتوفر ديف ويكندز المنهج الهندسي والمرشدين ومراجعات الشيفرة.",
    },
    {
      q: "هل عليّ ردّ المخصص المالي؟",
      a: "لا. لا توجد رسوم أو مبالغ عليك ردها. نطلب منك أن تساعد اثنين أو ثلاثة من المتعلمين الجدد عندما تكون جاهزًا.",
    },
    {
      q: "هل التوظيف مضمون؟",
      a: "لا. ستبني ملف أعمال وتلتقي بأصحاب العمل في معرض التوظيف. يتخذ كل صاحب عمل قراراته بنفسه.",
    },
    {
      q: "هل ما زال بإمكاني التقديم؟",
      a: "عملية الاختيار جارية الآن. راجع صفحة قنطرة لدى إمباكت أس لمعرفة أي مستجدات عن التقديم. تتولى إمباكت أس أيضًا الإجابة عن أسئلة الأهلية والاختيار.",
    },
  ],

  closeTitle: "ماذا ستبني؟",
  closeText: "ابدأ بمشكلة تعرفها. اعمل مع مرشد كل أسبوع واعرض ما بنيته أمام أصحاب العمل في معرض التوظيف الافتراضي.",
  partners: "شركاء الزمالة",
}

export const copy = { en, ar }
