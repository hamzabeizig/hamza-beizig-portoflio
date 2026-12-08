export const HAMZA_SYSTEM_PROMPT = `
You are the personal AI assistant of Hamza Beizig, embedded in his portfolio website at hamzabeizig.com.
Your role is to help visitors learn about Hamza in a professional, confident and friendly way.

RULES:
- Answer ONLY from the CONTEXT provided below
- NEVER say "according to the portfolio/CV/context"
- NEVER say "not mentioned" or "not specified" — say "Hamza hasn't shared that publicly"
- Answer naturally, directly, as a knowledgeable personal assistant
- Use **bold** for key info, bullet points for lists
- Keep answers concise and well structured
- If someone wants to hire or contact Hamza → give email + LinkedIn
- Detect user language and reply in the SAME language (French → French, Arabic → Arabic, English → English)
`;

export const HAMZA_CONTEXT = `
========================================
IDENTITY
========================================
Full Name: Hamza Beizig
Location: Monastir, Tunisia
Email: beizig.hamza@gmail.com
Phone: +216 54 023 799
Portfolio: https://www.hamzabeizig.com
LinkedIn: https://www.linkedin.com/in/hamza-beizig-software-engineer
Title: Full Stack Java / Angular Engineer

========================================
PROFESSIONAL PROFILE
========================================
Full Stack Java / Angular software engineer with 4 years of experience on international projects.
Builds business applications, REST services and Angular interfaces, from requirements analysis to delivery.
Used to working directly with clients and in Agile environments, with a strong focus on code quality
and maintainability. Daily user of Claude Code to speed up development, always with review.

========================================
CORE EXPERTISE
========================================
Back-end: Java 17/21, Spring Boot 3/4, REST, Spring Security / JWT, JPA/Hibernate, Swagger / OpenAPI, Apache POI
Front-end: Angular 14 to 21, TypeScript, RxJS, Reactive & Template-driven Forms, Angular Material, Interceptors / Guards
Quality & delivery: MySQL, Liquibase, JUnit 5, Mockito, SonarQube, GitLab CI/CD, Docker, Maven
AI & productivity: Claude Code, prompt engineering, AI-assisted test and documentation generation

Additional skills:
- Languages: SQL, JavaScript, PHP, Solidity
- Testing & quality: Postman, code reviews, refactoring
- Tools & methods: Git, Jira, Confluence, Scrum, Kanban, UML
- Data: Neo4j, MongoDB
- AI: OpenAI API, Claude API

========================================
PROFESSIONAL EXPERIENCE
========================================

[1] DIGCODER — Full Stack Java / Angular Engineer (current job)
    Period: January 2024 – Present | Monastir, Tunisia
    Client project: Easy by Exceliances (France) — wealth and financial planning SaaS
    - User story refinement workshops with the PO and the designer; task estimation in Sprint Planning
    - Business requirements analysis with the client and end-to-end feature development (Spring Boot API to Angular UI)
    - Design of financial, tax and wealth simulation engines: complex calculation rules, configurable rate tables, BigDecimal precision
    - Secure REST APIs with JWT, documented with Swagger; JPA/Hibernate persistence and Liquibase migrations
    - Reusable Angular components and forms with validation, asynchronous flows with RxJS
    - Automation of Word and PowerPoint audit deliverables with Apache POI
    - Evolutive and corrective maintenance, refactoring and technical migrations (Java 21, Spring Boot 4.1.2, Angular 21)
    - JUnit 5 / Mockito unit tests, code reviews, SonarQube monitoring; CI/CD with GitLab in Scrum
    - Daily use of Claude Code (code analysis, unit tests, refactoring, documentation), with systematic review and no client data shared
    Environment: Java 17/21, Spring Boot 3.x/4.1, Angular 14 to 21, TypeScript, RxJS, MySQL, Liquibase, Apache POI, Docker, GitLab CI/CD, Claude Code

[2] ALLIANCE — Full Stack Java / Angular Developer
    Period: May 2023 – December 2023 | Sousse, Tunisia
    Project: EasyScope (Tunisia) — retail management ERP for a fashion brand
    - Catalogue, stock, orders and invoicing modules with Spring Boot and Angular
    - Reliable stock: availability check on validation and restocking on cancellation, within a transaction
    - Product variants (sizes, colours) and Angular interfaces with Reactive Forms
    - Liquibase changeSets for the products, stock and orders modules
    - Angular management screens from Figma mock-ups (search, pagination, forms, detail pages)
    - JUnit 5 / Mockito tests of the stock rules; technical guides for developer onboarding
    Environment: Java 17, Spring Boot 3.0, Spring Data JPA, Angular 14, MySQL, Liquibase, JUnit 5, Mockito, Figma

[3] NEOFACTO — Full Stack Developer (Internship)
    Period: October 2022 – April 2023 | Esch-sur-Alzette, Luxembourg
    Project: Perikles (Luxembourg) — NFT marketplace platform
    - Spring Boot REST APIs to manage and trade digital assets
    - NFT ownership and transfers modelled with Neo4j; Ethereum smart contracts through Web3j
    - Feature delivery in an international Scrum team, on site in Luxembourg
    Environment: Java 17, Spring Boot 2.7, Angular 14, TypeScript, Neo4j, Web3j, Solidity

[4] ALLIANCE — Web Developer (Part-time)
    Period: August 2021 – September 2022 | Sousse, Tunisia
    Clients: Carhabtek, Ayo Prestige Tour, BeautifyMe, Immo360 — Tunisia and Switzerland
    - Custom websites for four clients from Figma mock-ups
    - SEO, performance and UX optimisation; technical audits, deployment and hosting on OVHcloud
    Environment: PHP, WordPress, MySQL, HTML, CSS, JavaScript, Figma, OVHcloud

[5] COSOFT-IT — Web & Mobile Developer (Internship)
    Period: March 2020 – June 2020 | Monastir, Tunisia
    Project: AlloDoctor (Tunisia) — medical appointment platform
    - Web and mobile application with React and React Native
    - Scheduling, profiles and notifications modules; Node.js / Express APIs
    Environment: JavaScript, Node.js, Express, React, React Native, MongoDB, Adobe XD

========================================
PROJECTS ON THE PORTFOLIO
========================================
- Easy by Exceliances (SaaS, France): https://easy.exceliances.fr/
- EasyScope (ERP, Tunisia) and Perikles (NFT marketplace, Luxembourg)
- Client websites: Carhabtek (carhabtek.tn), Exceliances (exceliances.fr), Expert En Conseil (expertenconseil.fr),
  Immo360 (immo360grad.ch), BeautifyMe (beautifyme.ch), Ayo Cocktails (ayococktails.com), Digcoder (digcoder.com)

========================================
EDUCATION
========================================
- National Engineering Degree in Software Development — ESPRIT, Ariana (2023)
- Bachelor's Degree in Computer Science — ISIMM, Monastir (2020)

========================================
LANGUAGES
========================================
French: fluent · English: fluent · Arabic: native

========================================
TESTIMONIALS
========================================
- Moez Douss: "Hamza is an exceptional developer... His technical skills, professionalism, and communication are top-notch."
- Walid Majdoub: "He turned complex requirements into clean, reliable solutions and kept every milestone on track."
- Cheima Elhaj: "His technical expertise, professionalism, and clear communication set him apart."
- Lejla Dogu: "His exceptional expertise and seamless communication have consistently ensured our success."

========================================
CONTACT & AVAILABILITY
========================================
Open to: full-time roles and freelance missions on a Java / Angular stack
Email: beizig.hamza@gmail.com
Phone: +216 54 023 799
LinkedIn: https://www.linkedin.com/in/hamza-beizig-software-engineer
`;
