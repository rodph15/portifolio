(() => {
  const translations = {
    en: {
      "page-title": "Rodolfo Schmidt — Development Manager & Senior Full-Stack Engineer",
      "page-description": "Rodolfo Schmidt — Development Manager, Senior Full-Stack Engineer, Front-end Specialist and .NET C# Expert.",
      "main-navigation": "Main navigation",
      "brand-home": "Rodolfo Schmidt, home",
      "terminal-title": "rodolfo@portfolio: ~",
      skip: "Skip to content",
      menu: "Menu",
      "nav-work": "Profiles",
      "nav-about": "About",
      "nav-journal": "Blog",
      "nav-contact": "Get in touch",
      "language-label": "Choose language",
      availability: "Connect with me",
      "current-focus": "CURRENT FOCUS",
      "design-code-detail": "DESIGN · CODE · DETAIL",
      "hero-title": "Building thoughtful<br>digital experiences<span class=\"accent\">.</span>",
      "hero-intro": "Turning complex challenges into intelligent, scalable software built to evolve.",
      "explore-work": "Explore my profiles",
      "read-journal": "Read the blog",
      "email-label": "Email",
      "profile-location-label": "LinkedIn profile",
      "scroll-to-explore": "Scroll to explore",
      "selected-work": "PROFILES",
      "work-title": "Let’s connect<br>and build<span class=\"accent\">.</span>",
      "work-description": "Find me across professional networks and the open-source community.",
      "project-one-description": "Connect with me, explore my experience, and follow my professional updates.",
      "profile-linkedin-label": "PROFESSIONAL NETWORK",
      "profile-linkedin-cta": "Visit my LinkedIn profile",
      "profile-github-label": "OPEN-SOURCE COMMUNITY",
      "profile-github-cta": "Explore my GitHub",
      "project-two-description": "Explore my code, repositories, and software projects.",
      "about-label": "A LITTLE ABOUT ME",
      "profile-current-role": "Engineering leader",
      "profile-expertise-label": "EXPERTISE",
      "about-title": "Engineering<br>with leadership<span class=\"accent\">.</span>",
      "about-copy": "I combine technical leadership with hands-on full-stack engineering to deliver reliable, scalable systems—from cloud and microservices to modern front ends.",
      "principle-one": "Engineering leadership",
      "principle-one-copy": "Development management and technical direction.",
      "principle-two": "Full-stack engineering",
      "principle-two-copy": ".NET C#, microservices, cloud, and scalable systems.",
      "principle-three": "Front-end specialization",
      "principle-three-copy": "Angular, React, and modern web interfaces.",
      "journal-label": "ORIGINAL ARTICLES",
      "journal-title": "Blog<span class=\"accent\">.</span>",
      "journal-description": "Ideas, lessons, and technical perspectives—published here in full.",
      "post-auth-category": ".NET & SECURITY",
      "post-auth-title": "Authentication and authorization in C# .NET 10 APIs: types, differences, and frameworks",
      "post-auth-description": "Understand the difference between AuthN and AuthZ, compare the main API authentication types, and learn about framework and provider options for C# .NET 10 projects.",
      "post-fluent-validation-category": ".NET & VALIDATION",
      "post-fluent-validation-title": "FluentValidation in C#: clear validation, scenarios, and trade-offs",
      "post-fluent-validation-description": "Learn how to use FluentValidation in C# to separate input rules from the domain, understand its benefits and limitations, and choose the scenarios where the library really helps.",
      "post-httpclient-category": ".NET & RESILIENCE",
      "post-httpclient-title": "HttpClient in C#: usage pitfalls and resilient calls with Refit",
      "post-httpclient-description": "Learn why creating HttpClient per request, ignoring timeouts, and retrying every error can hurt your application—and see resilient implementations with IHttpClientFactory and Refit.",
      "post-breaker-category": ".NET & RESILIENCE",
      "post-breaker-title": "Circuit Breaker in C# and .NET 10: how to protect HTTP calls",
      "post-breaker-description": "Learn how to implement a Circuit Breaker in C# and .NET 10 to prevent cascading failures in HTTP calls.",
      "post-stack-heap-category": ".NET & MEMORY MANAGEMENT",
      "post-stack-heap-title": "Stack and heap in .NET: where instances live and how the Garbage Collector works",
      "post-stack-heap-description": "Understand the difference between the stack and managed heap, why value types do not always live on the stack, and how the Garbage Collector finds, promotes, and releases objects in .NET.",
      "post-api-category": ".NET & ARCHITECTURE",
      "post-api-title": "Minimal APIs or Controllers in .NET 10: differences, benefits, and trade-offs",
      "post-api-description": "Compare Minimal APIs and Controllers in .NET 10 with code examples, features, benefits, and trade-offs for each approach.",
      "post-memory-category": ".NET & PERFORMANCE",
      "post-memory-title": "Memory management in .NET 10 and EF Core: avoid leaks and waste",
      "post-memory-description": "Understand how the garbage collector works, distinguish memory leaks from high allocation, and apply memory best practices in .NET 10 and EF Core applications.",
      "post-solid-category": ".NET & ARCHITECTURE",
      "post-solid-title": "SOLID in C# and .NET 10: code that is easier to maintain and review",
      "post-solid-description": "Learn how to apply the five SOLID principles in C# and .NET 10, and why they improve maintainability, code review, and collaboration with AI.",
      "post-clean-code-category": "AI & SOFTWARE ENGINEERING",
      "post-clean-code-title": "Clean Code in the AI Era: Writing Less Does Not Mean Thinking Less",
      "post-clean-code-description": "Why Clean Code remains essential in the AI era, with practical examples and criteria for reviewing code generated by assistants.",
      "category-notes": "LEADERSHIP & CULTURE",
      "post-one": "The valuable contributor paradox",
      "post-one-description": "People who spot problems and propose change can be seen as difficult precisely because they help teams improve. How can that friction become productive innovation?",
      "post-ai-category": "AI & SOFTWARE ENGINEERING",
      "post-ai-title": "AI's impact on software development",
      "post-ai-description": "AI speeds up delivery, but also raises the bar for new professionals and demands closer attention to code quality and security.",
      "post-kubernetes-category": "KUBERNETES & CLOUD",
      "post-kubernetes-title": "Kubernetes from scratch: concepts, cloud, and a .NET 10 Web API on AKS",
      "post-kubernetes-description": "Learn how Kubernetes orchestrates containers, compare managed services such as AKS, EKS, and GKE, and publish a .NET 10 API to Azure with a live test.",
      "post-efcore-category": ".NET & DATA",
      "post-efcore-title": "EF Core in .NET 10: why an ORM improves security, performance, and testing",
      "post-efcore-description": "Learn how Entity Framework Core makes data access safer, more expressive, and easier to test—without removing the need to inspect generated SQL and performance.",
      "post-ef-performance-category": ".NET & DATA",
      "post-ef-performance-title": "Improving EF Core performance: practical queries without excess",
      "post-ef-performance-description": "Learn how to prevent cartesian explosion, project only the data you need, paginate consistently, and choose views when a complex query deserves a database boundary.",
      "post-fts-category": ".NET & DATA",
      "post-fts-title": "Full-text search with .NET and EF Core: PostgreSQL and SQL Server",
      "post-fts-description": "Configure fast, relevant text search with indexes, queries, and ranking in PostgreSQL or SQL Server.",
      "post-cursor-category": ".NET & DATA",
      "post-cursor-title": "Cursor pagination with .NET and EF Core: performance beyond offset",
      "post-cursor-description": "Learn when to replace Skip/Take with cursor pagination and implement an efficient API with stable ordering, an index, and an opaque cursor.",
      "post-n-plus-one-category": ".NET & DATA",
      "post-n-plus-one-title": "The N+1 problem in APIs: how to spot and avoid it with EF Core",
      "post-n-plus-one-description": "See why an API can turn one list into dozens of queries, how lazy loading causes it, and how to design efficient EF Core queries.",
      "post-compression-category": ".NET & PERFORMANCE",
      "post-compression-title": "HTTP compression in .NET 10 APIs: benefits, risks, and a step-by-step implementation",
      "post-compression-description": "Learn when HTTP compression reduces latency and costs, the risks it introduces, and how to configure compressed responses and requests in ASP.NET Core .NET 10.",
      "post-middleware-category": ".NET & ARCHITECTURE",
      "post-middleware-title": "Middlewares in ASP.NET Core: pipelines and practical examples",
      "post-middleware-description": "Learn what middlewares and pipelines do in ASP.NET Core, with observability and global error-handling examples.",
      "post-di-category": ".NET & ARCHITECTURE",
      "post-di-title": "Dependency injection in .NET 10: why it matters and how to apply it",
      "post-di-description": "Learn how dependency injection reduces coupling, makes testing easier, and organizes services with .NET 10 examples.",
      "post-polly-category": ".NET & RESILIENCE",
      "post-polly-title": "Is Polly becoming paid? The maintenance fee and .NET alternatives",
      "post-polly-description": "Polly announced a maintenance fee for some companies starting in November 2026—but the library and its source remain open source. See who is affected and what options .NET developers have.",
      "post-github-category": "GIT & COLLABORATION",
      "post-github-title": "GitHub beyond the repository: commands, collaboration, and workflow",
      "post-github-description": "Set up Git locally, use Conventional Commits and Conventional Comments, and choose GitHub Flow, trunk-based development, or Gitflow with practical examples and free tools.",
      "post-docker-category": "DOCKER & .NET",
      "post-docker-title": "Docker in software development: from containers to a .NET 10 Web API",
      "post-docker-description": "Understand what Docker is and why it matters in development, then build and run a .NET 10 Web API in a production-ready container.",
      "journal-pagination-label": "Blog pagination",
      "journal-previous-page": "Previous page",
      "journal-next-page": "Next page",
      "journal-page-label": "Page {page}",
      "journal-more-pages": "More pages",
      "journal-pagination-status": "Showing {start}-{end} of {total} articles",
      "journal-footnote": "Full articles, published directly on this portfolio.",
      "contact-label": "HAVE A PROJECT IN MIND?",
      "contact-title": "Let's make something<br>meaningful<span class=\"accent\">.</span>",
      "contact-button": "Start a conversation",
      "contact-note": "For collaborations, questions, or just to say hello.",
      "footer-note": "Development Manager · Software engineering",
      "back-top": "Back to top ↑",
      "footer-location": "Made with care, wherever you are."
    },
    pt: {
      "page-title": "Rodolfo Schmidt — Development Manager e Senior Full-Stack Engineer",
      "page-description": "Rodolfo Schmidt — Development Manager, Senior Full-Stack Engineer, Front-end Specialist e especialista em .NET C#.",
      "main-navigation": "Navegação principal",
      "brand-home": "Rodolfo Schmidt, início",
      "terminal-title": "rodolfo@portfolio: ~",
      skip: "Pular para o conteúdo",
      menu: "Menu",
      "nav-work": "Perfis",
      "nav-about": "Sobre",
      "nav-journal": "Blog",
      "nav-contact": "Entre em contato",
      "language-label": "Escolher idioma",
      availability: "Conecte-se comigo",
      "current-focus": "FOCO ATUAL",
      "design-code-detail": "DESIGN · CÓDIGO · DETALHES",
      "hero-title": "Criando experiências<br>digitais com propósito<span class=\"accent\">.</span>",
      "hero-intro": "Transformo desafios complexos em software inteligente, escalável e pronto para evoluir.",
      "explore-work": "Acesse meus perfis",
      "read-journal": "Leia o blog",
      "email-label": "E-mail",
      "profile-location-label": "Perfil no LinkedIn",
      "scroll-to-explore": "Role para explorar",
      "selected-work": "PERFIS",
      "work-title": "Vamos nos conectar<br>e construir<span class=\"accent\">.</span>",
      "work-description": "Encontre-me nas redes profissionais e na comunidade open source.",
      "project-one-description": "Conecte-se comigo, conheça minha experiência e acompanhe minhas novidades profissionais.",
      "profile-linkedin-label": "REDE PROFISSIONAL",
      "profile-linkedin-cta": "Visite meu perfil no LinkedIn",
      "profile-github-label": "COMUNIDADE OPEN SOURCE",
      "profile-github-cta": "Explore meu GitHub",
      "project-two-description": "Explore meus códigos, repositórios e projetos de software.",
      "about-label": "UM POUCO SOBRE MIM",
      "profile-current-role": "Liderança em engenharia",
      "profile-expertise-label": "ESPECIALIDADES",
      "about-title": "Engenharia<br>com liderança<span class=\"accent\">.</span>",
      "about-copy": "Uno liderança técnica e engenharia full-stack para desenvolver sistemas confiáveis e escaláveis — de cloud e microservices a interfaces modernas.",
      "principle-one": "Liderança em engenharia",
      "principle-one-copy": "Gestão de desenvolvimento e direção técnica.",
      "principle-two": "Engenharia full-stack",
      "principle-two-copy": ".NET C#, microservices, cloud e sistemas escaláveis.",
      "principle-three": "Especialidade front-end",
      "principle-three-copy": "Angular, React e interfaces web modernas.",
      "journal-label": "ARTIGOS AUTORAIS",
      "journal-title": "Blog<span class=\"accent\">.</span>",
      "journal-description": "Ideias, aprendizados e perspectivas técnicas publicados na íntegra por aqui.",
      "post-auth-category": ".NET E SEGURANÇA",
      "post-auth-title": "Autenticação e autorização em APIs C# .NET 10: tipos, diferenças e frameworks",
      "post-auth-description": "Entenda a diferença entre AuthN e AuthZ, compare os principais tipos de autenticação em APIs e conheça as opções de frameworks e provedores para projetos C# .NET 10.",
      "post-fluent-validation-category": ".NET E VALIDAÇÃO",
      "post-fluent-validation-title": "FluentValidation em C#: validações claras, cenários e trade-offs",
      "post-fluent-validation-description": "Aprenda a usar FluentValidation em C# para separar regras de entrada do domínio, conhecer suas vantagens e limitações e escolher os cenários em que a biblioteca realmente ajuda.",
      "post-httpclient-category": ".NET E RESILIÊNCIA",
      "post-httpclient-title": "HttpClient em C#: problemas de uso e chamadas resilientes com Refit",
      "post-httpclient-description": "Entenda por que criar HttpClient por requisição, ignorar timeout e repetir qualquer erro pode derrubar sua aplicação — e veja implementações resilientes com IHttpClientFactory e Refit.",
      "post-breaker-category": ".NET E RESILIÊNCIA",
      "post-breaker-title": "Circuit Breaker em C# e .NET 10: como proteger chamadas HTTP",
      "post-breaker-description": "Aprenda a implementar Circuit Breaker em C# e .NET 10 para evitar cascatas de falhas em chamadas HTTP.",
      "post-stack-heap-category": ".NET E GERENCIAMENTO DE MEMÓRIA",
      "post-stack-heap-title": "Stack e heap no .NET: onde as instâncias vivem e como o Garbage Collector trabalha",
      "post-stack-heap-description": "Entenda a diferença entre stack e managed heap, por que tipos valor não vão sempre para a stack e como o Garbage Collector encontra, promove e libera objetos no .NET.",
      "post-api-category": ".NET E ARQUITETURA",
      "post-api-title": "Minimal APIs ou Controllers no .NET 10: diferenças, vantagens e desvantagens",
      "post-api-description": "Compare Minimal APIs e Controllers no .NET 10, com exemplos de código, features, vantagens e desvantagens de cada abordagem.",
      "post-memory-category": ".NET E PERFORMANCE",
      "post-memory-title": "Gerenciamento de memória no .NET 10 e EF Core: evite vazamentos e desperdícios",
      "post-memory-description": "Entenda como o garbage collector funciona, diferencie memory leak de alta alocação e aplique boas práticas de memória em aplicações .NET 10 e consultas EF Core.",
      "post-solid-category": ".NET E ARQUITETURA",
      "post-solid-title": "SOLID em C# e .NET 10: código mais fácil de manter e revisar",
      "post-solid-description": "Aprenda a aplicar os cinco princípios SOLID em C# e .NET 10 e entenda por que eles melhoram manutenção, code review e colaboração com IA.",
      "post-clean-code-category": "IA E ENGENHARIA DE SOFTWARE",
      "post-clean-code-title": "Clean Code na era da IA: escrever menos não significa pensar menos",
      "post-clean-code-description": "Entenda por que Clean Code continua essencial quando a IA acelera a geração de código e veja critérios práticos para revisar soluções produzidas por assistentes.",
      "category-notes": "LIDERANÇA E CULTURA",
      "post-one": "O paradoxo do colaborador valioso",
      "post-one-description": "Quem aponta falhas e propõe mudanças pode ser visto como difícil justamente por contribuir para a evolução. Como transformar esse atrito em inovação produtiva?",
      "post-ai-category": "IA E ENGENHARIA DE SOFTWARE",
      "post-ai-title": "O impacto da IA no desenvolvimento de software",
      "post-ai-description": "A IA acelera entregas, mas também pressiona a entrada de novos profissionais e exige atenção redobrada à qualidade e à segurança do código.",
      "post-kubernetes-category": "KUBERNETES E CLOUD",
      "post-kubernetes-title": "Kubernetes do zero: conceitos, cloud e uma Web API .NET 10 no AKS",
      "post-kubernetes-description": "Entenda como o Kubernetes orquestra contêineres, compare serviços gerenciados como AKS, EKS e GKE e publique uma API .NET 10 em um cluster Azure com teste ao vivo.",
      "post-efcore-category": ".NET E DADOS",
      "post-efcore-title": "EF Core em .NET 10: por que um ORM melhora segurança, desempenho e testes",
      "post-efcore-description": "Entenda como o Entity Framework Core torna o acesso a dados mais seguro, expressivo e testável, sem dispensar atenção ao SQL gerado e ao desempenho.",
      "post-ef-performance-category": ".NET E DADOS",
      "post-ef-performance-title": "Melhorando a performance com EF Core: consultas práticas sem excessos",
      "post-ef-performance-description": "Veja como evitar explosão cartesiana, projetar apenas os dados necessários, paginar com consistência e escolher views quando uma consulta complexa merece uma fronteira no banco.",
      "post-fts-category": ".NET E DADOS",
      "post-fts-title": "Full-text search com .NET e EF Core: PostgreSQL e SQL Server",
      "post-fts-description": "Configure uma busca textual rápida e relevante com índices, consultas e ranking no PostgreSQL ou SQL Server.",
      "post-cursor-category": ".NET E DADOS",
      "post-cursor-title": "Cursor pagination com .NET e EF Core: desempenho além do offset",
      "post-cursor-description": "Entenda quando trocar Skip/Take por cursor pagination e implemente uma API eficiente com ordenação estável, índice e cursor opaco.",
      "post-n-plus-one-category": ".NET E DADOS",
      "post-n-plus-one-title": "O problema N+1 em APIs: como identificá-lo e evitá-lo com EF Core",
      "post-n-plus-one-description": "Veja por que uma API pode transformar uma lista em dezenas de consultas, como isso acontece com carregamento lento e como projetar consultas eficientes no EF Core.",
      "post-compression-category": ".NET E PERFORMANCE",
      "post-compression-title": "Compressão HTTP em APIs .NET 10: ganhos, riscos e implementação passo a passo",
      "post-compression-description": "Entenda quando compressão HTTP reduz latência e custos, quais riscos ela traz e como configurar respostas e requisições comprimidas no ASP.NET Core .NET 10.",
      "post-middleware-category": ".NET E ARQUITETURA",
      "post-middleware-title": "Middlewares no ASP.NET Core: pipelines e exemplos práticos",
      "post-middleware-description": "Entenda para que servem middlewares e pipelines no ASP.NET Core e veja exemplos de observabilidade e tratamento global de erros.",
      "post-di-category": ".NET E ARQUITETURA",
      "post-di-title": "Injeção de dependência no .NET 10: por que importa e como aplicar",
      "post-di-description": "Entenda como a injeção de dependência reduz acoplamento, facilita testes e organiza serviços, com exemplos no .NET 10.",
      "post-polly-category": ".NET E RESILIÊNCIA",
      "post-polly-title": "Polly vai ficar paga? Entenda a taxa de manutenção e as alternativas no .NET",
      "post-polly-description": "A Polly anunciou uma taxa de manutenção para algumas empresas a partir de novembro de 2026 — mas a biblioteca e o código continuam open source. Veja quem será afetado e quais caminhos existem no .NET.",
      "post-github-category": "GIT E COLABORAÇÃO",
      "post-github-title": "GitHub além do repositório: comandos, colaboração e fluxo de trabalho",
      "post-github-description": "Aprenda a instalar e configurar o Git localmente, usar Conventional Commits e Conventional Comments e escolher entre GitHub Flow, trunk-based development e Gitflow, com exemplos e ferramentas gratuitas.",
      "post-docker-category": "DOCKER E .NET",
      "post-docker-title": "Docker no desenvolvimento de software: dos contêineres a uma Web API .NET 10",
      "post-docker-description": "Entenda o que é Docker e sua importância no desenvolvimento; depois, crie e execute uma Web API .NET 10 em um contêiner preparado para produção.",
      "journal-pagination-label": "Paginação do blog",
      "journal-previous-page": "Página anterior",
      "journal-next-page": "Próxima página",
      "journal-page-label": "Página {page}",
      "journal-more-pages": "Mais páginas",
      "journal-pagination-status": "Exibindo {start}-{end} de {total} artigos",
      "journal-footnote": "Artigos completos, publicados diretamente neste portfólio.",
      "contact-label": "TEM UM PROJETO EM MENTE?",
      "contact-title": "Vamos criar algo<br>com significado<span class=\"accent\">.</span>",
      "contact-button": "Vamos conversar",
      "contact-note": "Para projetos, dúvidas ou apenas para dizer olá.",
      "footer-note": "Development Manager · Engenharia de software",
      "back-top": "Voltar ao topo ↑",
      "footer-location": "Feito com cuidado, onde você estiver."
    }
  };

  const portugueseRegions = new Set(["AO", "BR", "CV", "GQ", "GW", "MZ", "PT", "ST", "TL"]);
  const languageStorageKey = "portfolio-language";
  const postsPerPage = 3;
  const languageSelect = document.querySelector("#language-select");
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  let loadedProfile = null;
  let loadedPosts = [];
  let currentJournalPage = 1;

  function detectLanguage() {
    const locales = navigator.languages?.length ? navigator.languages : [navigator.language];

    for (const locale of locales) {
      try {
        const parsedLocale = new Intl.Locale(locale);
        if (parsedLocale.language.toLowerCase() === "pt" ||
          (parsedLocale.region && portugueseRegions.has(parsedLocale.region.toUpperCase()))) {
          return "pt";
        }
      } catch (error) {
        if (/^pt(?:-|$)/i.test(locale)) return "pt";
      }
    }

    return "en";
  }

  function setLanguage(language) {
    const selectedTranslations = translations[language] || translations.en;
    document.documentElement.lang = language === "pt" ? "pt" : "en";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const translation = selectedTranslations[element.dataset.i18n];
      if (!translation) return;
      const attribute = element.dataset.i18nAttr;
      if (attribute) element.setAttribute(attribute, translation);
      else element.innerHTML = translation;
    });

    languageSelect.value = language;
    languageSelect.setAttribute("aria-label", selectedTranslations["language-label"]);
    if (loadedProfile) applyProfile();
    if (loadedPosts.length) renderJournalPosts(loadedPosts);
  }

  languageSelect.addEventListener("change", (event) => {
    const language = event.target.value;
    localStorage.setItem(languageStorageKey, language);
    setLanguage(language);
  });
  const savedLanguage = localStorage.getItem(languageStorageKey);
  setLanguage(translations[savedLanguage] ? savedLanguage : detectLanguage());

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });

  document.querySelector("#current-year").textContent = new Date().getFullYear();

  async function loadPortfolioContent() {
    const [profileResponse, postsResponse] = await Promise.all([
      fetch("content/profile.json"),
      fetch("content/posts.json")
    ]);
    if (!profileResponse.ok) throw new Error(`Unable to load profile data (${profileResponse.status}).`);
    if (!postsResponse.ok) throw new Error(`Unable to load blog posts (${postsResponse.status}).`);
    const [profile, posts] = await Promise.all([profileResponse.json(), postsResponse.json()]);
    if (!Array.isArray(posts)) throw new Error("The blog posts index must be a JSON array.");

    loadedProfile = profile;
    loadedPosts = [...posts].sort((first, second) =>
      Date.parse(second.publishedAt) - Date.parse(first.publishedAt));
    applyProfile();
    if (loadedPosts.length) renderJournalPosts(loadedPosts);
  }

  function applyProfile() {
    if (loadedProfile.name) {
      document.querySelectorAll("[data-profile-name]").forEach((element) => {
        element.textContent = loadedProfile.name;
      });
    }
    if (loadedProfile.email) {
      document.querySelectorAll("[data-profile-email]").forEach((element) => {
        element.href = `mailto:${loadedProfile.email}`;
      });
    }
    if (loadedProfile.picture) {
      document.querySelectorAll("[data-profile-picture]").forEach((image) => {
        image.src = loadedProfile.picture;
        image.alt = loadedProfile.name ? `Portrait of ${loadedProfile.name}` : "Profile portrait";
        image.hidden = false;
      });
    }
    if (loadedProfile.location) {
      document.querySelectorAll("[data-profile-location]").forEach((element) => {
        element.textContent = localizedProfileValue(loadedProfile.location);
      });
    }
    const headlineText = localizedProfileValue(loadedProfile.headline);
    if (headlineText) {
      const headline = document.querySelector("[data-profile-headline]");
      headline.textContent = headlineText;
      headline.hidden = false;
    }
    const aboutText = localizedProfileValue(loadedProfile.about);
    if (aboutText) document.querySelector(".about-copy").textContent = aboutText;
  }

  function localizedProfileValue(value) {
    if (typeof value === "string") return value;
    return value?.[document.documentElement.lang] || "";
  }

  function isLocalizedText(value) {
    return typeof value === "string" ||
      (value && typeof value.en === "string" && typeof value.pt === "string");
  }

  function renderJournalPosts(posts) {
    const journalList = document.querySelector(".journal-list");
    const pagination = document.querySelector(".journal-pagination");
    const paginationStatus = document.querySelector(".journal-pagination-status");
    for (const post of posts) {
      if (!post || typeof post.slug !== "string" ||
        !/^\d{4}-\d{2}-\d{2}-[a-z0-9-]{1,64}$/.test(post.slug) ||
        post.url !== `blog/${post.slug}.html` ||
        !isLocalizedText(post.title) || !isLocalizedText(post.summary) ||
        !isLocalizedText(post.category) || typeof post.publishedAt !== "string" ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/.test(post.publishedAt) ||
        Number.isNaN(Date.parse(post.publishedAt))) {
        throw new Error("The blog posts index contains an invalid entry.");
      }
    }
    const pageCount = Math.ceil(posts.length / postsPerPage);
    currentJournalPage = Math.min(Math.max(currentJournalPage, 1), Math.max(pageCount, 1));
    const firstPostIndex = (currentJournalPage - 1) * postsPerPage;
    const visiblePosts = posts.slice(firstPostIndex, firstPostIndex + postsPerPage);
    journalList.textContent = "";
    pagination.textContent = "";
    pagination.hidden = pageCount <= 1;
    paginationStatus.hidden = pageCount <= 1;
    paginationStatus.textContent = translations[document.documentElement.lang]["journal-pagination-status"]
      .replace("{start}", String(firstPostIndex + 1))
      .replace("{end}", String(firstPostIndex + visiblePosts.length))
      .replace("{total}", String(posts.length));

    for (const post of visiblePosts) {
      const card = document.createElement("article");
      card.className = "journal-card";
      const link = document.createElement("a");
      link.className = "journal-card-link";
      link.href = post.url;
      link.setAttribute("aria-label", `${localizedProfileValue(post.title)}: ${localizedProfileValue(post.summary)}`);
      const date = document.createElement("time");
      date.className = "journal-date";
      date.dateTime = post.publishedAt;
      date.textContent = new Intl.DateTimeFormat(document.documentElement.lang, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(post.publishedAt));

      const main = document.createElement("div");
      main.className = "journal-main";
      const category = document.createElement("span");
      category.className = "journal-category";
      category.textContent = localizedProfileValue(post.category);
      const title = document.createElement("h3");
      title.textContent = localizedProfileValue(post.title);
      const summary = document.createElement("p");
      summary.textContent = localizedProfileValue(post.summary);
      main.appendChild(category);
      main.appendChild(title);
      main.appendChild(summary);

      const arrow = document.createElement("span");
      arrow.className = "journal-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";

      link.appendChild(date);
      link.appendChild(main);
      link.appendChild(arrow);
      card.appendChild(link);
      journalList.appendChild(card);
    }

    if (pageCount > 1) {
      const language = document.documentElement.lang;
      const selectedTranslations = translations[language];
      const previous = createPaginationButton(
        currentJournalPage - 1,
        "←",
        selectedTranslations["journal-previous-page"],
        currentJournalPage === 1
      );
      pagination.appendChild(previous);
      const pages = getVisibleJournalPages(currentJournalPage, pageCount);
      let previousPage = 0;
      for (const page of pages) {
        if (page - previousPage > 2) {
          const ellipsis = document.createElement("span");
          ellipsis.className = "journal-pagination-ellipsis";
          ellipsis.textContent = "…";
          ellipsis.setAttribute("aria-label", selectedTranslations["journal-more-pages"]);
          pagination.appendChild(ellipsis);
        } else if (page - previousPage === 2) {
          const intermediatePage = previousPage + 1;
          const intermediateLabel = selectedTranslations["journal-page-label"].replace("{page}", String(intermediatePage));
          pagination.appendChild(createPaginationButton(intermediatePage, String(intermediatePage), intermediateLabel, false));
        }
        const pageLabel = selectedTranslations["journal-page-label"].replace("{page}", String(page));
        const pageButton = createPaginationButton(page, String(page), pageLabel, false);
        if (page === currentJournalPage) pageButton.setAttribute("aria-current", "page");
        pagination.appendChild(pageButton);
        previousPage = page;
      }
      pagination.appendChild(createPaginationButton(
        currentJournalPage + 1,
        "→",
        selectedTranslations["journal-next-page"],
        currentJournalPage === pageCount
      ));
    }
  }

  function getVisibleJournalPages(currentPage, pageCount) {
    if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);
    if (currentPage <= 3) return [1, 2, 3, 4, pageCount];
    if (currentPage >= pageCount - 2) return [1, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
    return [1, currentPage - 1, currentPage, currentPage + 1, pageCount];
  }

  function createPaginationButton(page, text, label, disabled) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.page = String(page);
    button.textContent = text;
    button.setAttribute("aria-label", label);
    button.disabled = disabled;
    button.addEventListener("click", () => {
      currentJournalPage = page;
      renderJournalPosts(loadedPosts);
      const pageButtons = document.querySelectorAll(".journal-pagination button[data-page]");
      for (const pageButton of pageButtons) {
        if (Number(pageButton.dataset.page) === currentJournalPage) {
          pageButton.focus();
          break;
        }
      }
    });
    return button;
  }

  loadPortfolioContent().catch((error) => {
    console.error("Unable to load portfolio content:", error);
  });
})();
