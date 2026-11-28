import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');

// Load .env if present
const envPath = path.join(rootDir, '.env');
const fileEnv = {};
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx > 0) {
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      fileEnv[key] = val;
    }
  }
}

const siteUrl = (
  process.env.VITE_SITE_URL ||
  fileEnv.VITE_SITE_URL ||
  'https://thumbcode.pages.dev'
).replace(/\/+$/, '');

const routes = [
  {
    path: '/',
    title: 'Thumbcode | Digital Solutions at Your Fingertips.',
    description:
      'Independent software development studio in the Philippines building modern websites, custom business systems, mobile applications, and automation solutions.',
  },
  {
    path: '/services',
    title: 'Services | Thumbcode',
    description:
      'Explore Thumbcode software development services: Website Development, Custom Business Systems, Mobile Applications, E-commerce Solutions, and Maintenance.',
  },
  {
    path: '/portfolio',
    title: 'Portfolio | Thumbcode',
    description:
      'Browse Thumbcode demonstration systems and concept designs across websites, business systems, mobile applications, and IoT.',
  },
  {
    path: '/about',
    title: 'About | Thumbcode',
    description:
      'Learn about Thumbcode, an independent software development brand founded by Greg Tomco in the Philippines.',
  },
  {
    path: '/project-five',
    title: 'Project Five | Thumbcode',
    description:
      'Your Business. Your Website. Zero Development Fees. Apply for Thumbcode Project Five—five selected businesses receive professional website development.',
  },
  {
    path: '/contact',
    title: 'Contact | Thumbcode',
    description:
      'Start a project or request a quotation from Thumbcode. Connect via our inquiry form, Facebook Messenger, or email.',
  },
  {
    path: '/rebranding',
    title: 'Official Rebranding Announcement | Thumbcode',
    description:
      'Official public rebranding announcement from Thumbcode, founded by Greg Tomco, documenting our transition to the Thumbcode brand identity.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Thumbcode',
    description:
      'Privacy Policy for Thumbcode website visitors, project inquiries, and Project Five applicants.',
  },
  {
    path: '/portfolio/centralized-inventory-management-system',
    title: 'Centralized Inventory Management System | Thumbcode Portfolio',
    description:
      'Real-time stock monitoring, low-stock alerts, and supplier tracking designed to replace error-prone manual spreadsheets.',
  },
  {
    path: '/portfolio/modern-retail-pos-system',
    title: 'Modern Retail Point-of-Sale System | Thumbcode Portfolio',
    description:
      'Streamlined checkout interface with instant receipt generation, daily sales summaries, and inventory sync.',
  },
  {
    path: '/portfolio/corporate-service-business-website',
    title: 'Modern Business & Service Website | Thumbcode Portfolio',
    description:
      'Conversion-focused corporate website concept designed to build trust, showcase services, and capture qualified leads.',
  },
  {
    path: '/portfolio/online-appointment-booking-platform',
    title: 'Online Appointment & Booking System | Thumbcode Portfolio',
    description:
      'Self-service scheduling concept allowing customers to pick available time slots without back-and-forth messaging.',
  },
  {
    path: '/portfolio/smart-home-iot-control-companion',
    title: 'Smart Home & IoT Control Companion | Thumbcode Portfolio',
    description:
      'Unified mobile and web companion concept for monitoring sensors, switching relays, and reviewing device status.',
  },
  {
    path: '/portfolio/academic-management-portal',
    title: 'Academic Management System | Thumbcode Portfolio',
    description:
      'Integrated academic portal concept for managing student records, class schedules, attendance, and grade reports.',
  },
];

const baseHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const route of routes) {
  const canonical = `${siteUrl}${route.path === '/' ? '' : route.path}`;
  const ogImage = `${siteUrl}/images/og-preview.svg`;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': route.path === '/' ? 'ProfessionalService' : 'WebPage',
    name: route.title,
    url: canonical,
    description: route.description,
    founder: {
      '@type': 'Person',
      name: 'Greg Tomco',
    },
    areaServed: 'Philippines',
  });

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/,
      `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    );

  const headInject = [
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');

  html = html.replace('</head>', `    ${headInject}\n  </head>`);

  if (route.path === '/') {
    fs.writeFileSync(baseHtmlPath, html, 'utf8');
  } else {
    const routeDir = path.join(distDir, route.path.replace(/^\/+/, ''));
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
  }
}

// Generate sitemap.xml
const lastmod = new Date().toISOString().split('T')[0];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => {
    const loc = `${siteUrl}${route.path === '/' ? '' : route.path}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  }),
  '</urlset>',
].join('\n');

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');

// Update robots.txt with actual configured siteUrl
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf8');

console.log(`Generated SEO metadata, ${routes.length} static route HTML files, sitemap.xml, and robots.txt for ${siteUrl}`);
