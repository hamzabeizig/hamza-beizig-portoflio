// =============================================================================
// Single source of truth for the portfolio content — aligned with the CV.
// =============================================================================

export type CountryCode = 'TN' | 'FR' | 'LU' | 'CH'

export const countryFlags: Record<CountryCode, string> = {
    TN: '🇹🇳',
    FR: '🇫🇷',
    LU: '🇱🇺',
    CH: '🇨🇭',
}

export const profile = {
    name: 'Hamza Beizig',
    role: 'Full Stack Java / Angular Engineer',
    location: 'Monastir, Tunisia',
    email: 'beizig.hamza@gmail.com',
    phone: '+216 54 023 799',
    linkedin: 'https://www.linkedin.com/in/hamza-beizig-software-engineer/',
    avatar: '/hamza-cv.jpg',
    available: true,
} as const

export const navLinks = [
    {href: '#expertise', label: 'Expertise'},
    {href: '#experience', label: 'Experience'},
    {href: '#work', label: 'Projects'},
    {href: '#education', label: 'Education'},
    {href: '#contact', label: 'Contact'},
]

export const heroStack = ['Java 17/21', 'Spring Boot 3/4', 'Angular 14 → 21', 'MySQL', 'GitLab CI/CD']

export const stats = [
    {value: '4 yrs', label: 'Professional experience'},
    {value: '4', label: 'Countries', countries: ['TN', 'FR', 'LU', 'CH'] as CountryCode[]},
    {value: 'Java 21', label: 'Spring Boot 4 · Angular 21 in production'},
    {value: 'Eng.', label: 'Software engineering degree — ESPRIT'},
]

// Core expertise — straight from the CV
export const expertise = [
    {
        title: 'Back-end',
        items: ['Java 17/21', 'Spring Boot 3/4', 'REST', 'Spring Security / JWT', 'JPA / Hibernate', 'Swagger / OpenAPI', 'Apache POI'],
    },
    {
        title: 'Front-end',
        items: ['Angular 14 → 21', 'TypeScript', 'RxJS', 'Reactive & Template-driven Forms', 'Angular Material', 'Interceptors / Guards'],
    },
    {
        title: 'Quality & delivery',
        items: ['MySQL', 'Liquibase', 'JUnit 5', 'Mockito', 'SonarQube', 'GitLab CI/CD', 'Docker', 'Maven'],
    },
    {
        title: 'AI & productivity',
        items: ['Claude Code', 'Prompt engineering', 'AI-assisted tests', 'AI-assisted documentation'],
        note: 'Always with systematic review — no client data shared.',
        dark: true,
    },
]

export const additionalSkills = [
    {label: 'Languages', items: ['SQL', 'JavaScript', 'PHP', 'Solidity']},
    {label: 'Testing & quality', items: ['Postman', 'Code reviews', 'Refactoring']},
    {label: 'Tools & methods', items: ['Git', 'Jira', 'Confluence', 'Scrum', 'Kanban', 'UML']},
    {label: 'Data', items: ['Neo4j', 'MongoDB']},
    {label: 'AI', items: ['OpenAI API', 'Claude API']},
]

export type Experience = {
    id: string
    current?: boolean
    company: string
    title: string
    kind?: 'Internship' | 'Part-time'
    location: string
    country: CountryCode
    start: string // YYYY-MM
    end: string | null
    period: string
    client: string
    clientCountries: CountryCode[]
    bullets: string[]
    /** Short, card-sized version of the bullets */
    highlights: string[]
    env: string[]
}

export const experience: Experience[] = [
    {
        id: 'digcoder',
        current: true,
        company: 'DIGCODER',
        title: 'Full Stack Java / Angular Engineer',
        location: 'Monastir, Tunisia',
        country: 'TN',
        start: '2024-01',
        end: null,
        period: 'Jan 2024 — Present',
        client: 'Easy by Exceliances (France) — Wealth and financial planning SaaS',
        clientCountries: ['FR'],
        bullets: [
            'Designed financial, tax and wealth simulation engines: complex calculation rules, configurable rate tables and BigDecimal precision.',
            'Business requirements analysis with the client and end-to-end feature development, from the Spring Boot API to the Angular interface.',
            'Secure REST APIs with JWT, documented with Swagger; JPA/Hibernate persistence and Liquibase migrations.',
            'Reusable Angular components and forms with validation, and asynchronous flows with RxJS.',
            'Automated the Word and PowerPoint audit deliverables with Apache POI.',
            'Technical migrations, refactoring and maintenance (Java 21, Spring Boot 4.1.2, Angular 21).',
            'JUnit 5 / Mockito tests, code reviews and SonarQube monitoring; CI/CD with GitLab in Scrum.',
            'Refinement workshops with the PO and the designer, and task estimation in Sprint Planning.',
            'Daily use of Claude Code for code analysis, unit tests, refactoring and documentation — with systematic review and no client data shared.',
        ],
        highlights: ['Financial & tax simulation engines with BigDecimal precision', 'Secure REST APIs (JWT, Swagger), Liquibase migrations, Apache POI reports', 'Migration to Java 21 · Spring Boot 4.1 · Angular 21'],
        env: ['Java 17/21', 'Spring Boot 3.x/4.1', 'Angular 14 → 21', 'TypeScript', 'RxJS', 'MySQL', 'Liquibase', 'Apache POI', 'Docker', 'GitLab CI/CD', 'Claude Code'],
    },
    {
        id: 'alliance-fs',
        company: 'ALLIANCE',
        title: 'Full Stack Java / Angular Developer',
        location: 'Sousse, Tunisia',
        country: 'TN',
        start: '2023-05',
        end: '2023-12',
        period: 'May 2023 — Dec 2023',
        client: 'EasyScope (Tunisia) — Retail management ERP for a fashion brand',
        clientCountries: ['TN'],
        bullets: [
            'Built the catalogue, stock, orders and invoicing modules with Spring Boot and Angular.',
            'Reliable stock: availability check on validation and restocking on cancellation, within a transaction.',
            'Product variants (sizes, colours) and Angular interfaces with Reactive Forms.',
            'Liquibase changeSets (tables, columns, constraints) for the products, stock and orders modules.',
            'Angular management screens from Figma mock-ups: lists with search and pagination, forms and detail pages.',
            'JUnit 5 / Mockito tests of the stock rules, and technical guides to ease developer onboarding.',
        ],
        highlights: ['Catalogue, stock, orders & invoicing modules', 'Transactional stock rules and product variants', 'Liquibase changeSets, JUnit 5 / Mockito tests'],
        env: ['Java 17', 'Spring Boot 3.0', 'Spring Data JPA', 'Angular 14', 'MySQL', 'Liquibase', 'JUnit 5', 'Mockito', 'Figma'],
    },
    {
        id: 'neofacto',
        company: 'NEOFACTO',
        title: 'Full Stack Developer',
        kind: 'Internship',
        location: 'Esch-sur-Alzette, Luxembourg',
        country: 'LU',
        start: '2022-10',
        end: '2023-04',
        period: 'Oct 2022 — Apr 2023',
        client: 'Perikles (Luxembourg) — NFT marketplace platform',
        clientCountries: ['LU'],
        bullets: [
            'Spring Boot REST APIs to manage and trade digital assets.',
            'Modelled NFT ownership and transfers with Neo4j; interaction with Ethereum smart contracts through Web3j.',
            'Feature delivery in an international Scrum team, on site in Luxembourg.',
        ],
        highlights: ['Spring Boot APIs to manage and trade digital assets', 'NFT ownership in Neo4j, Ethereum smart contracts via Web3j', 'On site in an international Scrum team'],
        env: ['Java 17', 'Spring Boot 2.7', 'Angular 14', 'TypeScript', 'Neo4j', 'Web3j', 'Solidity'],
    },
    {
        id: 'alliance-web',
        company: 'ALLIANCE',
        title: 'Web Developer',
        kind: 'Part-time',
        location: 'Sousse, Tunisia',
        country: 'TN',
        start: '2021-08',
        end: '2022-09',
        period: 'Aug 2021 — Sep 2022',
        client: 'Carhabtek, Ayo Prestige Tour, BeautifyMe, Immo360 — Tunisia and Switzerland',
        clientCountries: ['TN', 'CH'],
        bullets: [
            'Built custom websites for four clients from Figma mock-ups.',
            'SEO, performance and user-experience optimisation; technical audits, deployment and hosting on OVHcloud.',
        ],
        highlights: ['Custom websites for four clients from Figma mock-ups', 'SEO, performance & UX, technical audits, OVHcloud hosting'],
        env: ['PHP', 'WordPress', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Figma', 'OVHcloud'],
    },
    {
        id: 'cosoft',
        company: 'COSOFT-IT',
        title: 'Web & Mobile Developer',
        kind: 'Internship',
        location: 'Monastir, Tunisia',
        country: 'TN',
        start: '2020-03',
        end: '2020-06',
        period: 'Mar 2020 — Jun 2020',
        client: 'AlloDoctor (Tunisia) — Medical appointment platform',
        clientCountries: ['TN'],
        bullets: [
            'Designed a web and mobile application with React and React Native.',
            'Built the scheduling, profiles and notifications modules and the Node.js / Express APIs.',
        ],
        highlights: ['Web & mobile app with React and React Native', 'Scheduling, profiles & notifications, Node.js / Express APIs'],
        env: ['JavaScript', 'Node.js', 'Express', 'React', 'React Native', 'MongoDB', 'Adobe XD'],
    },
]

export const education = [
    {
        id: 'esprit',
        degree: 'National Engineering Degree in Software Development',
        level: 'Engineering degree · Bac+5',
        school: 'ESPRIT',
        schoolFull: 'Private Higher School of Engineering and Technology',
        location: 'Ariana, Tunisia',
        start: '2020',
        end: '2023',
        topics: ['Full-stack development', 'Software architecture', 'Modern development practices'],
    },
    {
        id: 'isimm',
        degree: "Bachelor's Degree in Computer Science",
        level: 'Bachelor · Bac+3',
        school: 'ISIMM',
        schoolFull: 'Higher Institute of Computer Science and Mathematics of Monastir',
        location: 'Monastir, Tunisia',
        start: '2017',
        end: '2020',
        topics: ['Computer science principles', 'Programming fundamentals'],
    },
]

export const languages = [
    {name: 'Arabic', level: 'Native', score: 5},
    {name: 'French', level: 'Fluent', score: 4},
    {name: 'English', level: 'Fluent', score: 4},
]

// Case studies (featured) and client websites — mockups in /public/projects
export const caseStudy = {
    title: 'Easy by Exceliances',
    image: '/projects/easy.webp',
    url: 'https://easy.exceliances.fr/',
    tags: ['SaaS', 'France', '2024 — now'],
    challenge:
        'Wealth advisors need exact financial, tax and estate simulations — and client-ready audit reports.',
    built:
        'Simulation engines with configurable rate tables, secured Spring Boot APIs, Angular forms, and Word / PowerPoint generation with Apache POI.',
    tech: ['Spring Boot', 'Angular', 'MySQL', 'Liquibase', 'Apache POI'],
}

export const sideCases = [
    {
        meta: 'ERP · Tunisia · 2023',
        title: 'EasyScope',
        text: 'Retail ERP for a fashion brand — catalogue, orders, invoicing, and reliable stock with transactional checks.',
        tech: ['Spring Boot 3', 'Angular 14', 'Liquibase'],
    },
    {
        meta: 'Web3 · Luxembourg · 2022',
        title: 'Perikles',
        text: 'NFT marketplace — asset trading APIs, ownership graph in Neo4j, Ethereum smart contracts via Web3j.',
        tech: ['Spring Boot', 'Neo4j', 'Web3j'],
    },
]

export const websites = [
    {title: 'Carhabtek', type: 'E-commerce', country: 'TN' as CountryCode, image: '/projects/carhabtek.webp', url: 'https://carhabtek.tn/'},
    {title: 'Exceliances', type: 'Corporate website', country: 'FR' as CountryCode, image: '/projects/exceliances.webp', url: 'https://exceliances.fr/'},
    {title: 'Expert En Conseil', type: 'Corporate website', country: 'FR' as CountryCode, image: '/projects/expertenconseil.webp', url: 'https://expertenconseil.fr/'},
    {title: 'Immo360', type: 'Corporate website', country: 'CH' as CountryCode, image: '/projects/immo360.webp', url: 'https://immo360grad.ch/'},
    {title: 'BeautifyMe', type: 'Beauty salon website', country: 'CH' as CountryCode, image: '/projects/beautifyme.webp', url: 'https://beautifyme.ch/'},
    {title: 'Ayo Cocktails', type: 'Brand website', country: 'TN' as CountryCode, image: '/projects/ayococktails.webp', url: 'https://ayococktails.com/'},
    {title: 'Digcoder', type: 'Agency website', country: 'TN' as CountryCode, image: '/projects/digcoder.webp', url: 'https://digcoder.com/'},
]

export const process = [
    {title: 'Understand', text: 'Refinement workshops with the PO, designer and client; estimation in Sprint Planning.'},
    {title: 'Build end-to-end', text: 'Spring Boot API, database migration and Angular interface — shipped as one feature.'},
    {title: 'Prove quality', text: 'JUnit 5 / Mockito tests, code reviews, SonarQube gates and GitLab CI/CD.'},
    {title: 'Accelerate with AI', text: 'Claude Code for analysis, tests, refactoring and docs — always reviewed.', accent: true},
]

// Testimonials — real people from the previous portfolio.
export const testimonials = [
    {
        name: 'Moez Douss',
        role: 'Collaborator',
        avatar: '/moez-douss.png',
        quote:
            'Hamza is an exceptional developer, and our collaboration on numerous projects has consistently been successful. His technical skills, professionalism, and communication are top-notch.',
    },
    {
        name: 'Walid Majdoub',
        role: 'Project Partner',
        avatar: '/walid-majdoub.jpg',
        quote:
            'Partnering with Hamza was invaluable — he turned complex requirements into clean, reliable solutions and kept every milestone on track. Sharp, dependable, and a real pleasure to build with.',
    },
    {
        name: 'Cheima Elhaj',
        role: 'Project Partner',
        avatar: '/cheima-elhaj.png',
        quote:
            'Hamza delivered exceptional work, enhancing my projects with his outstanding development skills. His technical expertise, professionalism, and clear communication set him apart.',
    },
    {
        name: 'Lejla Dogu',
        role: 'Collaborator',
        avatar: '/lejla-dogu.png',
        quote:
            'Collaborating with Hamza has been truly remarkable and inspiring. His exceptional expertise and seamless communication have consistently ensured our success.',
    },
]

export const companies = [
    'DIGCODER',
    'EXCELIANCES',
    'ALLIANCE',
    'NEOFACTO',
    'COSOFT-IT',
    'CARHABTEK',
    'IMMO360',
    'BEAUTIFYME',
    'AYO PRESTIGE TOUR',
] as const

export const contactTopics = ['Full-time role', 'Freelance mission', 'Other']

export const suggestedQuestions = [
    "What are Hamza's technical skills?",
    "What is Hamza's work experience?",
    'What did Hamza build for Easy by Exceliances?',
]
