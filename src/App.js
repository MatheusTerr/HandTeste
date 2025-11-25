import React, { useState } from "react";

const ArrowUpRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const HandLogo = ({ className }) => (
  <img
    src="https://ik.imagekit.io/6iz6c073z/Png%20sem%20fundo/Nome1.png?updatedAt=1750806629889"
    alt="Hand Agency Logo"
    className={`w-28 sm:w-40 md:w-48 lg:w-56 transform transition-transform duration-300 hover:scale-105 ${className}`}
    onError={(e) => {
      e.target.onerror = null;
      e.target.src = "https://placehold.co/150x40/efefef/black?text=Logo";
    }}
  />
);

const translations = {
  pt: {
    location: "SÃO PAULO • RIO DE JANEIRO",
    whatWeDo: "O QUE FAZEMOS",
    education: "EDUCAÇÃO",
    process: "METODOLOGIA",
    contact: "CONTATO",
    heroTitle: "HAND é uma agência de branding ESG",
    heroParagraph:
      "Construímos posicionamento, linguagem e estrutura de marca com estratégia, criatividade e coerência. Nosso trabalho é guiado por critérios claros: ambientais, sociais e de governança (ESG), alinhando identidade e resultado de forma objetiva.",
    heroBadge: "Marcas guiadas por impacto",
    heroCTA: "Fale com a HAND",
    heroSecondaryCTA: "Ver portfólio",
    servicesTitle: "O que fazemos",
    service1Title: "Consultoria e análise ESG",
    service2Title: "Eventos",
    service3Title: "Construção e estratégia de marca",
    service4Title: "Projetos criativos",
    service5Title: "Produção de conteúdo e educacional",
    serviceTagBranding: "BRANDING",
    serviceTagService: "SERVIÇO",
    educationTitle: "Educação também faz parte do nosso universo",
    educationParagraph:
      "Acreditamos no conhecimento como caminho para a transformação. Educação não é acessório, é essência. Marcas que ensinam, inspiram e geram valor são marcas que permanecem.",
    watchCourse: "Assista nosso curso",
    esgSlogan: "ESGwashing é cafona e a gente tem bom gosto",
    metricsTitle: "Impacto em números",
    metric1Label: "Projetos lançados",
    metric2Label: "Anos guiando marcas",
    metric3Label: "Workshops facilitados",
    processTitle: "Como trabalhamos",
    processIntro:
      "Criamos jornadas colaborativas, transparentes e orientadas por dados para entregar valor desde o primeiro encontro.",
    processStep1Title: "Diagnóstico guiado por ESG",
    processStep1Desc:
      "Mapeamos riscos, oportunidades e priorizamos temas materiais para seu negócio de forma prática.",
    processStep2Title: "Estratégia e identidade",
    processStep2Desc:
      "Construímos posicionamento, tom de voz e sistemas visuais que conectam propósito e execução.",
    processStep3Title: "Ativação e aprendizado",
    processStep3Desc:
      "Desdobramos campanhas, treinamentos e rotinas para manter a marca viva em todas as frentes.",
    contactCtaTitle: "Vamos criar a próxima história de impacto?",
    contactCtaSubtitle:
      "Envie um e-mail, marque uma call ou visite nosso estúdio. Temos café e uma escuta atenta.",
    contactEmail: "Escrever para a HAND",
    contactCall: "Agendar conversa",
    footerTagline: "Marcas guiadas por impacto positivo.",
    footerLocation: "São Paulo e Rio de Janeiro",
    footerContact: "Contato",
    footerOffices: "Escritórios",
    footerSaoPaulo: "São Paulo",
    footerRio: "Rio de Janeiro",
    footerQuickLinks: "Links rápidos",
    footerAbout: "O que fazemos",
    footerProcessNav: "Metodologia",
    footerEducationNav: "Educação",
    footerSocial: "Siga",
    footerGreeting: "Have a nice day",
    footerRights: "© 2025 HAND. Todos os direitos reservados."
  },
  en: {
    location: "SÃO PAULO • RIO DE JANEIRO",
    whatWeDo: "WHAT WE DO",
    education: "EDUCATION",
    process: "PROCESS",
    contact: "CONTACT",
    heroTitle: "HAND is an ESG branding agency",
    heroParagraph:
      "We build positioning, language, and brand structure with strategy, creativity, and coherence. Our work is guided by clear criteria: environmental, social, and governance (ESG), aligning identity and results objectively.",
    heroBadge: "Impact-led brand studio",
    heroCTA: "Talk to HAND",
    heroSecondaryCTA: "See our work",
    servicesTitle: "What we do",
    service1Title: "ESG consulting and analysis",
    service2Title: "Events",
    service3Title: "Brand building and strategy",
    service4Title: "Creative projects",
    service5Title: "Content and educational production",
    serviceTagBranding: "BRANDING",
    serviceTagService: "SERVICE",
    educationTitle: "Education is also part of our universe",
    educationParagraph:
      "We believe in knowledge as the path to transformation. Education is not an accessory, it is essence. Brands that teach, inspire, and generate value are brands that remain.",
    watchCourse: "Watch our course",
    esgSlogan: "ESGwashing is tacky and we have good taste",
    metricsTitle: "Impact by the numbers",
    metric1Label: "Projects launched",
    metric2Label: "Years guiding brands",
    metric3Label: "Workshops facilitated",
    processTitle: "How we work",
    processIntro:
      "We design collaborative, transparent and data-led journeys that deliver value from the first meeting.",
    processStep1Title: "ESG-led diagnosis",
    processStep1Desc:
      "We map risks, opportunities and prioritize material topics for your business in a pragmatic way.",
    processStep2Title: "Strategy and identity",
    processStep2Desc:
      "We craft positioning, voice and visual systems that connect purpose to execution.",
    processStep3Title: "Activation and learning",
    processStep3Desc:
      "We unfold campaigns, trainings and routines to keep the brand alive everywhere.",
    contactCtaTitle: "Ready to build the next impact story?",
    contactCtaSubtitle:
      "Send an email, book a call or visit our studio. We have coffee and an attentive ear.",
    contactEmail: "Write to HAND",
    contactCall: "Book a conversation",
    footerTagline: "Impact-led brands with a clear point of view.",
    footerLocation: "São Paulo and Rio de Janeiro",
    footerContact: "Contact",
    footerOffices: "Offices",
    footerSaoPaulo: "São Paulo",
    footerRio: "Rio de Janeiro",
    footerQuickLinks: "Quick links",
    footerAbout: "What we do",
    footerProcessNav: "Process",
    footerEducationNav: "Education",
    footerSocial: "Follow",
    footerGreeting: "Have a nice day",
    footerRights: "© 2025 HAND. All rights reserved."
  }
};

export default function App() {
  const [language, setLanguage] = useState("pt");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[language] || translations.pt;

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "pt" ? "en" : "pt"));

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const navItems = [
    { key: "location", className: "text-gray-500 text-xs", target: "hero" },
    { key: "whatWeDo", className: "text-black", target: "services" },
    { key: "process", className: "text-black", target: "process" },
    { key: "education", className: "text-black", target: "education" },
    { key: "contact", className: "text-black", target: "footer" },
  ];

  const serviceCards = [
    { id: 1, titleKey: "service1Title", tags: ["serviceTagBranding", "serviceTagService"], bgColor: "bg-[#d9d9d9]" },
    { id: 2, titleKey: "service2Title", tags: ["serviceTagBranding", "serviceTagService"], bgColor: "bg-[#ff4d4d]" },
    { id: 3, titleKey: "service3Title", tags: ["serviceTagBranding", "serviceTagService"], bgColor: "bg-[#d9d9d9]" },
    { id: 4, titleKey: "service4Title", tags: ["serviceTagBranding", "serviceTagService"], bgColor: "bg-[#ff4d4d]" },
    { id: 5, titleKey: "service5Title", tags: ["serviceTagBranding", "serviceTagService"], bgColor: "bg-[#d9d9d9]" },
  ];

  const metrics = [
    { value: "+120", labelKey: "metric1Label" },
    { value: "10", labelKey: "metric2Label" },
    { value: "300+", labelKey: "metric3Label" },
  ];

  const processSteps = [
    { titleKey: "processStep1Title", descKey: "processStep1Desc" },
    { titleKey: "processStep2Title", descKey: "processStep2Desc" },
    { titleKey: "processStep3Title", descKey: "processStep3Desc" },
  ];

  return (
    <div className="bg-[#F9F9F7] min-h-screen font-sans text-black">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <header className="flex justify-between items-center py-6 relative">
          <HandLogo />
          {/* Menu desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => scrollToSection(item.target)}
                className={`text-sm font-medium tracking-wider ${item.className}`}
              >
                {t[item.key]}
              </button>
            ))}
            <button
              onClick={toggleLanguage}
              className="bg-gray-200 text-black font-bold py-2 px-4 rounded-full transition-colors hover:bg-gray-300"
            >
              {language === "pt" ? "EN" : "PT"}
            </button>
          </nav>

          {/* Botão menu mobile */}
          <button
            className="md:hidden p-2 rounded-md bg-gray-200 hover:bg-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <div className="space-y-1">
              <span className="block w-6 h-0.5 bg-black"></span>
              <span className="block w-6 h-0.5 bg-black"></span>
              <span className="block w-6 h-0.5 bg-black"></span>
            </div>
          </button>

          {/* Menu mobile suspenso */}
          {isMenuOpen && (
            <div className="absolute top-16 left-0 w-full bg-white shadow-lg border-t border-gray-200 flex flex-col space-y-4 p-4 z-50 md:hidden">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => scrollToSection(item.target)}
                  className="text-lg font-medium"
                >
                  {t[item.key]}
                </button>
              ))}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMenuOpen(false);
                }}
                className="bg-gray-200 text-black font-bold py-2 px-4 rounded-full transition-colors hover:bg-gray-300"
              >
                {language === "pt" ? "EN" : "PT"}
              </button>
            </div>
          )}
        </header>

        {/* Hero Section */}
        <section id="hero" className="grid grid-cols-1 md:grid-cols-2 items-center bg-white overflow-hidden rounded-2xl shadow-lg">
          <div className="bg-gradient-to-br from-[#EFE7DA] via-[#f5efe5] to-[#f9f7f2] flex justify-center items-center py-16 md:py-28">
            <img
              src="https://ik.imagekit.io/6iz6c073z/Png%20sem%20fundo/Logo1.png?updatedAt=1750806629388"
              alt="Logo da Hand"
              className="w-44 sm:w-56 md:w-72 lg:w-80 transform transition-transform duration-300 hover:scale-105 drop-shadow-xl"
            />
          </div>
          <div className="p-6 md:pl-16 md:pr-12 text-left space-y-6">
            <span className="inline-flex items-center bg-black text-white px-4 py-2 text-xs font-semibold rounded-full uppercase tracking-[0.08em]">
              {t.heroBadge}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight tracking-tighter">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-gray-700 max-w-xl font-semibold">
              {t.heroParagraph}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:oi@hand.ag"
                className="bg-black text-white font-semibold py-3 px-5 rounded-full inline-flex items-center space-x-2 transition-transform hover:scale-105 hover:bg-gray-900"
              >
                <span>{t.heroCTA}</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("services");
                }}
                className="bg-white text-black font-semibold py-3 px-5 rounded-full inline-flex items-center space-x-2 border border-black transition-transform hover:scale-105"
              >
                <span>{t.heroSecondaryCTA}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 sm:py-20">
          <h2 className="text-center text-3xl sm:text-5xl font-bold mb-10 tracking-tighter">
            {t.servicesTitle}
          </h2>
          <div className="flex overflow-x-auto space-x-6 pb-4 -mx-4 px-4">
            {serviceCards.map((card) => (
              <div
                key={card.id}
                className={`group flex-shrink-0 w-[260px] sm:w-[300px] rounded-lg p-6 flex flex-col justify-between ${card.bgColor} transition-transform hover:scale-105 shadow-md`}
              >
                <div>
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tagKey, idx) => (
                      <span
                        key={idx}
                        className="border border-black text-black text-xs font-semibold px-2 py-1 rounded-full"
                      >
                        {t[tagKey]}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mt-4 leading-tight tracking-tight whitespace-pre-line">
                    {t[card.titleKey].replace(" e ", " e\n")}
                  </h3>
                </div>
                <div className="self-end mt-6">
                  <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                    <ArrowUpRightIcon />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Metrics Section */}
        <section className="bg-black text-white rounded-2xl py-14 px-6 sm:px-10 shadow-lg">
          <div className="grid md:grid-cols-4 gap-8 items-center">
            <div className="md:col-span-1">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.metricsTitle}</h3>
              <p className="text-sm sm:text-base text-gray-300 mt-3 max-w-xs">
                {language === "pt"
                  ? "Indicadores que mostram nossa consistência entregando marcas fortes e responsáveis."
                  : "Signals that show our consistency in delivering strong and responsible brands."}
              </p>
            </div>
            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-white text-black rounded-xl p-6 sm:p-7 flex flex-col gap-2 shadow-md"
                >
                  <span className="text-4xl sm:text-5xl font-black tracking-tight">{metric.value}</span>
                  <span className="text-sm sm:text-base text-gray-700 font-semibold">
                    {t[metric.labelKey]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-16 sm:py-24">
          <div className="flex flex-col gap-4 sm:gap-6 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">{t.processTitle}</h2>
            <p className="text-base sm:text-lg text-gray-700">{t.processIntro}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 sm:p-7 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold mb-4">
                  {idx + 1}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold leading-snug">{t[step.titleKey]}</h3>
                <p className="mt-3 text-sm sm:text-base text-gray-700">{t[step.descKey]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="text-center py-16 sm:py-32 px-4">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold max-w-4xl mx-auto leading-tight tracking-tighter">
            {t.educationTitle}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-gray-700 max-w-2xl mx-auto">
            {t.educationParagraph}
          </p>
          <div className="mt-8 sm:mt-10">
            <button className="bg-[#EAEAEA] text-black font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-full inline-flex items-center space-x-2 transition-transform hover:scale-105">
              <span>{t.watchCourse}</span>
              <ArrowUpRightIcon />
            </button>
          </div>
          <div className="mt-12 sm:mt-16 px-4">
            <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 border-t border-b border-gray-300 py-4 sm:py-6 px-2 sm:px-4 inline-block tracking-wide">
              {t.esgSlogan}
            </p>
          </div>
        </section>

        <hr className="border-gray-300" />

        {/* Contact CTA */}
        <section className="py-12 sm:py-16">
          <div className="bg-gradient-to-r from-[#ff4d4d] to-[#ff7a7a] rounded-2xl px-6 sm:px-10 py-12 text-white shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <p className="text-sm uppercase tracking-[0.12em] font-semibold">{t.contact}</p>
                <h3 className="text-3xl sm:text-4xl font-bold leading-tight">{t.contactCtaTitle}</h3>
                <p className="text-base sm:text-lg text-white/90">{t.contactCtaSubtitle}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:oi@hand.ag"
                  className="bg-white text-black font-semibold py-3 px-5 rounded-full inline-flex items-center space-x-2 transition-transform hover:scale-105"
                >
                  <span>{t.contactEmail}</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href="tel:+5511985682373"
                  className="bg-black text-white font-semibold py-3 px-5 rounded-full inline-flex items-center space-x-2 transition-transform hover:scale-105 border border-white/30"
                >
                  <span>{t.contactCall}</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer id="footer" className="py-12 sm:py-16 px-4">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#0b0b0b] via-[#111] to-[#181818] text-white rounded-3xl px-6 sm:px-10 md:px-14 py-12 shadow-2xl">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-[#ff4d4d]/10 rounded-full blur-3xl top-6 -left-12" />
              <div className="absolute w-56 h-56 sm:w-72 sm:h-72 bg-white/5 rounded-full blur-3xl bottom-0 -right-16" />
              <div className="absolute inset-0 border border-white/5 rounded-3xl" />
            </div>

            <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] items-start">
              <div className="space-y-6 max-w-xl">
                <div className="inline-flex items-center gap-4">
                  <HandLogo className="bg-white p-3 rounded-2xl shadow-lg" />
                  <span className="uppercase text-xs tracking-[0.16em] font-semibold text-white/70">Branding ESG</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold leading-tight tracking-tight">{t.footerTagline}</p>
                <p className="text-white/70 font-medium">{t.footerLocation}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="mailto:oi@hand.ag"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white text-black font-semibold rounded-full shadow-lg transition-transform hover:scale-105"
                  >
                    <span>{t.footerContact}</span>
                    <ArrowUpRightIcon />
                  </a>
                  <a
                    href="tel:+5511985682373"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-white/30 text-white font-semibold rounded-full backdrop-blur transition-transform hover:scale-105"
                  >
                    <span>+55 11 98568-2373</span>
                    <ArrowUpRightIcon />
                  </a>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.12em] text-white/60 font-semibold">{t.footerContact}</p>
                  <a href="mailto:oi@hand.ag" className="block hover:underline font-semibold">
                    oi@hand.ag
                  </a>
                  <a href="tel:+5511985682373" className="block hover:underline font-semibold">
                    +55 11 98568-2373
                  </a>
                </div>
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.12em] text-white/60 font-semibold">{t.footerOffices}</p>
                  <span className="block font-semibold">{t.footerSaoPaulo}</span>
                  <span className="block font-semibold">{t.footerRio}</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.12em] text-white/60 font-semibold">{t.footerQuickLinks}</p>
                  <button onClick={() => scrollToSection("services")} className="block text-left hover:underline font-semibold">
                    {t.footerAbout}
                  </button>
                  <button onClick={() => scrollToSection("process")} className="block text-left hover:underline font-semibold">
                    {t.footerProcessNav}
                  </button>
                  <button onClick={() => scrollToSection("education")} className="block text-left hover:underline font-semibold">
                    {t.footerEducationNav}
                  </button>
                </div>
              </div>
            </div>

            <div className="relative mt-12 border-t border-white/10 pt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none drop-shadow-lg">
                {t.footerGreeting}
              </h3>
              <div className="space-y-2 text-white/70 text-sm font-medium">
                <p>{t.footerRights}</p>
                <p>
                  {t.footerSocial}: <a href="https://www.instagram.com/hand.ag" className="hover:underline">Instagram</a>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
