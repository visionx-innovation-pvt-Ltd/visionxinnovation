export interface ServiceDefinition {
  slug: string;
  categoryKey: string;
  route: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  accentColor: string;
  visualType:
    | "neural-core"
    | "voice-wave"
    | "cloud-matrix"
    | "mobile-prism"
    | "ar-optics"
    | "design-manifold"
    | "automation-grid";
  capabilities: {
    titleEn: string;
    titleAr: string;
    detailEn: string;
    detailAr: string;
  }[];
}

export interface ProductDefinition {
  slug: string;
  name: string;
  category: string;
  status: "CONCEPT" | "DEVELOPMENT" | "BETA" | "LAUNCHED";
  taglineEn: string;
  taglineAr: string;
  overviewEn: string;
  overviewAr: string;
  features: string[];
  techStack: string[];
  accentColor: string;
  visualModel: "smart-glasses" | "smart-hub" | "x-translate" | "xora" | "beautybook";
}

export const SERVICE_PILLARS: ServiceDefinition[] = [
  {
    slug: "ai-machine-learning",
    categoryKey: "AI Development",
    route: "/services/ai",
    titleEn: "Artificial Intelligence & Machine Learning",
    titleAr: "الذكاء الاصطناعي وتعلم الآلة",
    subtitleEn: "Autonomous Intelligence, Generative Models & Enterprise AI",
    subtitleAr: "ذكاء اصطناعي مستقل ونماذج توليدية وحلول مؤسسية",
    descriptionEn:
      "We engineer custom AI architectures, domain-adapted LLM systems, computer vision pipelines, and autonomous multi-agent workflows built for verifiable enterprise accuracy and security.",
    descriptionAr:
      "نصمم معماريات ذكاء اصطناعي مخصصة، وأنظمة نماذج لغوية متقدمة، ورؤية حاسوبية، ووكلاء ذكيين لأتمتة الأعمال بدقة وموثوقية عالية.",
    accentColor: "#00d4ff",
    visualType: "neural-core",
    capabilities: [
      {
        titleEn: "Custom AI Solutions",
        titleAr: "حلول ذكاء اصطناعي مخصصة",
        detailEn: "Tailored predictive & decision engines trained for your domain data.",
        detailAr: "محركات تنبؤ واتخاذ قرار مصممة لبيانات مؤسستك.",
      },
      {
        titleEn: "Generative AI Applications",
        titleAr: "تطبيقات الذكاء الاصطناعي التوليدي",
        detailEn: "RAG knowledge bases, multimodal synthesis, and copilot interfaces.",
        detailAr: "أنظمة استرجاع معرفي وتوليد متعدد الوسائط ومساعدات ذكية.",
      },
      {
        titleEn: "AI Agents & Assistants",
        titleAr: "وكلاء ومساعدو الذكاء الاصطناعي",
        detailEn: "Tool-calling agents executing multi-step research and operations.",
        detailAr: "وكلاء رقميون قادرون على تنفيذ مهام متسلسلة وربط الأنظمة.",
      },
      {
        titleEn: "Machine Learning & NLP",
        titleAr: "تعلم الآلة ومعالجة اللغات الطبيعية",
        detailEn: "Forecasting, anomaly detection, and bilingual EN/AR language models.",
        detailAr: "التنبؤ واكتشاف الشذوذ ومعالجة اللغات العربية والإنجليزية.",
      },
      {
        titleEn: "Computer Vision",
        titleAr: "الرؤية الحاسوبية",
        detailEn: "Real-time object recognition, spatial tracking, and visual inspection.",
        detailAr: "التعرف الفوري على الأجسام والتتبع المكاني والفحص البصري.",
      },
      {
        titleEn: "Intelligent Business Automation & AI Integration",
        titleAr: "الأتمتة الذكية ودمج الذكاء الاصطناعي",
        detailEn: "Seamless AI integration into existing ERP, CRM, and cloud stacks.",
        detailAr: "دمج سلس للذكاء الاصطناعي في أنظمة ERP وCRM والبنية السحابية.",
      },
    ],
  },
  {
    slug: "ai-chatbots-voice-assistants",
    categoryKey: "Chatbot & Voice Assistant Development",
    route: "/services/ai#conversational",
    titleEn: "AI Chatbots & Voice Assistants",
    titleAr: "روبوتات الدردشة والمساعدات الصوتية الذكية",
    subtitleEn: "Conversational Neural Interfaces Across Text & Real-Time Voice",
    subtitleAr: "واجهات محادثة عصبية عبر النص والصوت الفوري",
    descriptionEn:
      "Deploy multilingual AI customer support bots, real-time voice-controlled assistants, and intelligent lead-qualification agents that understand intent and integrate with your backend.",
    descriptionAr:
      "انشر مساعدات دعم عملاء ذكية متعددة اللغات ومساعدات صوتية فورية تفهم نية العميل وترتبط مباشرة بأنظمة شركتك.",
    accentColor: "#8b5cf6",
    visualType: "voice-wave",
    capabilities: [
      {
        titleEn: "Intelligent AI Chatbots",
        titleAr: "روبوتات دردشة ذكية",
        detailEn: "Context-aware conversational systems with semantic memory.",
        detailAr: "أنظمة محادثة تفهم السياق وتحتفظ بذاكرة التفاعل.",
      },
      {
        titleEn: "Website Customer Support Bots",
        titleAr: "روبوتات خدمة عملاء المواقع",
        detailEn: "24/7 automated resolution with seamless human handoff.",
        detailAr: "دعم فوري على مدار الساعة مع تحويل سلس للفريق البشري.",
      },
      {
        titleEn: "Multilingual AI Assistants",
        titleAr: "مساعدات ذكية متعددة اللغات",
        detailEn: "Fluent English, Arabic, and international language fluency.",
        detailAr: "إتقان اللغة العربية والإنجليزية ولغات عالمية متعددة.",
      },
      {
        titleEn: "Voice-Controlled Assistants",
        titleAr: "مساعدات بالتحكم الصوتي",
        detailEn: "Low-latency speech-to-text and natural neural voice synthesis.",
        detailAr: "تحويل فوري للكلام إلى نص وتوليد صوتي طبيعي منخفض التأخير.",
      },
      {
        titleEn: "AI-Powered Customer Service",
        titleAr: "خدمة عملاء مدعومة بالذكاء الاصطناعي",
        detailEn: "Automated ticket triage, quotation capture, and booking.",
        detailAr: "تصنيف التذاكر وجمع عروض الأسعار وحجز المواعيد تلقائياً.",
      },
      {
        titleEn: "Custom AI Assistant Development",
        titleAr: "تطوير مساعدات ذكية مخصصة",
        detailEn: "Bespoke voice/chat personas aligned with enterprise governance.",
        detailAr: "مساعدات مخصصة متوافقة مع سياسات وحوكمة المؤسسة.",
      },
    ],
  },
  {
    slug: "web-development",
    categoryKey: "Website & SaaS Development",
    route: "/services/software",
    titleEn: "Web & Enterprise Software Development",
    titleAr: "تطوير الويب والبرمجيات المؤسسية",
    subtitleEn: "High-Performance Web Platforms, SaaS, CRM & ERP Systems",
    subtitleAr: "منصات ويب فائقة الأداء وأنظمة SaaS وCRM وERP",
    descriptionEn:
      "Full-stack software engineering for flagship corporate experiences, scalable SaaS products, custom CRM/ERP architectures, e-commerce engines, and mission-critical APIs.",
    descriptionAr:
      "هندسة برمجيات متكاملة للمواقع المؤسسية ومنصات SaaS وأنظمة إدارة العملاء والموارد والتجارة الإلكترونية وواجهات البرمجة.",
    accentColor: "#06b6d4",
    visualType: "cloud-matrix",
    capabilities: [
      {
        titleEn: "Corporate Websites & Interactive Experiences",
        titleAr: "مواقع مؤسسية وتجارب تفاعلية",
        detailEn: "Cinematic, SEO-optimized digital flagships built with Next.js & WebGL.",
        detailAr: "واجهات رقمية سينمائية محسنة لمحركات البحث باستخدام Next.js وWebGL.",
      },
      {
        titleEn: "E-Commerce Platforms",
        titleAr: "منصات التجارة الإلكترونية",
        detailEn: "Multi-currency storefronts with intelligent product discovery.",
        detailAr: "متاجر متعددة العملات مع بحث ذكي وتجربة شراء متقدمة.",
      },
      {
        titleEn: "Custom Web & SaaS Applications",
        titleAr: "تطبيقات الويب ومنصات SaaS",
        detailEn: "Multi-tenant cloud software engineered for global scale.",
        detailAr: "برمجيات سحابية متعددة المستأجرين قابلة للتوسع العالمي.",
      },
      {
        titleEn: "CRM & ERP Systems",
        titleAr: "أنظمة CRM وERP",
        detailEn: "Unified operations, inventory, HR, and customer lifecycle platforms.",
        detailAr: "منصات موحدة لإدارة العمليات والمخزون والموارد البشرية والعملاء.",
      },
      {
        titleEn: "Business Management Platforms",
        titleAr: "منصات إدارة الأعمال",
        detailEn: "Executive analytics portals, role-based dashboards, and billing workflows.",
        detailAr: "لوحات تحكم تنفيذية وتقارير تحليلية وإدارة صلاحيات دقيقة.",
      },
      {
        titleEn: "API Development & Integration",
        titleAr: "تطوير وربط واجهات API",
        detailEn: "Secure REST/GraphQL gateways connecting third-party ecosystems.",
        detailAr: "بوابات برمجية آمنة لربط الأنظمة والخدمات الخارجية.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    categoryKey: "Mobile App Development",
    route: "/services/mobile",
    titleEn: "Mobile Application Development",
    titleAr: "تطوير تطبيقات الهواتف الذكية",
    subtitleEn: "Native iOS, Android & High-FPS Cross-Platform Apps",
    subtitleAr: "تطبيقات iOS وAndroid أصلية ومتعددة المنصات",
    descriptionEn:
      "Fluid, offline-resilient, AI-ready mobile applications crafted with native Swift/Kotlin and Flutter for consumer ecosystems and enterprise field operations.",
    descriptionAr:
      "تطبيقات جوال سلسة ومزودة بالذكاء الاصطناعي باستخدام Flutter والتقنيات الأصلية للأفراد والمؤسسات.",
    accentColor: "#3b82f6",
    visualType: "mobile-prism",
    capabilities: [
      {
        titleEn: "Android Applications",
        titleAr: "تطبيقات أندرويد",
        detailEn: "Kotlin-first architecture optimized across global device tiers.",
        detailAr: "بنية Kotlin متوافقة مع مختلف أجهزة أندرويد العالمية.",
      },
      {
        titleEn: "iOS Applications",
        titleAr: "تطبيقات iOS",
        detailEn: "Precision SwiftUI experiences with Metal and CoreML support.",
        detailAr: "تجارب SwiftUI دقيقة مع دعم CoreML والرسوميات المتقدمة.",
      },
      {
        titleEn: "Cross-Platform & Flutter Development",
        titleAr: "تطوير Flutter متعدد المنصات",
        detailEn: "Single-codebase velocity delivering 60/120fps native feel.",
        detailAr: "كود موحد بأداء سلس يضاهي التطبيقات الأصلية.",
      },
      {
        titleEn: "Enterprise Mobile Solutions",
        titleAr: "حلول الجوال المؤسسية",
        detailEn: "Biometric auth, MDM readiness, real-time telemetry, and ERP sync.",
        detailAr: "مصادقة حيوية ومزامنة فورية مع أنظمة المؤسسة.",
      },
    ],
  },
  {
    slug: "smart-technology-ar",
    categoryKey: "AR / Smart Technology",
    route: "/services/smart-tech",
    titleEn: "Smart Technology & AR Solutions",
    titleAr: "التقنيات الذكية وحلول الواقع المعزز",
    subtitleEn: "Spatial Computing, Smart Glasses R&D & IoT Intelligence",
    subtitleAr: "الحوسبة المكانية والنظارات الذكية وإنترنت الأشياء",
    descriptionEn:
      "Bridging physical environments and real-time digital intelligence through Augmented Reality, AI-assisted wearables, assistive hardware, IoT hubs, and smart navigation.",
    descriptionAr:
      "ربط العالم المادي بالذكاء الرقمي الفوري عبر الواقع المعزز والأجهزة القابلة للارتداء وإنترنت الأشياء وأنظمة الملاحة الذكية.",
    accentColor: "#a855f7",
    visualType: "ar-optics",
    capabilities: [
      {
        titleEn: "AI-Powered Smart Glasses",
        titleAr: "النظارات الذكية المدعومة بالذكاء الاصطناعي",
        detailEn: "Optical HUD prototyping, real-time translation overlays, and visual cues.",
        detailAr: "نماذج عرض بصرية ذكية وترجمة فورية وتوجيه مرئي.",
      },
      {
        titleEn: "Augmented Reality Applications",
        titleAr: "تطبيقات الواقع المعزز",
        detailEn: "Spatial product visualization, WebXR, ARKit, and ARCore experiences.",
        detailAr: "تجارب تفاعلية ثلاثية الأبعاد عبر WebXR وARKit وARCore.",
      },
      {
        titleEn: "Assistive Technology",
        titleAr: "التقنيات المساعدة",
        detailEn: "Accessibility-first vision and audio guidance systems.",
        detailAr: "أنظمة مساعدة ذكية لتعزيز الاستقلالية وإمكانية الوصول.",
      },
      {
        titleEn: "Smart Device Integration & IoT",
        titleAr: "تكامل الأجهزة الذكية وإنترنت الأشياء",
        detailEn: "Connected sensors, edge AI inference, and centralized smart hubs.",
        detailAr: "ربط المستشعرات والذكاء الطرفي ومراكز التحكم الذكية.",
      },
      {
        titleEn: "Intelligent Navigation Systems",
        titleAr: "أنظمة الملاحة الذكية",
        detailEn: "Indoor/outdoor spatial guidance with real-time contextual alerts.",
        detailAr: "إرشاد مكاني داخلي وخارجي مدعوم بالتنبيهات الذكية.",
      },
    ],
  },
  {
    slug: "ui-ux-creative-design",
    categoryKey: "UI/UX Design",
    route: "/services/software#design",
    titleEn: "UI/UX & Creative Design",
    titleAr: "تصميم واجهات المستخدم والابتكار الإبداعي",
    subtitleEn: "Cinematic Interfaces, Spatial Design Systems & Brand Identity",
    subtitleAr: "واجهات سينمائية وأنظمة تصميم مكانية وهوية بصرية",
    descriptionEn:
      "We craft futuristic product interfaces, tactile 3D design systems, cohesive enterprise brand identities, and motion prototypes that elevate human-machine interaction.",
    descriptionAr:
      "نصمم واجهات منتجات مستقبلية وأنظمة تصميم تفاعلية وهويات تجارية راقية ترتقي بتجربة المستخدم.",
    accentColor: "#ec4899",
    visualType: "design-manifold",
    capabilities: [
      {
        titleEn: "Premium UI/UX Design",
        titleAr: "تصميم UI/UX متقدم",
        detailEn: "Research-backed user journeys, wireframes, and glassmorphic design systems.",
        detailAr: "رحلات مستخدم مدروسة وأنظمة تصميم حديثة وعالية الدقة.",
      },
      {
        titleEn: "Product Interface Design",
        titleAr: "تصميم واجهات المنتجات",
        detailEn: "SaaS cockpits, AI chat/voice interfaces, and mobile ergonomics.",
        detailAr: "تصميم لوحات التحكم وتطبيقات الجوال وواجهات الذكاء الاصطناعي.",
      },
      {
        titleEn: "Branding & Visual Identity",
        titleAr: "الهوية البصرية والعلامة التجارية",
        detailEn: "Logo systems, typography architectures, and global brand guidelines.",
        detailAr: "هويات متكاملة وشعارات وأدلة استخدام احترافية.",
      },
      {
        titleEn: "Graphic Design & Interactive Experiences",
        titleAr: "التصميم الجرافيكي والتجارب التفاعلية",
        detailEn: "3D product launches, motion storytelling, and interactive showcases.",
        detailAr: "تصاميم إطلاق المنتجات والعروض التفاعلية ثلاثية الأبعاد.",
      },
    ],
  },
  {
    slug: "digital-transformation-automation",
    categoryKey: "Digital Transformation",
    route: "/services/software#automation",
    titleEn: "Digital Transformation & Automation",
    titleAr: "التحول الرقمي والأتمتة المؤسسية",
    subtitleEn: "End-to-End Process Orchestration, Legacy Modernization & IT Advisory",
    subtitleAr: "أتمتة العمليات وتحديث الأنظمة والاستشارات التقنية",
    descriptionEn:
      "Eliminate operational bottlenecks by connecting disparate software, automating complex enterprise workflows, and maintaining mission-critical systems with international reliability.",
    descriptionAr:
      "أزل العقبات التشغيلية عبر ربط الأنظمة المتفرقة وأتمتة سير العمل وتقديم استشارات تقنية وصيانة مستمرة.",
    accentColor: "#10b981",
    visualType: "automation-grid",
    capabilities: [
      {
        titleEn: "Business Process & Workflow Automation",
        titleAr: "أتمتة العمليات وسير العمل",
        detailEn: "Event-driven pipelines reducing manual operational overhead.",
        detailAr: "تدفقات عمل مؤتمتة تقلل الجهد اليدوي والأخطاء.",
      },
      {
        titleEn: "Digital Transformation Strategy",
        titleAr: "استراتيجية التحول الرقمي",
        detailEn: "Cloud migration roadmaps and AI readiness modernization.",
        detailAr: "خطط الانتقال السحابي وتحديث البنية التحتية للذكاء الاصطناعي.",
      },
      {
        titleEn: "System Integration",
        titleAr: "تكامل الأنظمة",
        detailEn: "Unifying payment gateways, CRMs, ERPs, and data warehouses.",
        detailAr: "توحيد بوابات الدفع وأنظمة الموارد ومستودعات البيانات.",
      },
      {
        titleEn: "IT Consulting & Software Maintenance",
        titleAr: "الاستشارات التقنية وصيانة البرمجيات",
        detailEn: "Continuous security patching, performance tuning, and SLA support.",
        detailAr: "تحديثات أمنية مستمرة وتحسين الأداء ودعم تقني موثوق.",
      },
    ],
  },
];

export const INNOVATION_PRODUCTS: ProductDefinition[] = [
  {
    slug: "visionx-smart-glasses",
    name: "VisionX Smart Glasses",
    category: "Spatial AI Hardware R&D",
    status: "CONCEPT",
    taglineEn: "AI-Powered Optical Companion for Real-Time Context & Assistive Vision",
    taglineAr: "نظارات ذكية مدعومة بالذكاء الاصطناعي للرؤية المساعدة والسياق الفوري",
    overviewEn:
      "An active VisionX Innovation Lab hardware-software R&D concept combining lightweight optical waveguides, onboard computer vision, and bilingual live audio/HUD assistance for navigation, accessibility, and hands-free enterprise workflows.",
    overviewAr:
      "مفهوم بحثي وتطويري نشط في مختبر VisionX يدمج البصريات الخفيفة مع الرؤية الحاسوبية والترجمة الفورية والتوجيه الصوتي والمرئي.",
    features: [
      "Real-time visual scene interpretation & assistive guidance",
      "HUD translation subtitles powered by X-Translate architecture",
      "Hands-free voice command interface",
      "Low-power edge-cloud hybrid AI pipeline",
    ],
    techStack: ["Edge Computer Vision", "Optical HUD Architecture", "WebRTC / BLE", "Neural Speech"],
    accentColor: "#00d4ff",
    visualModel: "smart-glasses",
  },
  {
    slug: "visionx-smart-hub",
    name: "VisionX Smart Hub",
    category: "Ambient IoT & Edge AI Core",
    status: "DEVELOPMENT",
    taglineEn: "Unified Spatial Intelligence Controller for Connected Environments",
    taglineAr: "مركز تحكم ذكي موحد للبيئات المتصلة وإنترنت الأشياء",
    overviewEn:
      "Currently in active engineering development, VisionX Smart Hub orchestrates connected sensors, voice-controlled automation, energy telemetry, and local AI inference within homes, clinics, and smart offices.",
    overviewAr:
      "قيد التطوير الهندسي حالياً، ويعمل على تنسيق المستشعرات المتصلة والأتمتة الصوتية وتحليل البيانات محلياً في المكاتب والمنازل الذكية.",
    features: [
      "Unified multi-protocol IoT device orchestration",
      "Privacy-preserving local edge inference",
      "Voice & mobile control telemetry dashboard",
      "Automated predictive scene & energy routines",
    ],
    techStack: ["Embedded Linux", "MQTT / Matter", "Edge AI", "Next.js Telemetry"],
    accentColor: "#8b5cf6",
    visualModel: "smart-hub",
  },
  {
    slug: "x-translate",
    name: "X-Translate",
    category: "Multilingual Neural Communication",
    status: "BETA",
    taglineEn: "Low-Latency Bilingual & Multilingual Speech-to-Speech AI Engine",
    taglineAr: "محرك ذكاء اصطناعي للترجمة الصوتية الفورية متعددة اللغات",
    overviewEn:
      "In Beta testing, X-Translate delivers real-time voice, text, and context-aware Arabic-English and international language translation engineered for enterprise meetings, travel, and assistive wearable integration.",
    overviewAr:
      "في المرحلة التجريبية، يوفر X-Translate ترجمة صوتية ونصية فورية تراعي السياق بين العربية والإنجليزية واللغات العالمية.",
    features: [
      "Real-time streaming speech recognition & neural translation",
      "Dialect-aware Arabic & English contextual fidelity",
      "Live dual-pane conversation & transcript export",
      "API-ready integration for web, mobile, and VisionX Smart Glasses",
    ],
    techStack: ["Neural ASR", "LLM Context Translation", "Streaming TTS", "WebSockets"],
    accentColor: "#06b6d4",
    visualModel: "x-translate",
  },
  {
    slug: "xora",
    name: "XORA",
    category: "Autonomous Enterprise AI Assistant",
    status: "DEVELOPMENT",
    taglineEn: "Intelligent Multimodal Agent & Workflow Copilot Platform",
    taglineAr: "منصة المساعد الذكي المتعدد الوسائط وأتمتة سير العمل",
    overviewEn:
      "XORA is VisionX's proprietary AI orchestration platform currently in development—unifying natural-language reasoning, voice interaction, document intelligence, and secure enterprise API execution.",
    overviewAr:
      "XORA هي منصة الذكاء الاصطناعي الخاصة بـ VisionX قيد التطوير، وتجمع بين الفهم اللغوي والتفاعل الصوتي وتنفيذ المهام المؤسسية.",
    features: [
      "Multi-agent task planning and tool execution",
      "Enterprise knowledge retrieval with citation grounding",
      "Voice + chat omnichannel deployment",
      "Role-based guardrails and audit logging",
    ],
    techStack: ["TypeScript", "AI Agent Graph", "Vector Retrieval", "Voice WebRTC"],
    accentColor: "#a855f7",
    visualModel: "xora",
  },
  {
    slug: "beautybook",
    name: "BeautyBook",
    category: "Vertical SaaS & Booking Ecosystem",
    status: "BETA",
    taglineEn: "Smart Salon, Wellness & Aesthetic Clinic Booking & Management SaaS",
    taglineAr: "منصة SaaS ذكية لحجز وإدارة مراكز التجميل والعناية",
    overviewEn:
      "Currently in Beta rollout, BeautyBook empowers salons, spas, and aesthetic studios with intelligent appointment scheduling, staff resource routing, automated client reminders, and multi-currency analytics.",
    overviewAr:
      "في مرحلة الإطلاق التجريبي، تمكّن منصة BeautyBook مراكز التجميل والعيادات من إدارة الحجوزات والموظفين والتنبيهات الذكية.",
    features: [
      "24/7 customer booking portal with smart slot optimization",
      "Staff scheduling, commission tracking & CRM profiles",
      "Automated WhatsApp/Email appointment reminders",
      "Multi-branch executive reporting & multi-currency support",
    ],
    techStack: ["Next.js", "PostgreSQL", "Flutter Mobile", "Automated Messaging"],
    accentColor: "#ec4899",
    visualModel: "beautybook",
  },
];

export const PROCESS_STAGES = [
  {
    step: "01",
    titleEn: "Discovery & Intelligence Architecture",
    titleAr: "الاستكشاف وهندسة الذكاء",
    descEn:
      "We map business objectives, technical constraints, AI feasibility, security boundaries, and ROI metrics into a concrete system blueprint.",
    descAr:
      "نحلل أهداف العمل والجدوى التقنية ومتطلبات الأمان لنبني مخططاً هندسياً واضحاً.",
  },
  {
    step: "02",
    titleEn: "Spatial UX & System Prototyping",
    titleAr: "تجربة المستخدم والنماذج التفاعلية",
    descEn:
      "Interactive glassmorphic wireframes, 3D prototypes, and API contracts validated with stakeholders before heavy engineering begins.",
    descAr:
      "تصميم واجهات تفاعلية ونماذج أولية ثلاثية الأبعاد وعقود برمجية قبل بدء البناء الكامل.",
  },
  {
    step: "03",
    titleEn: "Agile Full-Stack & AI Engineering",
    titleAr: "الهندسة البرمجية وبناء الذكاء الاصطناعي",
    descEn:
      "Iterative sprints building hardened backends, neural pipelines, web/mobile clients, and automated test suites with transparent milestone tracking.",
    descAr:
      "تطوير مرحلي سريع للخوادم ونماذج الذكاء الاصطناعي والتطبيقات مع اختبارات آلية مستمرة.",
  },
  {
    step: "04",
    titleEn: "Security Hardening & Global Deployment",
    titleAr: "التحصين الأمني والإطلاق العالمي",
    descEn:
      "Penetration checks, rate limiting, RTL/international SEO verification, telemetry monitoring, and continuous post-launch SLA support.",
    descAr:
      "فحوصات أمان شاملة، وتحسين الأداء والسيو الدولي، والمراقبة المستمرة بعد الإطلاق.",
  },
];

export const FAQS = [
  {
    qEn: "How does VisionX handle projects that require both AI and custom software or hardware?",
    qAr: "كيف تتعامل VisionX مع المشاريع التي تجمع بين الذكاء الاصطناعي والبرمجيات أو الأجهزة؟",
    aEn: "Our engineering divisions operate as a unified lab. AI researchers, full-stack architects, mobile engineers, and spatial/IoT specialists collaborate under one blueprint so models, APIs, and interfaces are engineered together from day one.",
    aAr: "تعمل أقسامنا الهندسية كمختبر موحد يضم خبراء الذكاء الاصطناعي ومهندسي البرمجيات وتطبيقات الجوال والأنظمة الذكية ضمن خطة واحدة متكاملة.",
  },
  {
    qEn: "Are VisionX Innovation Lab products like VisionX Smart Glasses available commercially right now?",
    qAr: "هل منتجات مختبر الابتكار مثل نظارات VisionX الذكية متاحة تجارياً الآن؟",
    aEn: "We transparently label every product's exact lifecycle stage: VisionX Smart Glasses is in active R&D Concept, VisionX Smart Hub and XORA are in Development, and X-Translate and BeautyBook are in Beta. You can request a prototype walkthrough or beta demo directly.",
    aAr: "نلتزم بالشفافية الكاملة في عرض حالة كل منتج: النظارات الذكية في مرحلة المفهوم البحثي، وSmart Hub وXORA قيد التطوير، بينما X-Translate وBeautyBook في المرحلة التجريبية Beta.",
  },
  {
    qEn: "Which currencies and regions do you support for enterprise engagements?",
    qAr: "ما العملات والمناطق التي تدعمونها لمشاريع الشركات؟",
    aEn: "VisionX Innovations serves international clients across the Middle East, India, Europe, and North America, supporting project quotations in USD, SAR, AED, and INR with bilingual English and Arabic (RTL) delivery.",
    aAr: "نخدم العملاء دولياً في الشرق الأوسط والهند وأوروبا وأمريكا الشمالية، وندعم تسعير المشاريع بالدولار والريال السعودي والدرهم الإماراتي والروبية الهندية مع دعم كامل للعربية والإنجليزية.",
  },
  {
    qEn: "How does the Project Configuration Wizard work?",
    qAr: "كيف يعمل معالج إعداد المشروع؟",
    aEn: "Our 6-step wizard lets you specify your service category, requirements, budget range, timeline, and contact details. Submitting creates a unique Reference ID in our database—not a paid checkout—so our engineering team can prepare an accurate technical proposal and quotation.",
    aAr: "يتيح لك المعالج المكون من 6 خطوات تحديد الخدمة والمتطلبات والميزانية والجدول الزمني، ويولد رقم مرجعي خاص بطلب عرض السعر دون أي دفع تلقائي.",
  },
  {
    qEn: "How is my voice, chat, and project data protected?",
    qAr: "كيف تتم حماية بيانات الصوت والمحادثات والمشاريع؟",
    aEn: "Microphone access is strictly opt-in with explicit browser permission. Project inquiries, uploaded documents, and portal communications are protected by role-based access control, encrypted password hashing, rate limiting, and strict server-side validation.",
    aAr: "الوصول إلى الميكروفون اختياري وبإذن صريح من المتصفح، وجميع طلبات المشاريع والملفات محمية بتشفير الجلسات والتحقق الصارم وصلاحيات الوصول.",
  },
];

export const WIZARD_SERVICES = [
  "AI Development",
  "Website Development",
  "Mobile App Development",
  "E-commerce Development",
  "Chatbot Development",
  "Voice Assistant Development",
  "SaaS Development",
  "CRM / ERP Development",
  "AR / Smart Technology",
  "UI/UX Design",
  "Digital Transformation",
  "Custom Technology Solution",
] as const;

export const CURRENCIES = ["USD", "SAR", "AED", "INR"] as const;

export const TIMELINES = [
  "Urgent",
  "Within 2–4 weeks",
  "Within 1–3 months",
  "Flexible timeline",
] as const;
