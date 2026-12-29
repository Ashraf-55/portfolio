export const EMAIL = "abdelbasirashref@gmail.com";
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
  other: { href: string; label: string; lang: string };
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
  contact: { title: string; lead: string; copy: string; copied: string; project: string; projectSubject: string; job: string; jobSubject: string; github: string };
};

const shot = (name: string, w: number, h: number, alt: string, fit?: "phone"): Shot => ({ src: `/work/${name}`, w, h, alt, fit });

export const ar: Content = {
  lang: "ar",
  dir: "rtl",
  meta: {
    title: "أشرف عبدالبصير | مطوّر واجهات",
    description: "بورتوفوليو أشرف عبدالبصير، مطوّر واجهات في Codela: مواقع ومتاجر وأنظمة إدارة عربي وإنجليزي بـ React وNext.js وTypeScript.",
  },
  other: { href: "/en/", label: "English", lang: "en" },
  skip: "انتقل للمحتوى",
  nav: { about: "عني", projects: "مشاريعي", services: "خدماتي", contact: "تواصل" },
  hero: {
    name: "أشرف عبدالبصير",
    line: "مطوّر واجهات في Codela. ببني موقعك طبقة فوق طبقة، لحد ما يشتغل قدامك.",
    layers: [
      { tag: "HTML", what: "الهيكل" },
      { tag: "CSS", what: "الشكل" },
      { tag: "JavaScript", what: "التفاعل" },
    ],
    cta: "ابعتلي مشروعك",
    ctaWork: "شوف شغلي",
    mini: { brand: "مشروعك", links: ["الرئيسية", "المنتجات", "تواصل"], h: "موقعك الجاي يبدأ من هنا", p: "صفحة سريعة وواضحة، على الموبايل قبل الكمبيوتر.", btn: "اطلب دلوقتي", done: "وصلك طلب جديد" },
  },
  about: {
    title: "ورا الشغل ده مين؟",
    lead: "أنا أشرف، مطوّر واجهات في Codela. بحوّل الفكرة لشاشات سهلة، بتشتغل على أي جهاز، بالعربي والإنجليزي.",
    blocks: [
      { title: "الدراسة", body: "خريج حاسبات ومعلومات، الجامعة المصرية للتعلم الإلكتروني الأهلية، مركز قنا." },
      {
        title: "تدريب Web Designer من NTI",
        body: "ضمن مبادرة شباب مصر الرقمية مع المعهد القومي للاتصالات، من 21 يونيو لـ 21 يوليو 2025. دي الشهادة اللي قدامك.",
        points: ["90 ساعة تدريب تقني", "30 ساعة عمل حر مع توجيه", "النتيجة 90%"],
      },
    ],
    skillsTitle: "بشتغل بإيه",
    learning: "بتعلّمه دلوقتي",
    certAlt: "شهادة المعهد القومي للاتصالات باسم Ashraf Abdel Baseer Mohammed في مسار Web Designer بنتيجة 90%",
    certOpen: "افتح الشهادة بالحجم الكامل",
  },
  projects: {
    title: "شغل خلص، وتقدر تشوفه",
    lead: "أربع مشاريع كاملة. انزل، والشاشة هتتغير مع الكلام.",
    list: [
      {
        id: "codela",
        name: "Codela",
        line: "منصة واحدة فيها عشر أنظمة إدارة، كل نشاط بياخد نظامه وموقعه.",
        facts: [["النوع", "منصة SaaS"], ["التقنيات", "Next.js، React، TypeScript، Express، PostgreSQL"], ["اللغات", "عربي وإنجليزي"]],
        link: { href: "https://saas.codela.tech", label: "افتح المنصة" },
        steps: [
          { title: "الفكرة", body: "صاحب العيادة مش محتاج نفس برنامج صاحب المطعم. بدل نظام عام للكل، المنصة بتدّي كل نشاط نظام متفصّل على شغله، من نفس المكان وبنفس الحساب.", points: ["عيادات، عقارات، متاجر، مطاعم، سيارات", "تعليم، مقاولات، حجوزات، شحن، إدارة أعمال"], shot: shot("codela-home", 1280, 2373, "الصفحة الرئيسية لمنصة Codela") },
          { title: "لوحة تحكم بلون النشاط", body: "كل نظام له ألوانه ورسوماته وأرقامه. المطعم بيفتح يومه على الطلبات والمبيعات وتكلفة الأصناف والهالك، من غير أقسام مالهاش علاقة بيه.", shot: shot("codela-restaurant", 1280, 800, "لوحة تحكم المطعم ببيانات تجريبية") },
          { title: "شاشات للشغل الحقيقي", body: "خريطة الصالة بتبيّن الطاولة الفاضية من المشغولة، ومعاها قايمة انتظار. وفيه نقطة بيع وشاشة مطبخ بيوصلها الطلب.", shot: shot("codela-floor", 1280, 800, "خريطة طاولات المطعم وقائمة الانتظار") },
          { title: "أساس يستحمل", body: "بيانات كل مشترك معزولة عن غيره، وكل مشترك بياخد موقع بهويته جنب لوحة التحكم. تقرير المشروع نفسه بيسجل 896 اختبار آلي، وتجربة على تلات متصفحات.", points: ["صلاحيات مختلفة لكل موظف", "Lighthouse: ‏100 في الوصول وSEO، و90 لـ 97 في الأداء"], shot: shot("codela-fleet", 1280, 800, "لوحة تحكم نظام الشحن ببيانات تجريبية") },
        ],
      },
      {
        id: "freesia",
        name: "Freesia",
        line: "متجر هدايا وورد، ووراه نظام كامل بيدير المحل.",
        facts: [["النوع", "متجر إلكتروني"], ["التقنيات", "Next.js، React، TypeScript، Tailwind، Prisma"], ["اللغات", "عربي وإنجليزي"]],
        link: { href: "https://freesia.codela.tech", label: "افتح المتجر" },
        steps: [
          { title: "واجهة تشبه الهدية", body: "النبيتي والمرجاني والصور الكبيرة بيدّوا إحساس محل هدايا، مش كتالوج. الصفحة بتفتح على فيديو، وبعده الأقسام والمنتجات.", shot: shot("freesia-home", 1200, 4430, "الصفحة الرئيسية لمتجر Freesia") },
          { title: "من الفرجة للشراء", body: "العميل بيدخل القسم، يختار، يحفظ في المفضلة أو يضيف للسلة، ويكمّل الطلب بالعربي أو الإنجليزي.", points: ["13 قسم منتجات", "سلة ومفضلة وصفحة إتمام طلب"], shot: shot("freesia-category", 1200, 1875, "صفحة قسم في متجر Freesia") },
          { title: "الموبايل الأول", body: "الصفحة كلها متظبطة على شاشة الموبايل. وفيديو البداية حجمه نزل من 9.4 لـ 3.9 ميجا، فالزيارة الأولى بقت جاهزة للاستخدام في نص الوقت تقريبًا.", shot: shot("freesia-mobile", 520, 1125, "متجر Freesia على الموبايل", "phone") },
          { title: "وورا الستارة", body: "لوحة إدارة فيها 16 صفحة بتغطي يوم المحل كله، فالأونلاين والفرع بيشتغلوا على نفس المخزون.", points: ["الطلبات والمنتجات والمخزون", "كاشير للفرع، وفروع متعددة", "مصروفات وتقارير"], shot: shot("freesia-admin", 1280, 800, "لوحة إدارة Freesia ببيانات تجريبية") },
        ],
      },
      {
        id: "market",
        name: "كاشير السوبر ماركت",
        line: "برنامج ويندوز بيبيع ويجرد ويحاسب، حتى لو النت قاطع.",
        facts: [["النوع", "برنامج سطح مكتب"], ["التقنيات", "Python، PyQt5، SQLite"], ["التشغيل", "من غير إنترنت"]],
        link: { href: "https://github.com/Ashraf-55/SuberMarket-System", label: "شوف الكود" },
        steps: [
          { title: "بيع بسرعة الطابور", body: "الكاشير يمرّر الباركود والصنف ينزل في الفاتورة. لو العميل نسي حاجة، الفاتورة تتعلّق ويبدأ غيرها، وترجع بضغطة.", points: ["باركود عادي وباركود ميزان", "كاش أو آجل أو دفع مقسّم", "شاشة تانية للعميل"], shot: shot("market-pos", 1280, 853, "شاشة البيع وفيها فاتورة تجريبية") },
          { title: "مخزن مايغلطش", body: "البيع والمخزون بيتسجلوا في خطوة واحدة: يا الاتنين يتموا، يا ولا واحد. وفيه حد تنبيه وتاريخ صلاحية وجرد وتالف.", shot: shot("market-stock", 1280, 853, "شاشة المخزن والمنتجات") },
          { title: "كل جنيه له سجل", body: "أي فاتورة قديمة تتبحث وتتطبع أو ترجع. الإيصال بيطلع عربي على ورق 80 مم، ومعاه تقارير ومصروفات ونسخ احتياطي.", points: ["مرتجع بيع ومرتجع شراء", "سجل نشاط لكل موظف", "بيتسطّب كبرنامج EXE عادي"], shot: shot("market-sales", 1280, 853, "سجل الفواتير السابقة") },
        ],
      },
      {
        id: "agency",
        name: "موقع Codela",
        line: "موقع الشركة نفسها: صفحة واحدة بتشرح الخدمات وتستقبل الطلبات.",
        facts: [["النوع", "موقع تعريفي"], ["التقنيات", "HTML، Tailwind CSS، JavaScript"], ["اللغات", "عربي وإنجليزي"]],
        link: { href: "https://portfolio.codela.tech", label: "افتح الموقع" },
        steps: [
          { title: "كلام كبير ومساحة هادية", body: "أبيض وأسود وخط تقيل، عشان الخدمة تتقري من أول نظرة. كل خدمة في سطر، بشرحها، من غير زحمة.", shot: shot("agency-services", 1280, 800, "قسم الخدمات في موقع Codela") },
          { title: "نموذج طلب على خطوات", body: "بدل فورم طويل، العميل بيجاوب خطوة بخطوة: اسم مشروعه، والخدمة، وبعدها الباقي، في 6 خطوات وشريط تقدم. ومن غير أي framework، بـ JavaScript مباشر.", shot: shot("agency-form", 1280, 800, "نموذج طلب مشروع على خطوات") },
        ],
      },
    ],
  },
  services: {
    title: "أقدر أعملك إيه؟",
    lead: "كل خدمة هنا ليها مثال شغال فوق.",
    list: [
      { art: "site", title: "موقع تعريفي", body: "صفحة أو أكتر تشرح نشاطك وتوصّل العميل ليك، متجاوبة وعربي وإنجليزي.", proof: "زي موقع Codela", href: "#agency" },
      { art: "store", title: "متجر إلكتروني", body: "أقسام ومنتجات وسلة وإتمام طلب، ومعاه لوحة تدير منها كل ده بنفسك.", proof: "زي Freesia", href: "#freesia" },
      { art: "system", title: "نظام إدارة ولوحة تحكم", body: "واجهات واضحة للأرقام والطلبات والمخزون والموظفين، حسب شغلك إنت.", proof: "زي منصة Codela", href: "#codela" },
      { art: "speed", title: "تجديد موقع موجود", body: "شكل أحدث وتحميل أسرع وظبط للموبايل، من غير ما محتواك يضيع.", proof: "زي تجديد Freesia", href: "#freesia" },
    ],
  },
  contact: {
    title: "ابعتلي، ونبدأ",
    lead: "عندك مشروع، أو فرصة شغل أو تدريب؟ اكتبلي في سطرين إنت محتاج إيه.",
    copy: "انسخ الإيميل",
    copied: "اتنسخ",
    project: "عندي مشروع",
    projectSubject: "عندي مشروع عايز أعمله",
    job: "عندي فرصة شغل أو تدريب",
    jobSubject: "فرصة شغل أو تدريب",
    github: "شغلي على GitHub",
  },
};

export const en: Content = {
  lang: "en",
  dir: "ltr",
  meta: {
    title: "Ashraf Abdel Baseer | Front-end developer",
    description: "Portfolio of Ashraf Abdel Baseer, front-end developer at Codela: Arabic and English sites, stores and management systems in React, Next.js and TypeScript.",
  },
  other: { href: "/", label: "العربية", lang: "ar" },
  skip: "Skip to content",
  nav: { about: "About", projects: "Projects", services: "Services", contact: "Contact" },
  hero: {
    name: "Ashraf Abdel Baseer",
    line: "Front-end developer at Codela. I build your site layer by layer, until it works in front of you.",
    layers: [
      { tag: "HTML", what: "structure" },
      { tag: "CSS", what: "style" },
      { tag: "JavaScript", what: "behaviour" },
    ],
    cta: "Send your project",
    ctaWork: "See my work",
    mini: { brand: "Your project", links: ["Home", "Products", "Contact"], h: "Your next site starts here", p: "A fast, clear page. Phone first, desktop next.", btn: "Order now", done: "New order received" },
  },
  about: {
    title: "Who’s behind the work?",
    lead: "I’m Ashraf, a front-end developer at Codela. I turn an idea into easy screens that work on any device, in Arabic and English.",
    blocks: [
      { title: "Education", body: "Graduate of Computers and Information, Egyptian E-Learning University, Qena centre." },
      {
        title: "Web Designer training, NTI",
        body: "Part of the Digital Egypt Youth Program with the National Telecommunication Institute, 21 June to 21 July 2025. That’s the certificate in the window.",
        points: ["90 technical hours", "30 freelancing hours with coaching", "Score: 90%"],
      },
    ],
    skillsTitle: "What I work with",
    learning: "learning it now",
    certAlt: "National Telecommunication Institute certificate for Ashraf Abdel Baseer Mohammed, Web Designer track, score 90%",
    certOpen: "Open the certificate at full size",
  },
  projects: {
    title: "Finished work you can look at",
    lead: "Four complete projects. Scroll, and the screen follows the story.",
    list: [
      {
        id: "codela",
        name: "Codela",
        line: "One platform, ten management systems. Each business gets its own system and its own site.",
        facts: [["Type", "SaaS platform"], ["Built with", "Next.js, React, TypeScript, Express, PostgreSQL"], ["Languages", "Arabic and English"]],
        link: { href: "https://saas.codela.tech", label: "Open the platform" },
        steps: [
          { title: "The idea", body: "A clinic doesn’t need the software a restaurant needs. Instead of one generic system, the platform gives each business one shaped around its work, from the same place.", points: ["Clinics, real estate, stores, restaurants, automotive", "Learning, construction, bookings, fleet, business"], shot: shot("codela-home", 1280, 2373, "Codela platform home page") },
          { title: "A dashboard in the business’s colours", body: "Every system has its own palette, drawings and numbers. A restaurant opens its day on orders, sales, food cost and waste, with nothing unrelated in the way.", shot: shot("codela-restaurant", 1280, 800, "Restaurant dashboard with demo data") },
          { title: "Screens for real work", body: "The floor map shows which tables are free and which are taken, next to a waiting list. A point of sale sends each order to the kitchen screen.", shot: shot("codela-floor", 1280, 800, "Restaurant floor map and waiting list") },
          { title: "Foundations that hold", body: "Each subscriber’s data is kept apart from the others, and each gets a branded site beside the dashboard. The project’s own report records 896 automated tests and runs on three browsers.", points: ["Different permissions for each employee", "Lighthouse: 100 for accessibility and SEO, 90 to 97 for performance"], shot: shot("codela-fleet", 1280, 800, "Fleet dashboard with demo data") },
        ],
      },
      {
        id: "freesia",
        name: "Freesia",
        line: "A gift and flower store, with a full system behind it that runs the shop.",
        facts: [["Type", "Online store"], ["Built with", "Next.js, React, TypeScript, Tailwind, Prisma"], ["Languages", "Arabic and English"]],
        link: { href: "https://freesia.codela.tech", label: "Open the store" },
        steps: [
          { title: "A front that feels like a gift", body: "Burgundy, coral and large photos make it feel like a gift shop, not a catalogue. It opens on video, then moves to departments and products.", shot: shot("freesia-home", 1200, 4430, "Freesia store home page") },
          { title: "From browsing to buying", body: "Shoppers open a department, choose, save to a wishlist or add to the cart, and check out in Arabic or English.", points: ["13 product departments", "Cart, wishlist and checkout"], shot: shot("freesia-category", 1200, 1875, "A department page in the Freesia store") },
          { title: "Phone first", body: "Every page is tuned for a phone screen. The opening video went from 9.4 to 3.9 MB, so a first visit is ready to use in about half the time.", shot: shot("freesia-mobile", 520, 1125, "Freesia store on a phone", "phone") },
          { title: "Behind the counter", body: "A 16-page admin covers the shop’s whole day, so online and the branch work from the same stock.", points: ["Orders, products and inventory", "Branch checkout and multiple branches", "Expenses and reports"], shot: shot("freesia-admin", 1280, 800, "Freesia admin with demo data, in Arabic") },
        ],
      },
      {
        id: "market",
        name: "Supermarket POS",
        line: "A Windows app that sells, counts stock and keeps accounts, even with the internet down.",
        facts: [["Type", "Desktop app"], ["Built with", "Python, PyQt5, SQLite"], ["Runs", "Fully offline"]],
        link: { href: "https://github.com/Ashraf-55/SuberMarket-System", label: "See the code" },
        steps: [
          { title: "As fast as the queue", body: "Scan a barcode and the item lands on the invoice. If a customer forgot something, hold the invoice, start another, and bring it back with one press.", points: ["Regular and scale barcodes", "Cash, credit or split payment", "A second screen for the customer"], shot: shot("market-pos", 1280, 853, "Sales screen with a demo invoice, in Arabic") },
          { title: "Stock that stays right", body: "A sale and its stock change are saved as one step: both happen or neither does. There are low-stock alerts, expiry dates, stock counts and damaged goods.", shot: shot("market-stock", 1280, 853, "Inventory and products screen, in Arabic") },
          { title: "Every pound on record", body: "Any past invoice can be found, printed or returned. Receipts print in Arabic on 80 mm paper, alongside reports, expenses and backups.", points: ["Sales and purchase returns", "An activity log per employee", "Installs like any EXE program"], shot: shot("market-sales", 1280, 853, "Past invoices screen, in Arabic") },
        ],
      },
      {
        id: "agency",
        name: "Codela website",
        line: "The company’s own site: one page that explains the services and takes requests.",
        facts: [["Type", "Company site"], ["Built with", "HTML, Tailwind CSS, JavaScript"], ["Languages", "Arabic and English"]],
        link: { href: "https://portfolio.codela.tech", label: "Open the site" },
        steps: [
          { title: "Big words, quiet space", body: "Black, white and heavy type, so a service reads at first glance. One service per line with its explanation, and no clutter.", shot: shot("agency-services", 1280, 800, "Services section of the Codela website, in Arabic") },
          { title: "A request form in steps", body: "Instead of one long form, clients answer step by step: the project name, the service, then the rest, across 6 steps with a progress bar. No framework, just JavaScript.", shot: shot("agency-form", 1280, 800, "Step-by-step project request form, in Arabic") },
        ],
      },
    ],
  },
  services: {
    title: "What can I build for you?",
    lead: "Each service has a working example above.",
    list: [
      { art: "site", title: "Company site", body: "One page or more that explains your business and brings clients to you. Responsive, in Arabic and English.", proof: "Like the Codela website", href: "#agency" },
      { art: "store", title: "Online store", body: "Departments, products, cart and checkout, with an admin where you run it all yourself.", proof: "Like Freesia", href: "#freesia" },
      { art: "system", title: "Management system", body: "Clear screens for numbers, orders, stock and staff, shaped around how you work.", proof: "Like the Codela platform", href: "#codela" },
      { art: "speed", title: "Refresh an existing site", body: "A newer look, faster loading and a proper phone layout, without losing your content.", proof: "Like the Freesia redesign", href: "#freesia" },
    ],
  },
  contact: {
    title: "Write to me, and we’ll start",
    lead: "Have a project, a job or a training place? Tell me what you need in two lines.",
    copy: "Copy email",
    copied: "Copied",
    project: "I have a project",
    projectSubject: "I have a project to build",
    job: "I have a job or training offer",
    jobSubject: "Job or training offer",
    github: "My work on GitHub",
  },
};
