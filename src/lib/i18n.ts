export type Locale = "en" | "ar";

export const dictionaries = {
  en: {
    brand: "VISIONX INNOVATIONS",
    tagline: "Empowering Vision. Enhancing Reality.",
    nav: {
      home: "Home",
      about: "About Us",
      services: "Technologies",
      products: "Innovation Lab",
      portfolio: "Portfolio",
      process: "Process",
      contact: "Contact",
      startProject: "Start Project",
      bookCall: "Book Call",
      portal: "Client Portal",
      admin: "Admin",
      login: "Login",
    },
    hero: {
      badge: "NEXT-GENERATION AI & SMART TECHNOLOGY LAB",
      headline: "WE DON'T JUST BUILD TECHNOLOGY. WE CREATE WHAT'S NEXT.",
      supporting:
        "Transforming ideas into intelligent digital experiences through Artificial Intelligence, Software Engineering, and Future-Ready Innovation.",
      ctaExplore: "Explore Our Technologies",
      ctaStart: "Start Your Project",
      ctaAi: "Talk to Our AI Assistant",
      scrollCue: "Scroll to enter the VisionX Core",
    },
    controls: {
      soundOn: "Sound On",
      soundOff: "Sound Off",
      motionReduced: "Reduced 3D",
      motionFull: "Full 3D",
      langToggle: "العربية",
    },
    sections: {
      servicesTitle: "Complete Technology Services",
      servicesSubtitle:
        "Seven specialized engineering pillars engineered for international enterprises, ambitious startups, and future-focused institutions.",
      productsTitle: "Our Products & Innovation Lab",
      productsSubtitle:
        "Original hardware-software ecosystems and intelligent platforms engineered inside the VisionX R&D laboratory.",
      trustTitle: "Engineering Trust & Global Precision",
      processTitle: "Our Development Architecture",
      faqTitle: "Frequently Asked Questions",
      ctaTitle: "Ready to Architect Your Future System?",
      ctaSubtitle:
        "Configure your project specifications, schedule a live voice or video consultation, or collaborate directly with our AI engineering assistant.",
    },
    common: {
      exploreProduct: "Explore Product",
      requestDemo: "Request a Demo",
      inquireService: "Inquire About This Service",
      learnMore: "Explore Division",
      statusConcept: "Concept",
      statusDevelopment: "Development",
      statusBeta: "Beta",
      statusLaunched: "Launched",
      submit: "Submit",
      loading: "Processing...",
      officialEmail: "innovationvisionx@gmail.com",
    },
  },
  ar: {
    brand: "فيجن إكس للابتكارات",
    tagline: "تمكين الرؤية. تعزيز الواقع.",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "التقنيات والخدمات",
      products: "مختبر الابتكار",
      portfolio: "الأعمال",
      process: "منهجية العمل",
      contact: "تواصل معنا",
      startProject: "ابدأ مشروعك",
      bookCall: "احجز استشارة",
      portal: "بوابة العملاء",
      admin: "الإدارة",
      login: "تسجيل الدخول",
    },
    hero: {
      badge: "مختبر الجيل القادم للذكاء الاصطناعي والتقنيات الذكية",
      headline: "نحن لا نبني التكنولوجيا فحسب. نحن نصنع المستقبل.",
      supporting:
        "نحوّل الأفكار إلى تجارب رقمية ذكية عبر الذكاء الاصطناعي، هندسة البرمجيات، والابتكار المستقبلي المتكامل.",
      ctaExplore: "استكشف تقنياتنا",
      ctaStart: "ابدأ مشروعك",
      ctaAi: "تحدث مع المساعد الذكي",
      scrollCue: "مرّر للدخول إلى نواة VisionX",
    },
    controls: {
      soundOn: "الصوت مفعل",
      soundOff: "الصوت صامت",
      motionReduced: "عرض خفيف",
      motionFull: "ثلاثي أبعاد كامل",
      langToggle: "English",
    },
    sections: {
      servicesTitle: "خدماتنا التكنولوجية المتكاملة",
      servicesSubtitle:
        "سبعة مسارات هندسية متخصصة مصممة للمؤسسات العالمية والشركات الطموحة وصناع المستقبل.",
      productsTitle: "منتجاتنا ومختبر الابتكار",
      productsSubtitle:
        "منظومات ذكية ومنتجات برمجية وأجهزة مستقبلية يتم تطويرها داخل مختبر أبحاث VisionX.",
      trustTitle: "ثقة هندسية ومعايير دولية",
      processTitle: "هندسة التطوير والابتكار",
      faqTitle: "الأسئلة الشائعة",
      ctaTitle: "هل أنت مستعد لبناء نظامك المستقبلي؟",
      ctaSubtitle:
        "صمم متطلبات مشروعك، احجز استشارة صوتية أو مرئية، أو تفاعل مباشرة مع المساعد الهندسي الذكي.",
    },
    common: {
      exploreProduct: "استكشف المنتج",
      requestDemo: "اطلب عرضاً توضيحياً",
      inquireService: "استفسر عن هذه الخدمة",
      learnMore: "استكشف القسم",
      statusConcept: "فكرة أولية",
      statusDevelopment: "قيد التطوير",
      statusBeta: "نسخة تجريبية",
      statusLaunched: "مُطلق",
      submit: "إرسال",
      loading: "جاري المعالجة...",
      officialEmail: "innovationvisionx@gmail.com",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];
