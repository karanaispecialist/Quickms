export interface Client {
  name: string;
  logo: string;
}

export interface Membership {
  number: string;
  name: string;
  logo: string;
  type: string;
}

export const clientsData: Client[] = [
  { name: "APS", logo: "/images/clients/valued/1.jpg" },
  { name: "Jodhani Group", logo: "/images/clients/valued/2.jpg" },
  { name: "NERI", logo: "/images/clients/valued/3.jpg" },
  { name: "MA", logo: "/images/clients/valued/4.png" },
  { name: "Hinduja", logo: "/images/clients/valued/5.png" },
  { name: "Euler", logo: "/images/clients/valued/6.jpg" },
  { name: "Triveni", logo: "/images/clients/valued/7.png" },
  { name: "Ralson", logo: "/images/clients/valued/8.png" },
  { name: "Avconexpo", logo: "/images/clients/valued/9.png" },
  { name: "HydroChem Solutions", logo: "/images/clients/valued/11.jpeg" },
  { name: "APS India", logo: "/images/clients/valued/12.jpg" },
  { name: "Kaapi Solutions", logo: "/images/clients/valued/13.png" },
  { name: "Kingspan Jindal", logo: "/images/clients/valued/14.png" },
  { name: "Livspace", logo: "/images/clients/valued/live.png" },
  { name: "Netweb Technologies", logo: "/images/clients/valued/netweb.png" }
];

export const membershipsData: Membership[] = [
  {
    number: "01",
    name: "JCtrans",
    logo: "/images/memberships/jctrans.jpg",
    type: "Global Freight Forwarding Network"
  },
  {
    number: "02",
    name: "MSME",
    logo: "/images/memberships/msme.png",
    type: "Ministry of Micro, Small & Medium Enterprises"
  },
  {
    number: "03",
    name: "Startup India",
    logo: "/images/memberships/startupindia.png",
    type: "DPIIT Recognized Startup"
  }
];

export const trustIntro = {
  label: "08 — TRUST & CREDIBILITY",
  headline: "TRUSTED TO KEEP BUSINESS MOVING.",
  sublabel: "BUILT ON RELATIONSHIPS. BACKED BY INDUSTRY.",
  copy: "Our growth is built on the confidence of the businesses we serve and the professional networks that strengthen our global logistics capabilities.",
  editorialStatementLine1: "TRUST ISN'T A CLAIM.",
  editorialStatementLine2: "IT'S BUILT ONE MOVEMENT AT A TIME."
};
