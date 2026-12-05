/* =============================================================================
   TAREK HOSSAM - PORTFOLIO CONTENT FILE
   -----------------------------------------------------------------------------
   This is the only file you need to edit to change the site.
   index.html is the layout. app.js reads this file and fills the page.

   HOW TO EDIT
   - Every text on the site has an "en" (English) and an "ar" (Arabic) version.
     Change both, or the other language will keep the old text.
   - Prices are numbers inside the "pricing" list below. Keep the English price
     in Latin digits (5,500) and the Arabic price in Arabic digits (5,500).
   - Projects in the work strip are the "projects" list below. To add a project,
     copy one entry, paste it, change the values. To remove one, delete its
     entry. The layout takes care of itself.
   - Contact cards and the two payment QRs are in "contact" below.

   Save the file, then refresh the page in the browser. Nothing else to do.
   ========================================================================== */

window.SITE_CONTENT = {

  /* ===========================================================================
     1. TEXT  (copy)
     Each key is a place on the page. The English text is the one you see on the
     site; search for it with Ctrl+F to find the line you want to change.
     ======================================================================== */
  copy: {

    /* ---- Header / navigation ---- */
    "header.1": { en: "Services", ar: "الخدمات" },
    "header.2": { en: "Work", ar: "الشغل" },
    "header.3": { en: "How it works", ar: "طريقة الشغل" },
    "header.4": { en: "FAQ", ar: "أسئلة شائعة" },
    "header.5": { en: "Contact", ar: "تواصل" },
    "header.6": { en: "Let's talk", ar: "كلّمني" },

    /* ---- home ---- */
    "home.1": { en: "Websites for small businesses", ar: "مواقع للمشاريع الصغيرة" },
    "home.2": { en: "Make your business", ar: "خلّي شغلك" },
    "home.3": { en: "easy to find and order from.", ar: "سهل للناس تلاقيه وتطلب منه." },
    "home.4": { en: "Simple websites and online shops, made for phones.", ar: "مواقع ومتاجر أونلاين بسيطة، متظبطة للموبايل." },
    "home.5": { en: "Tell me about your business", ar: "احكيلي عن شغلك" },
    "home.6": { en: "Clear pages. Easy ordering. No extra fuss.", ar: "صفحات واضحة، وطلب أسهل، من غير تعقيد." },
    "home.7": { en: "Online shop", ar: "متجر أونلاين" },
    "home.8": { en: "A good website should do more", ar: "الموقع الكويس لازم يعمل أكتر" },
    "home.9": { en: "More than a nice look.", ar: "مش مجرد شكل حلو." },
    "home.10": { en: "Help people order", ar: "يسهّل الطلب" },
    "home.11": { en: "Show what you sell, what it costs, and how to reach you.", ar: "يوضح بتبيع إيه، والأسعار، والناس تكلمك إزاي." },
    "home.12": { en: "Work well on phones", ar: "يشتغل كويس على الموبايل" },
    "home.13": { en: "Your customers can browse and order from any screen.", ar: "عميلك يقدر يتفرج ويطلب من أي شاشة." },
    "home.14": { en: "Keep things simple", ar: "يخلّي الأمور بسيطة" },
    "home.15": { en: "Clear pages make it easier to find the right information.", ar: "الصفحات الواضحة بتسهّل الوصول للمعلومة الصح." },
    "home.16": { en: "Stay in touch", ar: "متابعة بعد التسليم" },
    "home.17": { en: "Get support and small changes through WhatsApp.", ar: "دعم وتعديلات بسيطة من خلال واتساب." },

    /* ---- Services section heading + exclusion note ---- */
    "services.1": { en: "Services", ar: "الخدمات" },
    "services.2": { en: "Clear work. Clear prices.", ar: "خدمات وأسعار واضحة." },
    "services.3": { en: "Not included: online payment gateways, mobile apps, copywriting, product photography, or ad management.", ar: "مش داخل في السعر: بوابات الدفع الإلكتروني، تطبيق موبايل، كتابة المحتوى، تصوير المنتجات، إدارة الإعلانات." },

    /* ---- Work section heading ---- */
    "work.1": { en: "Work", ar: "الشغل" },
    "work.2": { en: "Projects and samples", ar: "مشاريع ونماذج" },
    "work.3": { en: "Choose a card to see the details.", ar: "اختار كارت عشان تشوف التفاصيل." },

    /* ---- Case study: Amazo ---- */
    "case_amazo.1": { en: "Case study · delivery and online shop", ar: "دراسة حالة · توصيل ومتجر أونلاين" },
    "case_amazo.2": { en: "— delivery shop", ar: "— متجر توصيل" },
    "case_amazo.3": { en: "A local delivery service in Kafr El-Dawwar.", ar: "خدمة توصيل محلية في كفر الدوار." },
    "case_amazo.4": { en: "A Facebook page and WhatsApp were the only channels — and orders got lost.", ar: "كان فيسبوك وواتساب بس، والأوردرات كانت بتتوه." },
    "case_amazo.5": { en: "Built and delivered in 6 hours.", ar: "اتعمل واتسلّم في ٦ ساعات." },
    "case_amazo.6": { en: "The shop needed one place to take orders from different markets and areas. I built area selection, partner market pages, offers, a cart, order numbers, cash on delivery, order tracking, driver sign-up, and an admin panel. The system uses a real database and server, with separate access for customers, drivers, and admins.", ar: "كان محتاج مكان واحد يستقبل طلبات من ماركتات ومناطق مختلفة. عملت اختيار المنطقة، وصفحات الماركتات، والعروض، والسلة، وأرقام الطلبات، والدفع عند الاستلام، وتتبع الطلب، وتسجيل المناديب، ولوحة إدارة. النظام بقاعدة بيانات وسيرفر، وكل من العميل والمندوب والأدمن ليه صلاحياته." },
    "case_amazo.7": { en: "Choose an area", ar: "اختيار المنطقة" },
    "case_amazo.8": { en: "Customers see markets and offers for their area.", ar: "العميل بيشوف الماركتات والعروض المتاحة في منطقته." },
    "case_amazo.9": { en: "Partner markets", ar: "الماركتات الشريكة" },
    "case_amazo.10": { en: "Each market has its own page, hours, products, and prices.", ar: "كل ماركت ليه صفحة ومواعيد ومنتجات وأسعار." },
    "case_amazo.11": { en: "Offers", ar: "العروض" },
    "case_amazo.12": { en: "Discounts show the price and the amount saved.", ar: "الخصم بيوضح السعر وقيمة التوفير." },
    "case_amazo.13": { en: "Cart and order", ar: "السلة والأوردر" },
    "case_amazo.14": { en: "Each order gets a number. Customers can pay on delivery.", ar: "كل أوردر بياخد رقم، والدفع ممكن عند الاستلام." },
    "case_amazo.15": { en: "Track an order", ar: "تتبع الطلب" },
    "case_amazo.16": { en: "Check an order with its number and phone number.", ar: "تتبع الطلب برقم الأوردر ورقم الموبايل." },
    "case_amazo.17": { en: "Driver sign-up", ar: "تسجيل المناديب" },
    "case_amazo.18": { en: "Drivers send their details for admin review.", ar: "المندوب يبعت بياناته والأدمن يراجعها." },
    "case_amazo.19": { en: "Admin panel", ar: "لوحة الإدارة" },
    "case_amazo.20": { en: "Manage markets, products, areas, orders, drivers, and delivery.", ar: "إدارة الماركتات والمنتجات والمناطق والطلبات والمناديب والتوزيع." },
    "case_amazo.21": { en: "Policies", ar: "السياسات" },
    "case_amazo.22": { en: "Privacy policy and terms are included.", ar: "فيه سياسة خصوصية وشروط وأحكام." },
    "case_amazo.23": { en: "Security checks:", ar: "فحوصات الأمان:" },
    "case_amazo.24": { en: "Customers cannot see each other's orders. Tracking needs the phone number. Admin, driver, and market pages are protected on the server.", ar: "العميل مبيشوفش أوردر غيره. التتبع محتاج رقم الموبايل. صفحات الأدمن والمندوب والماركت محمية على السيرفر." },
    "case_amazo.25": { en: "Amazo screens", ar: "صور أمازو" },
    "case_amazo.26": { en: "Home page · desktop", ar: "الصفحة الرئيسية · ديسكتوب" },
    "case_amazo.27": { en: "Partner markets", ar: "الماركتات الشريكة" },
    "case_amazo.28": { en: "Cart and order", ar: "السلة والأوردر" },
    "case_amazo.29": { en: "Order tracking", ar: "تتبع الطلب" },
    "case_amazo.30": { en: "Driver sign-up", ar: "تسجيل المندوب" },
    "case_amazo.31": { en: "Phone view", ar: "نسخة الموبايل" },

    /* ---- Case study: Z-Level ---- */
    "case_z-level.1": { en: "Case study · learning platform", ar: "دراسة حالة · منصة تعليم" },
    "case_z-level.2": { en: "— telecom and networking", ar: "— اتصالات وشبكات" },
    "case_z-level.3": { en: "A learning platform for telecom and networking engineers. It has 200+ interactive tools, virtual labs, an AI study assistant, and learning with points. I built it from the start, entered it in the Genovate hackathon (ITIDA, TIEC, and Creativa Hub Alexandria), and reached the preliminary presentation stage.", ar: "منصة تعليم لمهندسي الاتصالات والشبكات. فيها ٢٠٠+ أداة تفاعلية، ومعامل افتراضية، ومساعد مذاكرة بالذكاء الاصطناعي، وتعلّم بنظام النقاط. اشتغلت عليها من الأول، وشاركت بيها في هاكاثون Genovate (ITIDA وTIEC وCreativa Hub الإسكندرية)، ووصلت لمرحلة العرض التمهيدي." },
    "case_z-level.4": { en: "Interactive tools", ar: "أدوات تفاعلية" },
    "case_z-level.5": { en: "200+ tools for telecom and networking.", ar: "٢٠٠+ أداة للاتصالات والشبكات." },
    "case_z-level.6": { en: "Virtual labs", ar: "معامل افتراضية" },
    "case_z-level.7": { en: "Practice through virtual labs.", ar: "تدريب من خلال معامل افتراضية." },
    "case_z-level.8": { en: "AI study assistant", ar: "مساعد مذاكرة بالذكاء الاصطناعي" },
    "case_z-level.9": { en: "An AI assistant for studying.", ar: "مساعد بالذكاء الاصطناعي للمذاكرة." },
    "case_z-level.10": { en: "Learning with points", ar: "تعلّم بنظام النقاط" },
    "case_z-level.11": { en: "Points add a game-like layer to learning.", ar: "النقاط بتضيف أسلوب لعب للتعلّم." },
    "case_z-level.12": { en: "Current live version:", ar: "النسخة الحالية:" },
    "case_z-level.13": { en: "The full app is live: 76 routes, real accounts and sign-in on Supabase, and the Learn, Build, Showcase and Engineering ID areas.", ar: "المنصة كاملة لايف: ٧٦ صفحة، وحسابات حقيقية وتسجيل دخول على Supabase، ومناطق التعلّم (Learn) والبناء (Build) والعرض (Showcase) والهوية الهندسية (Engineering ID)." },
    "case_z-level.14": { en: "Open the live app", ar: "افتح المنصة" },
    "case_z-level.15": { en: "Platform screens", ar: "صور المنصة" },
    "case_z-level.16": { en: "Public landing page · English", ar: "الصفحة العامة · إنجليزي" },
    "case_z-level.17": { en: "Learning dashboard · English", ar: "لوحة التعلم · إنجليزي" },
    "case_z-level.18": { en: "Learning dashboard · Arabic", ar: "لوحة التعلم · عربي" },
    "case_z-level.19": { en: "Login · Arabic", ar: "تسجيل الدخول · عربي" },
    "case_z-level.20": { en: "Walkthrough sheet · mobile view included", ar: "ورقة لقطات للمنصة · فيها عرض للموبايل" },
    "case_z-level.21": { en: "The project files include the full product screens and a walkthrough sheet with a mobile view.", ar: "ملفات المشروع فيها شاشات المنصة وورقة لقطات بتعرض نسخة الموبايل." },

    /* ---- Case study: Samples ---- */
    "case_samples.1": { en: "Samples · not a client project", ar: "نماذج · مش مشروع عميل" },
    "case_samples.2": { en: "Simple page ideas", ar: "أفكار صفحات بسيطة" },
    "case_samples.3": { en: "A few visual directions for local shops, cafes, and services. These are sample layouts, not work for a named client.", ar: "أفكار شكلية للمحلات والكافيهات والخدمات المحلية. دي نماذج تصميم، مش شغل لعميل باسم محدد." },
    "case_samples.4": { en: "Show your offer", ar: "وضّح عرضك" },
    "case_samples.5": { en: "Make ordering easy", ar: "سهّل الطلب" },
    "case_samples.6": { en: "Put key details first", ar: "قدّم المعلومات المهمة" },

    /* ---- Case study: Dental clinic sample ---- */
    "case_dental.1": { en: "Website sample · not a real clinic", ar: "نموذج موقع · مش عيادة حقيقية" },
    "case_dental.2": { en: "Sample: dental clinic", ar: "نموذج تجريبي — عيادة أسنان" },
    "case_dental.3": { en: "A visual sample for a dental-clinic website, designed to make the main message and contact action easy to find. It is a sample layout, not a project for a named clinic.", ar: "نموذج بصري لموقع عيادة أسنان، بيركّز على وضوح الرسالة وطريقة التواصل. ده نموذج تصميم، مش مشروع لعيادة باسم محدد." },
    "case_dental.4": { en: "Clear first screen", ar: "بداية واضحة" },
    "case_dental.5": { en: "Put the key message and next step up front.", ar: "عرض الرسالة والخطوة الجاية من البداية." },
    "case_dental.6": { en: "Easy-to-scan sections", ar: "أقسام سهلة التصفح" },
    "case_dental.7": { en: "Keep information grouped and simple to browse.", ar: "تنظيم المعلومات في أقسام سهلة التصفح." },
    "case_dental.8": { en: "Phone-friendly layout", ar: "تصميم مناسب للموبايل" },
    "case_dental.9": { en: "Make the page comfortable to read on a phone.", ar: "تخلي قراءة الصفحة مريحة على الموبايل." },
    "case_dental.10": { en: "Sample only:", ar: "نموذج فقط:" },
    "case_dental.11": { en: "No real clinic, doctor, patient records, or treatment results are represented.", ar: "مفيش عيادة أو دكتور حقيقي أو سجلات مرضى أو نتائج علاج معروضة." },
    "case_dental.12": { en: "Sample screen", ar: "صورة من النموذج" },
    "case_dental.13": { en: "Dental sample", ar: "نموذج عيادة أسنان" },
    "case_dental.14": { en: "Sample home page · hero", ar: "الصفحة الرئيسية للنموذج · الهيرو" },
    "case_dental.15": { en: "View public page", ar: "شوف الصفحة العامة" },

    /* ---- How it works ---- */
    "process.1": { en: "How it works", ar: "طريقة الشغل" },
    "process.2": { en: "A simple process.", ar: "خطوات بسيطة." },
    "process.3": { en: "Message me on WhatsApp and tell me about your business.", ar: "كلّمني على واتساب وقولي نوع شغلك." },
    "process.4": { en: "I make a free sample before you pay.", ar: "أعملك نموذج مجاني قبل أي دفع." },
    "process.5": { en: "If you like it, pay 50% to start.", ar: "لو عجبك، ٥٠٪ مقدم وببدأ." },
    "process.6": { en: "Get it on time, with two review rounds.", ar: "تستلمه في الميعاد ومعاه مراجعتين." },

    /* ---- FAQ ---- */
    "faq.1": { en: "FAQ", ar: "أسئلة شائعة" },
    "faq.2": { en: "Good to know.", ar: "مهم تعرف." },
    "faq.3": { en: "Do you set up online payments?", ar: "بتعمل بوابة دفع؟" },
    "faq.4": { en: "Not right now. The shop can take cash on delivery or a transfer confirmed by the admin.", ar: "لأ حاليًا. الدفع عند الاستلام أو تحويل بتأكيد من الأدمن." },
    "faq.5": { en: "Who pays for the domain?", ar: "مين بيدفع الدومين؟" },
    "faq.6": { en: "You pay for it yearly in your own account. I connect it to the website.", ar: "بتدفعه سنوي على حسابك، وأنا بربطه بالموقع." },
    "faq.7": { en: "Are changes included?", ar: "التعديلات داخلة؟" },
    "faq.8": { en: "Two free review rounds, written in the agreement.", ar: "مراجعتين مجانًا، مكتوبين في الاتفاق." },
    "faq.9": { en: "Can you work outside Alexandria?", ar: "بتشتغل بره إسكندرية؟" },
    "faq.10": { en: "Yes. We can work online and talk on WhatsApp or Zoom.", ar: "آه، الشغل أونلاين والتواصل على واتساب أو زووم." },

    /* ---- Contact section heading ---- */
    "contact.1": { en: "Contact", ar: "تواصل" },
    "contact.2": { en: "Tell me what you need.", ar: "قولي محتاج إيه." },

    /* ---- Footer ---- */
    "footer.1": { en: "Websites for small businesses", ar: "مواقع للمشاريع الصغيرة" },
  },

  /* ===========================================================================
     2. PRICES  (the price card in the Services section)
     Each entry becomes one card. "price" is the big number, "time" is the small
     line on the right, "note" is an optional extra line under the description.
     ======================================================================== */
  pricing: [
    {
      featured: true,
      title: { en: 'One-page website', ar: 'موقع صفحة واحدة' },
      desc: { en: 'A phone-friendly Arabic page with your business, services, photos, prices, hours, map, WhatsApp, and call buttons.', ar: 'صفحة عربية للموبايل: نشاطك، خدماتك، صور، أسعار، مواعيد، خريطة، وزرار واتساب واتصال.' },
      price: { en: 'from 5,500 EGP', ar: 'من ٥,٥٠٠ ج' },
      time: { en: '4-5 days', ar: '٤–٥ أيام' },
    },
    {
      title: { en: 'Business website', ar: 'موقع لشركة أو نشاط' },
      desc: { en: 'Several pages: home, services, prices, about, and contact, plus a domain and Google Maps setup.', ar: 'أكثر من صفحة: رئيسية، خدمات، أسعار، عننا، تواصل، مع دومين وضبط الظهور على جوجل ماب.' },
      price: { en: 'from 12,000 EGP', ar: 'من ١٢,٠٠٠ ج' },
      note: { en: 'Clinics and dentists: from 15,000 EGP', ar: 'العيادات وأطباء الأسنان: من ١٥,٠٠٠ ج' },
      time: { en: '7-10 days', ar: '٧–١٠ أيام' },
    },
    {
      title: { en: 'Online shop', ar: 'متجر أونلاين' },
      desc: { en: 'Products, cart, orders, cash on delivery, order tracking, and an admin panel.', ar: 'منتجات، سلة، أوردر، دفع عند الاستلام، تتبع الطلب، ولوحة إدارة.' },
      price: { en: 'from 20,000 EGP', ar: 'من ٢٠,٠٠٠ ج' },
      time: { en: '2-3 weeks', ar: '٢–٣ أسابيع' },
    },
    {
      compact: true,
      title: { en: 'Monthly maintenance', ar: 'متابعة شهرية' },
      desc: { en: 'Two edits every month, plus WhatsApp support.', ar: 'تعديلين كل شهر، ودعم على واتساب.' },
      price: { en: '1,500 EGP/month', ar: '١,٥٠٠ ج/شهر' },
      time: { en: 'Cancel anytime', ar: 'توقف في أي وقت' },
    },
    {
      compact: true,
      title: { en: 'Add-ons', ar: 'إضافات' },
      desc: { en: 'Quoted per request. Booking or online payments: 3,000-5,000 EGP.', ar: 'بسعر لكل طلب. الحجز أو الدفع الأونلاين: ٣,٠٠٠–٥,٠٠٠ ج.' },
      price: { en: 'from 2,000 EGP', ar: 'من ٢,٠٠٠ ج' },
      time: { en: 'Per request', ar: 'حسب الطلب' },
    },
  ],

  /* Two lines printed under the price card. */
  priceNotes: [
    { en: 'Final price is fixed after a short WhatsApp call.', ar: 'السعر النهائي بيتحدد بعد مكالمة واتساب قصيرة.' },
    { en: 'Domain and hosting are billed separately, about 2,500 EGP a year, or included the first year.', ar: 'الدومين والاستضافة بيتحسبوا لوحدهم، حوالي ٢,٥٠٠ ج في السنة، أو داخلين في أول سنة.' },
  ],

  /* ===========================================================================
     3. PROJECTS  (the scrolling Work strip)
     "link" is where the card goes: "#amazo" opens the case study that has
     data-case="amazo" in index.html, and a full https:// link opens a site in a
     new tab. "image" is the picture shown on the card.
     ======================================================================== */
  projects: [
    {
      title: { en: 'Amazo', ar: 'أمازو' },
      sub: { en: 'Delivery shop and order system', ar: 'متجر توصيل ونظام طلبات' },
      cta: { en: 'Open case study ↗', ar: 'افتح دراسة الحالة ↗' },
      image: 'public/assets/amazo-home.png',
      alt: 'Amazo online shop home page',
      link: '#amazo',
    },
    {
      title: { en: 'Z-Level', ar: 'Z-Level' },
      sub: { en: 'Telecom learning platform', ar: 'منصة تعليم هندسة الاتصالات' },
      cta: { en: 'Open case study ↗', ar: 'افتح دراسة الحالة ↗' },
      image: 'public/assets/zlevel-dashboard-en.jpg',
      alt: 'Z-Level learning dashboard',
      link: '#z-level',
    },
    {
      title: { en: 'Sample designs', ar: 'نماذج تصميم' },
      sub: { en: 'Ideas for local shops and services', ar: 'أفكار للمحلات والخدمات المحلية' },
      cta: { en: 'Open samples ↗', ar: 'افتح النماذج ↗' },
      mock: true,
      link: '#samples',
    },
    {
      title: { en: 'Sample: dental clinic', ar: 'نموذج تجريبي — عيادة أسنان' },
      sub: { en: 'Website sample', ar: 'نموذج موقع' },
      cta: { en: 'Open sample ↗', ar: 'افتح النموذج ↗' },
      image: 'public/assets/sample-dental-hero.png',
      alt: 'Dental clinic website sample hero',
      link: './dental/',
    },
  ],

  /* ===========================================================================
     4. CONTACT  (cards and the two payment QRs)
     ======================================================================== */
  contact: {
    cards: [
      { label: 'WhatsApp', value: { en: '01555380638', ar: '01555380638' }, href: 'https://wa.me/201555380638', external: true },
      { label: 'LinkedIn', value: { en: 'Tarek Hossam', ar: 'طارق حسام' }, href: 'https://www.linkedin.com/in/tarek-hossam-telecom', external: true },
      { label: 'Email', value: { en: 'tarekhossamb@gmail.com', ar: 'tarekhossamb@gmail.com' }, href: 'mailto:tarekhossamb@gmail.com' },
      { label: 'InstaPay', value: { en: '01279170091', ar: '01279170091' }, href: 'tel:01279170091' },
      { label: 'Vodafone Cash', value: { en: '01555380638', ar: '01555380638' }, href: 'tel:01555380638' },
    ],
    qr: [
      {
        image: 'public/assets/instapay-qr.png',
        alt: 'InstaPay QR',
        caption: { en: 'InstaPay', ar: 'إنستاباي' },
        id: 'tarek.hossam@instapay',
        hint: { en: 'Scan to pay', ar: 'امسح الكود للدفع' },
      },
      {
        image: 'public/assets/vodafone-qr.png',
        alt: 'Vodafone Cash QR',
        caption: { en: 'Vodafone Cash', ar: 'فودافون كاش' },
        id: '01555380638',
        hint: { en: 'Scan to pay', ar: 'امسح الكود للدفع' },
      },
    ],
  },

  /* ===========================================================================
     5. LINKS used inside the page text
     ======================================================================== */
  links: {
    zlevelLive: 'https://tarek-hossam-telecom.github.io/',
    dentalDemo: './dental/',
  },
};
