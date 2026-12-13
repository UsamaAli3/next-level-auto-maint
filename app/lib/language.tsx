"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "en" | "ar";

const translations = {
  en: {
    nav: {
      home: "HOME",
      navLabel: "Main navigation",
      brandHome: "Next Level Auto Maint home",
      about: "ABOUT US",
      services: "SERVICES",
      contact: "CONTACT",
      call: "CALL OUR TEAM",
      open: "Open navigation",
      close: "Close navigation",
      switchLanguage: "Switch language to Arabic",
      languageButton: "العربية",
    },
    footer: {
      tagline: <>A higher standard of care<br />for every road ahead.</>,
      about: "ABOUT US",
      services: "SERVICES",
      contact: "CONTACT US",
      whatsapp: "WHATSAPP US",
      location: "SHARJAH · UNITED ARAB EMIRATES",
      getInTouch: "GET IN TOUCH",
    },
    whatsapp: {
      label: "Chat with Next Level Auto Maint on WhatsApp",
      title: "Chat on WhatsApp",
      subtitle: "Quick replies from our team",
    },
    home: {
      trustLabel: "Next Level Auto Maint",
      followers: "3.2K followers",
      followWork: "FOLLOW OUR WORK",
      detailCare: "Detail-led care",
      madeDrive: "MADE FOR YOUR DRIVE",
      location: "Sharjah, UAE",
      industrial: "INDUSTRIAL AREA 17",
      directions: "FIND THE WORKSHOP",
      imageCaption: "INSIDE NEXT LEVEL · SHARJAH",
      approach: "OUR APPROACH",
      craftTitle: <>Care that goes<br /><em>the extra mile.</em></>,
      craftDescription:
        "We believe the best upgrades are the ones that feel like they belong. Tell us what you have in mind, and our team will help you find the right finish for your vehicle.",
      meetUs: "GET TO KNOW US",
      aboutEyebrow: "NEXT LEVEL, SHARJAH",
      aboutTitle: <>A little more<br /><em>about us.</em></>,
      aboutDescription:
        "An automotive service and detailing destination in Industrial Area 17. Follow the work, meet the team, or come by and talk through your next project.",
      ourStory: "OUR STORY",
      followAlong: "FOLLOW ALONG",
      followersPosts: "3.2K FOLLOWERS · 326 POSTS",
      visitEyebrow: "COME SEE US",
      visitTitle: <>Your next stop<br />starts here.</>,
      address: <>Industrial Area 17<br />Sharjah, United Arab Emirates</>,
      directionsButton: "GET DIRECTIONS",
      contactTeam: "CONTACT THE TEAM",
      getInTouch: "Get in touch",
    },
    video: {
      label: "Next Level Auto Maint, Sharjah",
      location: "SHARJAH, UNITED ARAB EMIRATES",
      topline: "INDUSTRIAL AREA 17 · HERE FOR YOUR DRIVE",
      eyebrow: "CARE THAT MOVES WITH YOU",
      titleFirst: "Go further.",
      titleSecond: "Feel the difference.",
      description: <>Thoughtful maintenance. Detail-led care.<br />A team that knows what your car means to you.</>,
      book: "BOOK YOUR VISIT",
      explore: "EXPLORE OUR SERVICES",
      follow: "FOLLOW THE LATEST",
      viewServices: "VIEW SERVICES",
      error: "This experience could not be loaded. Please refresh to try again.",
      midpointEyebrow: "CARE FOR EVERY DETAIL",
      midpointTitle: "From first clean to lasting protection.",
      midpointDescription:
        "Explore detailing, paint protection, ceramic coating, and tinting—all from our Sharjah workshop.",
      endingEyebrow: "NEXT LEVEL · SHARJAH",
      endingTitle: "Your car, ready for what's next.",
      endingDescription:
        "Tell us what you have in mind. Our team will help find the right finish for every drive.",
    },
    about: {
      heroEyebrow: "ABOUT NEXT LEVEL",
      heroTitleFirst: "Made for people",
      heroTitleSecond: "who love the drive.",
      heroDescription:
        "An automotive service and detailing destination in Sharjah, bringing thoughtful care and personal touches to every vehicle.",
      location: "INDUSTRIAL AREA 17 · SHARJAH",
      heroMeta: "01 — OUR STORY",
      introEyebrow: "WHO WE ARE",
      introTitle: <>More than a finish.<br /><em>A feeling.</em></>,
      introFirst:
        "Next Level Auto Maint is an automotive service and detailing destination in Industrial Area 17, Sharjah. We bring together detailing and polishing, paint protection, tinting, and vehicle upgrades under one roof.",
      introSecond:
        "Our aim is simple: listen to what you want for your vehicle, talk you through the options, and give the details the attention they deserve.",
      talk: "TALK TO OUR TEAM",
      imageCaption: "A CLOSER LOOK · NEXT LEVEL, SHARJAH",
      noteEyebrow: "A PLACE FOR YOUR NEXT IDEA",
      noteTitle: <>Bring us<br />your vision.</>,
      noteDescription:
        "Whether it is a fresh polish, added protection, or a more personal look, we are here to help you explore what is right for your car.",
      letsTalk: "LET'S TALK",
      principlesEyebrow: "THE NEXT LEVEL APPROACH",
      principlesTitle: <>Good care<br />is personal.</>,
      principles: [
        {
          number: "01",
          title: "Detail is the difference",
          text: "From the first conversation to the final finish, we believe the small details matter.",
        },
        {
          number: "02",
          title: "Your vision, understood",
          text: "Every vehicle and every owner is different. We take time to understand what you want.",
        },
        {
          number: "03",
          title: "One place, more possibilities",
          text: "Explore detailing, paint protection, tinting, and upgrades with one local team.",
        },
      ],
      servicesEyebrow: "WHAT YOU CAN EXPLORE",
      servicesTitle: <>All about<br /><em>your next move.</em></>,
      allServices: "ALL SERVICES",
      socialEyebrow: "FOLLOW ALONG",
      socialTitle: <>See what&apos;s<br /><em>happening at Next Level.</em></>,
      ctaEyebrow: "YOUR CAR. YOUR NEXT LEVEL.",
      ctaTitle: <>Let&apos;s make it<br /><em>feel like yours.</em></>,
      contact: "CONTACT THE TEAM",
    },
    services: {
      heroEyebrow: "NEXT LEVEL SERVICES",
      heroTitleFirst: "Care for",
      heroTitleSecond: "every drive.",
      heroDescription:
        "Thoughtful detailing, protection, and upgrades—chosen around your car and the way you drive it.",
      explore: "EXPLORE SERVICES",
      location: "02 — OUR SERVICES",
      listEyebrow: "WHAT WE DO",
      listTitle: <>Make it yours.<br /><em>Make it Next Level.</em></>,
      listDescription:
        "From a flawless polish to confident protection and personal upgrades, find the right finishing touch for your car.",
      enquire: "Enquire about",
      haveIdea: "Have something specific in mind?",
      tellUs: "TELL US ABOUT IT",
      ctaEyebrow: "YOUR CAR. YOUR NEXT LEVEL.",
      ctaTitle: <>Let&apos;s find<br /><em>your next move.</em></>,
      talk: "TALK TO OUR TEAM",
    },
    contact: {
      heroEyebrow: "START A CONVERSATION",
      heroTitleFirst: "Let's talk",
      heroTitleSecond: "about your car.",
      heroDescription:
        "Tell us what you have in mind. We'll help you find the right next step.",
      location: "INDUSTRIAL AREA 17 · SHARJAH",
      heroMeta: "03 — CONTACT",
      formEyebrow: "SEND AN ENQUIRY",
      formTitle: <>What can we<br /><em>help with?</em></>,
      formIntro: "Share a few details and our team will get back to you.",
      detailsEyebrow: "FIND YOUR WAY TO US",
      detailsTitle: <>Good things<br />start here.</>,
      visitWorkshop: "VISIT THE WORKSHOP",
      area: "Industrial Area 17",
      city: "Sharjah, United Arab Emirates",
      callTeam: "CALL THE TEAM",
      followWork: "FOLLOW OUR WORK",
      whatsapp: "MESSAGE US ON WHATSAPP",
      quickQuestion: "Prefer a quick conversation?",
      call: "CALL",
    },
    form: {
      name: "YOUR NAME *",
      email: "EMAIL ADDRESS *",
      phone: "PHONE NUMBER",
      service: "SERVICE YOU'RE INTERESTED IN",
      choose: "Choose a service",
      serviceOptions: [
        "Detailing & polishing",
        "Paint protection film (PPF)",
        "Ceramic coating",
        "Window tinting",
        "Body kits",
        "Accessories",
        "Other enquiry",
      ],
      message: "HOW CAN WE HELP? *",
      sending: "SENDING...",
      submit: "SEND ENQUIRY",
      privacy: "Your details are only used to respond to your enquiry.",
      success: "Thank you. Your message has been sent to our team.",
      error: "We couldn't send your message. Please call or WhatsApp us.",
      invalidDetails: "Please check your details and enter a message between 10 and 2,000 characters.",
      unavailable: "Email enquiries are temporarily unavailable. Please call or WhatsApp us.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      navLabel: "القائمة الرئيسية",
      brandHome: "العودة إلى الصفحة الرئيسية · نكست ليفل لصيانة السيارات",
      about: "من نحن",
      services: "خدماتنا",
      contact: "اتصل بنا",
      call: "اتصل بفريقنا",
      open: "فتح قائمة التنقل",
      close: "إغلاق قائمة التنقل",
      switchLanguage: "Switch language to English",
      languageButton: "English",
    },
    footer: {
      tagline: <>عناية بمعايير أعلى<br />لكل طريق تسلكه.</>,
      about: "من نحن",
      services: "خدماتنا",
      contact: "اتصل بنا",
      whatsapp: "راسلنا عبر واتساب",
      location: "الشارقة · الإمارات العربية المتحدة",
      getInTouch: "تواصل معنا",
    },
    whatsapp: {
      label: "تواصل مع نكست ليفل لصيانة السيارات عبر واتساب",
      title: "راسلنا عبر واتساب",
      subtitle: "فريقنا يرد عليك بسرعة",
    },
    home: {
      trustLabel: "نكست ليفل لصيانة السيارات",
      followers: "٣٫٢ ألف متابع",
      followWork: "تابعوا أعمالنا",
      detailCare: "عناية تهتم بالتفاصيل",
      madeDrive: "مصممة لرحلتك",
      location: "الشارقة، الإمارات",
      industrial: "المنطقة الصناعية ١٧",
      directions: "موقع الورشة",
      imageCaption: "داخل نكست ليفل · الشارقة",
      approach: "أسلوبنا في العناية",
      craftTitle: <>عناية تتجاوز<br /><em>كل التوقعات.</em></>,
      craftDescription:
        "نؤمن أن أفضل الإضافات هي التي تبدو وكأنها صُممت لسيارتك. أخبرنا بما تفكر فيه، وسيساعدك فريقنا في اختيار اللمسة المناسبة لسيارتك.",
      meetUs: "تعرّفوا علينا",
      aboutEyebrow: "نكست ليفل · الشارقة",
      aboutTitle: <>اكتشفوا المزيد<br /><em>عنّا.</em></>,
      aboutDescription:
        "وجهة لخدمات السيارات والعناية بها في المنطقة الصناعية ١٧. تابعوا أعمالنا، تعرّفوا على فريقنا، أو زورونا لمناقشة مشروعكم القادم.",
      ourStory: "قصتنا",
      followAlong: "تابعونا",
      followersPosts: "٣٫٢ ألف متابع · ٣٢٦ منشوراً",
      visitEyebrow: "زورونا",
      visitTitle: <>محطتكم القادمة<br />تبدأ من هنا.</>,
      address: <>المنطقة الصناعية ١٧<br />الشارقة، الإمارات العربية المتحدة</>,
      directionsButton: "احصل على الاتجاهات",
      contactTeam: "تواصل مع الفريق",
      getInTouch: "تواصل معنا",
    },
    video: {
      label: "نكست ليفل لصيانة السيارات، الشارقة",
      location: "الشارقة، الإمارات العربية المتحدة",
      topline: "المنطقة الصناعية ١٧ · خبراء العناية بسيارتك",
      eyebrow: "عناية تواكب أسلوبك",
      titleFirst: "انطلق أبعد.",
      titleSecond: "واختبر الفرق.",
      description: <>صيانة مدروسة. عناية تهتم بأدق التفاصيل.<br />وفريق يقدّر سيارتك كما تقدّرها.</>,
      book: "احجز موعدك",
      explore: "اكتشف خدماتنا",
      follow: "تابعوا جديدنا",
      viewServices: "استكشف الخدمات",
      error: "تعذّر تحميل هذه التجربة. يرجى تحديث الصفحة والمحاولة مجدداً.",
      midpointEyebrow: "عناية بكل تفصيل",
      midpointTitle: "من تلميع متقن إلى حماية تدوم.",
      midpointDescription:
        "اكتشفوا العناية والتلميع، وحماية الطلاء، وطلاء السيراميك، وتظليل النوافذ في ورشتنا بالشارقة.",
      endingEyebrow: "نكست ليفل · الشارقة",
      endingTitle: "سيارتك مستعدة لخطوتها القادمة.",
      endingDescription:
        "أخبرونا بما تطمحون إليه، وسيساعدكم فريقنا في اختيار اللمسة المناسبة لكل مشوار.",
    },
    about: {
      heroEyebrow: "عن نكست ليفل",
      heroTitleFirst: "لمن يحبون",
      heroTitleSecond: "متعة القيادة.",
      heroDescription:
        "وجهة لخدمات السيارات والعناية بها في الشارقة، نقدم عناية مدروسة ولمسات شخصية لكل سيارة.",
      location: "المنطقة الصناعية ١٧ · الشارقة",
      heroMeta: "٠١ — قصتنا",
      introEyebrow: "من نحن",
      introTitle: <>أكثر من مجرد مظهر.<br /><em>إنها تجربة.</em></>,
      introFirst:
        "نكست ليفل لصيانة السيارات وجهة لخدمات السيارات والعناية بها في المنطقة الصناعية ١٧، الشارقة. نجمع بين التلميع والعناية، وحماية الطلاء، وتظليل النوافذ، وإضافات السيارات في مكان واحد.",
      introSecond:
        "هدفنا بسيط: نستمع إلى ما تطمح إليه لسيارتك، ونوضح لك الخيارات، ونهتم بكل تفصيل تستحقه.",
      talk: "تحدث مع فريقنا",
      imageCaption: "عن قرب · نكست ليفل، الشارقة",
      noteEyebrow: "مساحة لفكرتك القادمة",
      noteTitle: <>شاركنا<br />رؤيتك.</>,
      noteDescription:
        "سواء كنتم تبحثون عن تلميع جديد، أو حماية إضافية، أو مظهر يعكس شخصيتكم، نحن هنا لمساعدتكم في اختيار الأنسب لسيارتكم.",
      letsTalk: "لنتحدث",
      principlesEyebrow: "نهج نكست ليفل",
      principlesTitle: <>العناية الحقيقية<br />شخصية.</>,
      principles: [
        {
          number: "٠١",
          title: "التفاصيل تصنع الفرق",
          text: "من أول حديث إلى اللمسة الأخيرة، نؤمن أن التفاصيل الصغيرة تصنع فرقاً كبيراً.",
        },
        {
          number: "٠٢",
          title: "نفهم رؤيتك",
          text: "لكل سيارة ومالكها طابع مختلف. نخصص الوقت لفهم ما تبحث عنه.",
        },
        {
          number: "٠٣",
          title: "مكان واحد، خيارات أكثر",
          text: "اكتشفوا خدمات العناية والحماية والتظليل والإضافات مع فريق محلي واحد.",
        },
      ],
      servicesEyebrow: "اكتشفوا خدماتنا",
      servicesTitle: <>كل ما تحتاجه<br /><em>لخطوتك القادمة.</em></>,
      allServices: "جميع الخدمات",
      socialEyebrow: "تابعونا",
      socialTitle: <>اكتشفوا جديدنا<br /><em>في نكست ليفل.</em></>,
      ctaEyebrow: "سيارتك. مستواك القادم.",
      ctaTitle: <>لنجعلها<br /><em>تعكس ذوقك.</em></>,
      contact: "تواصل مع الفريق",
    },
    services: {
      heroEyebrow: "خدمات نكست ليفل",
      heroTitleFirst: "عناية لكل",
      heroTitleSecond: "مشوار.",
      heroDescription:
        "عناية دقيقة، وحماية متقدمة، وإضافات مختارة لسيارتك وأسلوب قيادتك.",
      explore: "اكتشف الخدمات",
      location: "٠٢ — خدماتنا",
      listEyebrow: "ماذا نقدم",
      listTitle: <>اختر ما يناسبك.<br /><em>ارتقِ بسيارتك.</em></>,
      listDescription:
        "من التلميع المتقن إلى الحماية والإضافات المميزة، اختر اللمسة المناسبة لسيارتك.",
      enquire: "استفسر عن",
      haveIdea: "هل لديك طلب محدد؟",
      tellUs: "أخبرنا عنه",
      ctaEyebrow: "سيارتك. مستواك القادم.",
      ctaTitle: <>لنتعرف إلى<br /><em>خطوتك القادمة.</em></>,
      talk: "تحدث مع فريقنا",
    },
    contact: {
      heroEyebrow: "لنبدأ الحديث",
      heroTitleFirst: "لنتحدث",
      heroTitleSecond: "عن سيارتك.",
      heroDescription:
        "أخبرنا بما تفكر فيه، وسنساعدك في اختيار الخطوة المناسبة.",
      location: "المنطقة الصناعية ١٧ · الشارقة",
      heroMeta: "٠٣ — التواصل",
      formEyebrow: "أرسل استفسارك",
      formTitle: <>كيف يمكننا<br /><em>مساعدتك؟</em></>,
      formIntro: "أرسل بعض التفاصيل وسيتواصل معك فريقنا.",
      detailsEyebrow: "كيف تصل إلينا",
      detailsTitle: <>بدايتك<br />من هنا.</>,
      visitWorkshop: "زوروا الورشة",
      area: "المنطقة الصناعية ١٧",
      city: "الشارقة، الإمارات العربية المتحدة",
      callTeam: "اتصل بفريقنا",
      followWork: "تابعوا أعمالنا",
      whatsapp: "راسلنا عبر واتساب",
      quickQuestion: "تفضل محادثة سريعة؟",
      call: "اتصل",
    },
    form: {
      name: "الاسم الكامل *",
      email: "البريد الإلكتروني *",
      phone: "رقم الهاتف",
      service: "الخدمة التي تهتم بها",
      choose: "اختر خدمة",
      serviceOptions: [
        "التلميع والعناية",
        "أفلام حماية الطلاء (PPF)",
        "طلاء السيراميك",
        "تظليل النوافذ",
        "أطقم الهيكل",
        "الإكسسوارات",
        "استفسار آخر",
      ],
      message: "كيف يمكننا مساعدتك؟ *",
      sending: "جارٍ الإرسال...",
      submit: "أرسل الاستفسار",
      privacy: "نستخدم بياناتك للرد على استفسارك فقط.",
      success: "شكراً لك. تم إرسال رسالتك إلى فريقنا.",
      error: "تعذّر إرسال رسالتك. يرجى الاتصال بنا أو مراسلتنا عبر واتساب.",
      invalidDetails: "يرجى مراجعة بياناتك وكتابة رسالة يتراوح طولها بين ١٠ و٢٠٠٠ حرف.",
      unavailable: "خدمة الاستفسارات عبر البريد الإلكتروني غير متاحة مؤقتاً. يرجى الاتصال بنا أو مراسلتنا عبر واتساب.",
    },
  },
} as const;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

let currentLanguage: Language = "en";

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("next-level-language-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("next-level-language-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const savedLanguage = window.localStorage.getItem("next-level-language");
    if (savedLanguage === "en" || savedLanguage === "ar") {
      currentLanguage = savedLanguage;
    }
  } catch {
    // Keep the in-memory language if storage is unavailable.
  }
  return currentLanguage;
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    currentLanguage = nextLanguage;
    try {
      window.localStorage.setItem("next-level-language", nextLanguage);
    } catch {
      // Language switching still works for the current page.
    }
    window.dispatchEvent(new Event("next-level-language-change"));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return { ...context, copy: translations[context.language] };
}
