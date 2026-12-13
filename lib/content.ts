export type Lang = "en" | "ar";
export type Bi = { en: string; ar: string };

const same = (text: string): Bi => ({ en: text, ar: text });

export type Project = {
  title: Bi;
  stack: string[];
  bullets: Bi[];
  layers: { presentation: boolean; business: boolean; data: boolean };
  image?: string;
  github?: string;
};

export type Certificate = {
  title: Bi;
  issuer: string;
  date: string;
  image?: string;
  url?: string;
};

export const site = {
  name: { en: "Ibrahem Slman", ar: "إبراهيم سلمان" } as Bi,
  fullName: "Ibrahem Mohammad Slman",
  email: "ibrahemslmanbusiness@gmail.com",
  github: "https://github.com/ELibrahem",
  linkedin: "https://www.linkedin.com/in/ibrahem-salman",
};

export const navLinks: { href: string; label: Bi }[] = [
  { href: "/", label: { en: "Home", ar: "الرئيسية" } },
  { href: "/skills/", label: { en: "Skills", ar: "المهارات" } },
  { href: "/projects/", label: { en: "Projects", ar: "المشاريع" } },
  { href: "/education/", label: { en: "Education", ar: "التعليم" } },
  { href: "/certificates/", label: { en: "Certificates", ar: "الشهادات" } },
  { href: "/contact/", label: { en: "Contact", ar: "التواصل" } },
];

export const ui = {
  langToggle: { en: "العربية", ar: "English" } as Bi,
  github: { en: "GitHub", ar: "GitHub" } as Bi,
  openMenu: { en: "Open menu", ar: "فتح القائمة" } as Bi,
  closeMenu: { en: "Close menu", ar: "إغلاق القائمة" } as Bi,
  viewProjects: { en: "View projects", ar: "عرض المشاريع" } as Bi,
  getInTouch: { en: "Get in touch", ar: "تواصل معي" } as Bi,
  viewMyProjects: { en: "View my projects", ar: "اطّلع على مشاريعي" } as Bi,
  viewOnGithub: { en: "View on GitHub", ar: "عرض على GitHub" } as Bi,
  email: { en: "Email", ar: "البريد الإلكتروني" } as Bi,
  completed: { en: "COMPLETED", ar: "مكتمل" } as Bi,
  availableBadge: { en: "Available for backend internships", ar: "متاح لتدريب في الخلفية" } as Bi,
};

export const footer = {
  role: { en: "Backend Developer", ar: "مطوّر خلفية" } as Bi,
  rights: {
    en: "© 2026 Ibrahem Mohammad Slman. All rights reserved.",
    ar: "© 2026 إبراهيم محمد سلمان. جميع الحقوق محفوظة.",
  } as Bi,
  built: {
    en: "Built with Next.js & Tailwind CSS",
    ar: "بُني باستخدام Next.js و Tailwind CSS",
  } as Bi,
  emailLabel: { en: "Email", ar: "البريد" } as Bi,
};

export const home = {
  eyebrow: { en: "Available for backend internships", ar: "متاح لتدريب في الخلفية" } as Bi,
  titleStart: { en: "Building backend systems the ", ar: "أبني أنظمة الخلفية بأسلوب " } as Bi,
  titleAccent: ".NET",
  titleEnd: { en: " way.", ar: "" } as Bi,
  lead: {
    en: "4th-year Software Engineering student from Damascus, Syria — building backend applications with C#, .NET, NestJS, and SQL databases, focused on reliable APIs and maintainable architectures.",
    ar: "طالب هندسة برمجيات في السنة الرابعة من دمشق، سوريا — أبني تطبيقات الخلفية باستخدام C# و .NET و NestJS وقواعد بيانات SQL، مع تركيز على واجهات برمجية موثوقة وعمارة قابلة للصيانة.",
  } as Bi,
  layers: [
    {
      label: { en: "Layer 01", ar: "الطبقة 01" },
      name: { en: "Presentation", ar: "العرض" },
      desc: {
        en: "WinForms UI · request validation · auth screens",
        ar: "واجهة WinForms · التحقق من الطلبات · شاشات المصادقة",
      },
    },
    {
      label: { en: "Layer 02", ar: "الطبقة 02" },
      name: { en: "Business Logic", ar: "منطق العمل" },
      desc: {
        en: "Workflows · permissions · rules engine",
        ar: "سير العمل · الصلاحيات · محرك القواعد",
      },
    },
    {
      label: { en: "Layer 03", ar: "الطبقة 03" },
      name: { en: "Data Access", ar: "الوصول للبيانات" },
      desc: {
        en: "ADO.NET · SQL Server · CRUD operations",
        ar: "ADO.NET · SQL Server · عمليات CRUD",
      },
    },
  ] as { label: Bi; name: Bi; desc: Bi }[],
  aboutKicker: { en: "About", ar: "نبذة" } as Bi,
  aboutTitle: {
    en: "Backend-first, architecture-minded.",
    ar: "الخلفية أولاً، والعمارة قبل كل شيء.",
  } as Bi,
  aboutParagraphs: [
    {
      en: "I'm a dedicated software engineering student who found a home in backend development — specifically in the .NET ecosystem. I like systems that are organized before they're clever: clean separation between presentation, business logic and data access, predictable CRUD, and permissions that actually restrict what they say they restrict.",
      ar: "أنا طالب هندسة برمجيات ملتزم، وجدت نفسي في تطوير الخلفية، وتحديداً ضمن منظومة .NET. أحب الأنظمة المنظمة قبل أن تكون ذكية: فصل واضح بين الواجهة ومنطق العمل والوصول للبيانات، وعمليات CRUD متوقعة، وصلاحيات تقيّد فعلاً ما تدّعي تقييده.",
    },
    {
      en: "Most of my recent work has been building real, multi-module systems — from a full licensing department platform in C# and SQL Server, to a modular-monolith backend in NestJS and TypeScript for an event decoration platform. I also build RESTful APIs with ASP.NET Core.",
      ar: "معظم أعمالي الأخيرة كانت أنظمة حقيقية متعددة الوحدات، من منصة كاملة لقسم التراخيص بلغة C# و SQL Server، إلى خلفية بأسلوب Modular Monolith باستخدام NestJS و TypeScript لمنصة تنسيق المناسبات. كما أبني RESTful APIs باستخدام ASP.NET Core.",
    },
    {
      en: "I'm currently looking for an internship where I can bring that foundation into a real codebase, learn from an experienced team, and start shipping production backend work.",
      ar: "أبحث حالياً عن فرصة تدريب أطبّق فيها هذا الأساس على مشروع حقيقي، وأتعلم من فريق ذي خبرة، وأبدأ بتقديم أعمال خلفية جاهزة للإنتاج.",
    },
  ] as Bi[],
  facts: [
    { label: { en: "Location", ar: "الموقع" }, value: { en: "Damascus, Syria", ar: "دمشق، سوريا" } },
    { label: { en: "Role", ar: "الدور" }, value: { en: "Backend Developer", ar: "مطوّر خلفية" } },
    { label: { en: "Ecosystem", ar: "المنظومة" }, value: { en: ".NET / C# · NestJS", ar: ".NET / C# · NestJS" } },
    { label: { en: "Education", ar: "التعليم" }, value: { en: "B.Sc. Software Eng. — 2027", ar: "بكالوريوس هندسة برمجيات — 2027" } },
    { label: { en: "University", ar: "الجامعة" }, value: { en: "Yarmouk Private University", ar: "جامعة اليرموك الخاصة" } },
    { label: { en: "Languages", ar: "اللغات" }, value: { en: "Arabic · English", ar: "العربية · الإنجليزية" } },
  ] as { label: Bi; value: Bi }[],
  ctaTitle: { en: "Want to see the code behind it?", ar: "تريد رؤية الكود خلف ذلك؟" } as Bi,
  ctaButton: { en: "Browse projects", ar: "تصفح المشاريع" } as Bi,
};

export const skills = {
  kicker: { en: "Skills", ar: "المهارات" } as Bi,
  title: { en: "The toolbox, layer by layer.", ar: "الأدوات، طبقة بطبقة." } as Bi,
  lead: {
    en: "Grouped the way I think about a system — what the user touches, what governs behavior, and what stores the truth.",
    ar: "مُجمّعة بالطريقة التي أفكر بها في النظام: ما يلمسه المستخدم، وما يتحكم بالسلوك، وما يخزّن الحقيقة.",
  } as Bi,
  groups: [
    { title: { en: "Languages", ar: "اللغات" }, items: ["C#", "TypeScript", "C++", "SQL"] },
    {
      title: { en: "Architecture & Design", ar: "العمارة والتصميم" },
      items: ["OOP", "3-Tier Architecture", "Modular Monolith", "SOLID", "Auth & Authorization", "Problem Solving"],
    },
    { title: { en: "Databases", ar: "قواعد البيانات" }, items: ["Microsoft SQL Server", "PostgreSQL", "Database Design"] },
    {
      title: { en: "Backend Development", ar: "تطوير الخلفية" },
      items: [".NET Framework", "WinForms", "ASP.NET Core", "NestJS", "ADO.NET", "TypeORM", "RESTful APIs"],
    },
    {
      title: { en: "Tools & Method", ar: "الأدوات والمنهجية" },
      items: ["Git / GitHub", "Debugging", "Swagger / OpenAPI", "Vitest"],
    },
    {
      title: { en: "AI-Assisted Development", ar: "التطوير بمساعدة الذكاء الاصطناعي" },
      items: ["Prompt Engineering", "AI Workflow Design", "Token Usage Awareness", "AI Output Evaluation"],
    },
    {
      title: { en: "Currently Learning", ar: "أتعلم حالياً" },
      items: ["ASP.NET Core", "Scalable Web APIs"],
      highlight: true,
    },
  ] as { title: Bi; items: string[]; highlight?: boolean }[],
};

export const layerNames = {
  presentation: { en: "Presentation", ar: "العرض" } as Bi,
  business: { en: "Business", ar: "منطق العمل" } as Bi,
  data: { en: "Data", ar: "البيانات" } as Bi,
};

const projectItems: Project[] = [
  {
    title: {
      en: "Kashe-Kashe — Event Decoration Platform (Backend)",
      ar: "Kashe-Kashe — منصة تنسيق المناسبات (الخلفية)",
    },
    stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL"],
    bullets: [
      {
        en: "Designed and developed the complete backend architecture using a Modular Monolith approach.",
        ar: "صممت وطوّرت بنية الخلفية كاملة باستخدام أسلوب Modular Monolith.",
      },
      {
        en: "Implemented authentication, email verification, and role-based access control (RBAC).",
        ar: "نفّذت المصادقة والتحقق من البريد الإلكتروني والتحكم بالصلاحيات حسب الدور (RBAC).",
      },
      {
        en: "Developed core business workflows, including products, cart, checkout, orders, and payments.",
        ar: "طوّرت سير العمل الأساسي، ويشمل المنتجات والسلة والدفع والطلبات والمدفوعات.",
      },
      {
        en: "Applied database transactions, idempotency, and automated testing to improve data integrity and reliability.",
        ar: "طبّقت معاملات قاعدة البيانات وIdempotency واختبارات آلية لتحسين سلامة البيانات وموثوقيتها.",
      },
      {
        en: "Integrated the backend with the frontend and delivered the completed project.",
        ar: "ربطت الخلفية بالواجهة الأمامية وسلّمت المشروع مكتملاً.",
      },
    ],
    layers: { presentation: false, business: true, data: true },
    github: "https://github.com/ELibrahem/Kashe-Kashe-project-",
  },
  {
    title: {
      en: "Driver & Vehicle Licensing Department (DVLD) System",
      ar: "نظام إدارة رخص السائقين والمركبات (DVLD)",
    },
    stack: ["C#", ".NET", "Windows Forms", "MS SQL Server", "ADO.NET"],
    bullets: [
      {
        en: "Developed a multi-module system for managing driver and vehicle licensing operations.",
        ar: "طوّرت نظاماً متعدد الوحدات لإدارة عمليات ترخيص السائقين والمركبات.",
      },
      {
        en: "Implemented authentication, user management, and role-based permissions.",
        ar: "نفّذت المصادقة وإدارة المستخدمين والصلاحيات حسب الدور.",
      },
      {
        en: "Built workflows for license issuance, renewal, replacement, and examinations using a 3-Tier Architecture.",
        ar: "بنيت سير العمل لإصدار الرخص وتجديدها واستبدالها والامتحانات، باستخدام العمارة ثلاثية الطبقات.",
      },
    ],
    layers: { presentation: true, business: true, data: true },
    image: "/projects/dvld.svg",
    github: "https://github.com/ELibrahem/DVLD-",
  },
  {
    title: { en: "Students Management Web API", ar: "واجهة برمجة لإدارة الطلاب" },
    stack: ["C#", "ASP.NET Core", "RESTful APIs", "MS SQL Server", "ADO.NET"],
    bullets: [
      {
        en: "Developed a RESTful API for managing student records and academic data.",
        ar: "طوّرت واجهة RESTful API لإدارة سجلات الطلاب والبيانات الأكاديمية.",
      },
      {
        en: "Implemented CRUD operations, database integration, and server-side validation.",
        ar: "نفّذت عمليات CRUD وربط قاعدة البيانات والتحقق من البيانات من جهة الخادم.",
      },
    ],
    layers: { presentation: false, business: true, data: true },
    image: "/projects/students.svg",
    github: "https://github.com/ELibrahem/API-Student-with-Database",
  },
  {
    title: { en: "Contacts Management System", ar: "نظام إدارة جهات الاتصال" },
    stack: ["C#", "ADO.NET", "SQL Server"],
    bullets: [
      {
        en: "Developed a desktop application with full CRUD operations using a 3-Tier Architecture.",
        ar: "طوّرت تطبيق سطح مكتب مع عمليات CRUD كاملة باستخدام العمارة ثلاثية الطبقات.",
      },
      {
        en: "Implemented secure data validation and database management.",
        ar: "نفّذت التحقق الآمن من البيانات وإدارة قاعدة البيانات.",
      },
    ],
    layers: { presentation: true, business: true, data: true },
    image: "/projects/contacts.svg",
  },
];

export const projects = {
  kicker: { en: "Projects", ar: "المشاريع" } as Bi,
  title: { en: "Systems I've built.", ar: "أنظمة قمت ببنائها." } as Bi,
  lead: {
    en: "Projects across the backend stack — APIs, desktop systems, and databases. Diagrams are illustrative reconstructions of each system's flow, not live screenshots.",
    ar: "مشاريع متنوعة عبر منظومة الخلفية — واجهات برمجية، وأنظمة سطح مكتب، وقواعد بيانات. الرسومات توضيحية لتدفق كل نظام، وليست لقطات حية.",
  } as Bi,
  items: projectItems,
};

export const education = {
  kicker: { en: "Education", ar: "التعليم" } as Bi,
  title: { en: "Currently in progress.", ar: "قيد التقدّم حالياً." } as Bi,
  degree: { en: "Bachelor of Software Engineering", ar: "بكالوريوس هندسة البرمجيات" } as Bi,
  school: {
    en: "Yarmouk Private University, Syria — expected 2027",
    ar: "جامعة اليرموك الخاصة، سوريا — التخرج المتوقع 2027",
  } as Bi,
  yearLabel: { en: "4TH YEAR", ar: "السنة الرابعة" } as Bi,
  progressLabel: { en: "~78% COMPLETE", ar: "~78% مكتمل" } as Bi,
  progress: 78,
  journeyTitle: { en: "The journey", ar: "المسار" } as Bi,
  journey: [
    {
      title: { en: "Foundations — C++, Data Structures & OOP", ar: "الأساسيات — C++ وهياكل البيانات وOOP" },
      text: {
        en: "Mastered core programming and data structures through rigorous problem-solving challenges.",
        ar: "أتقنت البرمجة الأساسية وهياكل البيانات من خلال تحديات حل مشكلات مكثفة.",
      },
    },
    {
      title: { en: "First real system — Banking System project", ar: "أول نظام حقيقي — مشروع نظام بنكي" },
      text: {
        en: "Built a comprehensive banking system, focused on efficient data handling and logical flow.",
        ar: "بنيت نظاماً بنكياً متكاملاً، مع التركيز على معالجة البيانات بكفاءة والتدفق المنطقي.",
      },
    },
    {
      title: { en: "Transition to .NET — C# & SQL Server", ar: "الانتقال إلى .NET — C# و SQL Server" },
      text: {
        en: "Advanced into .NET C# development, specializing in backend architecture and database design.",
        ar: "تعمّقت في تطوير .NET بلغة C#، مع التخصص في عمارة الخلفية وتصميم قواعد البيانات.",
      },
    },
    {
      title: { en: "Applying it to real-world projects", ar: "التطبيق على مشاريع واقعية" },
      text: {
        en: "Proven ability to move between C++ and C#, applying CS fundamentals to production-style systems.",
        ar: "القدرة على التنقل بين C++ و C#، وتطبيق أساسيات علوم الحاسوب على أنظمة بأسلوب الإنتاج.",
      },
    },
  ] as { title: Bi; text: Bi }[],
  languagesTitle: { en: "Languages", ar: "اللغات" } as Bi,
  languages: [
    { name: { en: "Arabic", ar: "العربية" }, level: 4 },
    { name: { en: "English", ar: "الإنجليزية" }, level: 3 },
  ] as { name: Bi; level: number }[],
};

const advices = "ProgrammingAdvices";
const advicesCert = (title: string, date: string, slug: string): Certificate => ({
  title: same(title),
  issuer: advices,
  date,
  image: `/certificates/${slug}.jpg`,
  url: `/certificates/${slug}.pdf`,
});

export const certificates = {
  kicker: { en: "Certificates", ar: "الشهادات" } as Bi,
  title: { en: "Certificates & courses.", ar: "الشهادات والدورات." } as Bi,
  lead: {
    en: "Courses and certifications I've completed.",
    ar: "الدورات والشهادات التي أكملتها.",
  } as Bi,
  featuredLabel: { en: "Featured — Back-End", ar: "مميزة — Back-End" } as Bi,
  featuredBadge: { en: "Back-End", ar: "Back-End" } as Bi,
  moreLabel: { en: "More certificates", ar: "شهادات أخرى" } as Bi,
  comingSoon: { en: "Coming soon", ar: "قريباً" } as Bi,
  slot: { en: "Certificate slot", ar: "مكان الشهادة" } as Bi,
  viewCertificate: { en: "View certificate", ar: "عرض الشهادة" } as Bi,
  featured: [
    {
      title: same("Back-End & Database Development"),
      issuer: "Sanad Youth for Development",
      date: "2026",
      image: "/certificates/sanad-backend.jpg",
      url: "/certificates/sanad-backend.jpg",
    },
  ] as Certificate[],
  items: [
    advicesCert("19 - Full Real Project - DVLD", "2026-07-28", "19-full-real-project"),
    advicesCert("Introduction to RESTful API", "2026-06-30", "introduction-to-restful-api"),
    advicesCert("18 - C# & Database Connectivity.", "2026-03-16", "18-c-database-connectivity"),
    advicesCert("17 - Database - SQL ( Projects & Practice)", "2026-02-24", "17-database-sql-projects-practice"),
    advicesCert("15 - Database Level 1 - SQL (Concepts and Practice)", "2026-02-10", "15-database-level-1-sql-concepts-and-practice"),
    advicesCert("16 - OOP As It Should Be In C#", "2026-02-04", "16-oop-as-it-should-be-in-c"),
    advicesCert("14 - C# - Level 1", "2026-01-18", "14-c-level-1"),
    advicesCert("13 - Algorithms & Problem Solving Level 5", "2025-10-26", "13-algorithms-problem-solving-level-5"),
    advicesCert("12 - Data Structures - Level1", "2025-10-12", "12-data-structures-level1"),
    advicesCert("11 - OOP as it Should Be (Applications)", "2025-09-27", "11-oop-as-it-should-be-applications"),
    advicesCert("10 - OOP as it Should Be (Concepts)", "2025-08-28", "10-oop-as-it-should-be-concepts"),
    advicesCert("08 - Algorithms & Problem Solving Level 4", "2025-08-26", "08-algorithms-problem-solving-level-4"),
    advicesCert("07 - Algorithms & Problem Solving Level 3", "2025-07-28", "algorithms-problem-solving-level-3"),
    advicesCert("06 - Introduction to Programming Using C++ Level 2", "2025-05-05", "introduction-to-programming-using-c-level-2"),
    advicesCert("09 - Foundations Level 2", "2025-04-26", "09-foundations-level-2"),
    advicesCert("05 - Algorithms & Problem-Solving Level 2", "2025-03-03", "algorithms-problem-solving-level-2"),
    advicesCert("02 - Algorithms & Problem-Solving Level 1", "2024-09-30", "algorithms-problem-solving-level-1"),
    advicesCert("03 - Programming Using C++ - Level 1", "2024-09-30", "introduction-to-programming-using-c-level-1"),
    advicesCert("01 - Programming Foundations - Level 1", "2024-07-17", "programming-foundations-level-1"),
    advicesCert("04 - Algorithms & Problem-Solving Level 1 Solutions", "2024-07-10", "algorithms-problem-solving-level-1-solutions"),
  ] as Certificate[],
};

export const contact = {
  kicker: { en: "Get in touch", ar: "تواصل معي" } as Bi,
  titleStart: { en: "Let's work ", ar: "هيا نعمل " } as Bi,
  titleAccent: { en: "together.", ar: "معاً." } as Bi,
  lead: {
    en: "Have a project in mind, a job opportunity, or simply want to connect? Feel free to reach out. I'm open to backend and .NET internships and junior roles.",
    ar: "لديك مشروع أو فرصة عمل، أو ترغب ببساطة في التواصل؟ لا تتردد بمراسلتي. أنا منفتح على فرص التدريب والوظائف المبتدئة في تطوير الخلفية و .NET.",
  } as Bi,
  emailTitle: { en: "Let's start a conversation.", ar: "لنبدأ محادثة." } as Bi,
  emailText: {
    en: "Whether you have a project, an internship opportunity, or want to talk about backend development, email is the best way to reach me.",
    ar: "سواء كان لديك مشروع أو فرصة تدريب، أو أردت الحديث عن تطوير الخلفية، فالبريد الإلكتروني أفضل طريقة للتواصل معي.",
  } as Bi,
  contactLabel: { en: "Contact me", ar: "راسلني" } as Bi,
  connectLabel: { en: "Connect with me", ar: "تابعني" } as Bi,
  connectTitle: { en: "Find me online.", ar: "تجدني على الإنترنت." } as Bi,
  connectText: {
    en: "Projects, code and professional profile — all in one place.",
    ar: "المشاريع والكود والملف المهني، كلها في مكان واحد.",
  } as Bi,
  linkedinSub: { en: "Connect professionally", ar: "تواصل مهنياً" } as Bi,
  availability: {
    en: "I'm currently open to new opportunities and collaborations.",
    ar: "أنا منفتح حالياً على فرص جديدة وتعاون.",
  } as Bi,
};
