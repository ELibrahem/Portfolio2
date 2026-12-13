export type Lang = "en" | "ar";
export type Bi = { en: string; ar: string };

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
  titleEnd: { en: " way.", ar: "." } as Bi,
  lead: {
    en: "4th-year Software Engineering student from Damascus, Syria — specializing in C#, SQL Server, and 3-tier architecture, currently extending into ASP.NET Core & RESTful APIs.",
    ar: "طالب هندسة برمجيات في السنة الرابعة من دمشق، سوريا، متخصص في C# و SQL Server والعمارة ثلاثية الطبقات، ويتوسع حالياً نحو ASP.NET Core و RESTful APIs.",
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
      en: "Most of my recent work has been building real, multi-module systems in C# and SQL Server — from a full licensing department platform to a REST API from scratch — while I extend that foundation into ASP.NET Core to build for the web instead of just the desktop.",
      ar: "معظم أعمالي الأخيرة كانت أنظمة حقيقية متعددة الوحدات بلغة C# و SQL Server، من منصة كاملة لقسم التراخيص إلى REST API من الصفر، وأنا أوسّع هذا الأساس الآن باستخدام ASP.NET Core لبناء تطبيقات للويب لا للسطح المكتبي فقط.",
    },
    {
      en: "I'm currently looking for an internship where I can bring that foundation into a real codebase, learn from an experienced team, and start shipping production backend work.",
      ar: "أبحث حالياً عن فرصة تدريب أطبّق فيها هذا الأساس على مشروع حقيقي، وأتعلم من فريق ذي خبرة، وأبدأ بتقديم أعمال خلفية جاهزة للإنتاج.",
    },
  ] as Bi[],
  facts: [
    { label: { en: "Location", ar: "الموقع" }, value: { en: "Damascus, Syria", ar: "دمشق، سوريا" } },
    { label: { en: "Role", ar: "الدور" }, value: { en: "Backend Developer", ar: "مطوّر خلفية" } },
    { label: { en: "Ecosystem", ar: "المنظومة" }, value: { en: ".NET / C#", ar: ".NET / C#" } },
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
    { title: { en: "Languages", ar: "اللغات" }, items: ["C#", "C++", "SQL"] },
    {
      title: { en: "Architecture & Design", ar: "العمارة والتصميم" },
      items: ["OOP", "3-Tier Architecture", "SOLID", "Auth & Authorization", "Problem Solving"],
    },
    { title: { en: "Databases", ar: "قواعد البيانات" }, items: ["Microsoft SQL Server", "Database Design"] },
    {
      title: { en: "Backend Development", ar: "تطوير الخلفية" },
      items: [".NET Framework", "WinForms", "ADO.NET", "RESTful APIs", "ASP.NET Core (basics)"],
    },
    {
      title: { en: "Tools & Method", ar: "الأدوات والمنهجية" },
      items: ["Git / GitHub", "Debugging", "Swagger / API testing"],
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

export const projects = {
  kicker: { en: "Projects", ar: "المشاريع" } as Bi,
  title: { en: "Systems I've built.", ar: "أنظمة قمت ببنائها." } as Bi,
  lead: {
    en: "Three projects, three different slices of the backend stack — desktop, API, and pure data. Diagrams are illustrative reconstructions of each system's flow, not live screenshots.",
    ar: "ثلاثة مشاريع، وثلاث شرائح مختلفة من الخلفية: سطح مكتب، و API، وإدارة بيانات. الرسومات توضيحية لتدفق كل نظام، وليست لقطات حية.",
  } as Bi,
  items: [
    {
      title: {
        en: "Driver & Vehicle Licensing Department (DVLD) System",
        ar: "نظام إدارة رخص السائقين والمركبات (DVLD)",
      } as Bi,
      stack: ["C#", ".NET", "Windows Forms", "MS SQL Server", "ADO.NET"],
      bullets: [
        {
          en: "Multi-module licensing management system covering issuance, renewal, replacement and examinations.",
          ar: "نظام إدارة تراخيص متعدد الوحدات يغطي الإصدار والتجديد والاستبدال والامتحانات.",
        },
        {
          en: "Secure user authentication with role-based authorization restricting sensitive operations.",
          ar: "مصادقة آمنة للمستخدمين مع صلاحيات حسب الدور تقيّد العمليات الحساسة.",
        },
        {
          en: "Database-driven modules with optimized CRUD built on 3-tier architecture for maintainability.",
          ar: "وحدات مدعومة بقاعدة البيانات وعمليات CRUD محسّنة، مبنية على العمارة ثلاثية الطبقات لسهولة الصيانة.",
        },
      ] as Bi[],
      layers: { presentation: true, business: true, data: true },
      image: "/projects/dvld.svg",
    },
    {
      title: { en: "Students Management Web API", ar: "واجهة برمجة لإدارة الطلاب" } as Bi,
      stack: ["C#", "ASP.NET Core", "RESTful APIs", "MS SQL Server", "ADO.NET"],
      bullets: [
        {
          en: "REST API built from scratch to manage student records and academic data.",
          ar: "REST API بُني من الصفر لإدارة سجلات الطلاب والبيانات الأكاديمية.",
        },
        {
          en: "Full HTTP verb coverage — GET, POST, PUT, DELETE — with clean, predictable endpoint routing.",
          ar: "تغطية كاملة لأفعال HTTP (GET، POST، PUT، DELETE) مع مسارات واضحة ومتوقعة.",
        },
        {
          en: "Server-side validation logic guarding data integrity against faulty entries.",
          ar: "منطق تحقق من جهة الخادم يحمي سلامة البيانات من الإدخالات الخاطئة.",
        },
      ] as Bi[],
      layers: { presentation: false, business: true, data: true },
      image: "/projects/students.svg",
    },
    {
      title: { en: "Contacts Management System", ar: "نظام إدارة جهات الاتصال" } as Bi,
      stack: ["C#", "ADO.NET", "SQL Server"],
      bullets: [
        {
          en: "Secure desktop application for managing system contacts end-to-end.",
          ar: "تطبيق سطح مكتب آمن لإدارة جهات الاتصال من البداية للنهاية.",
        },
        {
          en: "Full CRUD operations with 3-tier architecture and validated data input.",
          ar: "عمليات CRUD كاملة مع عمارة ثلاثية الطبقات وإدخال بيانات مُتحقَّق منه.",
        },
      ] as Bi[],
      layers: { presentation: true, business: true, data: true },
      image: "/projects/contacts.svg",
    },
  ],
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

export const certificates = {
  kicker: { en: "Certificates", ar: "الشهادات" } as Bi,
  title: { en: "Certificates & courses.", ar: "الشهادات والدورات." } as Bi,
  lead: {
    en: "Courses and certifications I've completed will be displayed here.",
    ar: "ستظهر هنا الدورات والشهادات التي أكملتها.",
  } as Bi,
  comingSoon: { en: "Coming soon", ar: "قريباً" } as Bi,
  slot: { en: "Certificate slot", ar: "مكان الشهادة" } as Bi,
  viewCertificate: { en: "View certificate", ar: "عرض الشهادة" } as Bi,
  // Add entries here later: { title: { en, ar }, issuer, date, image?: "/certificates/x.png", url?: "https://..." }
  items: [] as {
    title: Bi;
    issuer: string;
    date: string;
    image?: string;
    url?: string;
  }[],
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
