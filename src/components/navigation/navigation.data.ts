export interface NavLinkItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  href: string;
  description: string;
}

export const navLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Company", href: "/company" },
  { label: "Services", href: "/services", hasMegaMenu: true },
  { label: "Industries", href: "/industries" },
  { label: "Network", href: "/network" },
];

export const serviceItems: ServiceItem[] = [
  {
    id: "01",
    title: "Air Freight",
    href: "/services/air-freight",
    description: "Fast and reliable air cargo solutions for time-sensitive shipments, ensuring quick delivery worldwide.",
  },
  {
    id: "02",
    title: "Ocean Freight",
    href: "/services/ocean-freight",
    description: "Cost-effective sea freight services for full container loads (FCL) and less than container loads (LCL).",
  },
  {
    id: "03",
    title: "Customs Brokerage",
    href: "/services/customs-brokerage",
    description: "Hassle-free customs brokerage to ensure smooth and compliant import/export processes.",
  },
  {
    id: "04",
    title: "Warehousing & 3PL",
    href: "/services/warehousing-3pl",
    description: "Secure storage and efficient distribution services to streamline your supply chain.",
  },
  {
    id: "05",
    title: "Primary Transportation",
    href: "/services/primary-transportation",
    description: "Efficient domestic and cross-border road transportation for all types of goods.",
  },
  {
    id: "06",
    title: "Project Cargo",
    href: "/services/project-cargo",
    description: "Specialized handling and logistics for oversized, heavy, or complex project shipments.",
  },
];

export const featuredSupplyChain = {
  title: "End-to-End Supply Chain Solutions",
  description: "Integrated logistics solutions connecting origin, transportation, customs, warehousing, and final delivery to optimize your global network performance.",
  href: "/services",
  ctaText: "Explore All Services",
};
