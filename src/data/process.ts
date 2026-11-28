export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: "Understand the client's business and requirements.",
    detail: 'We listen to your goals, map out bottlenecks, and define practical scope.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Create the interface and user experience.',
    detail: 'Clean layouts and intuitive flows tailored for your customers and team.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build the website or software solution.',
    detail: 'Modern, maintainable code engineered for speed, reliability, and clarity.',
  },
  {
    step: '04',
    title: 'Test',
    description: 'Ensure quality, security, and usability.',
    detail: 'Cross-device testing, accessibility checks, and real-world validation.',
  },
  {
    step: '05',
    title: 'Launch',
    description: 'Deploy and provide agreed post-launch support.',
    detail: 'Smooth go-live, handover guidance, and ongoing support when you need it.',
  },
];

export interface TransformationItem {
  problem: string;
  solution: string;
  benefit: string;
}

export const businessTransformations: TransformationItem[] = [
  {
    problem: 'Manual paperwork',
    solution: 'Automated systems',
    benefit: 'Save hours every week and eliminate lost records.',
  },
  {
    problem: 'Limited online visibility',
    solution: 'Professional websites',
    benefit: 'Build instant credibility when customers search for your business.',
  },
  {
    problem: 'Disorganized inventory',
    solution: 'Centralized monitoring',
    benefit: 'Know what is in stock, what is selling, and when to reorder.',
  },
  {
    problem: 'Time-consuming reports',
    solution: 'Automated reporting',
    benefit: 'Get accurate daily and monthly summaries in seconds.',
  },
  {
    problem: 'Manual reservations',
    solution: 'Online booking',
    benefit: 'Let customers book available slots 24/7 without endless chat back-and-forth.',
  },
];
