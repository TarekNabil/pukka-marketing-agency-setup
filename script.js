const translations = {
  en: {
    langButton: "العربية",
    "nav.about": "About",
    "nav.work": "Work",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "hero.brand": "PUKKA",
    "hero.subtitle": "Marketing Agency",
    "hero.copy": "We design meaningful digital experiences and high-converting campaigns that turn attention into measurable growth.",
    "hero.ctaWork": "Explore Projects",
    "hero.ctaContact": "Let’s Talk",
    "about.eyebrow": "Who We Are",
    "about.title": "Built for smart brand growth",
    "about.copy1": "PUKKA was founded to help brands thrive through bold creative thinking, digital clarity, and highly efficient execution.",
    "about.copy2": "We deliver digital marketing strategy, paid media, content production, and performance optimization with a focus on quality and sustainable results.",
    "stats.years": "Years of action",
    "stats.campaigns": "Campaigns launched",
    "stats.platforms": "Core platforms",
    "services.eyebrow": "Our Services",
    "services.title": "Marketing solutions that move business forward",
    "work.eyebrow": "Portfolio",
    "work.title": "Selected client stories",
    "values.eyebrow": "Our values",
    "values.title": "What drives us",
    "method.eyebrow": "Process",
    "method.title": "How we transform ideas into momentum",
    "process.discovery": "Discovery",
    "process.discoveryText": "We study your market, audience, and goals before building a roadmap.",
    "process.strategy": "Strategy",
    "process.strategyText": "We define the message, funnel, and media plan that fits your growth stage.",
    "process.execution": "Execution",
    "process.executionText": "We launch creative, paid media, and content with clear KPI tracking.",
    "process.optimize": "Optimization",
    "process.optimizeText": "We optimize based on data and continuously improve performance.",
    "contact.eyebrow": "Contact",
    "contact.title": "Let’s build your next growth chapter",
    "contact.address": "Minya - Beni Mazar - Al E'dadeya Banat St. - Next to Om Al Mo'meneen School"
  },
  ar: {
    langButton: "English",
    "nav.about": "من نحن",
    "nav.work": "الأعمال",
    "nav.services": "الخدمات",
    "nav.contact": "تواصل",
    "hero.brand": "بوكا",
    "hero.subtitle": "وكالة تسويق",
    "hero.copy": "نصمم تجارب رقمية ذات معنى وحملات عالية التحويل تساهم في تحويل الانتباه إلى نمو مستدام.",
    "hero.ctaWork": "استعرض الأعمال",
    "hero.ctaContact": "تواصل معنا",
    "about.eyebrow": "من نحن",
    "about.title": "بنيت من أجل نمو ذكي",
    "about.copy1": "تأسست شركة بوكا لمساعدة العلامات التجارية على النمو عبر إبداع جريء ووضوح رقمي وتنفيذ فعّال.",
    "about.copy2": "نقدم استراتيجيات تسويق رقمية، إعلانات مدفوعة، إنتاج محتوى، وتحسين الأداء مع تركيز على الجودة والنمو المستدام.",
    "stats.years": "سنوات من العمل",
    "stats.campaigns": "حملات تم إطلاقها",
    "stats.platforms": "منصات أساسية",
    "services.eyebrow": "خدماتنا",
    "services.title": "حلول تسويقية تدفع الأعمال للأمام",
    "work.eyebrow": "الأعمال",
    "work.title": "قصص عملائنا المختارة",
    "values.eyebrow": "قيمنا",
    "values.title": "ما الذي يحركنا",
    "method.eyebrow": "العملية",
    "method.title": "كيف نحول الأفكار إلى زخماً",
    "process.discovery": "الاستكشاف",
    "process.discoveryText": "نراجع السوق والجمهور والأهداف قبل بناء خارطة الطريق.",
    "process.strategy": "الاستراتيجية",
    "process.strategyText": "نحدد الرسالة والقناة والخطة التسويقية المناسبة لمرحلة النمو.",
    "process.execution": "التنفيذ",
    "process.executionText": "نطلق المحتوى والإعلانات وصور العلامة مع متابعة دقيقة للأداء.",
    "process.optimize": "التحسين",
    "process.optimizeText": "نستمر في تحسين الأداء بناءً على البيانات والتجارب المستمرة.",
    "contact.eyebrow": "تواصل",
    "contact.title": "لنبدأ فصل النمو التالي",
    "contact.address": "المنيا - بني مزار - ش الإعدادية بنات - بجوار مدرسة أم المؤمنين"
  }
};

const projects = [
  { arName: "نوليدج بني مزار", enName: "Knowledge Beni Mazar", arType: "تعليمي", enType: "Education", video: "https://www.w3schools.com/html/mov_bbb.mp4", links: [{ label: "Facebook", url: "https://www.facebook.com/knowledgebanimazar/" }] },
  { arName: "دوبامين", enName: "Dopamin", arType: "مطعم / كافيه", enType: "Restaurant / Cafe", video: "https://www.w3schools.com/html/movie.mp4", links: [{ label: "Instagram", url: "https://www.instagram.com/dopamin_101/" }] },
  { arName: "كب كيك بوكا", enName: "Pukka Cup Cake", arType: "حلويات", enType: "Desserts", video: "https://www.w3schools.com/html/mov_bbb.mp4", links: [{ label: "Facebook", url: "https://www.facebook.com/cup.cake.pattisserie" }] },
  { arName: "زنجر", enName: "Zzinger", arType: "مطعم", enType: "Restaurant", video: "https://www.w3schools.com/html/movie.mp4", links: [{ label: "Instagram", url: "https://www.instagram.com/zzinger007" }] },
  { arName: "مول جدة", enName: "Mall Jeddah", arType: "تجزئة", enType: "Retail", video: "https://www.w3schools.com/html/mov_bbb.mp4", links: [{ label: "Instagram", url: "https://www.instagram.com/malljeddah754" }] },
  { arName: "هوتشي", enName: "Hotchi", arType: "أطعمة", enType: "Food", video: "https://www.w3schools.com/html/movie.mp4", links: [{ label: "Facebook", url: "https://www.facebook.com/Hotchi.eg/" }, { label: "Instagram", url: "https://www.instagram.com/hotchi_eg/" }] },
  { arName: "مزار جيت", enName: "Mazar Gate", arType: "خدمات محلية", enType: "Local Services", video: "https://www.w3schools.com/html/mov_bbb.mp4", links: [{ label: "Facebook", url: "https://www.facebook.com/profile.php?id=100083283095439" }] },
  { arName: "الحضانة اليابانية", enName: "Japanese Nursery", arType: "تعليمي", enType: "Education", video: "https://www.w3schools.com/html/movie.mp4", links: [{ label: "Facebook", url: "https://www.facebook.com/share/1FuDZCuwd5/" }] },
  { arName: "أبو علي", enName: "Abo Ali", arType: "مطعم", enType: "Restaurant", video: "https://www.w3schools.com/html/mov_bbb.mp4", links: [{ label: "Facebook", url: "https://www.facebook.com/share/1HTSHkSsbU/" }] }
];

const values = {
  en: ["Innovation", "Quality", "Professionalism", "Commitment", "Sustainable Growth", "Teamwork"],
  ar: ["الابتكار", "الجودة", "الاحترافية", "الالتزام", "النمو المستدام", "العمل الجماعي"]
};

const services = {
  en: [
    { title: "Brand Strategy", text: "Positioning, messaging, and funnel design for sustainable growth." },
    { title: "Paid Media", text: "Meta and Google campaigns that improve acquisition costs and conversion." },
    { title: "Social Media", text: "Content calendars, video formats, community management, and engagement." },
    { title: "Creative Production", text: "Campaign visuals, reels, and media assets that tell the brand story." },
    { title: "Real Estate Marketing", text: "End-to-end promotion for projects, developers, and property sales." },
    { title: "Tele-sales", text: "Performance-driven inbound and outbound call strategies for leads and sales." }
  ],
  ar: [
    { title: "استراتيجية العلامة", text: "وضع الرسالة والتسعير وتخطيط القناة للنمو المستدام." },
    { title: "الإعلانات المدفوعة", text: "حملات فيسبوك وجوجل تقلل تكلفة الاستحواذ وتحسن التحويل." },
    { title: "السوشيال ميديا", text: "جدولة المحتوى، الفيديوهات، وإدارة المجتمع لتعزيز التفاعل." },
    { title: "الإنتاج الإبداعي", text: "تصاميم وحملات ومقاطع فيديو تروي قصة العلامة التجارية." },
    { title: "التسويق العقاري", text: "ترويج متكامل للمشروعات والمطورين وعملية البيع." },
    { title: "تيلي سيلز", text: "استراتيجيات مبيعات داخلية وخارجية مدفوعة بالأداء." }
  ]
};

const projectsGrid = document.getElementById("projectsGrid");
const valuesList = document.getElementById("valuesList");
const servicesList = document.getElementById("servicesList");
const langToggle = document.getElementById("langToggle");

function renderProjects(lang) {
  projectsGrid.innerHTML = "";

  projects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card";

    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.muted = true;
    video.src = project.video;

    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.textContent = lang === "ar" ? project.arName : project.enName;

    const type = document.createElement("p");
    type.textContent = lang === "ar" ? project.arType : project.enType;

    const links = document.createElement("div");
    links.className = "project-links";

    project.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noreferrer noopener";
      a.textContent = link.label;
      links.appendChild(a);
    });

    content.append(title, type, links);
    article.append(video, content);
    projectsGrid.appendChild(article);
  });
}

function renderValues(lang) {
  valuesList.innerHTML = "";
  values[lang].forEach((entry) => {
    const item = document.createElement("div");
    item.className = "value-card";
    item.textContent = entry;
    valuesList.appendChild(item);
  });
}

function renderServices(lang) {
  servicesList.innerHTML = "";
  services[lang].forEach((item) => {
    const card = document.createElement("div");
    card.className = "service-card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const text = document.createElement("p");
    text.textContent = item.text;

    card.append(title, text);
    servicesList.appendChild(card);
  });
}

function applyTranslations(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const dictionary = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  langToggle.textContent = dictionary.langButton;
  renderProjects(lang);
  renderValues(lang);
  renderServices(lang);
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

let currentLang = "en";
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  applyTranslations(currentLang);
});

document.getElementById("year").textContent = new Date().getFullYear();
applyTranslations(currentLang);
setupReveal();
