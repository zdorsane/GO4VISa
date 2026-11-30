/**
 * Privacy Policy and Terms of Service (/[lang]/privacy, /[lang]/terms).
 *
 * TODO(content): drafts written from what the site actually does with personal data
 * (booking form → Google Sheet, feedback and newsletter → database, hosting on Vercel,
 * one language cookie). Replace with the client's final texts when they arrive and
 * update `updated` below.
 */
import { site } from "./content";
import type { Locale } from "./i18n";

export type LegalDoc = {
  title: string;
  metaDescription: string;
  updatedLabel: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
};

export type LegalKind = "privacy" | "terms";

/** Date of the current version of both texts. */
export const updated = "2026-11-28";

const email = site.email;

const docs: Record<LegalKind, Record<Locale, LegalDoc>> = {
  privacy: {
    en: {
      title: "Privacy Policy",
      metaDescription: "How Go4Visa collects, uses and protects the personal information you share on go4visa.net.",
      updatedLabel: "Last updated",
      intro: `This policy explains what personal information Go4Visa collects on ${site.domain}, why, and the choices you have. Go4Visa is run by ${site.owner}, auto-entrepreneur in Algeria, who is responsible for this information.`,
      sections: [
        {
          title: "What we collect",
          paragraphs: [
            "Consultation booking form: your full name, e-mail address, WhatsApp number, the opportunity you are interested in, why it interests you, the help you need and your question.",
            "Feedback form: your name, your message and the rating you choose.",
            "Newsletter: your e-mail address and the language of the site.",
            "Like any website, our host automatically records technical data (IP address, browser, pages visited) in its server logs, for security and to keep the site running.",
          ],
        },
        {
          title: "Why we use it",
          paragraphs: [
            "To answer your request, contact you about your consultation (by WhatsApp or e-mail) and prepare it; to read and moderate feedback; to send the newsletter you asked for. We only process this information because you ticked the consent box on the form, and only for these purposes.",
            "We do not sell your information, we do not use it for advertising, and we never send it to universities, programmes, sponsors or embassies: you submit your own applications.",
          ],
        },
        {
          title: "Who processes it",
          paragraphs: [
            "Only the Go4Visa team reads your information. It is stored with the technical providers that run the site: Vercel (hosting), Neon (database, for feedback and the newsletter) and Google (the spreadsheet that receives consultation bookings). These providers may store data outside Algeria; they act on our instructions only.",
          ],
        },
        {
          title: "How long we keep it",
          paragraphs: [
            "Booking and feedback information: as long as needed to handle your request and follow up with you, and at most two years after our last contact. Newsletter: until you unsubscribe, which you can do in one click from any e-mail.",
          ],
        },
        {
          title: "Cookies",
          paragraphs: [
            "The site uses one cookie to remember the language you chose, and your browser stores your light or dark display choice. We use no advertising or tracking cookies.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            `Under Algerian Law No. 18-07 of 10 June 2018 on the protection of personal data, you can ask to access, correct or delete your information, or object to its use, at any time. Write to ${email}; we answer within one month.`,
          ],
        },
        {
          title: "Changes",
          paragraphs: ["We may update this policy. The date at the top shows the current version."],
        },
      ],
    },
    fr: {
      title: "Politique de confidentialité",
      metaDescription: "Comment Go4Visa collecte, utilise et protège les informations personnelles que vous partagez sur go4visa.net.",
      updatedLabel: "Dernière mise à jour",
      intro: `Cette politique explique quelles informations personnelles Go4Visa collecte sur ${site.domain}, pourquoi, et quels sont vos choix. Go4Visa est exploité par ${site.owner}, auto-entrepreneur en Algérie, responsable de ces informations.`,
      sections: [
        {
          title: "Ce que nous collectons",
          paragraphs: [
            "Formulaire de réservation de consultation : votre nom complet, votre adresse e-mail, votre numéro WhatsApp, l'opportunité qui vous intéresse, pourquoi elle vous intéresse, l'aide dont vous avez besoin et votre question.",
            "Formulaire d'avis : votre nom, votre message et la note choisie.",
            "Newsletter : votre adresse e-mail et la langue du site.",
            "Comme tout site, notre hébergeur enregistre automatiquement des données techniques (adresse IP, navigateur, pages consultées) dans ses journaux, pour la sécurité et le bon fonctionnement du site.",
          ],
        },
        {
          title: "Pourquoi nous les utilisons",
          paragraphs: [
            "Pour répondre à votre demande, vous contacter au sujet de votre consultation (par WhatsApp ou e-mail) et la préparer ; pour lire et modérer les avis ; pour envoyer la newsletter demandée. Nous ne traitons ces informations que parce que vous avez coché la case de consentement du formulaire, et uniquement dans ces buts.",
            "Nous ne vendons pas vos informations, ne les utilisons pas à des fins publicitaires et ne les transmettons jamais aux universités, programmes, sponsors ou ambassades : vous déposez vous-même vos candidatures.",
          ],
        },
        {
          title: "Qui les traite",
          paragraphs: [
            "Seule l'équipe Go4Visa lit vos informations. Elles sont stockées chez les prestataires techniques du site : Vercel (hébergement), Neon (base de données, pour les avis et la newsletter) et Google (le tableur qui reçoit les réservations). Ces prestataires peuvent stocker des données hors d'Algérie ; ils agissent uniquement sur nos instructions.",
          ],
        },
        {
          title: "Durée de conservation",
          paragraphs: [
            "Réservations et avis : le temps nécessaire pour traiter votre demande et assurer le suivi, et au plus deux ans après notre dernier contact. Newsletter : jusqu'à votre désinscription, possible en un clic depuis chaque e-mail.",
          ],
        },
        {
          title: "Cookies",
          paragraphs: [
            "Le site utilise un seul cookie pour mémoriser la langue choisie, et votre navigateur garde votre choix d'affichage clair ou sombre. Aucun cookie publicitaire ou de suivi n'est utilisé.",
          ],
        },
        {
          title: "Vos droits",
          paragraphs: [
            `Conformément à la loi algérienne n° 18-07 du 10 juin 2018 relative à la protection des données à caractère personnel, vous pouvez à tout moment demander l'accès à vos informations, leur rectification ou leur suppression, ou vous opposer à leur utilisation. Écrivez à ${email} ; nous répondons sous un mois.`,
          ],
        },
        {
          title: "Modifications",
          paragraphs: ["Nous pouvons mettre à jour cette politique. La date en haut de page indique la version en vigueur."],
        },
      ],
    },
    ar: {
      title: "سياسة الخصوصية",
      metaDescription: "كيف تجمع Go4Visa المعلومات الشخصية التي تشاركها على go4visa.net وكيف تستخدمها وتحميها.",
      updatedLabel: "آخر تحديث",
      intro: `توضّح هذه السياسة المعلومات الشخصية التي تجمعها Go4Visa على ${site.domain}، وسبب جمعها، والخيارات المتاحة لك. يدير Go4Visa ${site.owner}، مقاول ذاتي في الجزائر، وهو المسؤول عن هذه المعلومات.`,
      sections: [
        {
          title: "ما الذي نجمعه",
          paragraphs: [
            "استمارة حجز الاستشارة: اسمك الكامل، بريدك الإلكتروني، رقم الواتساب، الفرصة التي تهمّك وسبب اهتمامك بها، المساعدة التي تحتاجها وسؤالك.",
            "استمارة الرأي: اسمك ورسالتك والتقييم الذي تختاره.",
            "النشرة الإخبارية: بريدك الإلكتروني ولغة الموقع.",
            "كأي موقع، يسجّل مزوّد الاستضافة تلقائيًا بيانات تقنية (عنوان IP، المتصفح، الصفحات المزارة) لأغراض الأمان وحسن سير الموقع.",
          ],
        },
        {
          title: "لماذا نستخدمها",
          paragraphs: [
            "للرد على طلبك، والتواصل معك بخصوص استشارتك (عبر واتساب أو البريد الإلكتروني) وتحضيرها؛ ولقراءة الآراء ومراجعتها؛ ولإرسال النشرة التي طلبتها. لا نعالج هذه المعلومات إلا لأنك حددت مربع الموافقة في الاستمارة، ولهذه الأغراض فقط.",
            "لا نبيع معلوماتك، ولا نستخدمها لأغراض إعلانية، ولا نرسلها أبدًا إلى الجامعات أو البرامج أو الكفلاء أو السفارات: أنت من يودع ترشحاته بنفسه.",
          ],
        },
        {
          title: "من يعالجها",
          paragraphs: [
            "فريق Go4Visa وحده يطّلع على معلوماتك. تُخزَّن لدى المزوّدين التقنيين للموقع: Vercel (الاستضافة)، وNeon (قاعدة البيانات للآراء والنشرة)، وGoogle (جدول البيانات الذي يستقبل الحجوزات). قد يخزّن هؤلاء المزوّدون البيانات خارج الجزائر، ويعملون وفق تعليماتنا فقط.",
          ],
        },
        {
          title: "مدة الاحتفاظ",
          paragraphs: [
            "معلومات الحجز والآراء: المدة اللازمة لمعالجة طلبك ومتابعته، وبحدّ أقصى سنتين بعد آخر تواصل بيننا. النشرة: إلى أن تلغي اشتراكك، وهو ممكن بنقرة واحدة من أي رسالة.",
          ],
        },
        {
          title: "ملفات تعريف الارتباط",
          paragraphs: [
            "يستخدم الموقع ملف تعريف ارتباط واحدًا لتذكّر اللغة التي اخترتها، ويحفظ متصفحك اختيارك للوضع الفاتح أو الداكن. لا نستخدم أي ملفات إعلانية أو للتتبع.",
          ],
        },
        {
          title: "حقوقك",
          paragraphs: [
            `طبقًا للقانون الجزائري رقم 18-07 المؤرخ في 10 يونيو 2018 المتعلق بحماية الأشخاص الطبيعيين في مجال معالجة المعطيات ذات الطابع الشخصي، يمكنك في أي وقت طلب الاطلاع على معلوماتك أو تصحيحها أو حذفها، أو الاعتراض على استخدامها. راسلنا على ${email}؛ نرد خلال شهر.`,
          ],
        },
        {
          title: "التعديلات",
          paragraphs: ["قد نحدّث هذه السياسة. يشير التاريخ في أعلى الصفحة إلى النسخة السارية."],
        },
      ],
    },
  },
  terms: {
    en: {
      title: "Terms of Service",
      metaDescription: "The terms that apply when you use go4visa.net and Go4Visa's guidance services.",
      updatedLabel: "Last updated",
      intro: `These terms apply to the use of ${site.domain} and to the services of Go4Visa, run by ${site.owner}, auto-entrepreneur in Algeria. By using the site or booking a consultation, you accept them.`,
      sections: [
        {
          title: "What Go4Visa does",
          paragraphs: [
            "Go4Visa is an independent educational consultancy. We guide students as they look for international opportunities and prepare their applications: advice, feedback on documents, interview practice and guidance through the visa process.",
            "We are not a visa sponsor, an employer, a university or a government office, and we are not an official representative of any of them. We are not affiliated with any sponsor, university, programme or government.",
          ],
        },
        {
          title: "No guarantee of results",
          paragraphs: [
            "Acceptance, placement, funding and visas are decided only by the organisations, universities and embassies concerned. Go4Visa cannot guarantee any decision, and fees are not linked to a result.",
          ],
        },
        {
          title: "Your responsibilities",
          paragraphs: [
            "You give accurate information and remain the author of your documents. You complete, sign and submit your own applications and attend your own interviews: we never apply, sign or attend an interview in your place. You check the requirements and deadlines on each organisation's official website.",
          ],
        },
        {
          title: "Opportunities listed on the site",
          paragraphs: [
            "Opportunities on the site are run by their own organisations. We present them for information and link to the official sources; details can change at any time, so always rely on the official page before applying.",
          ],
        },
        {
          title: "Prices and payment",
          paragraphs: [
            "The price of a consultation is shown on the booking page. Nothing is paid on the site: after a booking, we share the payment details on WhatsApp, and the consultation date is set once payment is confirmed. Other services are quoted individually before any work starts.",
          ],
        },
        {
          title: "Site content",
          paragraphs: [
            "Texts, logo and visuals of the site belong to Go4Visa or are used with permission (photo credits are given where required). Do not reuse them without our agreement.",
          ],
        },
        {
          title: "Liability",
          paragraphs: [
            "We take care to keep the site accurate and available but cannot guarantee that it is free of errors or interruptions. Go4Visa is not responsible for the content of external websites or for decisions made by third parties.",
          ],
        },
        {
          title: "Applicable law and contact",
          paragraphs: [`These terms are governed by Algerian law. For any question, write to ${email}.`],
        },
      ],
    },
    fr: {
      title: "Conditions d'utilisation",
      metaDescription: "Les conditions applicables à l'utilisation de go4visa.net et aux services d'accompagnement de Go4Visa.",
      updatedLabel: "Dernière mise à jour",
      intro: `Ces conditions s'appliquent à l'utilisation de ${site.domain} et aux services de Go4Visa, exploité par ${site.owner}, auto-entrepreneur en Algérie. En utilisant le site ou en réservant une consultation, vous les acceptez.`,
      sections: [
        {
          title: "Ce que fait Go4Visa",
          paragraphs: [
            "Go4Visa est un cabinet de conseil en éducation indépendant. Nous accompagnons les étudiants dans la recherche d'opportunités internationales et la préparation de leurs candidatures : conseils, retours sur les documents, entraînement aux entretiens et accompagnement dans les démarches de visa.",
            "Nous ne sommes ni un sponsor de visa, ni un employeur, ni une université, ni une administration, et nous ne sommes le représentant officiel d'aucun d'entre eux. Nous n'avons de lien avec aucun sponsor, université, programme ou gouvernement.",
          ],
        },
        {
          title: "Aucune garantie de résultat",
          paragraphs: [
            "L'acceptation, le placement, le financement et les visas sont décidés uniquement par les organismes, universités et ambassades concernés. Go4Visa ne peut garantir aucune décision, et les tarifs ne dépendent pas d'un résultat.",
          ],
        },
        {
          title: "Vos responsabilités",
          paragraphs: [
            "Vous fournissez des informations exactes et restez l'auteur de vos documents. Vous remplissez, signez et déposez vous-même vos candidatures et vous vous présentez vous-même à vos entretiens : nous ne postulons, ne signons et ne passons jamais d'entretien à votre place. Vous vérifiez les conditions et les dates limites sur le site officiel de chaque organisme.",
          ],
        },
        {
          title: "Opportunités présentées sur le site",
          paragraphs: [
            "Les opportunités présentées sur le site sont gérées par leurs propres organismes. Nous les présentons à titre d'information avec un lien vers les sources officielles ; les détails peuvent changer à tout moment, fiez-vous donc toujours à la page officielle avant de postuler.",
          ],
        },
        {
          title: "Tarifs et paiement",
          paragraphs: [
            "Le prix d'une consultation est indiqué sur la page de réservation. Rien n'est payé sur le site : après une réservation, nous communiquons les informations de paiement sur WhatsApp, et la date de la consultation est fixée une fois le paiement confirmé. Les autres services font l'objet d'un devis avant tout travail.",
          ],
        },
        {
          title: "Contenu du site",
          paragraphs: [
            "Les textes, le logo et les visuels du site appartiennent à Go4Visa ou sont utilisés avec autorisation (les crédits photo sont indiqués quand ils sont requis). Ne les réutilisez pas sans notre accord.",
          ],
        },
        {
          title: "Responsabilité",
          paragraphs: [
            "Nous veillons à l'exactitude et à la disponibilité du site sans pouvoir garantir l'absence d'erreurs ou d'interruptions. Go4Visa n'est pas responsable du contenu des sites externes ni des décisions prises par des tiers.",
          ],
        },
        {
          title: "Droit applicable et contact",
          paragraphs: [`Ces conditions sont régies par le droit algérien. Pour toute question, écrivez à ${email}.`],
        },
      ],
    },
    ar: {
      title: "شروط الاستخدام",
      metaDescription: "الشروط المطبّقة على استخدام go4visa.net وعلى خدمات المرافقة التي تقدّمها Go4Visa.",
      updatedLabel: "آخر تحديث",
      intro: `تسري هذه الشروط على استخدام ${site.domain} وعلى خدمات Go4Visa التي يديرها ${site.owner}، مقاول ذاتي في الجزائر. باستخدامك للموقع أو حجزك لاستشارة، فإنك تقبلها.`,
      sections: [
        {
          title: "ما الذي تقدّمه Go4Visa",
          paragraphs: [
            "Go4Visa مكتب استشارات تعليمية مستقل. نرافق الطلبة في البحث عن الفرص الدولية وتحضير ملفات ترشحهم: نصائح، وملاحظات على الوثائق، وتدريب على المقابلات، ومرافقة في إجراءات التأشيرة.",
            "لسنا كفيلًا للتأشيرة ولا صاحب عمل ولا جامعة ولا إدارة حكومية، ولسنا ممثلًا رسميًا لأيّ منها. لا علاقة لنا بأي كفيل أو جامعة أو برنامج أو حكومة.",
          ],
        },
        {
          title: "لا ضمان للنتائج",
          paragraphs: [
            "القبول والتوظيف والتمويل والتأشيرات تقررها حصريًا الهيئات والجامعات والسفارات المعنية. لا يمكن لـGo4Visa ضمان أي قرار، والأسعار لا ترتبط بأي نتيجة.",
          ],
        },
        {
          title: "مسؤولياتك",
          paragraphs: [
            "تقدّم معلومات صحيحة وتبقى صاحب وثائقك. أنت من يملأ ترشحاته ويوقّعها ويودعها ويحضر مقابلاته بنفسه: لا نترشح ولا نوقّع ولا نحضر أي مقابلة مكانك أبدًا. تتحقق من الشروط والمواعيد النهائية على الموقع الرسمي لكل هيئة.",
          ],
        },
        {
          title: "الفرص المعروضة على الموقع",
          paragraphs: [
            "الفرص المعروضة على الموقع تديرها هيئاتها الخاصة. نعرضها للإعلام مع رابط إلى مصادرها الرسمية؛ وقد تتغير التفاصيل في أي وقت، لذا اعتمد دائمًا على الصفحة الرسمية قبل الترشح.",
          ],
        },
        {
          title: "الأسعار والدفع",
          paragraphs: [
            "سعر الاستشارة مذكور في صفحة الحجز. لا يتم أي دفع على الموقع: بعد الحجز نرسل لك معلومات الدفع عبر واتساب، ويُحدَّد موعد الاستشارة بعد تأكيد الدفع. الخدمات الأخرى يُقدَّم لها عرض سعر قبل بدء أي عمل.",
          ],
        },
        {
          title: "محتوى الموقع",
          paragraphs: [
            "النصوص والشعار والصور ملك لـGo4Visa أو مستخدمة بإذن (مع ذكر مصادر الصور عند الاقتضاء). لا تُعِد استخدامها دون موافقتنا.",
          ],
        },
        {
          title: "المسؤولية",
          paragraphs: [
            "نحرص على دقة الموقع وتوفّره دون أن نضمن خلوّه من الأخطاء أو الانقطاعات. لا تتحمل Go4Visa مسؤولية محتوى المواقع الخارجية ولا القرارات التي تتخذها أطراف أخرى.",
          ],
        },
        {
          title: "القانون المطبّق والتواصل",
          paragraphs: [`تخضع هذه الشروط للقانون الجزائري. لأي سؤال، راسلنا على ${email}.`],
        },
      ],
    },
  },
};

export function getLegalDoc(kind: LegalKind, lang: Locale): LegalDoc {
  return docs[kind][lang];
}
