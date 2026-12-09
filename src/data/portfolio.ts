import type { IconType } from "react-icons";
import {
  FaBolt,
  FaBuildingColumns,
  FaCartShopping,
  FaCode,
  FaFacebookF,
  FaFolderOpen,
  FaGithub,
  FaLinkedinIn,
  FaMobileScreen,
  FaUsers,
  FaUserTie,
  FaXTwitter,
} from "react-icons/fa6";
import {
  SiClerk,
  SiExpress,
  SiFigma,
  SiFramer,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const site = {
  name: "Chiamaka Prosper",
  email: "chiamakankwazema@gmail.com",
  phone: "+2348109992453",
  phoneDisplay: "+234-810-999-2453",
  whatsapp: "https://wa.me/2348109992453",
  cv: "/assets/Amaka_Nkwazema_CV.pdf",
  github: "https://github.com/prosperpaul",
  linkedin: "https://www.linkedin.com/in/chiamaka-prosper-nkwazema",
  twitter: "https://x.com/slimzzzy25576",
  facebook: "https://www.facebook.com/share/1EWoAgvQrk/",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
] as const;

export const tagline =
  "Frontend Developer helping startups and businesses turn slow, underperforming websites and apps into fast, high-converting products.";

export const about = [
  "I’m Chiamaka Prosper Nkwazema, a Frontend Developer with 3+ years of experience helping startups and businesses turn slow, underperforming websites and apps into fast, high-converting products.",
  "I build responsive, scalable frontends that don’t just look good; they perform. Using React, Next.js, TypeScript, and Tailwind CSS, I turn Figma designs into smooth experiences that work on every device. I also build fullstack projects, including REST API integrations and real-time features.",
];

export const currentRole = "Most recently, I built a telehealth platform at Caretekk.";

export const typingWords = [
  "Front-End Developer",
  "React Specialist",
  "UI/UX Developer",
  "Next.js Engineer",
];

export type SocialLink = { href: string; label: string; icon: IconType };

export const socials: SocialLink[] = [
  { href: site.github, label: "GitHub", icon: FaGithub },
  { href: site.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: site.twitter, label: "Twitter", icon: FaXTwitter },
  { href: site.facebook, label: "Facebook", icon: FaFacebookF },
];

/** Scrolling ticker under the hero. Drawn from the projects' tags and the About text. */
export const techStack: { label: string; icon: IconType }[] = [
  { label: "React", icon: SiReact },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "TypeScript", icon: SiTypescript },
  { label: "JavaScript", icon: SiJavascript },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "Redux", icon: SiRedux },
  { label: "Framer Motion", icon: SiFramer },
  { label: "Node.js", icon: SiNodedotjs },
  { label: "Express.js", icon: SiExpress },
  { label: "PostgreSQL", icon: SiPostgresql },
  { label: "MongoDB", icon: SiMongodb },
  { label: "Prisma", icon: SiPrisma },
  { label: "Supabase", icon: SiSupabase },
  { label: "Clerk", icon: SiClerk },
  { label: "Figma", icon: SiFigma },
];

export type Stat = { title: string; value: string; icon: IconType };

export const stats: Stat[] = [
  { title: "Experience", value: "3+ Years Working", icon: FaUserTie },
  { title: "Github Repos", value: "30+ Repositories", icon: FaGithub },
  { title: "Clients", value: "5+ Worldwide", icon: FaUsers },
  { title: "Projects", value: "20+ Completed", icon: FaFolderOpen },
];

export type Service = { title: string; description: string; icon: IconType };

export const services: Service[] = [
  {
    title: "High-Converting, Mobile-First Websites",
    description:
      "Fast, responsive websites designed mobile-first, turning slow, underperforming pages into products that load quickly and convert visitors on every device.",
    icon: FaMobileScreen,
  },
  {
    title: "Clean, Scalable Code",
    description:
      "Maintainable, component-based React and Next.js codebases written in TypeScript, so your product is easy to extend as your business grows.",
    icon: FaCode,
  },
  {
    title: "Smooth E-commerce Experiences",
    description:
      "Seamless shopping flows from product discovery and search to cart and checkout, built to keep customers moving towards the purchase.",
    icon: FaCartShopping,
  },
  {
    title: "Fintech & Digital Banking UI",
    description:
      "Secure, intuitive interfaces for financial products: dashboards, transactions, transfers and account flows that users can trust.",
    icon: FaBuildingColumns,
  },
  {
    title: "Real-Time Features & API Integration",
    description:
      "REST API integrations and real-time functionality that connect your frontend to live data, authentication and backend services.",
    icon: FaBolt,
  },
];

export type Testimonial = {
  /** Short line from the quote, shown large at the top of the card */
  highlight: string;
  quote: string;
  name: string;
  role: string;
  relation: "Client" | "Colleague";
};

export const testimonials: Testimonial[] = [
  {
    highlight: "Delivered something that exceeded my expectations.",
    quote:
      "Working with her was such a great experience. She did an amazing job bringing my portfolio website to life, and I genuinely love how it turned out. The design is clean, visually appealing, well-structured, and captures exactly the professional image I wanted to present. She paid attention to the details, understood my vision, and delivered something that exceeded my expectations. If you’re looking for someone who can turn your ideas into a beautiful and functional website, I definitely recommend her. Thank you for bringing my vision to life!",
    name: "Chioma Marvellous Ekenobi",
    role: "Content Creator",
    relation: "Client",
  },
  {
    highlight: "It’s been months now and it’s working perfectly.",
    quote:
      "Prosper developed a website for my French academy and it was exceptional. It’s been months now and it’s working perfectly. I do much admire her passion & drive.",
    name: "Ekekwe Chinecherem Johnson",
    role: "French Language Exam Preparation Coach",
    relation: "Client",
  },
  {
    highlight: "An invaluable member of the team.",
    quote:
      "She is an incredibly hardworking, selfless and dedicated frontend developer who genuinely cares about the growth of the product and consistently strives to deliver her best. Her leadership, humility and passion for her work make her an invaluable member of the team. Beyond her technical abilities, she has a great sense of humour and is genuinely a pleasure to work with.",
    name: "Akor Donald Ayibapreye",
    role: "Software Engineer / Technical Product & AI Lead",
    relation: "Colleague",
  },
  {
    highlight: "I would always recommend her.",
    quote:
      "I met Chiamaka during backend development training at TS Academy. During the session, she was very vibrant, a good listener and someone who is very enthusiastic. After the training, I was fortunate to be in the same project group with her, where I was able to experience her full capabilities in teamwork, attention to detail, time management, and communication. I would always recommend her to anyone who needs a colleague, friend or a staff who can carry out tasks diligently without any hassle.",
    name: "Olabode Showole",
    role: "Software Developer",
    relation: "Colleague",
  },
];

export type Project = {
  title: string;
  /** One line on the value: what it's for and who it helps */
  description: string;
  /** Key functionality, shown as a short checklist */
  highlights: string[];
  image: string;
  alt: string;
  demo: string;
  source: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Digital Accessories",
    description:
      "A storefront for gaming and tech gear that helps shoppers find what they want fast and buy without friction.",
    highlights: [
      "Live product search that filters as you type",
      "Cart that tracks items and quantities in real time",
      "Mobile-first layout with a slide-out menu",
    ],
    image: "/assets/ecommers.png",
    alt: "Digital Accessories E-commerce App",
    demo: "https://shop4games.vercel.app/",
    source: "https://github.com/prosperpaul/online-shop",
    tags: ["React", "Redux", "Tailwind"],
  },
  {
    title: "School Management System",
    description:
      "Runs a school from one platform, with its own portal for admins, teachers, students and parents.",
    highlights: [
      "Teachers mark attendance and enter results online",
      "Students and parents pay school fees through Paystack",
      "Parents follow their child's attendance and results",
    ],
    image: "/assets/Screenshot 2026-05-12 224031.png",
    alt: "School Management System",
    demo: "https://scholaris-pearl.vercel.app",
    source: "https://github.com/prosperpaul/scholaris",
    tags: ["Next.js", "PostgreSQL", "Supabase", "Paystack"],
  },
  {
    title: "HR Dashboard",
    description:
      "Gives a company's HR team one place to run people operations, and every employee a self-service view of their own records.",
    highlights: [
      "Payroll in Naira with monthly pay runs and payslips",
      "Leave approvals, attendance clock-in and hiring pipeline",
      "Admin, HR, Manager and Employee roles; try each in the demo",
    ],
    image: "/assets/hr-dashboard.png",
    alt: "HR Dashboard people operations platform",
    demo: "https://hr-dashboard-six-nu.vercel.app/",
    source: "https://github.com/prosperpaul/hr-dashboard",
    tags: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Tailwind"],
  },
  {
    title: "Haven Properties",
    description:
      "Helps people find verified homes in Lagos, Abuja and beyond, and reach the agents behind them.",
    highlights: [
      "Browse residences and save favourites",
      "Explore mortgage options before you commit",
      "List your own property for sale or rent",
    ],
    image: "/assets/haven-properties.png",
    alt: "Haven Properties real estate website",
    demo: "https://villa-estate.vercel.app/residences",
    source: "https://github.com/prosperpaul/villa-estate",
    tags: ["Next.js", "TypeScript", "NextAuth", "Framer Motion", "Tailwind"],
  },
  {
    title: "E-commerce Store",
    description:
      "A complete online store with accounts, a wishlist and working card checkout, ready for a business to sell from.",
    highlights: [
      "Search, filter and sort the catalogue; save items for later",
      "Sign in with email or Google",
      "Stripe checkout, with orders marked paid automatically",
    ],
    image: "/assets/online-store.png",
    alt: "Online Store",
    demo: "https://online-store-kappa-eight.vercel.app/",
    source: "https://github.com/prosperpaul/Online-Store",
    tags: ["Next.js", "Clerk", "Prisma", "Stripe", "Tailwind"],
  },
  {
    title: "Library Management System",
    description:
      "Helps a school library keep track of every book, student and loan in one place, so nothing goes missing.",
    highlights: [
      "Issue and return books, with overdue loans flagged",
      "Dashboard of stock, active loans and overdue items",
      "Admin and attendant roles with different permissions",
    ],
    image: "/assets/library.png",
    alt: "Library Management System",
    demo: "https://library-management-system-5.vercel.app/",
    source: "https://github.com/prosperpaul/Library-Management-System",
    tags: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  },
];
