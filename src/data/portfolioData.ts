export interface SkillCategory {
  id: string;
  title: string;
  icon: 'layout' | 'server' | 'database' | 'wrench';
  accent: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: 'Demo Project' | 'Personal Project';
  category: string;
  icon: 'graduation' | 'store' | 'qr' | 'calendar';
  description: string;
  contribution: string;
  features: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface FreelanceService {
  id: string;
  title: string;
  description: string;
  category: 'Web & UI' | 'Applications' | 'Backend & Support';
}

export interface WhyWorkItem {
  id: string;
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  icon: 'graduation' | 'book' | 'award';
}

export const personalInfo = {
  initials: 'ST',
  name: 'Sivasubramanian T',
  title: 'Full Stack Developer | Freelance Web Developer',
  headline: 'Building Digital Solutions That Make a Difference.',
  supportingText:
    'I design and develop modern websites and scalable applications that help businesses work smarter and grow faster.',
  intro:
    "I'm a Full Stack Developer with 3+ years of professional experience building scalable web applications, responsive websites and business-focused software solutions. I specialize in developing end-to-end applications using .NET, ASP.NET Core, React, Angular, C#, and MySQL.",
  introSecondary:
    'Alongside my professional career, I work independently with businesses and organizations to transform their ideas into reliable, modern digital solutions.',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  email: 'sivasubramaniantech@gmail.com',
  phone: '+91 8695122695',
  phoneHref: 'tel:+918695122695',
  whatsappNumber: '918695122695',
  linkedin: 'https://www.linkedin.com/in/sivasubramanian-t09112000/',
  github: 'https://github.com/sivasiva86951',
  avatar: '/Siva_image.jpg',
  highlights: [
    { label: 'Experience', value: '3+ Years' },
    { label: 'Core Stack', value: '.NET & React' },
    { label: 'Availability', value: 'Freelance Open' },
  ],
};

export const aboutHighlights = [
  {
    title: '3+ Years of Professional Experience',
    detail: 'Delivering production enterprise software and client-ready web applications.',
  },
  {
    title: 'End-to-End Full Stack Development',
    detail: 'Seamless execution across React/Angular frontends and ASP.NET Core backends.',
  },
  {
    title: 'Enterprise Application & API Integrations',
    detail: 'Building secure RESTful APIs, role-based access control, and third-party integrations.',
  },
  {
    title: 'Database Design & Optimization',
    detail: 'Structuring MySQL and SQL Server schemas, stored procedures, and tuned queries.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    accent: 'from-indigo-500 to-blue-500',
    skills: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    accent: 'from-violet-500 to-purple-500',
    skills: [
      'C#',
      '.NET 8',
      'ASP.NET Core Web API',
      'REST API',
      'Entity Framework Core',
      'Dapper',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    accent: 'from-blue-600 to-indigo-500',
    skills: [
      'MySQL',
      'Microsoft SQL Server',
      'Stored Procedures',
      'Query Optimization',
      'Database Design',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    icon: 'wrench',
    accent: 'from-violet-500 to-purple-400',
    skills: ['Git', 'Visual Studio', 'VS Code', 'Postman', 'Swagger', 'IIS', 'MySQL Workbench'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'leiten-dev',
    period: 'Oct 2023 - Present',
    role: 'Software Developer',
    company: 'Leiten Technologies Pvt. Ltd.',
    location: 'Chennai',
    current: true,
    highlights: [
      'Developing enterprise web applications using C#, ASP.NET Core, Angular, and SQL databases.',
      'Building scalable RESTful APIs with Entity Framework Core, Dapper, and clean architectural patterns.',
      'Developing modular, responsive frontend interfaces using Angular and TypeScript.',
      'Designing and optimizing databases, stored procedures, and queries in MySQL and SQL Server.',
      'Integrating third-party systems and enterprise services into unified workflows.',
      'Implementing authentication and role-based access control (RBAC) across applications.',
      'Improving application performance, troubleshooting production issues, and maintaining existing systems.',
      'Supporting application deployment, configuration, and release management through IIS.',
    ],
  },
  {
    id: 'leiten-intern',
    period: 'Jul 2023 - Sep 2023',
    role: 'Software Development Intern',
    company: 'Leiten Technologies Pvt. Ltd.',
    location: 'Chennai',
    current: false,
    highlights: [
      'Completed intensive full-stack training in C#, .NET, Angular, and relational databases.',
      'Built foundational modules following software development lifecycle and Git workflows.',
      'Collaborated in agile sprints with senior engineers and QA teams.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'school-management',
    title: 'School Management & Website',
    badge: 'Demo Project',
    category: 'Education',
    icon: 'graduation',
    description:
      'A modern, responsive school website paired with an administrative portal for managing campus announcements, events, and photo galleries.',
    contribution:
      'Designed the responsive public UI, built the admin dashboard for content updates, and structured the MySQL/ASP.NET Core API layer.',
    features: [
      'Modern responsive school website',
      'Events and announcements management',
      'Media and gallery management',
      'Role-based admin dashboard',
    ],
    tech: ['React', 'ASP.NET Core', 'MySQL', 'REST API'],
  },
  {
    id: 'business-website',
    title: 'Business Website & Enquiry Portal',
    badge: 'Demo Project',
    category: 'Business',
    icon: 'store',
    description:
      'A conversion-focused business website showcasing company profile, services, and product galleries with instant WhatsApp and form enquiries.',
    contribution:
      'Built the component architecture, integrated direct WhatsApp enquiry routing, and implemented validated lead capture forms.',
    features: [
      'Company profile & service showcase',
      'Filterable product and work gallery',
      'WhatsApp enquiry integration',
      'Validated contact and enquiry forms',
    ],
    tech: ['React', 'TypeScript', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'visitor-management',
    title: 'Visitor Management System',
    badge: 'Demo Project',
    category: 'Operations',
    icon: 'qr',
    description:
      'Digital front-desk and gate-pass solution to manage visitor and vehicle entries with QR-based verification and operational reporting.',
    contribution:
      'Architected the QR check-in/check-out workflow, implemented role-based access control, and built SQL Server reporting queries.',
    features: [
      'Visitor and vehicle entry tracking',
      'QR-based check-in / check-out',
      'Role-based access control',
      'Analytics reports and dashboards',
    ],
    tech: ['Angular', '.NET 8', 'SQL Server', 'EF Core'],
  },
  {
    id: 'event-management',
    title: 'Event Management Application',
    badge: 'Demo Project',
    category: 'SaaS',
    icon: 'calendar',
    description:
      'End-to-end event registration and attendee management platform with an administrative dashboard and exportable attendance reporting.',
    contribution:
      'Developed attendee registration flows, RESTful API endpoints in ASP.NET Core, and interactive admin reporting views.',
    features: [
      'Online event registration workflows',
      'Attendee tracking and management',
      'Interactive admin dashboard',
      'Structured summary reporting',
    ],
    tech: ['Angular', 'C#', 'ASP.NET Core', 'MySQL'],
  },
];

export const freelanceServices: FreelanceService[] = [
  {
    id: 'web-design-dev',
    title: 'Website Design & Development',
    description: 'Clean, fast, mobile-first websites tailored to represent your brand credibly.',
    category: 'Web & UI',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign & Modernization',
    description: 'Upgrade outdated sites with modern UI/UX, faster load times, and responsive layouts.',
    category: 'Web & UI',
  },
  {
    id: 'business-website',
    title: 'Business Website Development',
    description: 'Service showcases, WhatsApp enquiry flows, and lead-ready pages for growing businesses.',
    category: 'Web & UI',
  },
  {
    id: 'school-website',
    title: 'School Website Development',
    description: 'Accessible school portals with announcements, event calendars, and gallery management.',
    category: 'Web & UI',
  },
  {
    id: 'react-dev',
    title: 'React Application Development',
    description: 'Interactive single-page applications built with reusable TypeScript and React components.',
    category: 'Applications',
  },
  {
    id: 'custom-web-app',
    title: 'Custom Web Application Development',
    description: 'End-to-end software tailored to automate your specific business workflows.',
    category: 'Applications',
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard Development',
    description: 'Role-based management portals with clean data tables, filters, and operational reports.',
    category: 'Applications',
  },
  {
    id: 'aspnet-api',
    title: 'ASP.NET Core API Development',
    description: 'Secure, documented RESTful APIs with Swagger, EF Core, Dapper, and clean architecture.',
    category: 'Backend & Support',
  },
  {
    id: 'db-integration',
    title: 'Database Integration',
    description: 'Reliable MySQL and MS SQL Server schema design, stored procedures, and query tuning.',
    category: 'Backend & Support',
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance & Support',
    description: 'Ongoing bug fixes, performance checks, IIS deployment support, and feature updates.',
    category: 'Backend & Support',
  },
];

export const whyWorkWithMe: WhyWorkItem[] = [
  {
    id: 'direct-comm',
    title: 'Direct Communication',
    description: 'Work directly with the developer building your productâ€”no middlemen or handoff delays.',
  },
  {
    id: 'practical',
    title: 'Practical, Business-Focused Solutions',
    description: 'Every feature is built to solve real operational needs rather than adding complexity.',
  },
  {
    id: 'responsive',
    title: 'Responsive & Mobile-Friendly Design',
    description: 'Interfaces tested across mobile, tablet, and desktop viewports for consistent usability.',
  },
  {
    id: 'maintainable',
    title: 'Clean, Maintainable Code',
    description: 'Structured, readable TypeScript, React, Angular, and .NET codebases built to last.',
  },
  {
    id: 'performance',
    title: 'Performance-Focused Development',
    description: 'Optimized database queries, lean bundles, and fast-loading frontend components.',
  },
  {
    id: 'support',
    title: 'Reliable Project Support',
    description: 'Dependable post-launch assistance, bug resolution, and incremental enhancements.',
  },
  {
    id: 'transparent',
    title: 'Transparent Project Discussions',
    description: 'Clear scope, realistic timelines, and honest technical recommendations from day one.',
  },
];

export const atsResumeData = {
  headline: 'Full Stack .NET Developer | React | Angular | SQL Server | REST APIs',
  summary:
    'Full Stack .NET Developer with 3+ years of experience building RESTful APIs, ERP modules, and scalable enterprise web applications. Proficient in C#, .NET 8, React, Angular, SQL Server, and MySQL, reducing report generation time by 60% and delivering 30+ production modules with JWT RBAC security.',
  experience: [
    {
      role: 'Software Developer',
      company: 'Leiten Technologies Pvt Ltd',
      location: 'Chennai, India',
      period: 'Oct 2023 - Present',
      bullets: [
        'Developed and maintained RESTful APIs in C# and .NET 8 integrated with Angular and React frontends, improving responsiveness via pagination and query optimization.',
        'Optimized SQL Server stored procedures, views, and indexes using SQL Profiler, reducing critical report generation and data load times by ~60%.',
        'Delivered 30+ custom software modules across 3 enterprise clients on schedule, translating business requirements into scalable features.',
        'Implemented JWT-based role-based access control (RBAC) across 20+ API endpoints for Admin, Vendor, and User roles.',
        'Resolved 40+ production defects using .NET diagnostics and SQL Server logs while supporting IIS deployments and continuous enhancements.',
      ],
    },
  ],
  projects: [
    {
      title: 'Visitor Management System',
      period: 'Oct 2025 - Present',
      bullets: [
        'Built full-cycle visitor and vehicle check-in/check-out workflows with self-service appointment passes using Angular and .NET REST APIs.',
        'Automated daily activity reporting and email notifications to department heads.',
      ],
    },
    {
      title: 'Payroll Management System',
      period: 'Jan 2025 - Jul 2025',
      bullets: [
        'Integrated biometric attendance devices via REST APIs with SQL Server for 500+ employees, automating end-to-end payroll and tax compliance.',
      ],
    },
    {
      title: 'Event Management System (SaaS)',
      period: 'Mar 2024 - Nov 2024',
      bullets: [
        'Built multi-tenant SaaS backend in C# .NET 8 with Angular 18, role-based route guards, and 10+ Agile sprint feature releases.',
      ],
    },
    {
      title: 'Timesheet System - Kent US',
      period: 'Oct 2023 - Feb 2024',
      bullets: [
        'Built Talend Open Studio and SQL Server ETL pipelines processing 10,000+ daily 24-hour shift records and XML C# transformations.',
      ],
    },
  ],
  skills: [
    { label: 'Languages', items: 'C#, JavaScript, TypeScript, SQL' },
    { label: 'Backend', items: '.NET 8, ASP.NET Core, RESTful APIs, LINQ, EF Core, Dapper' },
    { label: 'Frontend', items: 'React, Angular (18), HTML5, CSS3, Bootstrap' },
    { label: 'Database', items: 'SQL Server, MySQL, Stored Procedures, Views, Indexing, Query Optimization' },
    { label: 'Security & ETL', items: 'JWT Authentication, RBAC, Third-Party APIs, Talend Open Studio' },
    { label: 'Tools', items: 'IIS, Swagger/OpenAPI, Postman, Visual Studio, VS Code, SQL Profiler, Git' },
  ],
  education: [
    {
      degree: 'B.E. Computer Science & Engineering',
      institution: 'MRK Institute of Technology',
      period: 'Aug 2018 - Mar 2022',
    },
  ],
};

export const educationList: EducationItem[] = [

  {
    id: 'be-cse',
    degree: 'B.E. Computer Science & Engineering',
    institution: 'MRK Institute of Technology',
    period: 'Graduated: 2022',
    grade: 'CGPA: 8.35',
    icon: 'graduation',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary (HSC)',
    institution: "St. Paul's Mat. Hr. Sec. School",
    period: 'Completed: 2018',
    grade: '82.5%',
    icon: 'book',
  },
  {
    id: 'internship-cert',
    degree: 'Full Stack Development Internship',
    institution: 'Leiten Technologies Pvt. Ltd.',
    period: 'Jul 2023 - Sep 2023',
    grade: 'Completed',
    icon: 'award',
  },
];
