export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  iconName: 'Globe' | 'Database' | 'Smartphone' | 'ShoppingBag' | 'Workflow' | 'Wrench';
  featuredSpan?: string;
  deliverables: string[];
  idealFor: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    shortDescription:
      'Fast, responsive, and modern websites engineered to establish credibility and turn visitors into inquiries.',
    iconName: 'Globe',
    featuredSpan: 'md:col-span-2',
    deliverables: [
      'Business websites',
      'Landing pages',
      'Corporate websites',
      'Portfolio websites',
      'Responsive websites',
    ],
    idealFor: 'Businesses establishing or upgrading their online presence.',
  },
  {
    id: 'custom-business-systems',
    title: 'Custom Business Systems',
    shortDescription:
      'Tailored software built around your actual operations—replacing spreadsheets and manual paperwork.',
    iconName: 'Database',
    deliverables: [
      'Inventory management',
      'Point-of-sale systems',
      'Reporting dashboards',
      'Document management',
      'Reservation systems',
      'Workflow automation',
    ],
    idealFor: 'Growing teams needing centralized tracking and accurate reporting.',
  },
  {
    id: 'mobile-application-development',
    title: 'Mobile Application Development',
    shortDescription:
      'Intuitive mobile apps for Android and iOS that keep your services and tools accessible anywhere.',
    iconName: 'Smartphone',
    deliverables: [
      'Android applications',
      'iOS applications',
      'Cross-platform applications',
      'Business companion applications',
    ],
    idealFor: 'Organizations extending customer convenience or field operations to mobile.',
  },
  {
    id: 'ecommerce-solutions',
    title: 'E-commerce Solutions',
    shortDescription:
      'Structured online catalogs and storefronts that make browsing products and placing orders effortless.',
    iconName: 'ShoppingBag',
    deliverables: [
      'Product catalogs',
      'Online stores',
      'Order management',
      'Customer inquiry systems',
    ],
    idealFor: 'Retailers and local brands ready to showcase and sell products online.',
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    shortDescription:
      'Streamlined digital workflows that eliminate repetitive manual tasks and reduce human error.',
    iconName: 'Workflow',
    deliverables: [
      'Automated report generation',
      'Digital intake & approval flows',
      'Notification & status tracking',
      'System-to-system data syncing',
    ],
    idealFor: 'Operations teams spending too many hours on repetitive administrative tasks.',
  },
  {
    id: 'maintenance-and-support',
    title: 'Website Maintenance & Support',
    shortDescription:
      'Reliable ongoing care to keep your website secure, fast, updated, and running smoothly.',
    iconName: 'Wrench',
    featuredSpan: 'md:col-span-2',
    deliverables: [
      'Website updates',
      'Bug fixes',
      'Performance optimization',
      'Technical support',
    ],
    idealFor: 'Businesses that want peace of mind after launch without hiring an in-house team.',
  },
];
