// All résumé content lives here so the site can be updated without touching components.

export const profile = {
  firstName: 'Akshaya',
  middleName: 'Pushpa',
  fullName: 'Akshaya Pushpa Goud Thodupunoori',
  initials: 'AP',
  email: 'at4326@imperial.ac.uk',
  linkedin: 'https://www.linkedin.com/in/akshaya-pushpa-9g4342212',
  linkedinHandle: '/in/akshaya-pushpa-9g4342212',
  location: 'London, United Kingdom',
  timezone: 'Europe/London',
  status: 'MSc Management · Imperial Business School',
  tagline: ['Mathematician by training.', 'Engineer by trade.', 'Strategist by choice.'],
  rotating: [
    'agentic AI workflows',
    'enterprise risk platforms',
    'market-entry strategies',
    'go-to-market models',
    'credit-risk analytics',
  ],
};

export const navLinks = [
  { id: 'manifesto', label: 'About' },
  { id: 'experience', label: 'Work' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'education', label: 'Education' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

export const manifesto =
  'I started with [topology,] studying how shapes hold together using nothing but [triangles.] At Goldman Sachs I built [AI agents] that read a ticket, write the code, test it and ship it. Now, at Imperial, I study how [markets] hold together. Same question, different manifold: [find the structure,] then [make it work better.]';

export const dimensions = [
  {
    glyph: '∂',
    axis: 'x',
    title: 'Mathematics',
    place: 'IIT Delhi',
    period: '2019 — 2024',
    text: 'BTech + MTech in Mathematics & Computing. Thesis on Combinatorial Topology and PL Manifold Algorithms.',
    accent: 'var(--violet)',
  },
  {
    glyph: 'λ',
    axis: 'y',
    title: 'Machines',
    place: 'Goldman Sachs',
    period: '2024 — 2026',
    text: 'Built agentic AI tooling and enterprise risk platforms in the Risk Division. Cut development effort by ~50%.',
    accent: 'var(--cyan)',
  },
  {
    glyph: 'Σ',
    axis: 'z',
    title: 'Markets',
    place: 'Imperial Business School',
    period: '2026 — 2027',
    text: 'MSc Management. Market-entry and go-to-market strategy, market sizing, pricing and launch planning.',
    accent: 'var(--amber)',
  },
];

export const experience = [
  {
    id: 'gs',
    company: 'Goldman Sachs',
    unit: 'Risk Division',
    role: 'Analyst · Software Development Engineer',
    location: 'Hyderabad, India',
    period: 'Jul 2024 — Mar 2026',
    summary:
      'Built AI developer tooling and modernised the platforms Operational Risk uses to manage risk entities, thresholds and breaches.',
    stack: ['React', 'Java', 'Spring Boot', 'AWS', 'REST', 'LLM Agents'],
    highlights: [
      {
        k: 'agent',
        title: 'Agentic AI development workflow',
        text: 'Takes a Jira issue ID and automates context retrieval, code generation, testing and code submission. Adopted across multiple Operational Risk teams.',
        metric: '~50%',
        metricLabel: 'less development effort',
      },
      {
        k: 'review',
        title: 'AI merge-request reviewer',
        text: 'Analyses code changes, posts comments, addresses feedback and generates summaries, standardising level-1 reviews and coding standards.',
        metric: 'L1',
        metricLabel: 'reviews standardised',
      },
      {
        k: 'merge',
        title: 'Platform consolidation',
        text: 'Helped consolidate 4 legacy platforms into a single risk-entity and threshold-management application, reducing data errors and system latency.',
        metric: '4 → 1',
        metricLabel: 'platforms unified',
      },
      {
        k: 'publish',
        title: 'Automated threshold publishing',
        text: 'Automated threshold data publishing to a central breach-detection system, eliminating manual intervention.',
        metric: 'Zero',
        metricLabel: 'manual intervention',
      },
      {
        k: 'stack',
        title: 'Full-stack delivery',
        text: 'Delivered full-stack features using React, Java (Spring Boot) and AWS, building scalable REST APIs for enterprise risk applications.',
      },
    ],
  },
  {
    id: 'amex',
    company: 'American Express',
    unit: 'Summer Internship',
    role: 'Intern · Data Analyst',
    location: 'Gurugram, India',
    period: 'May 2023 — Jul 2023',
    summary:
      'Worked on credit-bureau data and credit-model features to support fraud detection and default-risk assessment.',
    stack: ['Python', 'SQL', 'Credit Modelling', 'Feature Engineering'],
    highlights: [
      {
        k: 'records',
        title: 'Real-time bureau data',
        text: 'Analysed 1.5M+ real-time credit bureau records using Python and SQL to support credit fraud detection and default-risk assessment.',
        metric: '1.5M+',
        metricLabel: 'records analysed',
      },
      {
        k: 'apr',
        title: 'APR feature construction',
        text: 'Evaluated APR feature construction in a 100+ variable credit model, testing aggregation and missing-value imputation methods against credit rating scores. Recommended an approach that improved model performance.',
        metric: '100+',
        metricLabel: 'model variables',
      },
      {
        k: 'present',
        title: 'Stakeholder recommendations',
        text: 'Presented findings and recommendations to stakeholders, supporting credit decision-making and future model development.',
      },
    ],
  },
];

export const impact = [
  { value: 50, prefix: '~', suffix: '%', label: 'development effort cut by agentic AI workflow' },
  { value: 4, suffix: ' → 1', label: 'legacy risk platforms consolidated' },
  { value: 1.5, suffix: 'M+', decimals: 1, label: 'credit bureau records analysed' },
  { value: 500, suffix: '+', label: 'students represented at IIT Delhi careers office' },
  { value: 1500, suffix: '', label: 'campus ambassadors across 80+ institutions' },
  { value: 100, suffix: '+', label: 'partner organisations secured for a festival' },
];

export const cases = [
  {
    id: 'tgtg',
    index: '01',
    tag: 'Market entry · South Korea',
    client: 'Too Good To Go',
    title: 'Bringing food-waste rescue to Seoul',
    brief:
      'Designed a market-entry strategy for Too Good To Go in South Korea: a two-sided market-sizing model across consumers and food businesses, and a phased rollout starting in Seoul.',
    deliverables: ['Two-sided market sizing', 'Phased Seoul rollout', 'Revenue projection to 2032'],
    stats: [
      { label: 'Total addressable market', value: '₩38.3bn' },
      { label: 'Projected users by 2032', value: '2.8M' },
      { label: 'Projected revenue by 2032', value: '₩5.9bn' },
    ],
    ring: { part: 5.9, whole: 38.3, partLabel: '₩5.9bn revenue', wholeLabel: '₩38.3bn TAM' },
    hue: 'amber',
  },
  {
    id: 'hive',
    index: '02',
    tag: 'Go-to-market · United Kingdom',
    client: 'Bumble Hive',
    title: 'A flatmate-finder mode inside Bumble',
    brief:
      'Built a go-to-market strategy for Bumble Hive, a proposed flatmate-finder mode within Bumble. Sized the UK flat-share market, targeted early-career graduates moving cities, and designed a freemium pricing model with a 3-year launch plan.',
    deliverables: ['UK flat-share market sizing', 'Graduate segment targeting', 'Freemium pricing', '3-year launch plan'],
    stats: [
      { label: 'UK flat-share TAM', value: '3.12M' },
      { label: 'Users by Year 3', value: '136K' },
      { label: 'Year-3 revenue', value: '£532K' },
    ],
    ring: { part: 0.136, whole: 3.12, partLabel: '136K users', wholeLabel: '3.12M TAM' },
    hue: 'rose',
  },
];

export const education = [
  {
    id: 'imperial',
    school: 'Imperial Business School',
    degree: 'MSc Management',
    location: 'London, United Kingdom',
    period: 'Aug 2026 — Aug 2027',
    status: 'In progress',
    modules: [
      'Strategic Management',
      'Applied Corporate Finance',
      'Innovation Management',
      'Business Economics',
      'Financial & Managerial Accounting',
      'Organisations & Leadership',
      'Strategic Decisions & Analysis',
      'Marketing Management',
    ],
  },
  {
    id: 'iitd',
    school: 'Indian Institute of Technology Delhi',
    degree: 'BTech + MTech, Mathematics & Computing',
    location: 'Delhi, India',
    period: 'Jul 2019 — May 2024',
    status: 'Dual degree',
    gpa: 8.545,
    thesis: 'Combinatorial Topology and PL Manifold Algorithms',
  },
];

export const leadership = [
  {
    role: 'Tech & Media Outreach Director',
    org: 'TMT Club, Imperial Business School',
    period: 'Sep 2026 — Present',
    text: 'Leading outreach to TMT industry professionals, organising speaker sessions and building the club’s media presence.',
    badge: 'Now',
    size: 'wide',
  },
  {
    role: 'Nucleus Coordinator',
    org: 'Office of Career Services, IIT Delhi',
    period: 'Jul 2021 — May 2022',
    text: 'Elected to represent 500+ Mathematics & Computing students. Coordinated placement communications between students, faculty and recruiters.',
    award: 'Significant Contribution Award',
    stat: '500+',
    statLabel: 'students represented',
    size: 'tall',
  },
  {
    role: 'Executive, Public & Corporate Relations',
    org: 'Enactus IIT Delhi',
    period: 'Mar 2021 — May 2022',
    text: 'Secured corporate partnerships and sponsorships for student-led social ventures and managed sponsor and alumni relationships.',
    size: 'normal',
  },
  {
    role: 'Co-lead, Marketing & Fundraising',
    org: 'NGO NHTB · COVID-19 relief',
    period: 'Apr 2020 — Jan 2021',
    text: 'Raised COVID-19 relief funds and helped deliver around 200 essential medical supply kits every day.',
    stat: '~200',
    statLabel: 'kits a day',
    size: 'normal',
  },
  {
    role: 'Team Lead, Campus Ambassadors',
    org: 'Tryst, IIT Delhi Technical Fest',
    period: 'Mar 2021',
    text: 'Managed a team of 6 overseeing 1,500 campus ambassadors across 80+ institutions.',
    stat: '1,500',
    statLabel: 'ambassadors · 80+ institutions',
    size: 'normal',
  },
  {
    role: 'Publicity Lead',
    org: 'IIT Delhi Annual Cultural Festival',
    period: 'Oct 2019',
    text: 'Secured partnerships with 100+ organisations and coordinated 50+ promotional events.',
    stat: '100+',
    statLabel: 'partners · 50+ events',
    size: 'wide',
  },
];

export const skills = {
  Engineering: ['Java', 'Python', 'SQL', 'C/C++', 'JavaScript', 'React', 'Spring Boot'],
  'Cloud & Data': ['AWS', 'Docker', 'Kubernetes', 'MySQL', 'DynamoDB', 'Git'],
  'AI Systems': ['Agentic workflows', 'LLM code review', 'Automation'],
  Strategy: ['Market sizing', 'Go-to-market', 'Pricing design', 'Corporate finance', 'Excel'],
};

export const languages = [
  { name: 'Telugu', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
];
