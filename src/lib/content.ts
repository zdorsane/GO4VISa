/**
 * All site copy lives here, in English, French and Arabic, so it can be edited in one
 * place.
 *
 * Text comes from the brief and the Go4Visa brand book. Anything the brand
 * hasn't supplied yet is a visible placeholder in [square brackets] and is
 * marked `// TODO(content)` — nothing has been invented.
 */
import type { Locale } from "./i18n";
import { SITE_URL } from "./seo";

/** Language-independent details. */
export const site = {
  name: "Go4Visa",
  // official address of the site (see SITE_URL in seo.ts)
  url: SITE_URL,
  domain: "go4visa.net",
  email: "go4visa.consultation@gmail.com",
  // address shown to visitors in the footer and the contact section
  contactEmail: "contact@go4visa.net",
  // legal identity shown in the footer and the legal pages
  owner: "Mahdi Sedira",
  // Contact channels below are hidden on the site until they are filled in.
  phone: "", // TODO(content): display format, e.g. "+213 XX XX XX XX"
  phoneHref: "", // TODO(content): e.g. "tel:+213XXXXXXXXX"
  // WhatsApp number in international format (digits only, no "+").
  whatsapp: "213672106714",
  whatsappDisplay: "+213 672 10 67 14",
  tagline: "Dream · Study · Go Further", // brand tagline, kept in English
  // TODO(content): real profile URLs — an icon is only shown once its URL is set
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/go4visa_consultancy/", handle: "@go4visa_consultancy" },
    { name: "Facebook", href: "", handle: "" },
    { name: "LinkedIn", href: "", handle: "" },
  ],
};

/**
 * WhatsApp click-to-chat link, or "" when no valid phone number is configured
 * (anything that isn't 8–15 digits, such as an email address, is ignored).
 */
export function whatsappHref(): string {
  const digits = site.whatsapp.replace(/[\s+().-]/g, "");
  return /^\d{8,15}$/.test(digits) ? `https://wa.me/${digits}` : "";
}

export type FaqItem = {
  q: string;
  /** Answer (for the process question: the sentence before the steps). */
  a: string;
  cat: "opportunities" | "services" | "process";
  icon: string;
  steps?: string[];
  outro?: string;
};

/** Full plain-text answer, e.g. for structured data. */
export function faqAnswerText(f: FaqItem): string {
  return [f.a, f.steps?.join(" → "), f.outro].filter(Boolean).join(" ");
}

/** One of the two ways a service helps: what the student brings → the help → the result. */
export type ServiceMode = { label: string; from: string; to: string };

export type Service = {
  id: string;
  icon: string;
  title: string;
  text: string;
  /** Description of the first way of helping (writing assistance unless `modes` says otherwise). */
  writing: string;
  /** Description of the second way of helping (expert review unless `modes` says otherwise). */
  review: string;
  note?: string;
  /** Own labels for services where "writing assistance / expert review" does not apply. */
  modes?: { writing: ServiceMode; review: ServiceMode };
};

const en = {
  meta: {
    title: "Go4Visa — More Than a Visa, A World of Opportunities",
    description: "Go4Visa guides students in preparing applications for international opportunities.",
    ogLocale: "en_US",
  },
  ui: {
    getStarted: "Start your journey",
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLabel: "Go4Visa — home",
    mainNav: "Main",
    language: "Language",
    themeDark: "Switch to dark mode",
    themeLight: "Switch to light mode",
  },
  nav: {
    home: "Home",
    sectionsLabel: "On the home page",
    pages: [
      { label: "Global opportunities", path: "/scholarships" },
      { label: "USA Summer Experience", path: "/usa-summer-experience", flag: "us" },
      { label: "How it works", path: "/how-it-works" },
      { label: "FAQ", path: "/faq" },
    ],
    sections: [
      { label: "About", path: "#about" },
      { label: "Services", path: "#services" },
      { label: "Student feedback", path: "#feedback" },
      { label: "Community", path: "#experiences" },
      { label: "Founder", path: "#founder" },
      { label: "Contact", path: "#contact" },
    ],
  },
  hero: {
    eyebrow: "More than a visa",
    titleA: "More Than a Visa,",
    titleB: "A World of Opportunities",
    subline:
      "Get your chance to explore the world and embark on life-changing experiences through international educational opportunities. We guide students and young people every step of the way.",
    primaryCta: "Find your scholarship opportunity",
    secondaryCta: "See our services",
    scroll: "Scroll to explore",
    symbolAlt: "Go4Visa symbol",
    photoAlt: "A Go4Visa student during an international experience",
  },
  about: {
    eyebrow: "About Go4Visa",
    title: "Opening doors to global education",
    lead: "We help students discover scholarships, strengthen their applications and prepare for every step — from documents and admission to the visa.",
    body: "Our guidance is personal. Universities, scholarship committees and embassies make the final decisions; we help you present your strongest application at each stage.",
    independence:
      "Go4Visa is an independent educational consultancy. We are not a visa sponsor, an employer, a university or a government office, and we are not an official representative of any of them. Acceptance, placement and visas are decided only by the organisations and embassies concerned. We never apply, sign or attend an interview in a student's place.",
    pillars: [
      "Personalised guidance",
      "Scholarship discovery",
      "Application preparation",
      "Admission & visa support",
    ],
    cta: "See our services",
    logoAlt: "Go4Visa logo: a round G with a graduation cap and an airplane on a golden path",
    symbolTitle: "Every part of the symbol tells the story",
    symbol: [
      { icon: "cap", title: "Graduation Cap", text: "Represents education, scholarships and academic growth." },
      { icon: "plane", title: "Airplane", text: "Symbolises travel, international mobility and new horizons." },
      { icon: "path", title: "Orbit / Path", text: "Shows the journey, progress and endless opportunities." },
      { icon: "g", title: "The Letter G", text: "Stands for Go: movement, ambition and the global vision." },
      { icon: "globe", title: "The Globe", text: "The round G is the world: diversity and global access." },
    ],
  },
  founder: {
    eyebrow: "Meet the founder",
    name: "Mahdi Sedira",
    role: "Founder of Go4Visa",
    lead: "A future doctor, passionate traveller, and the founder of Go4Visa.",
    body: "After discovering firsthand how life-changing global opportunities can be, I created Go4Visa to help other students discover them too. Having traveled to over 15 countries, I want to make it easier for students to explore the world, unlock new possibilities, and create their own journeys.",
    quote: "Your next opportunity could be the beginning of something extraordinary.",
    photoAlt: "Portrait of Mahdi Sedira, founder of Go4Visa",
    badges: {
      countries: { value: "15+", label: "countries explored" },
      doctor: "Future doctor",
      traveler: "Passionate traveller",
    },
  },
  services: {
    eyebrow: "What we offer",
    title: "Our services",
    lead: "Personalised support to help you present your strongest application and pursue the opportunities that match your profile.",
    pick: "Select a service",
    modesLabel: "Two ways we can help",
    modes: {
      writing: {
        label: "Writing assistance",
        text: "We help you write the best version of your document.",
        from: "Your ideas & experience",
        to: "A polished, ready-to-submit document",
      },
      review: {
        label: "Expert review",
        text: "We review your existing document and give you professional feedback.",
        from: "Your existing document",
        to: "Clear, detailed feedback to improve it",
      },
    },
    items: [
      {
        id: "essays",
        icon: "pen",
        title: "Essays: Writing & Review",
        text: "We help you develop a compelling essay tailored to your academic background, personal experiences, strengths, and the specific opportunity you are applying for.",
        writing: "Personalised help to develop and refine your essay in your own voice.",
        review: "Detailed feedback to improve clarity, structure, relevance and overall quality.",
      },
      {
        id: "cv",
        icon: "id",
        title: "Professional CV Preparation & Review",
        text: "We help you create or improve a professional CV that highlights your education, skills, achievements, projects, and experiences in a way that aligns with your target opportunity.",
        writing: "We build a clear, well-structured CV with you.",
        review: "We review your current CV and recommend improvements.",
      },
      {
        id: "motivation-letter",
        icon: "mail",
        title: "Motivation Letters",
        text: "We help you express your academic goals, motivation, relevant experiences, and future ambitions through a clear and persuasive motivation letter tailored to your chosen opportunity.",
        writing: "Help to express your goals and motivation clearly.",
        review: "Feedback to make your letter more focused and persuasive.",
      },
      {
        id: "recommendation-letter",
        icon: "user",
        title: "Recommendation Letter Support",
        text: "We help you structure, prepare, or review recommendation-letter drafts and supporting materials, while respecting the requirements of the institution and the recommender's role.",
        writing: "Help preparing the information and materials your recommender needs.",
        review: "Feedback on existing drafts against the institution's requirements.",
        note: "The final letter is always written or approved by your recommender.",
      },
      {
        id: "interview",
        icon: "chat",
        title: "Interview Preparation",
        text: "We prepare you for scholarship, admission and visa interviews with realistic mock sessions, so you can present your goals and your profile with clarity and confidence.",
        writing: "Realistic practice sessions on the questions you are most likely to face.",
        review: "Honest feedback on your answers, your structure and the way you come across.",
        modes: {
          writing: { label: "Mock interview", from: "Your profile and target opportunity", to: "Realistic interview practice" },
          review: { label: "Interview coaching", from: "Your answers", to: "Clear advice to improve them" },
        },
      },
      {
        id: "application-documents",
        icon: "list",
        title: "Application Documents & More",
        text: "From document preparation and proofreading to application guidance, we help you organise and improve the materials required for your chosen opportunity.",
        writing: "Help preparing and organising the documents your application requires.",
        review: "Proofreading and a final check before you submit.",
      },
      {
        id: "visa",
        icon: "plane",
        title: "Visa Process",
        text: "We guide you through the visa process: understanding the requirements, gathering the supporting documents and organising a complete file for your appointment. You complete and sign your application and attend your interview yourself.",
        writing: "Guidance on the requirements and on organising the supporting documents you gather.",
        review: "A full check of your file before your appointment.",
        note: "Visa decisions are made by the relevant authorities and cannot be guaranteed.",
        modes: {
          writing: { label: "File preparation", from: "Your supporting documents", to: "A complete, well-organised file" },
          review: { label: "Document check", from: "Your completed file", to: "A list of points to fix before your appointment" },
        },
      },
    ] as Service[],
    requestQuote: "Request a quote",
    requestQuoteAria: "Request a quote for {name}",
    quote: {
      title: "Pricing tailored to your needs",
      text: "Prices depend on the services you choose and the documents involved. Tell us what you need and we'll send you a personalised quote.",
      cta: "Get a personalised quote",
    },
  },
  /** Step descriptions summarise the Go4Visa journey. */
  steps: {
    eyebrow: "Your journey, our guidance.",
    title: "Discover → Qualify → Apply → Fly",
    stepLabel: "Step",
    items: [
      {
        key: "discover",
        icon: "search",
        label: "Discover",
        title: "Find your next opportunity.",
        text: "Explore opportunities directly on our website and scroll down to discover the programmes that best match your goals.",
        cta: "See the scholarships",
      },
      {
        key: "qualify",
        icon: "user",
        label: "Qualify",
        title: "Make sure you're eligible.",
        text: "Book a consultation with us so we can review your profile, assess your eligibility, and help you determine whether your chosen opportunity is the right fit for you.",
        cta: "Book a consultation",
      },
      {
        key: "apply",
        icon: "doc",
        label: "Apply",
        title: "We'll guide you every step of the way.",
        text: "From preparing your documents and CV to guidance and feedback on your motivation letter, preparing your application, which you submit yourself, and getting ready for interviews, we support you throughout the process.",
        cta: "",
      },
      {
        key: "fly",
        icon: "plane",
        label: "Fly",
        title: "Your future abroad starts here.",
        text: "Once you've secured your opportunity: guidance through the visa process — you complete, sign and attend your interview yourself.",
        cta: "",
      },
    ],
  },
  gallery: {
    eyebrow: "Our community",
    title: "Real experiences, unforgettable memories",
    lead: "Moments from the international programmes, exchanges and adventures our students have lived around the world.",
    tags: { travel: "Travel", learning: "Learning", community: "Community", milestones: "Milestones" },
    open: "Open photo",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    viewer: "Photo viewer",
    cta: "Your story could be next",
  },
  feedback: {
    eyebrow: "Student feedback",
    title: "Real students. Real journeys.",
    lead: "Acceptance emails, visas and departures our students shared with us. Personal details are hidden to protect their privacy.",
    open: "View the full screenshot",
    stories: "stories shared",
    helpedWith: "Go4Visa helped with",
    permission: "Shared with the student's permission.",
    visaAlt: "Visa shared by a Go4Visa student, personal details hidden",
    note: "Every result belongs to the student: final decisions are made by the programmes, universities and embassies.",
    visasEyebrow: "Visa wall",
    visasTitle: "Visas obtained by our students",
    scrollPrev: "Previous visas",
    scrollNext: "Next visas",
  },
  floatingCta: {
    label: "Find your scholarship opportunity",
    short: "Find your opportunity",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    lead: "Everything you need to know before taking the first step towards studying abroad.",
    filterLabel: "Filter questions by topic",
    cats: { all: "All", opportunities: "Opportunities", services: "Our services", process: "Pricing & process" },
    items: [
      {
        q: "What services do you offer?",
        cat: "services",
        icon: "list",
        a: "We help students discover and prepare applications for international opportunities, including scholarships, internships, exchange programmes, and summer schools. We also provide support with CVs, motivation letters, essays, and applications.",
      },
      {
        q: "Which countries do you cover?",
        cat: "opportunities",
        icon: "globe",
        a: "We explore opportunities worldwide, including Europe, the United States, Canada, and the United Kingdom. Available options depend on your profile, eligibility, and programme requirements.",
      },
      {
        q: "Am I eligible for international opportunities?",
        cat: "opportunities",
        icon: "check",
        a: "There are opportunities for different academic backgrounds and experience levels. We help you assess your eligibility and find programmes that match your profile. Every journey starts somewhere!",
      },
      {
        q: "How much do your services cost?",
        cat: "process",
        icon: "wallet",
        a: "Our prices depend on the opportunity, the complexity of your application, and the level of support you need. We offer different packages, from individual document assistance to complete application guidance. Contact us for a personalised quote.",
      },
      {
        q: "Can you help me find fully funded scholarships?",
        cat: "opportunities",
        icon: "star",
        a: "Yes! We help you explore fully funded and partially funded scholarships that match your profile. Depending on the programme, funding may cover tuition, accommodation, travel, or living expenses. Your next opportunity could be out there!",
      },
      {
        q: "Can you help with my CV, motivation letter, and essays?",
        cat: "services",
        icon: "doc",
        a: "Absolutely! We provide personalised guidance and feedback to help you prepare professional CVs, compelling motivation letters, and authentic essays that highlight your strengths, achievements, and ambitions.",
      },
      {
        q: "Can I apply without an English language certificate?",
        cat: "opportunities",
        icon: "cap",
        a: "Yes, for some opportunities. Requirements vary by programme, and some accept alternative proof of English proficiency. We'll help you identify opportunities that match your language level and qualifications.",
      },
      {
        q: "Do you help with visa applications?",
        cat: "services",
        icon: "plane",
        a: "Yes! Depending on your package, we provide guidance on visa requirements, supporting documents, and application preparation. Visa approval depends on the relevant authorities and cannot be guaranteed.",
      },
      {
        q: "How does the process work?",
        cat: "process",
        icon: "path",
        a: "Our process is simple:",
        steps: ["Profile assessment", "Opportunity search", "Package selection", "Application preparation", "Submission guidance"],
        outro: "We'll support you throughout the agreed steps so you can move forward with confidence.",
      },
      {
        q: "What if my profile isn't strong enough?",
        cat: "opportunities",
        icon: "user",
        a: "Don't underestimate your potential! We'll help you identify your strengths, improve your application, and explore suitable opportunities. You don't need a perfect profile to begin — you need the right direction and a willingness to grow.",
      },
    ] as FaqItem[],
  },
  contact: {
    eyebrow: "Contact us",
    title: "Your next chapter starts here",
    lead: "Have questions about scholarships or your application documents? Get in touch with our team for personalised guidance.",
    whatsapp: "WhatsApp",
    journey: {
      pass: "Boarding pass",
      from: "From",
      fromValue: "Your dream",
      to: "To",
      toValue: "The world",
      passenger: "Passenger",
      passengerValue: "You",
      session: "Session",
      sessionValue: "30–45 min",
      gate: "Gate",
      gateValue: "Open",
      title: "Your seat is waiting",
      text: "Take the first step, and let us guide you along the way. Book your personalised consultation and we'll build your next steps together.",
      perks: ["One-to-one consultation", "A clear plan for your application", "Answers to all your questions"],
      cta: "Start your journey",
    },
  },
  footer: {
    quickLinks: "Quick links",
    contact: "Contact",
    footerNav: "Footer",
    social: "Social media",
    socialOn: "Go4Visa on",
    legalNav: "Legal",
    owner: "auto-entrepreneur, Algeria",
    kind: "Independent educational consultancy",
    notAffiliated: "Not affiliated with any sponsor, university, programme or government",
    privacy: "Privacy Policy",
    terms: "Terms",
    closing: "Your future has no borders.",
  },
  /** Consent line shown with every form; {privacy} becomes a link to the Privacy Policy. */
  consent: {
    booking: "I agree that Go4Visa processes my information to answer my request, in line with the {privacy}.",
    feedback: "I agree that Go4Visa processes my message, in line with the {privacy}.",
    newsletter: "I agree to receive Go4Visa e-mails about new opportunities and that my e-mail address is processed in line with the {privacy}.",
    privacy: "Privacy Policy",
    required: "Please tick the box to continue.",
  },
  booking: {
    metaTitle: "Book your consultation",
    metaDescription:
      "Book a personalised 30–45-minute consultation with Go4Visa to explore your international opportunity, its requirements and your next steps.",
    eyebrow: "Paid consultation · 30–45 min",
    title: "Book Your International Opportunity Consultation",
    lead: "Ready to take the next step toward your international opportunity? Your journey starts with the right guidance. This personalised consultation helps you explore your chosen opportunity, understand the application process, clarify the requirements and identify your next steps.",
    agendaTitle: "During our session, we will",
    agenda: [
      "Discuss your goals and chosen opportunity.",
      "Explore eligibility requirements and application procedures.",
      "Answer your questions and clarify your doubts.",
      "Build a clearer plan to help you move forward with confidence.",
    ],
    price: "Consultation price",
    priceNote: "Nothing to pay now — no payment or receipt is needed to submit this form.",
    bubbleFrom: "Go4Visa team",
    nextSteps:
      "After submitting your application, our team will contact you via WhatsApp within 24–48 hours to share the payment details. Once your payment is confirmed, you’ll receive a booking link to select your preferred consultation date and time.",
    signoff: "Your journey starts here. Go4IT! ✈️",
    formTitle: "Your booking form",
    formLead:
      "Complete this short form so we can understand your situation and prepare a consultation tailored to you. Please give accurate information so we make the most of our time together.",
    requiredNote: "All questions are required.",
    steps: ["About you", "Your opportunity"],
    q: {
      name: "Full name",
      email: "Email address",
      whatsapp: "WhatsApp number (with country code)",
      opportunity: "Which opportunity would you like to discuss?",
      opportunityHint: "e.g. a scholarship, exchange or summer programme",
      reason: "Why are you interested in this opportunity?",
      help: "What do you need the most help with?",
      helpOther: "Please specify",
      question: "What is your biggest question or concern?",
    },
    helpOptions: {
      requirements: "Understanding the opportunity and requirements",
      application: "Application & visa process",
      essays: "Motivation letter or essays",
      finding: "Finding suitable opportunities",
      interview: "Interview preparation",
      documents: "Application documents and more",
      other: "Others",
    },
    send: "Submit my booking",
    sending: "Sending…",
    sentTitle: "Booking received!",
    sentText:
      "Thank you — we have received your form. Our team will contact you on WhatsApp within 24–48 hours to share the payment details.",
    backHome: "Back to home",
    checkForm: "Please check the highlighted questions.",
    genericError: "Something went wrong.",
    closing: "Your international journey deserves the right preparation. Let's take the next step together!",
  },
  detail: {
    breadcrumb: "Breadcrumb",
    home: "Home",
    apply: "Apply with Go4Visa",
    seeServices: "See our services",
    fundedBy: "Funded by",
  },
  pages: {
    howItWorks: {
      metaTitle: "How it works",
      metaDescription:
        "How Go4Visa guides you step by step, from your first idea to your departure abroad.",
      eyebrow: "How it works",
      title: "Your journey abroad, step by step",
      lead: "From your first questions to your departure: here is how we guide you.",
      heroTitleA: "Your journey,",
      heroTitleB: "our guidance.",
      heroLead:
        "From discovering the right opportunity to preparing for your journey abroad, we guide you through every step with personalised support and expert guidance.",
      book: "Book a consultation",
      explore: "See the scholarships",
      cta: {
        title: "Ready to start your journey?",
        text: "Let's explore the opportunities that match your goals and help you take the next step toward your future abroad.",
        contact: "Contact us",
      },
      disclaimer: "Admission and visa decisions are made only by universities, programmes and embassies; they cannot be guaranteed.",
    },
    faq: {
      metaTitle: "Frequently asked questions",
      metaDescription:
        "Answers to students' most common questions about scholarships, eligibility, our services, pricing and the application process with Go4Visa.",
    },
    cta: {
      title: "Ready to take the next step?",
      text: "Book a personalised consultation, or contact us if you still have questions.",
      contact: "Contact us",
    },
  },
  notFound: {
    title: "This page has flown away",
    back: "Back to home",
  },
};

export type Dict = typeof en;

const fr: Dict = {
  meta: {
    title: "Go4Visa — Plus qu'un visa, un monde d'opportunités",
    description: "Go4Visa accompagne les étudiants dans la préparation de leurs candidatures aux opportunités internationales.",
    ogLocale: "fr_FR",
  },
  ui: {
    getStarted: "Commencez votre parcours",
    skipToContent: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    homeLabel: "Go4Visa — accueil",
    mainNav: "Principal",
    language: "Langue",
    themeDark: "Passer en mode sombre",
    themeLight: "Passer en mode clair",
  },
  nav: {
    home: "Accueil",
    sectionsLabel: "Sur la page d'accueil",
    pages: [
      { label: "Opportunités internationales", path: "/scholarships" },
      { label: "Été aux USA", path: "/usa-summer-experience", flag: "us" },
      { label: "Votre parcours", path: "/how-it-works" },
      { label: "FAQ", path: "/faq" },
    ],
    sections: [
      { label: "À propos", path: "#about" },
      { label: "Services", path: "#services" },
      { label: "Avis des étudiants", path: "#feedback" },
      { label: "Communauté", path: "#experiences" },
      { label: "Le fondateur", path: "#founder" },
      { label: "Contact", path: "#contact" },
    ],
  },
  hero: {
    eyebrow: "Plus qu'un visa",
    titleA: "Plus qu'un visa,",
    titleB: "un monde d'opportunités",
    subline:
      "Saisissez votre chance de découvrir le monde et de vivre des expériences qui changent une vie grâce aux opportunités éducatives internationales. Nous accompagnons les étudiants et les jeunes à chaque étape.",
    primaryCta: "Trouver mon opportunité de bourse",
    secondaryCta: "Voir nos services",
    scroll: "Défilez pour découvrir",
    symbolAlt: "Symbole Go4Visa",
    photoAlt: "Un étudiant de Go4Visa lors d'une expérience internationale",
  },
  about: {
    eyebrow: "À propos de Go4Visa",
    title: "Ouvrir les portes de l'éducation internationale",
    lead: "Nous aidons les étudiants à découvrir des bourses, à renforcer leurs candidatures et à préparer chaque étape — des documents et de l'admission jusqu'au visa.",
    body: "Notre accompagnement est personnalisé. Les universités, les comités de bourses et les ambassades décident ; nous vous aidons à présenter la meilleure candidature à chaque étape.",
    independence:
      "Go4Visa est un cabinet de conseil en éducation indépendant. Nous ne sommes ni un sponsor de visa, ni un employeur, ni une université, ni une administration, et nous ne sommes le représentant officiel d'aucun d'entre eux. L'admission, le placement et les visas sont décidés uniquement par les organismes et les ambassades concernés. Nous ne postulons, ne signons et ne passons jamais d'entretien à la place d'un étudiant.",
    pillars: [
      "Accompagnement personnalisé",
      "Recherche de bourses",
      "Préparation des candidatures",
      "Soutien pour l'admission et le visa",
    ],
    cta: "Voir nos services",
    logoAlt: "Logo Go4Visa : un G rond avec une toque de diplômé et un avion sur une trajectoire dorée",
    symbolTitle: "Chaque élément du symbole raconte une histoire",
    symbol: [
      { icon: "cap", title: "La toque", text: "Représente l'éducation, les bourses et la réussite académique." },
      { icon: "plane", title: "L'avion", text: "Symbolise le voyage, la mobilité internationale et de nouveaux horizons." },
      { icon: "path", title: "L'orbite", text: "Illustre le parcours, la progression et des opportunités infinies." },
      { icon: "g", title: "La lettre G", text: "Pour « Go » : le mouvement, l'ambition et la vision globale." },
      { icon: "globe", title: "Le globe", text: "Le G rond représente le monde : la diversité et l'accès mondial." },
    ],
  },
  founder: {
    eyebrow: "Rencontrez le fondateur",
    name: "Mahdi Sedira",
    role: "Fondateur de Go4Visa",
    lead: "Futur médecin, voyageur passionné et fondateur de Go4Visa.",
    body: "Après avoir découvert par moi-même à quel point les opportunités internationales peuvent changer une vie, j'ai créé Go4Visa pour aider d'autres étudiants à les découvrir à leur tour. Ayant voyagé dans plus de 15 pays, je veux permettre aux étudiants d'explorer le monde plus facilement, d'ouvrir de nouvelles perspectives et de tracer leur propre parcours.",
    quote: "Votre prochaine opportunité pourrait être le début de quelque chose d'extraordinaire.",
    photoAlt: "Portrait de Mahdi Sedira, fondateur de Go4Visa",
    badges: {
      countries: { value: "15+", label: "pays explorés" },
      doctor: "Futur médecin",
      traveler: "Voyageur passionné",
    },
  },
  services: {
    eyebrow: "Ce que nous proposons",
    title: "Nos services",
    lead: "Un accompagnement personnalisé pour vous aider à présenter votre meilleure candidature et à saisir les opportunités adaptées à votre profil.",
    pick: "Sélectionnez un service",
    modesLabel: "Deux façons de vous aider",
    modes: {
      writing: {
        label: "Aide à la rédaction",
        text: "Nous vous aidons à rédiger la meilleure version de votre document.",
        from: "Vos idées et votre parcours",
        to: "Un document abouti, prêt à être envoyé",
      },
      review: {
        label: "Relecture experte",
        text: "Nous relisons votre document existant et vous donnons un avis professionnel.",
        from: "Votre document existant",
        to: "Un retour clair et détaillé pour l'améliorer",
      },
    },
    items: [
      {
        id: "essays",
        icon: "pen",
        title: "Essais : rédaction et relecture",
        text: "Nous vous aidons à rédiger un essai convaincant, adapté à votre parcours académique, à vos expériences personnelles, à vos points forts et à l'opportunité visée.",
        writing: "Une aide personnalisée pour construire et affiner votre essai, avec vos propres mots.",
        review: "Un retour détaillé pour améliorer la clarté, la structure, la pertinence et la qualité globale.",
      },
      {
        id: "cv",
        icon: "id",
        title: "CV professionnel : préparation et relecture",
        text: "Nous vous aidons à créer ou à améliorer un CV professionnel qui met en valeur votre formation, vos compétences, vos réalisations, vos projets et vos expériences, en cohérence avec l'opportunité visée.",
        writing: "Nous construisons avec vous un CV clair et bien structuré.",
        review: "Nous relisons votre CV actuel et vous proposons des améliorations.",
      },
      {
        id: "motivation-letter",
        icon: "mail",
        title: "Lettres de motivation",
        text: "Nous vous aidons à exprimer vos objectifs académiques, votre motivation, vos expériences pertinentes et vos ambitions dans une lettre de motivation claire et convaincante, adaptée à l'opportunité choisie.",
        writing: "Une aide pour exprimer clairement vos objectifs et votre motivation.",
        review: "Un retour pour rendre votre lettre plus ciblée et plus convaincante.",
      },
      {
        id: "recommendation-letter",
        icon: "user",
        title: "Lettres de recommandation",
        text: "Nous vous aidons à structurer, préparer ou relire les brouillons de lettres de recommandation et les documents d'appui, dans le respect des exigences de l'établissement et du rôle de votre recommandant.",
        writing: "Une aide pour préparer les informations et documents dont votre recommandant a besoin.",
        review: "Un retour sur les brouillons existants au regard des exigences de l'établissement.",
        note: "La lettre finale est toujours rédigée ou validée par votre recommandant.",
      },
      {
        id: "interview",
        icon: "chat",
        title: "Préparation aux entretiens",
        text: "Nous vous préparons aux entretiens de bourse, d'admission et de visa grâce à des simulations réalistes, pour présenter vos objectifs et votre profil avec clarté et assurance.",
        writing: "Des simulations réalistes sur les questions qui vous seront le plus probablement posées.",
        review: "Un retour honnête sur vos réponses, leur structure et votre façon de vous présenter.",
        modes: {
          writing: { label: "Simulation d'entretien", from: "Votre profil et l'opportunité visée", to: "Un entraînement en conditions réelles" },
          review: { label: "Coaching d'entretien", from: "Vos réponses", to: "Des conseils clairs pour les améliorer" },
        },
      },
      {
        id: "application-documents",
        icon: "list",
        title: "Documents de candidature et plus",
        text: "De la préparation et de la relecture des documents aux conseils sur la candidature, nous vous aidons à organiser et à améliorer les pièces requises pour l'opportunité choisie.",
        writing: "Une aide pour préparer et organiser les documents exigés par votre candidature.",
        review: "Une relecture et une vérification finale avant l'envoi.",
      },
      {
        id: "visa",
        icon: "plane",
        title: "Démarches de visa",
        text: "Nous vous accompagnons dans vos démarches de visa : comprendre les conditions, réunir les pièces justificatives et organiser un dossier complet pour votre rendez-vous. Vous remplissez et signez vous-même votre demande et vous vous présentez vous-même à l'entretien.",
        writing: "Des conseils sur les conditions et sur l'organisation des pièces justificatives que vous réunissez.",
        review: "Une vérification complète de votre dossier avant votre rendez-vous.",
        note: "Les décisions de visa relèvent des autorités compétentes et ne peuvent pas être garanties.",
        modes: {
          writing: { label: "Préparation du dossier", from: "Vos pièces justificatives", to: "Un dossier complet et bien organisé" },
          review: { label: "Vérification des documents", from: "Votre dossier complété", to: "Les points à corriger avant votre rendez-vous" },
        },
      },
    ],
    requestQuote: "Demander un devis",
    requestQuoteAria: "Demander un devis pour {name}",
    quote: {
      title: "Des tarifs adaptés à vos besoins",
      text: "Les tarifs dépendent des services choisis et des documents concernés. Dites-nous ce dont vous avez besoin et nous vous enverrons un devis personnalisé.",
      cta: "Obtenir un devis personnalisé",
    },
  },
  steps: {
    eyebrow: "Votre parcours, notre accompagnement.",
    title: "Découvrir → Vérifier → Postuler → S'envoler",
    stepLabel: "Étape",
    items: [
      {
        key: "discover",
        icon: "search",
        label: "Découvrir",
        title: "Trouvez votre prochaine opportunité.",
        text: "Explorez les opportunités directement sur notre site et faites défiler la page pour découvrir les programmes qui correspondent le mieux à vos objectifs.",
        cta: "Voir les bourses",
      },
      {
        key: "qualify",
        icon: "user",
        label: "Vérifier",
        title: "Assurez-vous d'être éligible.",
        text: "Réservez une consultation avec nous : nous étudions votre profil, évaluons votre éligibilité et vous aidons à déterminer si l'opportunité choisie vous correspond vraiment.",
        cta: "Réserver une consultation",
      },
      {
        key: "apply",
        icon: "doc",
        label: "Postuler",
        title: "Nous vous accompagnons à chaque étape.",
        text: "De la préparation de vos documents et de votre CV aux conseils et retours sur votre lettre de motivation, en passant par la préparation de votre candidature, que vous déposez vous-même, et la préparation aux entretiens, nous vous accompagnons tout au long du processus.",
        cta: "",
      },
      {
        key: "fly",
        icon: "plane",
        label: "S'envoler",
        title: "Votre avenir à l'étranger commence ici.",
        text: "Une fois votre opportunité obtenue : un accompagnement dans les démarches de visa — vous remplissez et signez vous-même votre demande et vous vous présentez vous-même à l'entretien.",
        cta: "",
      },
    ],
  },
  gallery: {
    eyebrow: "Notre communauté",
    title: "Des expériences réelles, des souvenirs inoubliables",
    lead: "Des moments vécus par nos étudiants lors de programmes internationaux, d'échanges et d'aventures à travers le monde.",
    tags: { travel: "Voyages", learning: "Apprentissage", community: "Communauté", milestones: "Réussites" },
    open: "Agrandir la photo",
    close: "Fermer",
    prev: "Photo précédente",
    next: "Photo suivante",
    viewer: "Visionneuse de photos",
    cta: "Votre histoire pourrait être la prochaine",
  },
  feedback: {
    eyebrow: "Avis des étudiants",
    title: "De vrais étudiants. De vrais parcours.",
    lead: "Des e-mails d'acceptation, des visas et des départs partagés par nos étudiants. Les informations personnelles sont masquées pour protéger leur vie privée.",
    open: "Voir la capture en entier",
    stories: "histoires partagées",
    helpedWith: "Go4Visa a aidé pour",
    permission: "Partagé avec l'accord de l'étudiant.",
    visaAlt: "Visa partagé par un étudiant de Go4Visa, informations personnelles masquées",
    note: "Chaque réussite appartient à l'étudiant : les décisions finales relèvent des programmes, des universités et des ambassades.",
    visasEyebrow: "Mur des visas",
    visasTitle: "Les visas obtenus par nos étudiants",
    scrollPrev: "Visas précédents",
    scrollNext: "Visas suivants",
  },
  floatingCta: {
    label: "Trouver mon opportunité de bourse",
    short: "Trouver mon opportunité",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    lead: "Tout ce qu'il faut savoir avant de faire le premier pas vers vos études à l'étranger.",
    filterLabel: "Filtrer les questions par thème",
    cats: { all: "Toutes", opportunities: "Opportunités", services: "Nos services", process: "Tarifs et démarche" },
    items: [
      {
        q: "Quels services proposez-vous ?",
        cat: "services",
        icon: "list",
        a: "Nous aidons les étudiants à découvrir des opportunités internationales et à préparer leurs candidatures : bourses, stages, programmes d'échange et écoles d'été. Nous les accompagnons aussi pour leurs CV, lettres de motivation, essais et candidatures.",
      },
      {
        q: "Quels pays couvrez-vous ?",
        cat: "opportunities",
        icon: "globe",
        a: "Nous explorons des opportunités dans le monde entier, notamment en Europe, aux États-Unis, au Canada et au Royaume-Uni. Les options disponibles dépendent de votre profil, de votre éligibilité et des exigences des programmes.",
      },
      {
        q: "Suis-je éligible aux opportunités internationales ?",
        cat: "opportunities",
        icon: "check",
        a: "Il existe des opportunités pour des parcours académiques et des niveaux d'expérience très variés. Nous vous aidons à évaluer votre éligibilité et à trouver les programmes adaptés à votre profil. Chaque parcours commence quelque part !",
      },
      {
        q: "Combien coûtent vos services ?",
        cat: "process",
        icon: "wallet",
        a: "Nos tarifs dépendent de l'opportunité visée, de la complexité de votre candidature et du niveau d'accompagnement dont vous avez besoin. Nous proposons différentes formules, de l'aide sur un seul document à l'accompagnement complet de votre candidature. Contactez-nous pour obtenir un devis personnalisé.",
      },
      {
        q: "Pouvez-vous m'aider à trouver des bourses entièrement financées ?",
        cat: "opportunities",
        icon: "star",
        a: "Oui ! Nous vous aidons à explorer les bourses entièrement ou partiellement financées qui correspondent à votre profil. Selon le programme, le financement peut couvrir les frais de scolarité, le logement, le voyage ou les frais de vie. Votre prochaine opportunité vous attend peut-être !",
      },
      {
        q: "Pouvez-vous m'aider pour mon CV, ma lettre de motivation et mes essais ?",
        cat: "services",
        icon: "doc",
        a: "Absolument ! Nous vous accompagnons de façon personnalisée, avec conseils et retours, pour préparer un CV professionnel, une lettre de motivation convaincante et des essais authentiques qui mettent en valeur vos points forts, vos réalisations et vos ambitions.",
      },
      {
        q: "Puis-je postuler sans certificat de langue anglaise ?",
        cat: "opportunities",
        icon: "cap",
        a: "Oui, pour certaines opportunités. Les exigences varient selon les programmes, et certains acceptent d'autres justificatifs de votre niveau d'anglais. Nous vous aidons à repérer les opportunités adaptées à votre niveau de langue et à vos qualifications.",
      },
      {
        q: "Vous occupez-vous des demandes de visa ?",
        cat: "services",
        icon: "plane",
        a: "Oui ! Selon votre formule, nous vous conseillons sur les conditions du visa, les pièces justificatives et la préparation de votre demande. L'obtention du visa dépend des autorités compétentes et ne peut pas être garantie.",
      },
      {
        q: "Comment se déroule l'accompagnement ?",
        cat: "process",
        icon: "path",
        a: "Notre démarche est simple :",
        steps: ["Évaluation du profil", "Recherche d'opportunités", "Choix de la formule", "Préparation de la candidature", "Accompagnement jusqu'au dépôt"],
        outro: "Nous vous suivons tout au long des étapes convenues pour que vous avanciez en toute confiance.",
      },
      {
        q: "Et si mon profil n'est pas assez solide ?",
        cat: "opportunities",
        icon: "user",
        a: "Ne sous-estimez pas votre potentiel ! Nous vous aidons à identifier vos points forts, à améliorer votre candidature et à explorer les opportunités qui vous conviennent. Pas besoin d'un profil parfait pour commencer : il vous faut la bonne direction et l'envie de progresser.",
      },
    ],
  },
  contact: {
    eyebrow: "Contactez-nous",
    title: "Votre nouveau chapitre commence ici",
    lead: "Des questions sur les bourses ou vos documents de candidature ? Contactez notre équipe pour un accompagnement personnalisé.",
    whatsapp: "WhatsApp",
    journey: {
      pass: "Carte d'embarquement",
      from: "Départ",
      fromValue: "Votre rêve",
      to: "Arrivée",
      toValue: "Le monde",
      passenger: "Passager",
      passengerValue: "Vous",
      session: "Séance",
      sessionValue: "30–45 min",
      gate: "Porte",
      gateValue: "Ouverte",
      title: "Votre place vous attend",
      text: "Faites le premier pas, et laissez-nous vous guider tout au long du chemin. Réservez votre consultation personnalisée et construisons ensemble vos prochaines étapes.",
      perks: ["Une consultation individuelle", "Un plan clair pour votre candidature", "Des réponses à toutes vos questions"],
      cta: "Commencez votre parcours",
    },
  },
  footer: {
    quickLinks: "Liens rapides",
    contact: "Contact",
    footerNav: "Pied de page",
    social: "Réseaux sociaux",
    socialOn: "Go4Visa sur",
    legalNav: "Mentions légales",
    owner: "auto-entrepreneur, Algérie",
    kind: "Cabinet de conseil en éducation indépendant",
    notAffiliated: "Sans lien avec aucun sponsor, université, programme ou gouvernement",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    closing: "Votre avenir n'a pas de frontières.",
  },
  consent: {
    booking: "J'accepte que Go4Visa traite mes informations pour répondre à ma demande, conformément à la {privacy}.",
    feedback: "J'accepte que Go4Visa traite mon message, conformément à la {privacy}.",
    newsletter: "J'accepte de recevoir les e-mails de Go4Visa sur les nouvelles opportunités et que mon adresse soit traitée conformément à la {privacy}.",
    privacy: "politique de confidentialité",
    required: "Cochez la case pour continuer.",
  },
  booking: {
    metaTitle: "Réservez votre consultation",
    metaDescription:
      "Réservez une consultation personnalisée de 30 à 45 minutes avec Go4Visa pour explorer votre opportunité internationale, ses conditions et vos prochaines étapes.",
    eyebrow: "Consultation payante · 30–45 min",
    title: "Réservez votre consultation sur votre opportunité internationale",
    lead: "Prêt à franchir la prochaine étape vers votre opportunité internationale ? Votre parcours commence avec les bons conseils. Cette consultation personnalisée vous aide à explorer l'opportunité choisie, comprendre la procédure de candidature, clarifier les conditions et définir vos prochaines étapes.",
    agendaTitle: "Pendant la séance, nous allons",
    agenda: [
      "Parler de vos objectifs et de l'opportunité choisie.",
      "Explorer les conditions d'éligibilité et les procédures de candidature.",
      "Répondre à vos questions et dissiper vos doutes.",
      "Construire un plan clair pour avancer en toute confiance.",
    ],
    price: "Prix de la consultation",
    priceNote: "Rien à payer maintenant : aucun paiement ni reçu n'est demandé pour envoyer ce formulaire.",
    bubbleFrom: "L'équipe Go4Visa",
    nextSteps:
      "Après l'envoi de votre demande, notre équipe vous contactera sur WhatsApp sous 24 à 48 heures pour vous communiquer les informations de paiement. Une fois votre paiement confirmé, vous recevrez un lien de réservation pour choisir la date et l'heure de votre consultation.",
    signoff: "Votre parcours commence ici. Go4IT ! ✈️",
    formTitle: "Votre formulaire de réservation",
    formLead:
      "Remplissez ce court formulaire pour que nous comprenions votre situation et préparions une consultation adaptée à vous. Merci de donner des informations exactes pour profiter au mieux de notre temps ensemble.",
    requiredNote: "Toutes les questions sont obligatoires.",
    steps: ["Vous", "Votre opportunité"],
    q: {
      name: "Nom complet",
      email: "Adresse e-mail",
      whatsapp: "Numéro WhatsApp (avec l'indicatif du pays)",
      opportunity: "De quelle opportunité souhaitez-vous parler ?",
      opportunityHint: "ex. une bourse, un programme d'échange ou un programme d'été",
      reason: "Pourquoi cette opportunité vous intéresse-t-elle ?",
      help: "Pour quoi avez-vous le plus besoin d'aide ?",
      helpOther: "Précisez",
      question: "Quelle est votre plus grande question ou inquiétude ?",
    },
    helpOptions: {
      requirements: "Comprendre l'opportunité et ses conditions",
      application: "La procédure de candidature et de visa",
      essays: "Lettre de motivation ou essais",
      finding: "Trouver des opportunités adaptées",
      interview: "Préparation aux entretiens",
      documents: "Documents de candidature et plus",
      other: "Autres",
    },
    send: "Envoyer ma réservation",
    sending: "Envoi…",
    sentTitle: "Réservation reçue !",
    sentText:
      "Merci — nous avons bien reçu votre formulaire. Notre équipe vous contactera sur WhatsApp sous 24 à 48 heures pour vous communiquer les informations de paiement.",
    backHome: "Retour à l'accueil",
    checkForm: "Veuillez vérifier les questions signalées.",
    genericError: "Une erreur est survenue.",
    closing: "Votre parcours international mérite la bonne préparation. Franchissons la prochaine étape ensemble !",
  },
  detail: {
    breadcrumb: "Fil d'Ariane",
    home: "Accueil",
    apply: "Postuler avec Go4Visa",
    seeServices: "Voir nos services",
    fundedBy: "Financé par",
  },
  pages: {
    howItWorks: {
      metaTitle: "Votre parcours avec Go4Visa",
      metaDescription:
        "Comment Go4Visa vous accompagne pas à pas, de votre première idée jusqu'au départ à l'étranger.",
      eyebrow: "Votre parcours",
      title: "Votre parcours à l'étranger, étape par étape",
      lead: "De vos premières questions jusqu'au départ : voici comment nous vous accompagnons.",
      heroTitleA: "Votre parcours,",
      heroTitleB: "notre accompagnement.",
      heroLead:
        "De la découverte de la bonne opportunité à la préparation de votre départ, nous vous guidons à chaque étape avec un accompagnement personnalisé et expert.",
      book: "Réserver une consultation",
      explore: "Voir les bourses",
      cta: {
        title: "Prêt à commencer votre parcours ?",
        text: "Explorons ensemble les opportunités qui correspondent à vos objectifs et franchissons la prochaine étape vers votre avenir à l'étranger.",
        contact: "Nous contacter",
      },
      disclaimer: "Les décisions d'admission et de visa relèvent uniquement des universités, des programmes et des ambassades ; elles ne peuvent pas être garanties.",
    },
    faq: {
      metaTitle: "Questions fréquentes",
      metaDescription:
        "Les réponses aux questions les plus fréquentes des étudiants sur les bourses, l'éligibilité, nos services, nos tarifs et la démarche avec Go4Visa.",
    },
    cta: {
      title: "Prêt à passer à l'étape suivante ?",
      text: "Réservez une consultation personnalisée, ou contactez-nous si vous avez encore des questions.",
      contact: "Nous contacter",
    },
  },
  notFound: {
    title: "Cette page s'est envolée",
    back: "Retour à l'accueil",
  },
};

const ar: Dict = {
  meta: {
    title: "Go4Visa — أكثر من مجرد تأشيرة، عالم من الفرص",
    description: "ترافق Go4Visa الطلبة في تحضير ملفات ترشحهم للفرص الدولية.",
    ogLocale: "ar_DZ",
  },
  ui: {
    getStarted: "ابدأ رحلتك",
    skipToContent: "انتقل إلى المحتوى",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    homeLabel: "Go4Visa — الصفحة الرئيسية",
    mainNav: "القائمة الرئيسية",
    language: "اللغة",
    themeDark: "التبديل إلى الوضع الداكن",
    themeLight: "التبديل إلى الوضع الفاتح",
  },
  nav: {
    home: "الرئيسية",
    sectionsLabel: "في الصفحة الرئيسية",
    pages: [
      { label: "فرص دولية", path: "/scholarships" },
      { label: "تجربة صيف أمريكا", path: "/usa-summer-experience", flag: "us" },
      { label: "كيف نعمل", path: "/how-it-works" },
      { label: "الأسئلة الشائعة", path: "/faq" },
    ],
    sections: [
      { label: "من نحن", path: "#about" },
      { label: "خدماتنا", path: "#services" },
      { label: "آراء الطلبة", path: "#feedback" },
      { label: "مجتمعنا", path: "#experiences" },
      { label: "المؤسس", path: "#founder" },
      { label: "تواصل معنا", path: "#contact" },
    ],
  },
  hero: {
    eyebrow: "أكثر من مجرد تأشيرة",
    titleA: "أكثر من مجرد تأشيرة،",
    titleB: "عالم من الفرص",
    subline:
      "اغتنم فرصتك لاكتشاف العالم وخوض تجارب تغيّر حياتك من خلال الفرص التعليمية الدولية. نرافق الطلبة والشباب في كل خطوة من الطريق.",
    primaryCta: "اعثر على فرصة المنحة المناسبة لك",
    secondaryCta: "اكتشف خدماتنا",
    scroll: "مرّر للاكتشاف",
    symbolAlt: "رمز Go4Visa",
    photoAlt: "أحد طلبة Go4Visa خلال تجربة دولية",
  },
  about: {
    eyebrow: "من نحن",
    title: "نفتح لك أبواب التعليم العالمي",
    lead: "نساعد الطلبة على اكتشاف المنح، وتقوية ملفات ترشحهم، والتحضير لكل مرحلة — من الوثائق والقبول إلى التأشيرة.",
    body: "مرافقتنا شخصية. الجامعات ولجان المنح والسفارات هي صاحبة القرار؛ ونحن نساعدك على تقديم أقوى ملف في كل مرحلة.",
    independence:
      "Go4Visa مكتب استشارات تعليمية مستقل. لسنا كفيلًا للتأشيرة ولا صاحب عمل ولا جامعة ولا إدارة حكومية، ولسنا ممثلًا رسميًا لأيّ منها. يعود القرار في القبول والتوظيف والتأشيرات حصريًا إلى الهيئات والسفارات المعنية. لا نترشح ولا نوقّع ولا نحضر أي مقابلة مكان الطالب أبدًا.",
    pillars: ["مرافقة شخصية", "البحث عن المنح", "تحضير ملفات الترشح", "دعم القبول والتأشيرة"],
    cta: "اكتشف خدماتنا",
    logoAlt: "شعار Go4Visa: حرف G دائري مع قبعة تخرج وطائرة على مسار ذهبي",
    symbolTitle: "كل جزء من الرمز يروي قصة",
    symbol: [
      { icon: "cap", title: "قبعة التخرج", text: "ترمز إلى التعليم والمنح الدراسية والنجاح الأكاديمي." },
      { icon: "plane", title: "الطائرة", text: "ترمز إلى السفر والتنقل الدولي وآفاق جديدة." },
      { icon: "path", title: "المدار / المسار", text: "يعبّر عن الرحلة والتقدّم والفرص التي لا تنتهي." },
      { icon: "g", title: "حرف G", text: "من كلمة Go: الحركة والطموح والرؤية العالمية." },
      { icon: "globe", title: "الكرة الأرضية", text: "حرف G الدائري هو العالم: التنوع والانفتاح على الجميع." },
    ],
  },
  founder: {
    eyebrow: "تعرّف على المؤسس",
    name: "مهدي سديرة",
    role: "مؤسس Go4Visa",
    lead: "طبيب المستقبل، مسافر شغوف، ومؤسس Go4Visa.",
    body: "بعد أن اكتشفت بنفسي كيف يمكن للفرص الدولية أن تغيّر الحياة، أسّست Go4Visa لمساعدة طلبة آخرين على اكتشافها بدورهم. بعد أن سافرت إلى أكثر من 15 بلدًا، أريد أن أسهّل على الطلبة استكشاف العالم، وفتح آفاق جديدة، ورسم رحلتهم الخاصة.",
    quote: "قد تكون فرصتك القادمة بداية شيء استثنائي.",
    photoAlt: "صورة مهدي سديرة، مؤسس Go4Visa",
    badges: {
      countries: { value: "+15", label: "بلدًا زرتها" },
      doctor: "طبيب المستقبل",
      traveler: "مسافر شغوف",
    },
  },
  services: {
    eyebrow: "ما نقدّمه",
    title: "خدماتنا",
    lead: "مرافقة شخصية تساعدك على تقديم أقوى ملف ترشح واغتنام الفرص التي تناسب ملفك.",
    pick: "اختر خدمة",
    modesLabel: "طريقتان لمساعدتك",
    modes: {
      writing: {
        label: "المساعدة في الكتابة",
        text: "نساعدك على كتابة أفضل نسخة من وثيقتك.",
        from: "أفكارك وتجربتك",
        to: "وثيقة متقنة وجاهزة للإرسال",
      },
      review: {
        label: "مراجعة احترافية",
        text: "نراجع وثيقتك الحالية ونقدّم لك ملاحظات احترافية.",
        from: "وثيقتك الحالية",
        to: "ملاحظات واضحة ومفصّلة لتحسينها",
      },
    },
    items: [
      {
        id: "essays",
        icon: "pen",
        title: "المقالات: كتابة ومراجعة",
        text: "نساعدك على كتابة مقال مقنع يناسب مسارك الأكاديمي وتجاربك الشخصية ونقاط قوتك والفرصة التي تترشح لها.",
        writing: "مساعدة شخصية لبناء مقالك وتحسينه بأسلوبك الخاص.",
        review: "ملاحظات مفصّلة لتحسين الوضوح والبنية والملاءمة والجودة العامة.",
      },
      {
        id: "cv",
        icon: "id",
        title: "إعداد السيرة الذاتية ومراجعتها",
        text: "نساعدك على إنشاء أو تحسين سيرة ذاتية احترافية تبرز تكوينك ومهاراتك وإنجازاتك ومشاريعك وتجاربك بما يتوافق مع الفرصة المستهدفة.",
        writing: "نبني معك سيرة ذاتية واضحة ومنظّمة.",
        review: "نراجع سيرتك الذاتية الحالية ونقترح تحسينات.",
      },
      {
        id: "motivation-letter",
        icon: "mail",
        title: "رسائل التحفيز",
        text: "نساعدك على التعبير عن أهدافك الأكاديمية ودوافعك وتجاربك وطموحاتك المستقبلية في رسالة تحفيز واضحة ومقنعة تناسب الفرصة التي اخترتها.",
        writing: "مساعدة للتعبير عن أهدافك ودوافعك بوضوح.",
        review: "ملاحظات لجعل رسالتك أكثر تركيزًا وإقناعًا.",
      },
      {
        id: "recommendation-letter",
        icon: "user",
        title: "دعم رسائل التوصية",
        text: "نساعدك على هيكلة مسودات رسائل التوصية والوثائق الداعمة أو تحضيرها أو مراجعتها، مع احترام متطلبات المؤسسة ودور الشخص الموصي.",
        writing: "مساعدة في تحضير المعلومات والوثائق التي يحتاجها الشخص الموصي.",
        review: "ملاحظات على المسودات الحالية وفق متطلبات المؤسسة.",
        note: "الرسالة النهائية يكتبها أو يعتمدها دائمًا الشخص الموصي.",
      },
      {
        id: "interview",
        icon: "chat",
        title: "التحضير للمقابلات",
        text: "نحضّرك لمقابلات المنح والقبول والتأشيرة عبر محاكاة واقعية، لتقدّم أهدافك وملفك بوضوح وثقة.",
        writing: "تدريب واقعي على الأسئلة الأكثر احتمالًا.",
        review: "ملاحظات صريحة حول إجاباتك وبنيتها وطريقة تقديمك لنفسك.",
        modes: {
          writing: { label: "محاكاة المقابلة", from: "ملفك والفرصة المستهدفة", to: "تدريب في ظروف حقيقية" },
          review: { label: "التدريب على المقابلة", from: "إجاباتك", to: "نصائح واضحة لتحسينها" },
        },
      },
      {
        id: "application-documents",
        icon: "list",
        title: "وثائق الترشح والمزيد",
        text: "من تحضير الوثائق وتدقيقها إلى النصائح حول الترشح، نساعدك على تنظيم وتحسين الوثائق المطلوبة للفرصة التي اخترتها.",
        writing: "مساعدة في تحضير وتنظيم الوثائق التي يتطلبها ترشحك.",
        review: "تدقيق ومراجعة نهائية قبل الإرسال.",
      },
      {
        id: "visa",
        icon: "plane",
        title: "إجراءات التأشيرة",
        text: "نرافقك في إجراءات التأشيرة: فهم الشروط، وجمع الوثائق الداعمة، وتنظيم ملف كامل لموعدك. أنت من يملأ طلبه ويوقّعه ويحضر المقابلة بنفسه.",
        writing: "نصائح حول الشروط وحول تنظيم الوثائق الداعمة التي تجمعها.",
        review: "مراجعة كاملة لملفك قبل موعدك.",
        note: "قرارات التأشيرة تعود للسلطات المختصة ولا يمكن ضمانها.",
        modes: {
          writing: { label: "تحضير الملف", from: "وثائقك الداعمة", to: "ملف كامل ومنظّم" },
          review: { label: "التحقق من الوثائق", from: "ملفك المكتمل", to: "النقاط التي يجب تصحيحها قبل موعدك" },
        },
      },
    ],
    requestQuote: "اطلب عرض سعر",
    requestQuoteAria: "اطلب عرض سعر لخدمة {name}",
    quote: {
      title: "أسعار تناسب احتياجاتك",
      text: "تعتمد الأسعار على الخدمات التي تختارها والوثائق المعنية. أخبرنا بما تحتاجه وسنرسل لك عرض سعر مخصصًا.",
      cta: "احصل على عرض سعر مخصص",
    },
  },
  steps: {
    eyebrow: "رحلتك، بإرشادنا.",
    title: "اكتشف ← تأكّد ← ترشّح ← سافر",
    stepLabel: "الخطوة",
    items: [
      {
        key: "discover",
        icon: "search",
        label: "اكتشف",
        title: "اعثر على فرصتك القادمة.",
        text: "استكشف الفرص مباشرة على موقعنا، ومرّر للأسفل لاكتشاف البرامج التي تناسب أهدافك.",
        cta: "تصفح المنح",
      },
      {
        key: "qualify",
        icon: "user",
        label: "تأكّد",
        title: "تأكّد من أهليتك.",
        text: "احجز استشارة معنا لنراجع ملفك، ونقيّم أهليتك، ونساعدك على تحديد ما إذا كانت الفرصة التي اخترتها مناسبة لك.",
        cta: "احجز استشارة",
      },
      {
        key: "apply",
        icon: "doc",
        label: "ترشّح",
        title: "نرافقك في كل خطوة.",
        text: "من تحضير وثائقك وسيرتك الذاتية إلى النصائح والملاحظات حول رسالة التحفيز، وتحضير ملف ترشحك الذي تودعه بنفسك، والتحضير للمقابلات، نرافقك طوال المسار.",
        cta: "",
      },
      {
        key: "fly",
        icon: "plane",
        label: "سافر",
        title: "مستقبلك في الخارج يبدأ هنا.",
        text: "بعد حصولك على الفرصة: مرافقة في إجراءات التأشيرة — أنت من يملأ الطلب ويوقّعه ويحضر المقابلة بنفسه.",
        cta: "",
      },
    ],
  },
  gallery: {
    eyebrow: "مجتمعنا",
    title: "تجارب حقيقية، وذكريات لا تُنسى",
    lead: "لحظات عاشها طلبتنا خلال برامج دولية وتبادلات ومغامرات حول العالم.",
    tags: { travel: "سفر", learning: "تعلّم", community: "مجتمع", milestones: "إنجازات" },
    open: "تكبير الصورة",
    close: "إغلاق",
    prev: "الصورة السابقة",
    next: "الصورة التالية",
    viewer: "عارض الصور",
    cta: "قد تكون قصتك هي التالية",
  },
  feedback: {
    eyebrow: "آراء الطلبة",
    title: "طلبة حقيقيون. مسارات حقيقية.",
    lead: "رسائل قبول وتأشيرات ولحظات سفر شاركها معنا طلبتنا. تم إخفاء المعلومات الشخصية حفاظًا على خصوصيتهم.",
    open: "عرض الصورة كاملة",
    stories: "قصة مشتركة",
    helpedWith: "ساعدت Go4Visa في",
    permission: "نُشرت بموافقة الطالب.",
    visaAlt: "تأشيرة شاركها أحد طلبة Go4Visa، مع إخفاء المعلومات الشخصية",
    note: "كل نجاح هو ثمرة جهد الطالب: القرارات النهائية تعود للبرامج والجامعات والسفارات.",
    visasEyebrow: "جدار التأشيرات",
    visasTitle: "تأشيرات حصل عليها طلبتنا",
    scrollPrev: "التأشيرات السابقة",
    scrollNext: "التأشيرات التالية",
  },
  floatingCta: {
    label: "اعثر على فرصة المنحة المناسبة لك",
    short: "اعثر على فرصتك",
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "الأسئلة الأكثر تداولًا",
    lead: "كل ما تحتاج معرفته قبل أن تخطو أول خطوة نحو الدراسة في الخارج.",
    filterLabel: "تصفية الأسئلة حسب الموضوع",
    cats: { all: "الكل", opportunities: "الفرص", services: "خدماتنا", process: "الأسعار والإجراءات" },
    items: [
      {
        q: "ما هي الخدمات التي تقدّمونها؟",
        cat: "services",
        icon: "list",
        a: "نساعد الطلبة على اكتشاف الفرص الدولية وتحضير ملفات ترشحهم لها، بما في ذلك المنح الدراسية والتربصات وبرامج التبادل والمدارس الصيفية. كما نرافقهم في السير الذاتية ورسائل التحفيز والمقالات والترشحات.",
      },
      {
        q: "ما هي البلدان التي تغطّونها؟",
        cat: "opportunities",
        icon: "globe",
        a: "نستكشف الفرص في كل أنحاء العالم، بما في ذلك أوروبا والولايات المتحدة وكندا والمملكة المتحدة. تعتمد الخيارات المتاحة على ملفك وأهليتك ومتطلبات البرامج.",
      },
      {
        q: "هل أنا مؤهّل للفرص الدولية؟",
        cat: "opportunities",
        icon: "check",
        a: "توجد فرص لمختلف المسارات الأكاديمية ومستويات الخبرة. نساعدك على تقييم أهليتك وإيجاد البرامج التي تناسب ملفك. كل رحلة تبدأ من مكان ما!",
      },
      {
        q: "كم تكلّف خدماتكم؟",
        cat: "process",
        icon: "wallet",
        a: "تعتمد أسعارنا على الفرصة المستهدفة ومدى تعقيد ترشحك ومستوى المرافقة الذي تحتاجه. نقدّم باقات مختلفة، من المساعدة في وثيقة واحدة إلى المرافقة الكاملة لترشحك. تواصل معنا للحصول على عرض سعر مخصص.",
      },
      {
        q: "هل يمكنكم مساعدتي في إيجاد منح ممولة بالكامل؟",
        cat: "opportunities",
        icon: "star",
        a: "نعم! نساعدك على استكشاف المنح الممولة كليًا أو جزئيًا التي تناسب ملفك. حسب البرنامج، قد يغطي التمويل رسوم الدراسة أو السكن أو السفر أو مصاريف المعيشة. قد تكون فرصتك القادمة في انتظارك!",
      },
      {
        q: "هل يمكنكم مساعدتي في سيرتي الذاتية ورسالة التحفيز والمقالات؟",
        cat: "services",
        icon: "doc",
        a: "بالتأكيد! نقدّم مرافقة شخصية لمساعدتك على إعداد سيرة ذاتية احترافية ورسائل تحفيز مقنعة ومقالات أصيلة تبرز نقاط قوتك وإنجازاتك وطموحاتك.",
      },
      {
        q: "هل يمكنني الترشح دون شهادة في اللغة الإنجليزية؟",
        cat: "opportunities",
        icon: "cap",
        a: "نعم، بالنسبة لبعض الفرص. تختلف المتطلبات من برنامج لآخر، وبعضها يقبل إثباتات بديلة لمستواك في الإنجليزية. سنساعدك على تحديد الفرص التي تناسب مستواك اللغوي ومؤهلاتك.",
      },
      {
        q: "هل تساعدون في طلبات التأشيرة؟",
        cat: "services",
        icon: "plane",
        a: "نعم! حسب باقتك، نقدّم لك النصائح حول شروط التأشيرة والوثائق الداعمة وتحضير طلبك. قرار منح التأشيرة يعود للسلطات المختصة ولا يمكن ضمانه.",
      },
      {
        q: "كيف تسير المرافقة؟",
        cat: "process",
        icon: "path",
        a: "طريقتنا بسيطة:",
        steps: ["تقييم الملف", "البحث عن الفرص", "اختيار الباقة", "تحضير الترشح", "المرافقة حتى الإيداع"],
        outro: "نرافقك طوال المراحل المتفق عليها لتتقدّم بكل ثقة.",
      },
      {
        q: "ماذا لو لم يكن ملفي قويًا بما يكفي؟",
        cat: "opportunities",
        icon: "user",
        a: "لا تستهن بقدراتك! سنساعدك على تحديد نقاط قوتك وتحسين ترشحك واستكشاف الفرص المناسبة لك. لا تحتاج إلى ملف مثالي لتبدأ — تحتاج إلى التوجيه الصحيح والرغبة في التطور.",
      },
    ],
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "فصلك الجديد يبدأ هنا",
    lead: "لديك أسئلة حول المنح أو وثائق ترشحك؟ تواصل مع فريقنا للحصول على مرافقة شخصية.",
    whatsapp: "واتساب",
    journey: {
      pass: "بطاقة الصعود",
      from: "من",
      fromValue: "حلمك",
      to: "إلى",
      toValue: "العالم",
      passenger: "المسافر",
      passengerValue: "أنت",
      session: "الجلسة",
      sessionValue: "30–45 دقيقة",
      gate: "البوابة",
      gateValue: "مفتوحة",
      title: "مقعدك في انتظارك",
      text: "اخطُ الخطوة الأولى، ودعنا نرافقك طوال الطريق. احجز استشارتك الشخصية ولنبنِ معًا خطواتك القادمة.",
      perks: ["استشارة فردية", "خطة واضحة لترشحك", "إجابات عن كل أسئلتك"],
      cta: "ابدأ رحلتك",
    },
  },
  footer: {
    quickLinks: "روابط سريعة",
    contact: "تواصل معنا",
    footerNav: "تذييل الصفحة",
    social: "شبكات التواصل الاجتماعي",
    socialOn: "Go4Visa على",
    legalNav: "معلومات قانونية",
    owner: "مقاول ذاتي، الجزائر",
    kind: "مكتب استشارات تعليمية مستقل",
    notAffiliated: "لا علاقة لنا بأي كفيل أو جامعة أو برنامج أو حكومة",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    closing: "مستقبلك بلا حدود.",
  },
  consent: {
    booking: "أوافق على أن تعالج Go4Visa معلوماتي للرد على طلبي، وفقًا لـ{privacy}.",
    feedback: "أوافق على أن تعالج Go4Visa رسالتي، وفقًا لـ{privacy}.",
    newsletter: "أوافق على تلقّي رسائل Go4Visa حول الفرص الجديدة وعلى معالجة بريدي الإلكتروني وفقًا لـ{privacy}.",
    privacy: "سياسة الخصوصية",
    required: "يرجى تحديد المربع للمتابعة.",
  },
  booking: {
    metaTitle: "احجز استشارتك",
    metaDescription:
      "احجز استشارة شخصية مدتها 30 إلى 45 دقيقة مع Go4Visa لاستكشاف فرصتك الدولية وشروطها وخطواتك القادمة.",
    eyebrow: "استشارة مدفوعة · 30–45 دقيقة",
    title: "احجز استشارتك حول فرصتك الدولية",
    lead: "هل أنت مستعد للخطوة التالية نحو فرصتك الدولية؟ رحلتك تبدأ بالتوجيه الصحيح. تساعدك هذه الاستشارة الشخصية على استكشاف الفرصة التي اخترتها، وفهم إجراءات الترشح، وتوضيح الشروط، وتحديد خطواتك القادمة.",
    agendaTitle: "خلال الجلسة، سنقوم بـ",
    agenda: [
      "مناقشة أهدافك والفرصة التي اخترتها.",
      "استكشاف شروط الأهلية وإجراءات الترشح.",
      "الإجابة عن أسئلتك وتبديد شكوكك.",
      "بناء خطة واضحة لتتقدّم بثقة.",
    ],
    price: "سعر الاستشارة",
    priceNote: "لا شيء لتدفعه الآن: لا يُطلب أي دفع أو وصل لإرسال هذه الاستمارة.",
    bubbleFrom: "فريق Go4Visa",
    nextSteps:
      "بعد إرسال طلبك، سيتواصل معك فريقنا عبر واتساب خلال 24 إلى 48 ساعة لمشاركة معلومات الدفع. بمجرد تأكيد الدفع، ستتلقى رابط حجز لاختيار تاريخ ووقت استشارتك المفضّلين.",
    signoff: "رحلتك تبدأ من هنا. Go4IT! ✈️",
    formTitle: "استمارة الحجز",
    formLead:
      "املأ هذه الاستمارة القصيرة حتى نفهم وضعك ونحضّر استشارة تناسبك. يرجى تقديم معلومات دقيقة لنستفيد من وقتنا معًا على أكمل وجه.",
    requiredNote: "جميع الأسئلة إجبارية.",
    steps: ["معلوماتك", "فرصتك"],
    q: {
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      whatsapp: "رقم الواتساب (مع رمز البلد)",
      opportunity: "ما هي الفرصة التي تريد مناقشتها؟",
      opportunityHint: "مثال: منحة دراسية، برنامج تبادل أو برنامج صيفي",
      reason: "لماذا تهتم بهذه الفرصة؟",
      help: "في ماذا تحتاج إلى المساعدة أكثر؟",
      helpOther: "يرجى التوضيح",
      question: "ما هو أكبر سؤال أو قلق لديك؟",
    },
    helpOptions: {
      requirements: "فهم الفرصة وشروطها",
      application: "إجراءات الترشح والتأشيرة",
      essays: "رسالة التحفيز أو المقالات",
      finding: "إيجاد الفرص المناسبة",
      interview: "التحضير للمقابلات",
      documents: "وثائق الترشح والمزيد",
      other: "أخرى",
    },
    send: "إرسال الحجز",
    sending: "جارٍ الإرسال…",
    sentTitle: "تم استلام حجزك!",
    sentText:
      "شكرًا لك — لقد استلمنا استمارتك. سيتواصل معك فريقنا عبر واتساب خلال 24 إلى 48 ساعة لمشاركة معلومات الدفع.",
    backHome: "العودة إلى الصفحة الرئيسية",
    checkForm: "يرجى التحقق من الأسئلة المشار إليها.",
    genericError: "حدث خطأ ما.",
    closing: "رحلتك الدولية تستحق التحضير الجيد. لنخطُ الخطوة التالية معًا!",
  },
  detail: {
    breadcrumb: "مسار التنقل",
    home: "الرئيسية",
    apply: "ترشّح مع Go4Visa",
    seeServices: "اكتشف خدماتنا",
    fundedBy: "الجهة المموّلة",
  },
  pages: {
    howItWorks: {
      metaTitle: "كيف نعمل",
      metaDescription:
        "كيف ترافقك Go4Visa خطوة بخطوة، من فكرتك الأولى حتى السفر إلى الخارج.",
      eyebrow: "كيف نعمل",
      title: "رحلتك إلى الخارج، خطوة بخطوة",
      lead: "من أسئلتك الأولى إلى يوم سفرك: هكذا نرافقك.",
      heroTitleA: "رحلتك،",
      heroTitleB: "بإرشادنا.",
      heroLead: "من اكتشاف الفرصة المناسبة إلى التحضير للسفر، نرافقك في كل خطوة بدعم شخصي وتوجيه متخصص.",
      book: "احجز استشارة",
      explore: "تصفح المنح",
      cta: {
        title: "مستعد لبدء رحلتك؟",
        text: "لنستكشف معًا الفرص التي تناسب أهدافك ونساعدك على الخطوة التالية نحو مستقبلك في الخارج.",
        contact: "تواصل معنا",
      },
      disclaimer: "قرارات القبول والتأشيرة تتخذها الجامعات والبرامج والسفارات وحدها، ولا يمكن ضمانها.",
    },
    faq: {
      metaTitle: "الأسئلة الشائعة",
      metaDescription:
        "إجابات عن أكثر أسئلة الطلبة شيوعًا حول المنح والأهلية وخدماتنا وأسعارنا وإجراءات الترشح مع Go4Visa.",
    },
    cta: {
      title: "مستعد للخطوة التالية؟",
      text: "احجز استشارة شخصية، أو تواصل معنا إن كانت لديك أسئلة أخرى.",
      contact: "تواصل معنا",
    },
  },
  notFound: {
    title: "هذه الصفحة طارت بعيدًا",
    back: "العودة إلى الصفحة الرئيسية",
  },
};

const dictionaries: Record<Locale, Dict> = { en, fr, ar };

export function getDictionary(lang: Locale): Dict {
  return dictionaries[lang];
}
