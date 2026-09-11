import React, { createContext, useCallback, useContext, useRef, useState } from "react";

const pt = {
  navCases: "Cases",
  navServices: "Serviços",
  navPricing: "Preços",
  navAbout: "Sobre",
  navQuote: "Orçamento no WhatsApp",

  heroEyebrow: "Bruno Luz · Fundador da Ambitie",
  heroTitle: "Sua empresa é séria. Seu site devia parecer.",
  heroSubtitle:
    "Construo sites e sistemas sob medida — a mesma abordagem que transformou uma solução personalizada da Ny Julia Braids no produto Tô de Trança, hoje usado por mais de 251 clientes em todo o Brasil.",
  heroCTA: "Chamar no WhatsApp",
  heroCTANote: "Resposta no mesmo dia · sem compromisso",
  heroSecondary: "Ver preços",
  heroBadgeTag: "Fundador e sócio",
  heroBadgeTitle: "Ambitie",

  statClients: "251+",
  statClientsLabel: "clientes usam o Tô de Trança",
  statYears: "6+ anos",
  statYearsLabel: "de experiência com sistemas",
  statDays: "7 dias",
  statDaysLabel: "pro seu site ficar no ar",

  clientsLabel: "Projetos no ar para",

  waDefault: "Olá, Bruno! Vim pelo site e gostaria de solicitar um orçamento",
  waTier(name) {
    return `Olá, Bruno! Vim pelo site e quero um orçamento de: ${name}`;
  },
  waSystem: "Olá, Bruno! Vim pelo site e quero conversar sobre um sistema sob medida",

  casesTag: "Portfolio selecionado",
  casesTitle: "Casos Selecionados",
  casesDesc:
    "Cada projeto combina posicionamento, interface e implementação para resolver um objetivo de negócio específico: vender, agendar, posicionar autoridade ou simplificar uma operação.",
  casesViewAll: "Ver todos os cases",

  allCasesTag: "Arquivo completo",
  allCasesTitle: "Todos os cases",
  allCasesDesc:
    "Uma visão completa dos trabalhos publicados, organizada como um índice editorial: direto, escaneável e com preview real de cada entrega.",
  allCasesCount(n) {
    return `${String(n).padStart(2, "0")} trabalhos publicados`;
  },

  servicesTag: "O que você recebe",
  servicesDesc:
    "Não entrego só um site bonito. Entrego um ativo que passa confiança, carrega rápido e leva o cliente direto pro seu WhatsApp.",
  sDesignTitle: "Design que vende",
  sDesignText:
    "Layout pensado pra guiar o visitante até o contato: hierarquia clara, prova no lugar certo e um botão impossível de ignorar.",
  sTechTitle: "Robustez técnica",
  sTechText:
    "Experiência em sistemas hospitalares críticos aplicada ao seu projeto: código limpo, rápido e estável.",
  sClarityTitle: "Clareza comercial",
  sClarityText:
    "Sem jargão técnico. Você fala direto comigo, entende cada etapa e sabe exatamente pelo que está pagando.",

  aboutTitle: "Sobre mim",
  aboutDescription:
    "Muitas empresas possuem sites que funcionam apenas como 'cartões de visita' caros e ineficientes. Como fundador e sócio-proprietário da Ambitie, meu trabalho é mudar esse cenário — e é pela Ambitie que atendo cada cliente, pessoalmente. Aos 24 anos, aplico minha expertise no desenvolvimento de sistemas hospitalares de alta complexidade para criar soluções digitais que realmente movem o ponteiro do seu faturamento. Acredito que a tecnologia deve trabalhar para você, e não o contrário. Por isso, foco em desenvolver ferramentas que transmitem confiança imediata e facilitam a jornada de compra do seu cliente, do primeiro clique ao agendamento final.",

  testiTag: "Recomendações no LinkedIn",
  testiTitle: "Quem já trabalhou comigo",
  testiVerify: "Ver no LinkedIn",
  t1Quote:
    "Bruno é um grande desenvolvedor — cria com facilidade, técnica e precisão, alcançando resultados incríveis no desenvolvimento de aplicações e integrações.",
  t1Body:
    "Sua contribuição vai além do código: ele se envolve profundamente nos projetos, oferece sugestões pertinentes e mantém o time motivado mesmo em momentos críticos. […] Recomendo com total confiança!",
  t1Role: "Coordenadora de Relacionamento Médico e Multiprofissional",
  t1Context: "Trabalhou com Bruno · mai 2025",
  t2Quote:
    "Bruno possui sólida competência técnica, contribuindo tanto para a parte de design e front-end quanto no desenvolvimento do back-end.",
  t2Body:
    "Além disso, destaco suas soft skills, bem como alto nível de comprometimento e senso de responsabilidade. Sua organização e disciplina proporcionaram […] a segurança para a equipe em geral.",
  t2Role: "Senior Data Engineer @ CI&T",
  t2Context: "Trabalhou com Bruno no mesmo time · mai 2022",

  processTag: "Como funciona",
  processTitle: "Do primeiro oi ao site no ar.",
  step1Title: "Conversa no WhatsApp",
  step1Text:
    "Você me conta o objetivo do negócio. Eu faço as perguntas certas pra entender o que precisa ser construído.",
  step2Title: "Proposta fechada",
  step2Text:
    "Escopo, prazo e valor definidos antes de começar. Sem surpresa no meio do caminho.",
  step3Title: "Entrega",
  step3Text:
    "Sites no ar em 7 dias. Sistemas sob medida em 2 a 3 meses, conforme a complexidade.",

  pricingTag: "Investimento",
  pricingTitle: "Preço claro antes da primeira conversa.",
  pricingDesc:
    "Valores de referência. O orçamento final depende do escopo — mas você já chega sabendo onde está.",
  pLandingName: "Landing page",
  pLandingDesc: "Uma página focada em vender uma oferta ou captar contatos.",
  pProName: "Site profissional",
  pProDesc:
    "Pra negócio que precisa ser encontrado e passar confiança logo no primeiro acesso.",
  pClinicName: "Site para clínica",
  pClinicDesc:
    "Especialidades, equipe e um caminho direto pro agendamento do paciente.",
  pInstName: "Site institucional",
  pInstDesc:
    "Pra empresa que precisa parecer do tamanho que é e fechar contratos maiores.",
  pFeatured: "Ideal para empresas",
  pDelivery: "Entrega em 7 dias",
  pCTA: "Quero este",
  pIncludes:
    "Todos incluem: design sob medida · versão pro celular · botão direto pro seu WhatsApp · entrega em 7 dias",
  pSystemName: "Sistemas sob medida",
  pSystemPrice: "Sob consulta",
  pSystemDesc:
    "Da ideia ao produto — como o Tô de Trança, que nasceu como solução personalizada e hoje atende mais de 251 clientes. Prazo de 2 a 3 meses, conforme a complexidade.",
  pSystemCTA: "Conversar sobre meu sistema",

  contactTag: "Próximo projeto",
  contactTitle: "Pronto para elevar o nível do seu negócio?",
  contactProof:
    "De uma solução personalizada a um produto usado por 251+ clientes em todo o Brasil — é esse nível de solidez que construo pro seu negócio.",
  contactCTA: "Falar no WhatsApp",
  contactCTANote: "Você fala direto com o Bruno, da Ambitie — sem formulário.",

  footerCopy: "© 2026 Bruno Luz · Ambitie. Built with precision.",
  footerInsta: "Instagram",
  footerLinkedin: "LinkedIn",
  footerX: "X",
  footerWhats: "WhatsApp",
  footerGit: "GitHub",

  typeMarketplace: "Marketplace App",
  typeCompany: "Tech Company",
  typeCorporate: "Corporate Site",
  typeBrand: "Brand Website",
  typeEditorial: "Editorial Portfolio",
  typeLanding: "Landing Page",

  labelApp: "App",
  labelBeautyTech: "Beauty Tech",
  labelConversion: "Conversão",
  labelInstitutional: "Institucional",
  labelEvents: "Eventos",
  labelB2B: "B2B",
  labelBeauty: "Beleza",
  labelBrand: "Marca",
  labelLocal: "Local",
  labelJournalism: "Jornalismo",
  labelEditorial: "Editorial",
  labelAuthority: "Autoridade",
  labelLanding: "Landing",
  labelOffer: "Oferta",
  labelVideo: "Vídeo",
  labelOwnCompany: "Empresa própria",
  labelSystems: "Sistemas",
  labelAutomation: "Automação",

  sumTodetranca:
    "De solução personalizada para a Ny Julia Braids a produto próprio, hoje usado por mais de 251 clientes em todo o Brasil.",
  sumAmbitie:
    "A empresa que fundei e pela qual atendo meus clientes: sistemas sob medida, automações e posicionamento digital para pequenos empresários.",
  sumAtitude:
    "Site institucional para uma operação audiovisual que precisa transmitir estrutura, precisão e capacidade técnica.",
  sumNyJulia:
    "Presença digital para salão de tranças em Campinas, combinando estética premium e clareza para agendamento.",
  sumLeticia:
    "Portfólio jornalístico para posicionar atuação em reportagem de campo, segurança pública e cobertura ao vivo.",
  sumGrao:
    "Landing page de campanha para cortes de pregação, com planos, prova de resultado e CTA direto para compra.",

  altTodetranca: "Preview do site Tô de Trança",
  altAmbitie: "Preview do site da Ambitie",
  altAtitude: "Preview do site Atitude Som e Luz",
  altNyJulia: "Preview do site Ny Julia Braids",
  altLeticia: "Preview do site Letícia Borges",
  altGrao: "Preview do site Grão de Mostarda Clips",
};

const en = {
  navCases: "Cases",
  navServices: "Services",
  navPricing: "Pricing",
  navAbout: "About",
  navQuote: "Get a quote on WhatsApp",

  heroEyebrow: "Bruno Luz · Founder of Ambitie",
  heroTitle: "Your company is serious. Your website should look it.",
  heroSubtitle:
    "I build custom websites and systems — the same approach that turned a bespoke solution for Ny Julia Braids into the Tô de Trança product, now used by 251+ clients across Brazil.",
  heroCTA: "Message on WhatsApp",
  heroCTANote: "Same-day reply · no obligation",
  heroSecondary: "See pricing",
  heroBadgeTag: "Founder & partner",
  heroBadgeTitle: "Ambitie",

  statClients: "251+",
  statClientsLabel: "clients use Tô de Trança",
  statYears: "6+ years",
  statYearsLabel: "building systems",
  statDays: "7 days",
  statDaysLabel: "to get your site live",

  clientsLabel: "Live projects for",

  waDefault: "Hi Bruno! I found you through your website and would like a quote",
  waTier(name) {
    return `Hi Bruno! I found you through your website and would like a quote for: ${name}`;
  },
  waSystem: "Hi Bruno! I found you through your website and would like to talk about a custom system",

  casesTag: "Selected portfolio",
  casesTitle: "Selected Cases",
  casesDesc:
    "Each project combines positioning, interface, and implementation to solve a specific business goal: sell, book, position authority, or streamline an operation.",
  casesViewAll: "View all cases",

  allCasesTag: "Full archive",
  allCasesTitle: "All cases",
  allCasesDesc:
    "A complete view of published work, organized as an editorial index: direct, scannable, with a real preview of each deliverable.",
  allCasesCount(n) {
    return `${String(n).padStart(2, "0")} published works`;
  },

  servicesTag: "What you get",
  servicesDesc:
    "I don't just deliver a pretty website. I deliver an asset that builds trust, loads fast, and takes customers straight to your WhatsApp.",
  sDesignTitle: "Design that sells",
  sDesignText:
    "Layouts built to guide visitors to contact: clear hierarchy, proof in the right place, and a button impossible to ignore.",
  sTechTitle: "Technical robustness",
  sTechText:
    "Experience with critical hospital systems applied to your project: clean, fast, and stable code.",
  sClarityTitle: "Commercial clarity",
  sClarityText:
    "No technical jargon. You talk directly to me, understand every step, and know exactly what you're paying for.",

  aboutTitle: "About me",
  aboutDescription:
    "Many companies have websites that function only as expensive, inefficient digital business cards. As founder and co-owner of Ambitie, my work is to change that — and it's through Ambitie that I serve every client, personally. At 24, I apply my expertise in developing highly complex hospital systems to create digital solutions that genuinely move your revenue needle. I believe technology should work for you, not the other way around. That is why I focus on building tools that communicate immediate trust and make your customer's buying journey easier, from the first click to the final booking.",

  testiTag: "LinkedIn recommendations",
  testiTitle: "People who've worked with me",
  testiVerify: "View on LinkedIn",
  t1Quote:
    "Bruno is a great developer — he builds with ease, technique, and precision, achieving incredible results in application and integration development.",
  t1Body:
    "His contribution goes beyond code: he gets deeply involved in projects, offers relevant suggestions, and keeps the team motivated even in critical moments. […] I recommend him with complete confidence!",
  t1Role: "Medical & Multidisciplinary Relations Coordinator",
  t1Context: "Worked with Bruno · May 2025",
  t2Quote:
    "Bruno has solid technical skills, contributing to design and front-end as well as back-end development.",
  t2Body:
    "I'd also highlight his soft skills, along with a high level of commitment and sense of responsibility. His organization and discipline gave […] the whole team a sense of security.",
  t2Role: "Senior Data Engineer @ CI&T",
  t2Context: "Worked with Bruno on the same team · May 2022",

  processTag: "How it works",
  processTitle: "From first hello to a live site.",
  step1Title: "Chat on WhatsApp",
  step1Text:
    "You tell me your business goal. I ask the right questions to understand what needs to be built.",
  step2Title: "Fixed proposal",
  step2Text:
    "Scope, timeline, and price agreed before we start. No surprises along the way.",
  step3Title: "Delivery",
  step3Text:
    "Websites live in 7 days. Custom systems in 2 to 3 months, depending on complexity.",

  pricingTag: "Investment",
  pricingTitle: "Clear pricing before the first conversation.",
  pricingDesc:
    "Reference prices. The final quote depends on scope — but you already know where you stand.",
  pLandingName: "Landing page",
  pLandingDesc: "A single page focused on selling one offer or capturing leads.",
  pProName: "Professional website",
  pProDesc:
    "For businesses that need to be found and build trust from the very first visit.",
  pClinicName: "Clinic website",
  pClinicDesc:
    "Specialties, team, and a direct path to patient booking.",
  pInstName: "Corporate website",
  pInstDesc:
    "For companies that need to look as big as they are and close larger contracts.",
  pFeatured: "Best for companies",
  pDelivery: "Delivered in 7 days",
  pCTA: "I want this",
  pIncludes:
    "All include: custom design · mobile version · direct WhatsApp button · delivered in 7 days",
  pSystemName: "Custom systems",
  pSystemPrice: "Quoted per project",
  pSystemDesc:
    "From idea to product — like Tô de Trança, which started as a bespoke solution and now serves 251+ clients. 2 to 3 months, depending on complexity.",
  pSystemCTA: "Talk about my system",

  contactTag: "Next project",
  contactTitle: "Ready to level up your business?",
  contactProof:
    "From a custom solution to a product used by 251+ clients across Brazil — that's the level of solidity I build for your business.",
  contactCTA: "Talk on WhatsApp",
  contactCTANote: "You talk directly to Bruno from Ambitie — no forms.",

  footerCopy: "© 2026 Bruno Luz · Ambitie. Built with precision.",
  footerInsta: "Instagram",
  footerLinkedin: "LinkedIn",
  footerX: "X",
  footerWhats: "WhatsApp",
  footerGit: "GitHub",

  typeMarketplace: "Marketplace App",
  typeCompany: "Tech Company",
  typeCorporate: "Corporate Site",
  typeBrand: "Brand Website",
  typeEditorial: "Editorial Portfolio",
  typeLanding: "Landing Page",

  labelApp: "App",
  labelBeautyTech: "Beauty Tech",
  labelConversion: "Conversion",
  labelInstitutional: "Corporate",
  labelEvents: "Events",
  labelB2B: "B2B",
  labelBeauty: "Beauty",
  labelBrand: "Brand",
  labelLocal: "Local",
  labelJournalism: "Journalism",
  labelEditorial: "Editorial",
  labelAuthority: "Authority",
  labelLanding: "Landing",
  labelOffer: "Offer",
  labelVideo: "Video",
  labelOwnCompany: "Own company",
  labelSystems: "Systems",
  labelAutomation: "Automation",

  sumTodetranca:
    "From a bespoke solution for Ny Julia Braids to its own product, now used by 251+ clients across Brazil.",
  sumAmbitie:
    "The company I founded and through which I serve my clients: custom systems, automation, and digital positioning for small business owners.",
  sumAtitude:
    "Corporate site for an audiovisual operation that needs to convey structure, precision, and technical capability.",
  sumNyJulia:
    "Digital presence for a braid salon in Campinas, combining premium aesthetics and clear scheduling.",
  sumLeticia:
    "Journalistic portfolio to position expertise in field reporting, public safety, and live coverage.",
  sumGrao:
    "Campaign landing page for sermon clips, with plans, proof of results, and a direct CTA to purchase.",

  altTodetranca: "Preview of Tô de Trança website",
  altAmbitie: "Preview of Ambitie website",
  altAtitude: "Preview of Atitude Som e Luz website",
  altNyJulia: "Preview of Ny Julia Braids website",
  altLeticia: "Preview of Letícia Borges website",
  altGrao: "Preview of Grão de Mostarda Clips website",
};

const translations = { pt, en };

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [lang, setLang] = useState("pt");
  const [swiping, setSwiping] = useState(null); // 'pt' | 'en' | null
  const langTimer = useRef(null);
  const swipeTimer = useRef(null);

  const t = useCallback(
    (key, ...args) => {
      const dict = translations[lang];
      const val = dict[key];
      return typeof val === "function" ? val(...args) : val ?? key;
    },
    [lang],
  );

  const toggleLanguage = useCallback(() => {
    if (swiping) return;

    const nextLang = lang === "pt" ? "en" : "pt";
    setSwiping(nextLang);

    langTimer.current = setTimeout(() => {
      setLang(nextLang);
    }, 500);

    swipeTimer.current = setTimeout(() => {
      setSwiping(null);
    }, 4000);
  }, [lang, swiping]);

  return (
    <I18nContext.Provider value={{ t, toggleLanguage, lang, swiping }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
