import type { ServiceFaq } from "@/data/services";

/** All prices on /pricing live here. Amounts are in Egyptian pounds. */

export interface PricingPackage {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  /** "Starts from" prices show a prefix. */
  from: boolean;
  forWho: string;
  forWhoAr: string;
  included: string[];
  includedAr: string[];
  notIncluded: string[];
  notIncludedAr: string[];
  freeEdits: string;
  freeEditsAr: string;
  duration: string;
  durationAr: string;
  highlighted: boolean;
  /** Real work this package is like, linked to its portfolio page. */
  examples: { slug: string; name: string; nameAr: string }[];
}

export interface MaintenanceTier {
  id: string;
  price: number;
  appliesTo: string;
  appliesToAr: string;
  included: string[];
  includedAr: string[];
}

export const pricingPackages: PricingPackage[] = [
  {
    id: "start",
    name: "Start",
    nameAr: "بداية",
    price: 7500,
    from: false,
    forWho: "A business starting online.",
    forWhoAr: "بيزنس بيبدأ أونلاين.",
    included: [
      "Business website or a store with up to 30 products",
      "Orders arrive on WhatsApp",
      ".com domain for the first year, plus hosting",
      "Built for mobile",
    ],
    includedAr: [
      "موقع تعريفي أو متجر لحد 30 منتج",
      "الطلب بيوصلك على واتساب",
      "دومين .com أول سنة واستضافة",
      "مظبوط على الموبايل",
    ],
    notIncluded: ["Admin dashboard", "Online payment"],
    notIncludedAr: ["لوحة تحكم", "دفع أونلاين"],
    freeEdits: "14 days after delivery",
    freeEditsAr: "14 يوم بعد التسليم",
    duration: "About a week",
    durationAr: "حوالي أسبوع",
    highlighted: false,
    examples: [],
  },
  {
    id: "store",
    name: "Store that sells",
    nameAr: "متجر يبيع",
    price: 14000,
    from: false,
    forWho: "Lots of orders that need organizing.",
    forWhoAr: "أوردرات كتير محتاجة تنظيم.",
    included: [
      "Store with up to 200 products",
      "Cart, cash on delivery and shipping zones",
      "Dashboard for products and orders",
      "Domain for the first year, plus hosting",
    ],
    includedAr: [
      "متجر لحد 200 منتج",
      "سلة ودفع عند الاستلام ومناطق شحن",
      "لوحة تحكم للمنتجات والأوردرات",
      "دومين أول سنة واستضافة",
    ],
    notIncluded: ["Online payment is an add-on, and gateway fees are paid by the client"],
    notIncludedAr: ["الدفع الأونلاين إضافة، ورسوم البوابة على العميل"],
    freeEdits: "One month after delivery",
    freeEditsAr: "شهر بعد التسليم",
    duration: "2 to 3 weeks",
    durationAr: "أسبوعين لـ 3",
    highlighted: true,
    examples: [{ slug: "knot-by-passant", name: "Knot by Passant", nameAr: "Knot by Passant" }],
  },
  {
    id: "system",
    name: "A system for your work",
    nameAr: "نظام لشغلك",
    price: 35000,
    from: true,
    forWho: "Work that has outgrown Excel.",
    forWhoAr: "شغل كبر على الإكسيل.",
    included: [
      "CRM, an orders and stock system, or a clinic system",
      "Team permissions and reports",
      "Team training",
      "Built around the way you work",
      "Domain for the first year, plus hosting",
    ],
    includedAr: [
      "CRM أو نظام أوردرات ومخزون أو عيادة",
      "صلاحيات للفريق وتقارير",
      "تدريب للفريق",
      "مبني على طريقة شغلك",
      "دومين أول سنة واستضافة",
    ],
    notIncluded: ["Mobile app"],
    notIncludedAr: ["تطبيق موبايل"],
    freeEdits: "One month after delivery",
    freeEditsAr: "شهر بعد التسليم",
    duration: "Depends on scope, after a discovery session",
    durationAr: "حسب النطاق، بعد جلسة فهم",
    highlighted: false,
    examples: [
      { slug: "eyadix", name: "Eyadix", nameAr: "Eyadix" },
      { slug: "nazzamha", name: "Nazzamha", nameAr: "نظّمها" },
    ],
  },
];

export const maintenanceTiers: MaintenanceTier[] = [
  {
    id: "maintenance-start",
    price: 600,
    appliesTo: "With the Start package",
    appliesToAr: "مع باقة بداية",
    included: [
      "Domain and hosting renewal handled by us",
      "Up to 5 edits a month: products, prices, text, images",
      "Monthly backup",
      "Reply within one working day",
    ],
    includedAr: [
      "تجديد الدومين والاستضافة علينا",
      "لحد 5 تعديلات في الشهر: منتجات، أسعار، نصوص، صور",
      "نسخة احتياطية كل شهر",
      "رد في خلال يوم شغل",
    ],
  },
  {
    id: "maintenance-store",
    price: 1200,
    appliesTo: "With the Store that sells package",
    appliesToAr: "مع باقة متجر يبيع",
    included: [
      "Everything above, with up to 15 edits a month",
      "Dashboard server cost included",
      "Short end-of-month report: orders, visits, issues fixed",
      "Priority on bigger changes",
    ],
    includedAr: [
      "كل اللي فوق، ولحد 15 تعديل في الشهر",
      "تكلفة سيرفر لوحة التحكم جوه الباقة",
      "تقرير بسيط آخر الشهر: أوردرات، زيارات، مشاكل اتحلت",
      "أولوية في أي تعديل كبير",
    ],
  },
];

/** Systems vary in size, users and servers, so their monthly plan is quoted. */
export const systemMaintenance = {
  en: "Maintenance for a system is quoted on its size, users and servers.",
  ar: "صيانة الأنظمة بعرض سعر حسب حجم النظام وعدد المستخدمين والسيرفرات.",
};

export const maintenanceNotIncluded = {
  en: "New pages or features, a redesign, and ads are quoted separately. Unused edits don't roll over to the next month.",
  ar: "الصفحات أو المميزات الجديدة، والتصميم من الأول، والإعلانات بعرض سعر منفصل. التعديلات اللي ما اتستخدمتش ما بتترحّلش للشهر اللي بعده.",
};

export const pricingFaqs: ServiceFaq[] = [
  {
    question: "How long does it take?",
    questionAr: "المشروع بياخد قد إيه؟",
    answer:
      "The Start package takes about a week, Store that sells takes 2 to 3 weeks, and a system depends on its scope, which we agree after a discovery session.",
    answerAr:
      "باقة بداية حوالي أسبوع، ومتجر يبيع من أسبوعين لـ 3، والنظام حسب النطاق اللي بنتفق عليه بعد جلسة فهم.",
  },
  {
    question: "How do I pay for the project?",
    questionAr: "بدفع المشروع إزاي؟",
    answer: "A 30% deposit to start, and the rest when you receive the project.",
    answerAr: "30% مقدم عشان نبدأ، والباقي بعد الاستلام.",
  },
  {
    question: "What if I want changes after delivery?",
    questionAr: "لو عايز تعديلات بعد التسليم؟",
    answer:
      "Edits are free for 14 days after delivery on Start and for a month on the other packages. After that, the monthly «Barq with you» plan covers regular edits.",
    answerAr:
      "التعديلات مجانية 14 يوم بعد التسليم في باقة بداية، وشهر في الباقات التانية. بعد كده باقة «برق معاك» الشهرية بتغطي التعديلات المعتادة.",
  },
  {
    question: "Who owns the domain and the site?",
    questionAr: "الدومين والموقع ملك مين؟",
    answer:
      "You do. The site and the domain stay yours, even if you cancel the monthly plan.",
    answerAr: "ملكك انت. الموقع والدومين بيفضلوا ملكك، حتى لو لغيت الباقة الشهرية.",
  },
  {
    question: "Who renews the domain after the first year?",
    questionAr: "مين بيجدد الدومين بعد أول سنة؟",
    answer:
      "The first year is included in every package, and the domain is registered in your name. After that, renewal is included in «Barq with you». Without the plan, you renew it yourself, usually 600 to 1,200 EGP a year.",
    answerAr:
      "أول سنة جوه سعر الباقة، والدومين بيتسجّل باسمك. بعد كده التجديد جوه باقة «برق معاك». ولو مش مشترك فيها، بتجدده بنفسك، وده غالبًا من 600 لـ 1,200 ج في السنة.",
  },
  {
    question: "What happens after delivery?",
    questionAr: "إيه اللي بيحصل بعد التسليم؟",
    answer:
      "With «Barq with you» we renew the domain and hosting, make your monthly edits, keep a monthly backup and reply within one working day.",
    answerAr:
      "مع «برق معاك» بنجدد الدومين والاستضافة، ونعمل تعديلاتك الشهرية، وناخد نسخة احتياطية كل شهر، ونرد في خلال يوم شغل.",
  },
  {
    question: "How is the monthly plan paid?",
    questionAr: "الباقة الشهرية بتتدفع إزاي؟",
    answer:
      "At the start of each month, or yearly with two months free. You can cancel with a message 15 days ahead.",
    answerAr: "أول كل شهر، أو سنوي وتاخد شهرين ببلاش. والإلغاء برسالة قبلها بـ 15 يوم.",
  },
];

export function formatEgp(amount: number, isAr: boolean): string {
  return `${amount.toLocaleString("en-US")} ${isAr ? "ج" : "EGP"}`;
}
