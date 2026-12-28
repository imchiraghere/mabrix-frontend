export const MODULE_DEFINITIONS = [
  {
    key: "home",
    label: "Home Page CMS",
    path: "/admin/home",
    category: "Website Pages CMS",
    description: "Hero banner, trust badges, advantages, calculators, and process sections.",
  },
  {
    key: "about-us",
    label: "About Us CMS",
    path: "/admin/about-us",
    category: "Website Pages CMS",
    description: "Corporate overview, MCA credentials, leadership, and company timeline.",
  },
  {
    key: "contact-us",
    label: "Contact Us CMS",
    path: "/admin/contact-us",
    category: "Website Pages CMS",
    description: "Contact channels, phone/email, CRM inquiry settings, and Google map.",
  },
  {
    key: "blogs",
    label: "Blogs & Articles",
    path: "/admin/blogs",
    category: "Website Pages CMS",
    description: "News, editorial publishing, category tags, and slug articles.",
  },
  {
    key: "products",
    label: "Products & Services",
    path: "/admin/products",
    category: "Products & Services",
    description: "Products, services, specifications, and dynamic detail catalogs.",
  },
  {
    key: "schemes",
    label: "Industries",
    path: "/admin/schemes",
    category: "Products & Services",
    description: "Industry verticals and tailored solution guides.",
  },
  {
    key: "portfolio",
    label: "Portfolio Projects",
    path: "/admin/portfolio",
    category: "Media & Gallery",
    description: "Project case studies, deliverables, and client results.",
  },
  {
    key: "moments",
    label: "Capturing Moments",
    path: "/admin/capturing-moments",
    category: "Media & Gallery",
    description: "On-site photos, construction drone reels, and video media reels.",
  },
  {
    key: "testimonials",
    label: "Customer Reviews",
    path: "/admin/testimonials",
    category: "Media & Gallery",
    description: "Client feedback, verified star ratings, and consumer quotes.",
  },
  {
    key: "popups",
    label: "Website Pop-ups",
    path: "/admin/popups",
    category: "Website Pages CMS",
    description: "Welcome & offer pop-ups, templates, page targeting, and scheduling.",
  },
  {
    key: "faqs",
    label: "FAQs",
    path: "/admin/faqs",
    category: "Media & Gallery",
    description: "Frequently asked questions banner and Q&A knowledge base.",
  },
  {
    key: "career",
    label: "Careers",
    path: "/admin/career",
    category: "Media & Gallery",
    description: "Careers page banner, work culture, team gallery, open positions, hiring process, CV CTA, and FAQs.",
  },
  {
    key: "settings",
    label: "Settings",
    path: "/admin/settings",
    category: "Settings & Branding",
    description: "Website header navigation, footer configuration, helplines, and directory.",
  },
];

export const ROLE_PRESETS = {
  SUPER_ADMIN: {
    id: "SUPER_ADMIN",
    label: "Super Admin",
    badgeColor: "emerald",
    description: "Full unrestricted access to all website CMS sections, customer leads, and administrative security.",
    permissions: {
      home: "edit",
      "about-us": "edit",
      "contact-us": "edit",
      blogs: "edit",
      products: "edit",
      schemes: "edit",
      portfolio: "edit",
      moments: "edit",
      testimonials: "edit",
      leads: "edit",
      settings: "edit",
    },
  },
  CONTENT_EDITOR: {
    id: "CONTENT_EDITOR",
    label: "Content & Media Editor",
    badgeColor: "blue",
    description: "Can edit all website pages, products & services, industries, portfolio, moments, and reviews. View-only on leads.",
    permissions: {
      home: "edit",
      "about-us": "edit",
      "contact-us": "edit",
      blogs: "edit",
      products: "edit",
      schemes: "edit",
      portfolio: "edit",
      moments: "edit",
      testimonials: "edit",
      leads: "view",
      settings: "view",
    },
  },
  SEO_SPECIALIST: {
    id: "SEO_SPECIALIST",
    label: "SEO Specialist",
    badgeColor: "amber",
    description: "Can edit Search Engine Optimization tags, meta titles, descriptions, and keywords across all 9 pages.",
    permissions: {
      home: "view",
      "about-us": "view",
      "contact-us": "view",
      blogs: "view",
      products: "view",
      schemes: "view",
      portfolio: "view",
      moments: "view",
      testimonials: "view",
      leads: "none",
      settings: "view",
    },
  },
  LEAD_MANAGER: {
    id: "LEAD_MANAGER",
    label: "Sales & Leads Manager",
    badgeColor: "teal",
    description: "Dedicated access to view and update customer inquiries, proposal states, and installation pipeline.",
    permissions: {
      home: "view",
      "about-us": "view",
      "contact-us": "view",
      blogs: "view",
      products: "view",
      schemes: "view",
      portfolio: "view",
      moments: "view",
      testimonials: "view",
      leads: "edit",
      settings: "none",
    },
  },
  VIEWER: {
    id: "VIEWER",
    label: "Auditor / Read-Only",
    badgeColor: "slate",
    description: "Read-only preview access to view all website content without ability to edit or delete.",
    permissions: {
      home: "view",
      "about-us": "view",
      "contact-us": "view",
      blogs: "view",
      products: "view",
      schemes: "view",
      portfolio: "view",
      moments: "view",
      testimonials: "view",
      leads: "view",
      settings: "view",
    },
  },
  CUSTOM: {
    id: "CUSTOM",
    label: "Custom Access Profile",
    badgeColor: "purple",
    description: "Granular custom permissions configured per module.",
    permissions: {},
  },
};

export const INITIAL_TEAM_MEMBERS = [
  {
    id: "user-1",
    name: "Admin Officer",
    email: "admin@mabrixdigital.com",
    phone: "+91 97600 12345",
    role: "SUPER_ADMIN",
    designation: "Chief Operations Officer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
    status: "active",
    lastLogin: "Active Now",
    permissions: { ...ROLE_PRESETS.SUPER_ADMIN.permissions },
  },
  {
    id: "user-2",
    name: "Rohit Negi",
    email: "rohit.seo@mabrixdigital.com",
    phone: "+91 98971 11223",
    role: "SEO_SPECIALIST",
    designation: "SEO & Growth Lead",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    status: "active",
    lastLogin: "2 hours ago",
    permissions: { ...ROLE_PRESETS.SEO_SPECIALIST.permissions },
  },
  {
    id: "user-3",
    name: "Priya Sharma",
    email: "priya.content@mabrixdigital.com",
    phone: "+91 94120 77889",
    role: "CONTENT_EDITOR",
    designation: "Content & Media Manager",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    status: "active",
    lastLogin: "Yesterday",
    permissions: { ...ROLE_PRESETS.CONTENT_EDITOR.permissions },
  },
  {
    id: "user-4",
    name: "Vikas Rawat",
    email: "vikas.leads@mabrixdigital.com",
    phone: "+91 97600 44556",
    role: "LEAD_MANAGER",
    designation: "Sales Executive",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    status: "active",
    lastLogin: "3 days ago",
    permissions: { ...ROLE_PRESETS.LEAD_MANAGER.permissions },
  },
  {
    id: "user-5",
    name: "Anjali Mehta",
    email: "anjali.audit@mabrixdigital.com",
    phone: "+91 98970 99887",
    role: "VIEWER",
    designation: "Compliance Auditor",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
    status: "active",
    lastLogin: "1 week ago",
    permissions: { ...ROLE_PRESETS.VIEWER.permissions },
  },
];

export const checkModulePermission = (user, moduleKey) => {
  if (!user) return "none";
  if (user.role === "SUPER_ADMIN") return "edit";
  const userPerms = user.permissions || {};
  return userPerms[moduleKey] || "none";
};

export const hasEditAccess = (user, moduleKey) => {
  return checkModulePermission(user, moduleKey) === "edit";
};

export const hasViewAccess = (user, moduleKey) => {
  const perm = checkModulePermission(user, moduleKey);
  return perm === "view" || perm === "edit";
};

export const canEditSeo = (user) => {
  if (!user) return false;
  if (user.role === "SUPER_ADMIN" || user.role === "SEO_SPECIALIST") return true;
  return user.permissions?.seo === "edit";
};

export const canManageTeam = (user) => {
  if (!user) return false;
  if (user.role === "SUPER_ADMIN") return true;
  return user.permissions?.team === "edit";
};

// ---------------------------------------------------------------------------
// API user -> panel user
// The API (users table) is the source of truth for roles and permissions. After login the panel maps the
// API role / permission list to its module based access levels, which drive menus, page access and actions.
// ---------------------------------------------------------------------------
export const API_ROLE_TO_PANEL_ROLE = {
  root_admin: "SUPER_ADMIN",
  admin: "SUPER_ADMIN",
  content_editor: "CONTENT_EDITOR",
  seo_specialist: "SEO_SPECIALIST",
  lead_manager: "LEAD_MANAGER",
  viewer: "VIEWER",
};

// panel module key -> API permission that grants edit access to it
export const MODULE_API_PERMISSION = {
  home: "manage_home",
  "about-us": "manage_about",
  "contact-us": "manage_contact",
  blogs: "manage_blogs",
  products: "manage_products",
  schemes: "manage_schemes",
  portfolio: "manage_portfolios",
  moments: "manage_moments",
  testimonials: "manage_testimonials",
  popups: "manage_popups",
  leads: "manage_leads",
  settings: "manage_settings",
  seo: "manage_seo",
  team: "manage_users",
};

export const buildPanelUser = (apiUser) => {
  const granted = Array.isArray(apiUser.permissions) ? apiUser.permissions : [];
  const permissions = {};
  Object.entries(MODULE_API_PERMISSION).forEach(([moduleKey, apiPermission]) => {
    permissions[moduleKey] = granted.includes(apiPermission) ? "edit" : "none";
  });

  permissions["capturing-moments"] = permissions.moments; // sidebar / route key of the moments page

  return {
    id: apiUser.id,
    name: apiUser.name,
    email: apiUser.email,
    phone: apiUser.phone || "",
    designation: apiUser.designation || "",
    avatar: apiUser.avatar || "",
    status: apiUser.status,
    role: API_ROLE_TO_PANEL_ROLE[apiUser.role] || "VIEWER",
    permissions,
  };
};

/** First page of the panel the user is allowed to open (used right after login). */
export const getDefaultRoute = (user) => {
  const module = MODULE_DEFINITIONS.find((m) => hasViewAccess(user, m.key));
  return module ? module.path : "/admin/profile";
};
