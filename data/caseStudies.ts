export type CaseStudyData = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  timeline: string;
  role: string;
  challenge: string;
  solution: string;
  results: string[];
  focus: string[];
  metrics: string[];
};

const caseStudies: CaseStudyData[] = [
  {
    slug: 'sophie-ai',
    title: 'Sophie AI Digital Human Assistant',
    industry: 'Telecom & AI',
    summary:
      'Built a real-time conversational UI for T-Mobile with Figma, React, TypeScript, UneeQ SDK, Azure Speech Services, and WebRTC.',
    timeline: 'Jul 2025 – Present',
    role: 'Senior UI/UX Engineer',
    challenge:
      'Create an accessible, high-performance digital human interface that works across mobile, desktop, and low-latency environments.',
    solution:
      'Developed AI-native screens, dual speech recognition, session recovery, and mobile Safari autoplay compatibility using React and Azure cloud services.',
    results: [
      '35% faster deployment time',
      '40% reduction in recognition latency',
      '95%+ mobile usability across iOS Safari',
    ],
    focus: ['Figma', 'React', 'Azure Speech', 'WebRTC', 'Conversational AI', 'UneeQ SDK'],
    metrics: ['Dual speech recognition', 'Real-time status tracking', 'Mobile-first accessibility'],
  },
  {
    slug: 'ipperform',
    title: 'IPERFORM Dynamic Forms Platform',
    industry: 'Telecom & Workflow Automation',
    summary:
      'Delivered a responsive training and performance management portal for T-Mobile with Azure App Service, Functions, and AAD authentication.',
    timeline: 'Jul 2025 – Present',
    role: 'Senior UI Developer',
    challenge:
      'Design a secure, scalable workflow builder with agentic automation and enterprise data visibility.',
    solution:
      'Built drag-and-drop dynamic forms, PowerBI dashboard integration, and a centralized developer portal with CI/CD-backed Azure deployments.',
    results: [
      '50% faster onboarding for engineers',
      '60% improved observability in production',
      '99.8% uptime on Azure App Services',
    ],
    focus: ['Azure AD', 'Fastify APIs', 'PowerBI', 'React', 'Dynamic Forms'],
    metrics: ['Workflow automation', 'Developer portal', 'Cloud-scale deployment'],
  },
  {
    slug: 'nj-health',
    title: 'NJ Department of Health Modernization',
    industry: 'Healthcare',
    summary:
      'Migrated a legacy healthcare system from AngularJS to React/TypeScript while achieving WCAG 2.1 AA compliance and faster page loads.',
    timeline: 'Jul 2022 – Jun 2025',
    role: 'Senior UI Developer',
    challenge:
      'Replace a legacy front end with accessible, data-heavy healthcare applications that support HIPAA and NJAC compliance.',
    solution:
      'Implemented React, GraphQL, AG Grid virtualization, and containerized Node microservices with Docker and CI/CD.',
    results: [
      '45% performance improvement',
      '30% faster load times',
      '100K+ records rendered efficiently',
    ],
    focus: ['Figma', 'React',  'GraphQL', 'WCAG 2.1', 'AG Grid', 'Docker'],
    metrics: ['HIPAA compliance', 'Data virtualization', 'Accessible UX'],
  },
  {
    slug: 'barclays-dashboard',
    title: 'Barclays Real-Time Trading Dashboard',
    industry: 'Banking & FinTech',
    summary:
      'Built a high-performance trading UI with sub-second market data updates and an enterprise design system for multi-brand deployments.',
    timeline: 'Apr 2021 – Jun 2022',
    role: 'UI Developer / React',
    challenge:
      'Create a reusable analytics and trading interface that loads quickly while maintaining type-safe enterprise scale.',
    solution:
      'Delivered React + Redux dashboards with WebSocket feeds, OAuth2 security, and Figma-driven design tokens for light/dark theming.',
    results: [
      '35% faster render performance',
      '<1s market update latency',
      'Modular micro-frontend architecture',
    ],
    focus: ['Redux', 'WebSocket', 'OAuth2', 'Figma', 'Design Tokens'],
    metrics: ['Real-time trading', 'Theme system', 'Enterprise scale'],
  },
];

export default caseStudies;
