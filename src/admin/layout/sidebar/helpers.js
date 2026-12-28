import {
  SunIcon,
  ShieldCheckIcon,
  BriefcaseIcon,
  CameraIcon,
  StarIcon,
  FileTextIcon,
  SettingsIcon,
  HouseIcon,
  InfoIcon,
  PhoneIcon,
  UserIcon,
  CircleQuestionMarkIcon,
  MenuIcon,
  LayoutGridIcon,
} from "@animateicons/react/lucide";

export const MENU_CATEGORIES = [
  {
    category: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: SunIcon,
      },
    ],
  },
  {
    category: "HEADER & FOOTER",
    items: [
      {
        label: "Header",
        path: "/admin/header",
        icon: MenuIcon,
      },
      {
        label: "Footer",
        path: "/admin/footer",
        icon: LayoutGridIcon,
      },
    ],
  },
  {
    category: "WEBSITE PAGES CMS",
    items: [
      // {
      //   label: "Home Page",
      //   path: "/admin/home",
      //   icon: HouseIcon,
      // },
      // {
      //   label: "About Us",
      //   path: "/admin/about-us",
      //   icon: InfoIcon,
      // },
      // {
      //   label: "Contact Us",
      //   path: "/admin/contact-us",
      //   icon: PhoneIcon,
      // },
      // {
      //   label: "Blogs & Articles",
      //   path: "/admin/blogs",
      //   icon: FileTextIcon,
      // },
      {
        label: "All Pages",
        path: "/admin/pages",
        icon: FileTextIcon,
      },
      {
        label: "Pop-ups",
        path: "/admin/popups",
        icon: StarIcon,
      },
    ],
  },
  {
    category: "PRODUCTS & SERVICES",
    items: [
      {
        label: "Products & Services",
        path: "/admin/products",
        icon: SunIcon,
      },
      {
        label: "Industries",
        path: "/admin/schemes",
        icon: ShieldCheckIcon,
      },
    ],
  },
  {
    category: "MEDIA & GALLERY",
    items: [
      {
        label: "Media Gallery",
        path: "/admin/media",
        icon: CameraIcon,
      },
      // {
      //   label: "Portfolio Projects",
      //   path: "/admin/portfolio",
      //   icon: BriefcaseIcon,
      // },
      // {
      //   label: "Capturing Moments",
      //   path: "/admin/capturing-moments",
      //   icon: CameraIcon,
      // },
      // {
      //   label: "Customer Reviews",
      //   path: "/admin/testimonials",
      //   icon: StarIcon,
      // },
      // {
      //   label: "FAQs",
      //   path: "/admin/faqs",
      //   icon: CircleQuestionMarkIcon,
      // },
      // {
      //   label: "Careers",
      //   path: "/admin/career",
      //   icon: BriefcaseIcon,
      // },
    ],
  },

  {
    category: "SETTINGS & BRANDING",
    items: [
      {
        label: "Settings",
        path: "/admin/settings",
        icon: SettingsIcon,
      },
      {
        label: "Admin Profile & Access",
        path: "/admin/profile",
        icon: UserIcon,
      },
    ],
  },
];
