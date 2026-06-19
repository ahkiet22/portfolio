export type NavLink = {
  label: string;
  href: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
};

export type Project = {
  title: string;
  category: string;
  image: string;
  alt: string;
  backgroundClassName: string;
  linkSource: string;
};

export const navLinks: NavLink[] = [
  { label: "WORK", href: "#work" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "WRITING", href: "#writing" },
  { label: "CONTACT", href: "#contact" },
];

export const experiences: Experience[] = [
  {
    company: "DatVietVAC Group Holdings",
    role: "Intern FullStack Developer",
    period: "05/2026 - Present",
  },
];

export const projects: Project[] = [
  {
    title: "FastE",
    category: "SaaS E-commerce Platform",
    image: "/project/faste.png",
    alt: "FastE SaaS e-commerce platform dashboard with product listings, storefront management, and promotional sections",
    backgroundClassName: "bg-surface-container-low",
    linkSource: "https://github.com/FastE2",
  },
  {
    title: "CoreChain",
    category: "HR Management System",
    image: "/project/core-chain.png",
    alt: "CoreChain HR management system interface for employee records, attendance, payroll, and internal operations",
    backgroundClassName: "bg-ink-black",
    linkSource: "https://github.com/ahkiet22/CoreChain-Client",
  },
  {
    title: "Portfolio",
    category: "Personal Portfolio Website",
    image: "/project/portfolio.png",
    alt: "Personal software developer portfolio website showcasing projects, services, skills, and contact information",
    backgroundClassName: "bg-secondary-fixed-dim",
    linkSource: "https://github.com/ahkiet22/portfolio",
  },
  {
    title: "Hotel Management",
    category: "Hotel Booking & Management System",
    image: "/project/hotel-management.png",
    alt: "Hotel management application interface for room booking, reservations, customers, and hotel operations",
    backgroundClassName: "bg-surface-dim",
    linkSource: "https://github.com/ahkiet22/hotel-management-client",
  },
  {
    title: "Donate",
    category: "Web3 Donation",
    image: "/project/donate.png",
    alt: "Web3 donation for receiving crypto donations through a connected wallet",
    backgroundClassName: "bg-surface-dim",
    linkSource: "https://github.com/ahkiet22/donate-to-me",
  },
  {
    title: "Hotel Management",
    category: "Reservation Management System",
    image: "/project/hotel-management.png",
    alt: "Reservation management dashboard for tracking hotel bookings, room availability, guests, and payments",
    backgroundClassName: "bg-surface-dim",
    linkSource: "https://github.com/ahkiet22/hotel-management-client",
  },
  {
    title: "Hotel Management",
    category: "Admin Dashboard System",
    image: "/project/hotel-management.png",
    alt: "Admin dashboard for managing hotel operations, analytics, reservations, customer data, and system settings",
    backgroundClassName: "bg-surface-dim",
    linkSource: "https://github.com/ahkiet22/hotel-management-client",
  },
];

export const footerLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/#writing" },
  { label: "Services", href: "/services" },
  { label: "Experience", href: "/#experience" },
  { label: "Works", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];
