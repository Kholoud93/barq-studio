export type ProjectKind = "client" | "product" | "selected" | "concept" | "demo";

export interface ProjectQuote {
  text: string;
  textAr: string;
  author: string;
  authorAr: string;
}

/** Extra content for real client case studies. Leave a value null until it is confirmed. */
export interface CaseStudy {
  duration: string;
  durationAr: string;
  quote: ProjectQuote | null;
}

export interface Project {
  slug: string;
  title: string;
  titleAr: string;
  category: string;
  categoryAr: string;
  kind: ProjectKind;
  year: string;
  description: string;
  descriptionAr: string;
  challenge: string;
  challengeAr: string;
  solution: string;
  solutionAr: string;
  results: string[];
  resultsAr: string[];
  technologies: string[];
  services: string[];
  featured: boolean;
  image: string;
  /** Live site of the project. */
  externalUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Real screenshots shown under the overview on the detail page. */
  gallery?: string[];
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: "knot-by-passant",
    title: "Knot by Passant",
    titleAr: "Knot by Passant",
    category: "E-commerce",
    categoryAr: "تجارة إلكترونية",
    kind: "client",
    year: "2026",
    description:
      "Knot by Passant sells handmade macrame pieces in Egypt. We built her online store: a full catalog, a page for every product, and a dashboard where she adds products herself.",
    descriptionAr:
      "Knot by Passant براند مكرمية هاند ميد في مصر. عملنا لها متجر أونلاين: كتالوج كامل، صفحة لكل منتج، ولوحة تحكم بتضيف منها المنتجات بنفسها.",
    // From Passant's spoken words in the Knot before/after Reel.
    challenge:
      "Before the site, every order had to go through WhatsApp or Facebook, and Passant kept answering the same price questions all day.",
    challengeAr:
      "قبل الموقع، كل أوردر كان لازم يعدّي على الواتساب أو الفيسبوك، وبسنت فضلت ترد على نفس أسئلة الأسعار طول الوقت.",
    solution:
      "An online store with a catalog and a page for every product, on its own domain, knotbypassant.com, plus a dashboard where Passant adds and edits products without needing us.",
    solutionAr:
      "متجر أونلاين بكتالوج وصفحة لكل منتج، على دومين خاص بيه knotbypassant.com، ولوحة تحكم بسنت بتضيف منها المنتجات وتعدلها من غير ما تحتاجنا.",
    // From Passant's words in the Reel.
    // TODO(kholoud): add one real number from Passant (orders from the site, or time saved) when she has it.
    results: [
      "Customers browse the site and buy without Passant answering every message.",
      "Anyone asking about a price finds it on the site.",
    ],
    resultsAr: [
      "الناس بتدخل الموقع وبتشتري من غير ما بسنت ترد على كل رسالة.",
      "اللي عايز يعرف السعر بيلاقيه على الموقع.",
    ],
    technologies: ["React", "Vite", "Node.js", "Supabase"],
    services: ["ecommerce-development", "web-development", "ui-ux-design"],
    featured: true,
    image: "/projects/knot-by-passant.jpg",
    externalUrl: "https://knotbypassant.com",
    seoTitle: "Knot by Passant online store | Client project by BARQ STUDIO",
    seoDescription:
      "How BARQ STUDIO built the Knot by Passant handmade macrame store in Egypt in about a week: product catalog, product pages, own domain and an admin dashboard.",
    caseStudy: {
      duration: "About a week",
      durationAr: "حوالي أسبوع",
      quote: {
        text: "The website made it easier. Anyone who wants to browse just browses, and anyone who wants to ask about a price sees it on the website. They don't have to ask me and I don't have to keep answering.",
        textAr: "الويب سايت سهّل الموضوع ده. بقى أي حد عايز يدخل يتفرج هيتفرج وخلاص، واللي عايز يسأل عن السعر هيدخل يشوف السعر على الويب سايت، مش هيدخل يسألني وأفضل أجاوب.",
        author: "Passant, owner of Knot by Passant",
        authorAr: "بسنت، صاحبة Knot by Passant",
      },
    },
    gallery: [
        "/projects/knot-by-passant-category.jpg",
        "/projects/knot-by-passant-product.jpg",
        "/projects/knot-by-passant-custom-order.jpg",
        "/projects/knot-by-passant-admin.jpg",
        "/projects/knot-by-passant-admin-edit.jpg",
    ],
  },
  {
    slug: "eyadix",
    title: "Eyadix",
    titleAr: "Eyadix",
    category: "Clinic Management",
    categoryAr: "إدارة عيادات",
    kind: "product",
    year: "2026",
    description:
      "A clinic system we built ourselves: appointments, patients, records and billing, one-tap WhatsApp reminders, and free setup.",
    descriptionAr:
      "نظام عيادات عملناه بنفسنا: المواعيد والمرضى والسجلات والفوترة، تذكير المريض على واتساب بضغطة واحدة، والتجهيز علينا ببلاش.",
    challenge:
      "Many clinics still run appointments on paper, WhatsApp and phone calls, so reminders and follow-ups get missed.",
    challengeAr:
      "عيادات كتير لسه بتمشّي المواعيد على ورق وواتساب ومكالمات، فالتذكير والمتابعة بيضيعوا.",
    solution:
      "Appointments, patients, medical records, billing and online booking in one system, in Arabic and English. Reception sends a WhatsApp reminder with one tap, and we set up the clinic for free.",
    solutionAr:
      "المواعيد والمرضى والسجلات الطبية والفوترة والحجز أونلاين في سيستم واحد، بالعربي والإنجليزي. السكرتيرة بتبعت تذكير واتساب بضغطة، والتجهيز علينا ببلاش.",
    results: [],
    resultsAr: [],
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    services: ["crm-development", "web-development", "ui-ux-design"],
    featured: true,
    image: "/projects/eyadix.jpg",
    externalUrl: "https://eyadix.app",
    seoTitle: "Eyadix clinic management system | Product by BARQ STUDIO",
    seoDescription:
      "Eyadix is a clinic system built by BARQ STUDIO: appointments, patients, records, billing and online booking in Arabic and English, with one-tap WhatsApp reminders.",
    gallery: [
      "/projects/eyadix-appointments.jpg",
      "/projects/eyadix-patients.jpg",
      "/projects/eyadix-booking.jpg",
      "/projects/eyadix-reports.jpg",
    ],
  },
  {
    slug: "nazzamha",
    title: "Nazzamha",
    titleAr: "نظّمها",
    category: "Booking & Business Management",
    categoryAr: "حجز وإدارة أنشطة",
    kind: "product",
    year: "2026",
    description:
      "One booking and management system for any business that sells time: tutoring centers, law firms, gyms, coaches and salons.",
    descriptionAr:
      "نظام حجز وإدارة واحد لأي نشاط بيبيع وقته: سناتر، مكاتب محاماة، جيمات، مدربين وصالونات.",
    challenge:
      "Centers and offices run bookings, payments and follow-ups across notebooks, WhatsApp and spreadsheets, and most systems only speak one specialty's language.",
    challengeAr:
      "السناتر والمكاتب بتمشّي الحجوزات والفلوس والمتابعة على كشاكيل وواتساب وشيتات، وأغلب الأنظمة معمولة لتخصص واحد بس.",
    solution:
      "One system that takes each business's own words (teacher, lawyer, coach…): a week calendar, groups and attendance, clients, payments and what's owed, reports, a staff team with roles, and a public booking page, in Arabic and English.",
    solutionAr:
      "سيستم واحد بيتكلم بكلمات كل نشاط (مدرس، محامي، مدرب…): جدول الأسبوع، المجموعات والحضور، العملاء، المدفوعات واللي عليهم فلوس، التقارير، فريق عمل بصلاحيات، وصفحة حجز أونلاين، بالعربي والإنجليزي.",
    results: [],
    resultsAr: [],
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    services: ["crm-development", "web-development", "ui-ux-design"],
    featured: true,
    image: "/projects/nazzamha-cover.jpg",
    // TODO: add externalUrl once the live domain is confirmed.
    seoTitle: "Nazzamha booking and management system | Product by BARQ STUDIO",
    seoDescription:
      "Nazzamha is a booking and management system by BARQ STUDIO for centers, law firms, gyms and coaches: calendar, attendance, payments, reports and online booking in Arabic and English.",
    gallery: [
      "/projects/nazzamha-law.jpg",
      "/projects/nazzamha-calendar.jpg",
      "/projects/nazzamha-payments.jpg",
      "/projects/nazzamha-booking.jpg",
    ],
  },
  {
    slug: "crm-system",
    title: "Business CRM Platform",
    titleAr: "منصة CRM للأعمال",
    category: "CRM Systems",
    categoryAr: "أنظمة CRM",
    kind: "concept",
    year: "2025",
    description:
      "A concept CRM platform designed to unify contacts, pipelines, and team follow-ups in one clear workspace.",
    descriptionAr:
      "منصة CRM نموذجية مصممة لتوحيد جهات الاتصال وخطوط المبيعات ومتابعة الفريق في مساحة عمل واضحة.",
    challenge:
      "Many growing teams track customers across chats, spreadsheets, and disconnected tools, which makes follow-ups easy to miss.",
    challengeAr:
      "كثير من الفرق المتنامية تتابع العملاء عبر المحادثات والجداول والأدوات المنفصلة، مما يجعل المتابعة سهلة الإغفال.",
    solution:
      "We designed modular CRM screens for contacts, pipeline stages, reminders, and role-based dashboards focused on daily sales operations.",
    solutionAr:
      "صممنا شاشات CRM معيارية لجهات الاتصال ومراحل خط المبيعات والتذكيرات ولوحات حسب الدور تركز على العمليات اليومية للمبيعات.",
    results: [],
    resultsAr: [],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"],
    services: ["crm-development", "ui-ux-design", "web-development"],
    featured: true,
    image: "/projects/crm-system.jpg",
  },
  {
    slug: "insurance-dashboard",
    title: "Insurance Analytics Dashboard",
    titleAr: "لوحة تحليلات للتأمين",
    category: "Dashboards",
    categoryAr: "لوحات تحكم",
    kind: "concept",
    year: "2025",
    description:
      "A concept analytics dashboard for monitoring claims activity, portfolio summaries, and operational reporting.",
    descriptionAr:
      "لوحة تحليلات نموذجية لمتابعة نشاط المطالبات وملخصات المحفظة والتقارير التشغيلية.",
    challenge:
      "Decision makers often wait for manually prepared reports before they can review risk and performance trends.",
    challengeAr:
      "صناع القرار غالباً ينتظرون تقارير تُعد يدوياً قبل مراجعة اتجاهات المخاطر والأداء.",
    solution:
      "We designed a dashboard layout with summary cards, filterable tables, and visual charts that keep key metrics easy to scan.",
    solutionAr:
      "صممنا تخطيط لوحة تحكم ببطاقات ملخص وجداول قابلة للتصفية ومخططات بصرية تجعل المؤشرات الأساسية سهلة القراءة.",
    results: [],
    resultsAr: [],
    technologies: ["React", "TypeScript", "PostgreSQL", "Node.js"],
    services: ["web-development", "crm-development", "ui-ux-design"],
    featured: true,
    image: "/projects/insurance-dashboard.jpg",
  },
  {
    slug: "healthcare-management",
    title: "Healthcare Mobile App",
    titleAr: "تطبيق رعاية صحية للجوال",
    category: "Mobile Applications",
    categoryAr: "تطبيقات جوال",
    kind: "concept",
    year: "2025",
    description:
      "A concept mobile experience for appointment booking, patient updates, and clinic communication.",
    descriptionAr:
      "تجربة جوال نموذجية لحجز المواعيد وتحديثات المرضى والتواصل مع العيادة.",
    challenge:
      "Patients and clinic staff often rely on calls and messages that are hard to track and easy to lose.",
    challengeAr:
      "يعتمد المرضى وموظفو العيادة غالباً على المكالمات والرسائل التي يصعب تتبعها ويسهل فقدانها.",
    solution:
      "We designed a mobile flow for booking, reminders, and status updates with a calm, accessible interface.",
    solutionAr:
      "صممنا تدفقاً للجوال للحجز والتذكيرات وتحديثات الحالة بواجهة هادئة وسهلة الوصول.",
    results: [],
    resultsAr: [],
    technologies: ["React Native", "Expo", "TypeScript", "Node.js"],
    services: ["mobile-app-development", "ui-ux-design"],
    featured: true,
    image: "/projects/healthcare-management.jpg",
  },
  {
    slug: "ecommerce-dashboard",
    title: "E-commerce Operations Hub",
    titleAr: "مركز عمليات للتجارة الإلكترونية",
    category: "E-commerce",
    categoryAr: "تجارة إلكترونية",
    kind: "concept",
    year: "2024",
    description:
      "A concept operations hub for catalog visibility, order tracking, and store performance monitoring.",
    descriptionAr:
      "مركز عمليات نموذجي لرؤية الكتالوج وتتبع الطلبات ومراقبة أداء المتجر.",
    challenge:
      "Store teams often jump between admin panels and spreadsheets to understand inventory and order status.",
    challengeAr:
      "فرق المتاجر غالباً تنتقل بين لوحات إدارة وجداول لفهم المخزون وحالة الطلبات.",
    solution:
      "We designed a unified operations view for products, orders, and simple alerts that keep daily work organized.",
    solutionAr:
      "صممنا واجهة عمليات موحدة للمنتجات والطلبات والتنبيهات البسيطة التي تنظم العمل اليومي.",
    results: [],
    resultsAr: [],
    technologies: ["Next.js", "Vue", "PostgreSQL", "Node.js"],
    services: ["ecommerce-development", "web-development", "ui-ux-design"],
    featured: true,
    image: "/projects/ecommerce-dashboard.jpg",
  },
  {
    slug: "real-estate-platform",
    title: "Corporate Property Website",
    titleAr: "موقع عقاري للشركات",
    category: "Corporate Websites",
    categoryAr: "مواقع شركات",
    kind: "concept",
    year: "2024",
    description:
      "A concept corporate website and listing experience for browsing properties with clearer search and inquiry flows.",
    descriptionAr:
      "موقع شركات وتجربة قوائم نموذجية لتصفح العقارات مع بحث أوضح ومسارات استفسار أفضل.",
    challenge:
      "Property seekers struggle when listings are hard to filter and inquiries disappear into chat threads.",
    challengeAr:
      "الباحثون عن عقارات يواجهون صعوبة عندما يصعب تصفية القوائم وتضيع الاستفسارات في المحادثات.",
    solution:
      "We designed a clean browsing experience with structured listing pages and a simple inquiry path.",
    solutionAr:
      "صممنا تجربة تصفح واضحة مع صفحات قوائم منظمة ومسار استفسار بسيط.",
    results: [],
    resultsAr: [],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    services: ["web-development", "ui-ux-design"],
    featured: false,
    image: "/projects/real-estate-platform.jpg",
  },
  {
    slug: "saas-analytics-platform",
    title: "Analytics Dashboard Concept",
    titleAr: "مفهوم لوحة تحليلات",
    category: "Dashboards",
    categoryAr: "لوحات تحكم",
    kind: "concept",
    year: "2024",
    description:
      "A concept analytics workspace for product and business metrics with customizable summary views.",
    descriptionAr:
      "مساحة تحليلات نموذجية لمؤشرات المنتج والأعمال مع ملخصات قابلة للتخصيص.",
    challenge:
      "Teams often need a clearer way to review usage and performance without jumping across disconnected reports.",
    challengeAr:
      "تحتاج الفرق غالباً طريقة أوضح لمراجعة الاستخدام والأداء دون التنقل بين تقارير منفصلة.",
    solution:
      "We designed dashboard modules for KPI cards, trend charts, and filterable metric tables.",
    solutionAr:
      "صممنا وحدات لوحة تحكم لبطاقات المؤشرات ومخططات الاتجاهات وجداول قابلة للتصفية.",
    results: [],
    resultsAr: [],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
    services: ["web-development", "crm-development", "ui-ux-design"],
    featured: false,
    image: "/projects/saas-analytics-platform.jpg",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function isRealProject(project: Project): boolean {
  return project.kind === "client" || project.kind === "product";
}

/** Real work first, then featured concepts. */
export function getFeaturedProjects(): Project[] {
  const featured = projects.filter((p) => p.featured);
  return [
    ...featured.filter(isRealProject),
    ...featured.filter((p) => !isRealProject(p)),
  ];
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  return projects.filter((p) => p.slug !== slug).slice(0, limit);
}

export function getProjectsByService(serviceSlug: string, limit = 3): Project[] {
  return projects
    .filter((p) => p.services.includes(serviceSlug))
    .slice(0, limit);
}
