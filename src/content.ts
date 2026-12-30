export const EMAIL = "abdelbasirashref@gmail.com";
export const PHONE = "01098563745";
export const PHONE_LINK = "tel:+201098563745";
export const GITHUB = "https://github.com/Ashraf-55";

export type Shot = { src: string; w: number; h: number; alt: string; fit?: "phone" };
export type Step = { title: string; body: string; points?: string[]; shot: Shot };
export type Project = {
  id: string;
  name: string;
  line: string;
  facts: [string, string][];
  steps: Step[];
  link?: { href: string; label: string };
};
export type ServiceArt = "site" | "store" | "system" | "speed";

export type Content = {
  lang: "ar" | "en";
  dir: "rtl" | "ltr";
  meta: { title: string; description: string };
  switchLabel: string;
  skip: string;
  nav: { about: string; projects: string; services: string; contact: string };
  hero: {
    name: string;
    line: string;
    layers: { tag: string; what: string }[];
    cta: string;
    ctaWork: string;
    mini: { brand: string; links: string[]; h: string; p: string; btn: string; done: string };
  };
  about: {
    title: string;
    lead: string;
    blocks: { title: string; body: string; points?: string[] }[];
    skillsTitle: string;
    learning: string;
    certAlt: string;
    certOpen: string;
  };
  projects: { title: string; lead: string; list: Project[] };
  services: { title: string; lead: string; list: { art: ServiceArt; title: string; body: string; proof: string; href: string }[] };
  contact: { title: string; lead: string; start: string; subject: string; email: string; phone: string; copy: string; copied: string; call: string; github: string };
};

const shot = (name: string, w: number, h: number, alt: string, fit?: "phone"): Shot => ({ src: `/work/${name}`, w, h, alt, fit });

export const ar: Content = {
  lang: "ar",
  dir: "rtl",
  meta: {
    title: "أشرف عبدالبصير | مطوّر واجهات أمامية",
    description: "أشرف عبدالبصير، مطوّر واجهات أمامية في Codela. تصميم وتطوير المواقع والمتاجر الإلكترونية وأنظمة الإدارة بالعربية والإنجليزية.",
  },
  switchLabel: "لغة الموقع",
  skip: "انتقل إلى المحتوى",
  nav: { about: "نبذة", projects: "المشاريع", services: "الخدمات", contact: "تواصل" },
  hero: {
    name: "أشرف عبدالبصير",
    line: "مطوّر واجهات أمامية في Codela. أصمّم وأطوّر مواقع ومتاجر وأنظمة إدارة سريعة وسهلة الاستخدام، بالعربية والإنجليزية.",
    layers: [
      { tag: "HTML", what: "البنية" },
      { tag: "CSS", what: "التصميم" },
      { tag: "JavaScript", what: "التفاعل" },
    ],
    cta: "ابدأ مشروعك",
    ctaWork: "شاهد أعمالي",
    mini: { brand: "مشروعك", links: ["الرئيسية", "المنتجات", "تواصل"], h: "موقعك القادم يبدأ من هنا", p: "تصميم واضح على كل الأجهزة.", btn: "اطلب الآن", done: "تم استلام طلب جديد" },
  },
  about: {
    title: "نبذة عني",
    lead: "أنا أشرف عبدالبصير، مطوّر واجهات أمامية في Codela. أحوّل احتياجات العمل إلى واجهات واضحة وسريعة تعمل بكفاءة على جميع الأجهزة.",
    blocks: [
      { title: "المؤهل الدراسي", body: "خريج كلية الحاسبات والمعلومات، الجامعة المصرية للتعلم الإلكتروني الأهلية، مركز قنا." },
      {
        title: "شهادة تصميم المواقع من المعهد القومي للاتصالات",
        body: "برنامج تدريبي ضمن مبادرة شباب مصر الرقمية، من 21 يونيو إلى 21 يوليو 2025.",
        points: ["90 ساعة تدريب تقني", "30 ساعة تدريب على العمل الحر", "التقييم النهائي 90%"],
      },
    ],
    skillsTitle: "التقنيات التي أعمل بها",
    learning: "قيد التعلّم",
    certAlt: "شهادة المعهد القومي للاتصالات باسم Ashraf Abdel Baseer Mohammed في مسار Web Designer بتقييم 90%",
    certOpen: "عرض الشهادة بالحجم الكامل",
  },
  projects: {
    title: "مشاريع مكتملة",
    lead: "مجموعة مختارة من الأعمال المنجزة، مع شرح لفكرة كل مشروع وأهم مزاياه والتقنيات المستخدمة فيه.",
    list: [
      {
        id: "codela",
        name: "Codela",
        line: "منصة متكاملة تضم عشرة أنظمة إدارة، تمنح كل نشاط تجاري نظامًا متخصصًا وموقعًا بهويته.",
        facts: [["النوع", "منصة SaaS"], ["التقنيات", "Next.js، React، TypeScript، Express، PostgreSQL"], ["اللغات", "العربية والإنجليزية"]],
        link: { href: "https://saas.codela.tech", label: "زيارة المنصة" },
        steps: [
          { title: "نظام مناسب لكل نشاط", body: "تختلف احتياجات العيادة عن احتياجات المطعم. لذلك توفّر المنصة لكل قطاع نظامًا مصممًا حول طبيعة عمله، بدلًا من برنامج عام واحد للجميع.", points: ["العيادات والعقارات والمتاجر والمطاعم والسيارات", "التعليم والمقاولات والحجوزات والشحن وإدارة الأعمال"], shot: shot("codela-home", 1280, 2373, "الصفحة الرئيسية لمنصة Codela") },
          { title: "لوحة تحكم واضحة", body: "تعرض لوحة المطعم الطلبات والمبيعات وتكلفة الأصناف والهالك في شاشة واحدة، ولكل نظام ألوانه ومؤشراته الخاصة.", shot: shot("codela-restaurant", 1280, 800, "لوحة تحكم المطعم ببيانات تجريبية") },
          { title: "إدارة العمل اليومي", body: "تتيح خريطة الصالة متابعة الطاولات المتاحة والمشغولة وقائمة الانتظار، مع نقطة بيع ترسل الطلبات إلى شاشة المطبخ.", shot: shot("codela-floor", 1280, 800, "خريطة طاولات المطعم وقائمة الانتظار") },
          { title: "أمان وجودة", body: "بيانات كل مشترك معزولة عن غيره، مع صلاحيات محددة لكل موظف. ويسجل تقرير المشروع 896 اختبارًا آليًا وتجربة على ثلاثة متصفحات.", points: ["موقع بهوية كل مشترك إلى جانب لوحة التحكم", "نتائج Lighthouse: ‏100 لسهولة الوصول وSEO، ومن 90 إلى 97 للأداء"], shot: shot("codela-fleet", 1280, 800, "لوحة تحكم نظام الشحن ببيانات تجريبية") },
        ],
      },
      {
        id: "freesia",
        name: "Freesia",
        line: "متجر إلكتروني للزهور والهدايا، مع نظام متكامل لإدارة المبيعات والمخزون والفروع.",
        facts: [["النوع", "متجر إلكتروني"], ["التقنيات", "Next.js، React، TypeScript، Tailwind، Prisma"], ["اللغات", "العربية والإنجليزية"]],
        link: { href: "https://freesia.codela.tech", label: "زيارة المتجر" },
        steps: [
          { title: "تصميم يعكس هوية العلامة", body: "ألوان دافئة وصور كبيرة تُبرز المنتجات وتعكس طابع متجر الهدايا، مع فيديو افتتاحي وتنقل سهل بين الأقسام.", shot: shot("freesia-home", 1200, 4430, "الصفحة الرئيسية لمتجر Freesia") },
          { title: "تجربة شراء سهلة", body: "يتصفح العميل الأقسام، ويحفظ المنتجات في المفضلة أو يضيفها إلى السلة، ثم يُكمل طلبه بالعربية أو الإنجليزية.", points: ["13 قسمًا للمنتجات", "سلة ومفضلة وصفحة إتمام الطلب"], shot: shot("freesia-category", 1200, 1875, "صفحة قسم في متجر Freesia") },
          { title: "أداء أفضل على الجوال", body: "صُممت الصفحات لتناسب شاشات الجوال، وخُفّض حجم الفيديو الافتتاحي من 9.4 إلى 3.9 ميجابايت، فأصبحت الزيارة الأولى جاهزة للاستخدام في نحو نصف الوقت.", shot: shot("freesia-mobile", 520, 1125, "متجر Freesia على الجوال", "phone") },
          { title: "نظام إدارة متكامل", body: "لوحة إدارة من 16 صفحة تجمع مبيعات المتجر الإلكتروني والفروع والمخزون في مكان واحد.", points: ["إدارة الطلبات والمنتجات والمخزون", "نقطة بيع للفروع", "المصروفات والتقارير"], shot: shot("freesia-admin", 1280, 800, "لوحة إدارة Freesia ببيانات تجريبية") },
        ],
      },
      {
        id: "market",
        name: "نظام إدارة السوبر ماركت",
        line: "برنامج لسطح المكتب يدير المبيعات والمخزون والحسابات، ويعمل بالكامل دون اتصال بالإنترنت.",
        facts: [["النوع", "برنامج سطح مكتب"], ["التقنيات", "Python، PyQt5، SQLite"], ["التشغيل", "دون اتصال بالإنترنت"]],
        link: { href: "https://github.com/Ashraf-55/SuberMarket-System", label: "عرض الكود" },
        steps: [
          { title: "نقطة بيع سريعة", body: "تُضاف المنتجات إلى الفاتورة بقراءة الباركود، ويمكن تعليق الفاتورة وبدء أخرى ثم العودة إليها في أي وقت.", points: ["دعم الباركود العادي وباركود الميزان", "الدفع النقدي والآجل والمقسّم", "شاشة عرض للعميل"], shot: shot("market-pos", 1280, 853, "شاشة البيع وبها فاتورة تجريبية") },
          { title: "مخزون دقيق", body: "يُحدَّث المخزون مع كل عملية بيع في خطوة واحدة تمنع اختلاف الأرصدة، مع تنبيهات للنواقص ومتابعة لتواريخ الصلاحية والجرد والتالف.", shot: shot("market-stock", 1280, 853, "شاشة المخزون والمنتجات") },
          { title: "سجلات وفواتير منظمة", body: "يمكن البحث في الفواتير السابقة وطباعتها وتنفيذ المرتجعات، مع إيصالات عربية بمقاس 80 مم ونسخ احتياطي للبيانات.", points: ["مرتجعات المبيعات والمشتريات", "سجل نشاط لكل موظف", "تثبيت مباشر على Windows"], shot: shot("market-sales", 1280, 853, "سجل الفواتير السابقة") },
        ],
      },
      {
        id: "agency",
        name: "موقع شركة Codela",
        line: "موقع تعريفي من صفحة واحدة يعرض خدمات الشركة ويستقبل طلبات العملاء.",
        facts: [["النوع", "موقع تعريفي"], ["التقنيات", "HTML، Tailwind CSS، JavaScript"], ["اللغات", "العربية والإنجليزية"]],
        link: { href: "https://portfolio.codela.tech", label: "زيارة الموقع" },
        steps: [
          { title: "عرض واضح للخدمات", body: "تصميم بسيط بالأبيض والأسود وعناوين بارزة، يساعد الزائر على فهم كل خدمة من النظرة الأولى.", shot: shot("agency-services", 1280, 800, "قسم الخدمات في موقع Codela") },
          { title: "نموذج طلب تفاعلي", body: "نموذج من ست خطوات مع شريط تقدم، يجمع بيانات المشروع بطريقة منظمة وسهلة، ومطوّر بلغة JavaScript دون أطر عمل.", shot: shot("agency-form", 1280, 800, "نموذج طلب مشروع من عدة خطوات") },
        ],
      },
    ],
  },
  services: {
    title: "الخدمات",
    lead: "حلول رقمية مصممة وفق احتياجات نشاطك، من الموقع التعريفي إلى نظام الإدارة المتكامل.",
    list: [
      { art: "site", title: "المواقع التعريفية", body: "موقع احترافي يعرّف بنشاطك وخدماتك ويسهّل على العملاء التواصل معك، متوافق مع جميع الأجهزة.", proof: "مثال: موقع شركة Codela", href: "#agency" },
      { art: "store", title: "المتاجر الإلكترونية", body: "متجر متكامل يشمل الأقسام والمنتجات والسلة وإتمام الطلب، مع لوحة تحكم لإدارته بسهولة.", proof: "مثال: متجر Freesia", href: "#freesia" },
      { art: "system", title: "أنظمة الإدارة ولوحات التحكم", body: "واجهات منظمة لمتابعة المبيعات والطلبات والمخزون والموظفين، مصممة وفق طريقة عملك.", proof: "مثال: منصة Codela", href: "#codela" },
      { art: "speed", title: "تطوير المواقع الحالية", body: "تحديث التصميم وتحسين سرعة التحميل والتوافق مع الجوال، مع الحفاظ على محتوى موقعك.", proof: "مثال: تطوير متجر Freesia", href: "#freesia" },
    ],
  },
  contact: {
    title: "لنبدأ مشروعك",
    lead: "شاركني فكرة مشروعك وأهدافك، لنناقش الحل المناسب والخطوة التالية.",
    start: "أرسل تفاصيل مشروعك",
    subject: "استفسار عن مشروع جديد",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    copy: "نسخ البريد الإلكتروني",
    copied: "تم النسخ",
    call: "اتصل الآن",
    github: "حسابي على GitHub",
  },
};

export const en: Content = {
  lang: "en",
  dir: "ltr",
  meta: {
    title: "Ashraf Abdel Baseer | Front-end Developer",
    description: "Ashraf Abdel Baseer, front-end developer at Codela. Design and development of websites, online stores and management systems in Arabic and English.",
  },
  switchLabel: "Site language",
  skip: "Skip to content",
  nav: { about: "About", projects: "Projects", services: "Services", contact: "Contact" },
  hero: {
    name: "Ashraf Abdel Baseer",
    line: "Front-end developer at Codela. I design and build fast, easy-to-use websites, online stores and management systems in Arabic and English.",
    layers: [
      { tag: "HTML", what: "Structure" },
      { tag: "CSS", what: "Design" },
      { tag: "JavaScript", what: "Interaction" },
    ],
    cta: "Start your project",
    ctaWork: "View my work",
    mini: { brand: "Your project", links: ["Home", "Products", "Contact"], h: "Your website starts here", p: "Clear design on every device.", btn: "Order now", done: "New order received" },
  },
  about: {
    title: "About me",
    lead: "I’m Ashraf Abdel Baseer, a front-end developer at Codela. I turn business needs into clear, fast interfaces that work well on every device.",
    blocks: [
      { title: "Education", body: "Graduate of the Faculty of Computers and Information, Egyptian E-Learning University, Qena centre." },
      {
        title: "Web Designer certificate, National Telecommunication Institute",
        body: "Training programme within the Digital Egypt Youth initiative, 21 June to 21 July 2025.",
        points: ["90 hours of technical training", "30 hours of freelancing training", "Final score: 90%"],
      },
    ],
    skillsTitle: "Technologies I work with",
    learning: "Currently learning",
    certAlt: "National Telecommunication Institute certificate for Ashraf Abdel Baseer Mohammed, Web Designer track, score 90%",
    certOpen: "View the certificate at full size",
  },
  projects: {
    title: "Completed projects",
    lead: "A selection of finished work, with the idea behind each project, its main features and the technologies used.",
    list: [
      {
        id: "codela",
        name: "Codela",
        line: "A platform of ten management systems that gives each business a specialised system and its own branded website.",
        facts: [["Type", "SaaS platform"], ["Technologies", "Next.js, React, TypeScript, Express, PostgreSQL"], ["Languages", "Arabic and English"]],
        link: { href: "https://saas.codela.tech", label: "Visit the platform" },
        steps: [
          { title: "The right system for each business", body: "A clinic and a restaurant have different needs. The platform offers each sector a system designed around how it works, instead of one generic product for everyone.", points: ["Clinics, real estate, retail, restaurants and automotive", "Education, construction, bookings, fleet and business management"], shot: shot("codela-home", 1280, 2373, "Codela platform home page") },
          { title: "A clear dashboard", body: "The restaurant dashboard shows orders, sales, food cost and waste on one screen. Each system has its own colours and key figures.", shot: shot("codela-restaurant", 1280, 800, "Restaurant dashboard with demo data") },
          { title: "Daily operations", body: "The floor plan tracks available and occupied tables alongside the waiting list, while the point of sale sends orders to the kitchen screen.", shot: shot("codela-floor", 1280, 800, "Restaurant floor plan and waiting list") },
          { title: "Security and quality", body: "Each subscriber’s data is isolated, with defined permissions for every employee. The project’s report records 896 automated tests and checks on three browsers.", points: ["A branded website for each subscriber beside the dashboard", "Lighthouse scores: 100 for accessibility and SEO, 90 to 97 for performance"], shot: shot("codela-fleet", 1280, 800, "Fleet dashboard with demo data") },
        ],
      },
      {
        id: "freesia",
        name: "Freesia",
        line: "An online flower and gift store with a complete system for managing sales, stock and branches.",
        facts: [["Type", "Online store"], ["Technologies", "Next.js, React, TypeScript, Tailwind, Prisma"], ["Languages", "Arabic and English"]],
        link: { href: "https://freesia.codela.tech", label: "Visit the store" },
        steps: [
          { title: "Design that reflects the brand", body: "Warm colours and large photography present the products and suit a gift store, with an opening video and simple navigation between departments.", shot: shot("freesia-home", 1200, 4430, "Freesia store home page") },
          { title: "A simple buying experience", body: "Customers browse departments, save products to a wishlist or add them to the cart, then complete their order in Arabic or English.", points: ["13 product departments", "Cart, wishlist and checkout"], shot: shot("freesia-category", 1200, 1875, "A department page in the Freesia store") },
          { title: "Better performance on mobile", body: "Pages are designed for mobile screens. The opening video was reduced from 9.4 to 3.9 MB, making the first visit ready to use in about half the time.", shot: shot("freesia-mobile", 520, 1125, "Freesia store on a phone", "phone") },
          { title: "A complete management system", body: "A 16-page admin area brings online sales, branches and stock together in one place.", points: ["Order, product and stock management", "Point of sale for branches", "Expenses and reports"], shot: shot("freesia-admin", 1280, 800, "Freesia admin with demo data, in Arabic") },
        ],
      },
      {
        id: "market",
        name: "Supermarket System",
        line: "Desktop software that manages sales, stock and accounts, and runs entirely without an internet connection.",
        facts: [["Type", "Desktop application"], ["Technologies", "Python, PyQt5, SQLite"], ["Operation", "Fully offline"]],
        link: { href: "https://github.com/Ashraf-55/SuberMarket-System", label: "View the code" },
        steps: [
          { title: "Fast point of sale", body: "Products are added to the invoice by scanning a barcode. An invoice can be put on hold while another is started, then resumed at any time.", points: ["Standard and scale barcodes", "Cash, credit and split payments", "Customer display"], shot: shot("market-pos", 1280, 853, "Sales screen with a demo invoice, in Arabic") },
          { title: "Accurate stock", body: "Stock is updated with every sale in a single transaction, which keeps balances consistent. Low-stock alerts, expiry dates, stock counts and damaged goods are also covered.", shot: shot("market-stock", 1280, 853, "Stock and products screen, in Arabic") },
          { title: "Organised records", body: "Past invoices can be searched, printed and returned, with 80 mm Arabic receipts and data backups.", points: ["Sales and purchase returns", "Activity log for each employee", "Direct installation on Windows"], shot: shot("market-sales", 1280, 853, "Past invoices screen, in Arabic") },
        ],
      },
      {
        id: "agency",
        name: "Codela Website",
        line: "A one-page company website that presents Codela’s services and receives client requests.",
        facts: [["Type", "Company website"], ["Technologies", "HTML, Tailwind CSS, JavaScript"], ["Languages", "Arabic and English"]],
        link: { href: "https://portfolio.codela.tech", label: "Visit the website" },
        steps: [
          { title: "Services presented clearly", body: "A simple black and white design with strong headings helps visitors understand each service at first glance.", shot: shot("agency-services", 1280, 800, "Services section of the Codela website, in Arabic") },
          { title: "Interactive request form", body: "A six-step form with a progress bar collects project details in an organised way. It is built in JavaScript without a framework.", shot: shot("agency-form", 1280, 800, "Step-by-step project request form, in Arabic") },
        ],
      },
    ],
  },
  services: {
    title: "Services",
    lead: "Digital solutions designed around your business, from a company website to a complete management system.",
    list: [
      { art: "site", title: "Company websites", body: "A professional website that presents your business and services and makes it easy for clients to reach you, on every device.", proof: "Example: Codela website", href: "#agency" },
      { art: "store", title: "Online stores", body: "A complete store with departments, products, cart and checkout, plus a dashboard to manage it easily.", proof: "Example: Freesia store", href: "#freesia" },
      { art: "system", title: "Management systems and dashboards", body: "Organised interfaces for sales, orders, stock and staff, designed around the way you work.", proof: "Example: Codela platform", href: "#codela" },
      { art: "speed", title: "Website improvements", body: "An updated design, faster loading and better mobile support, while keeping your existing content.", proof: "Example: Freesia redesign", href: "#freesia" },
    ],
  },
  contact: {
    title: "Let’s start your project",
    lead: "Share your idea and goals, and we’ll discuss the right solution and the next step.",
    start: "Send your project details",
    subject: "New project enquiry",
    email: "Email",
    phone: "Phone",
    copy: "Copy email address",
    copied: "Copied",
    call: "Call now",
    github: "GitHub profile",
  },
};
