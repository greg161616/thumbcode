export type ProjectCategory =
  | 'Websites'
  | 'Business Systems'
  | 'Mobile Applications'
  | 'IoT'
  | 'Concept Designs';

export type ProjectStatus = 'Demonstration Project' | 'Concept Design' | 'In Development';

export interface ProjectItem {
  slug: string;
  title: string;
  shortCategory: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  features: string[];
  techStack: string[];
  screenshot: string;
  demoUrl?: string;
}

export const projectCategories: Array<'All Projects' | ProjectCategory> = [
  'All Projects',
  'Websites',
  'Business Systems',
  'Mobile Applications',
  'IoT',
  'Concept Designs',
];

export const projectsData: ProjectItem[] = [
  {
    slug: 'centralized-inventory-management-system',
    title: 'Centralized Inventory Management System',
    shortCategory: 'Inventory Management System',
    category: 'Business Systems',
    status: 'Demonstration Project',
    summary:
      'Real-time stock monitoring, low-stock alerts, and supplier tracking designed to replace error-prone manual spreadsheets.',
    overview:
      'A demonstration business system crafted for retail and distribution teams that need accurate visibility over stock movements across multiple product categories.',
    challenges: [
      'Manual spreadsheet logs leading to stock discrepancies and delayed restocking.',
      'Difficulty tracking item history across incoming deliveries and daily sales.',
    ],
    solutions: [
      'Designed a centralized inventory ledger with role-based item adjustments and automated low-stock thresholds.',
      'Built clean search, category filtering, and printable stock movement summaries.',
    ],
    features: [
      'Real-time stock level overview',
      'Low-stock & reorder alerts',
      'Supplier & category organization',
      'Audit-friendly stock adjustment logs',
      'Exportable inventory summaries',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API Architecture'],
    screenshot: '/projects/inventory-system.svg',
  },
  {
    slug: 'modern-retail-pos-system',
    title: 'Modern Retail Point-of-Sale System',
    shortCategory: 'Point-of-Sale System',
    category: 'Business Systems',
    status: 'Demonstration Project',
    summary:
      'Streamlined checkout interface with instant receipt generation, daily sales summaries, and inventory sync.',
    overview:
      'A demonstration point-of-sale interface built for speed and clarity at the counter, minimizing training time for cashiers and providing instant daily totals for owners.',
    challenges: [
      'Slow manual billing and end-of-day reconciliation taking hours.',
      'Disconnected sales records and inventory counts.',
    ],
    solutions: [
      'Created a keyboard- and touch-friendly checkout screen with instant cart calculation.',
      'Integrated automated daily sales summaries and item-level deduction logic.',
    ],
    features: [
      'Fast product search & quick-tap grid',
      'Automatic tax, discount, and change calculation',
      'Printable & digital receipt preview',
      'Shift & daily sales summary view',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Local-First Storage'],
    screenshot: '/projects/pos-system.svg',
  },
  {
    slug: 'corporate-service-business-website',
    title: 'Modern Business & Service Website',
    shortCategory: 'Business Website',
    category: 'Websites',
    status: 'Concept Design',
    summary:
      'Conversion-focused corporate website concept designed to build trust, showcase services, and capture qualified leads.',
    overview:
      'A clean, responsive website concept tailored for Philippine service businesses looking to establish credibility and make it effortless for customers to inquire.',
    challenges: [
      'Relying solely on social media feeds where key business information gets buried.',
      'Outdated or non-mobile-friendly pages that turn away potential clients.',
    ],
    solutions: [
      'Structured clear service sections, trust signals, and direct inquiry pathways.',
      'Optimized typography, mobile responsiveness, and fast page load performance.',
    ],
    features: [
      'Responsive mobile-first layout',
      'Clear service & capability showcase',
      'Direct Messenger & inquiry form integration',
      'SEO-ready semantic structure',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    screenshot: '/projects/business-website.svg',
  },
  {
    slug: 'online-appointment-booking-platform',
    title: 'Online Appointment & Booking System',
    shortCategory: 'Online Booking System',
    category: 'Websites',
    status: 'Concept Design',
    summary:
      'Self-service scheduling concept allowing customers to pick available time slots without back-and-forth messaging.',
    overview:
      'A concept booking platform for clinics, salons, studios, and consultation-based businesses to automate appointment scheduling and reduce no-shows.',
    challenges: [
      'Time-consuming manual chat replies just to confirm available dates and times.',
      'Double-bookings caused by uncoordinated calendar tracking.',
    ],
    solutions: [
      'Designed a step-by-step service selection and time-slot picker.',
      'Added automated booking summary and confirmation status views.',
    ],
    features: [
      'Service & duration selection',
      'Real-time slot availability UI',
      'Customer details & notes capture',
      'Booking confirmation summary',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Calendar State Engine'],
    screenshot: '/projects/booking-system.svg',
  },
  {
    slug: 'smart-home-iot-control-companion',
    title: 'Smart Home & IoT Control Companion',
    shortCategory: 'Smart Home and IoT Application',
    category: 'IoT',
    status: 'Concept Design',
    summary:
      'Unified mobile and web companion concept for monitoring sensors, switching relays, and reviewing device status.',
    overview:
      'An IoT companion interface concept demonstrating how connected hardware devices can be monitored and controlled through an intuitive, low-latency dashboard.',
    challenges: [
      'Fragmented hardware controls across multiple technical utilities.',
      'Need for clear, at-a-glance status indicators for connected sensors.',
    ],
    solutions: [
      'Built a clean room-by-room device card layout with live state toggles.',
      'Included threshold alerts and historical sensor reading charts.',
    ],
    features: [
      'Room & zone device grouping',
      'Instant toggle controls & status badges',
      'Environmental sensor telemetry cards',
      'Schedule & automation rules UI',
    ],
    techStack: ['React', 'TypeScript', 'MQTT / WebSocket Ready', 'Tailwind CSS'],
    screenshot: '/projects/iot-app.svg',
  },
  {
    slug: 'academic-management-portal',
    title: 'Academic Management System',
    shortCategory: 'Academic Management System',
    category: 'Mobile Applications',
    status: 'Concept Design',
    summary:
      'Integrated academic portal concept for managing student records, class schedules, attendance, and grade reports.',
    overview:
      'A concept academic management platform designed for schools and training centers to unify student information, faculty workflows, and parent/student access.',
    challenges: [
      'Paper-based attendance and grade sheets slowing down academic reporting.',
      'Lack of a unified portal for announcements, schedules, and student progress.',
    ],
    solutions: [
      'Designed dedicated views for administrators, instructors, and students.',
      'Streamlined attendance logging and automated grade computation summaries.',
    ],
    features: [
      'Student & class roster management',
      'Attendance & schedule tracking',
      'Gradebook & report card generation',
      'Mobile-friendly student companion view',
    ],
    techStack: ['React', 'TypeScript', 'Cross-Platform UI', 'Tailwind CSS'],
    screenshot: '/projects/academic-system.svg',
  },
];
