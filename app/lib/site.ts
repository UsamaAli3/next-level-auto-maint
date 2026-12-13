export const siteDetails = {
  name: "Next Level Auto Maint",
  arabicName: "المرحلة التالية لصيانة السيارات",
  arabicTagline: "خدمات متكاملة لعناية فائقة",
  address: "Industrial Area 17, Sharjah, United Arab Emirates",
  shortAddress: "Industrial Area 17 · Sharjah",
  plusCode: "7FH4+77 Sharjah",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Next%20Level%20Auto%20Maint%2C%207FH4%2B77%2C%20Industrial%20Area%2017%2C%20Sharjah",
  instagramUrl: "https://www.instagram.com/nextlevel.shj/",
  instagramHandle: "@nextlevel.shj",
  phoneNumbers: [
    { display: "056 700 7073", international: "+971567007073" },
    { display: "050 308 3086", international: "+971503083086" },
  ],
  whatsappNumber: "971567007073",
} as const;

export const services = [
  {
    number: "01",
    title: "Detailing & polishing",
    description:
      "Careful interior and exterior detailing, finished with a clean, considered polish.",
    arabicTitle: "التلميع والعناية",
    arabicDescription:
      "عناية متقنة بالمقصورة والهيكل، تكتمل بتلميع نظيف ولمسة احترافية.",
    arabicTag: "العناية · التلميع",
    tag: "DETAILING · POLISHING",
    icon: "detail",
  },
  {
    number: "02",
    title: "Paint protection film",
    description:
      "PPF options to help protect your vehicle's paint from everyday road wear.",
    arabicTitle: "أفلام حماية الطلاء",
    arabicDescription:
      "خيارات أفلام حماية الطلاء للمساعدة في الحفاظ على طلاء سيارتك من آثار الاستخدام اليومي.",
    arabicTag: "حماية الطلاء · PPF",
    tag: "PPF · PAINT PROTECTION",
    icon: "protection",
  },
  {
    number: "03",
    title: "Ceramic coating",
    description:
      "A refined coating service for a smooth finish and easier ongoing care.",
    arabicTitle: "طلاء السيراميك",
    arabicDescription:
      "طبقة سيراميك تمنح سيارتك مظهراً أنيقاً وملمساً ناعماً وتسهل العناية بها.",
    arabicTag: "السيراميك · حماية",
    tag: "CERAMIC · FINISH",
    icon: "coating",
  },
  {
    number: "04",
    title: "Window tinting",
    description:
      "Professional tinting options selected to suit your vehicle and preferences.",
    arabicTitle: "تظليل النوافذ",
    arabicDescription:
      "خيارات تظليل احترافية تناسب سيارتك وتفضيلاتك.",
    arabicTag: "التظليل · الراحة",
    tag: "TINTING · COMFORT",
    icon: "tint",
  },
  {
    number: "05",
    title: "Body kits",
    description:
      "Give your vehicle a distinctive look with body kit options and fitment.",
    arabicTitle: "أطقم الهيكل",
    arabicDescription:
      "أضف لمسة مميزة إلى سيارتك مع خيارات أطقم الهيكل والتركيب الاحترافي.",
    arabicTag: "أطقم الهيكل · تصميم",
    tag: "BODY KITS · STYLE",
    icon: "body",
  },
  {
    number: "06",
    title: "Accessories",
    description:
      "Thoughtful upgrades and accessories to make your vehicle your own.",
    arabicTitle: "الإكسسوارات",
    arabicDescription:
      "إضافات وإكسسوارات مختارة تمنح سيارتك طابعك الخاص.",
    arabicTag: "إكسسوارات · إضافات",
    tag: "ACCESSORIES · UPGRADES",
    icon: "accessories",
  },
] as const;

export function getWhatsAppUrl(message = "Hello, I would like to enquire about your services.") {
  return `https://wa.me/${siteDetails.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
