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

export const currentRole = "Most recently built a telehealth platform at Caretekk.";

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
  description: string;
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
      "Modern e-commerce platform with dynamic search, real-time cart updates, and Redux state management. Responsive design ensures a seamless shopping experience on any device.",
    image: "/assets/ecommers.png",
    alt: "Digital Accessories E-commerce App",
    demo: "https://shop4games.vercel.app/",
    source: "https://github.com/prosperpaul/online-shop",
    tags: ["React", "Redux", "Tailwind"],
  },
  {
    title: "School Management System",
    description:
      "A comprehensive school management solution with features for student records, attendance tracking, grade management, and communication between teachers and parents. Built with Next.js, postgres, and supabase.",
    image: "/assets/Screenshot 2026-05-12 224031.png",
    alt: "School Management System",
    demo: "https://scholaris-pearl.vercel.app",
    source: "https://github.com/prosperpaul/scholaris",
    tags: ["Next.js", "PostgreSQL", "Supabase"],
  },
  {
    title: "HR Dashboard",
    description:
      "A people-operations platform to run payroll in Naira, approve leave, track attendance, review performance and manage hiring from one dashboard. Features role-based access for Admin, HR, Manager and Employee, with a live demo where you can explore each role without signing up.",
    image: "/assets/hr-dashboard.png",
    alt: "HR Dashboard people operations platform",
    demo: "https://hr-dashboard-six-nu.vercel.app/",
    source: "https://github.com/prosperpaul/hr-dashboard",
    tags: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Tailwind"],
  },
  {
    title: "Haven Properties",
    description:
      "A real estate platform for finding verified Nigerian properties in Lagos, Abuja and beyond. Users can browse residences, connect with agents, explore mortgage options, save favourites and list their own property, all wrapped in a warm, modern design with smooth animations.",
    image: "/assets/haven-properties.png",
    alt: "Haven Properties real estate website",
    demo: "https://villa-estate.vercel.app/residences",
    source: "https://github.com/prosperpaul/villa-estate",
    tags: ["Next.js", "TypeScript", "NextAuth", "Framer Motion", "Tailwind"],
  },
  {
    title: "E-commerce Store",
    description:
      "A full-stack e-commerce store is a website where people buy and sell products online. It allows customers to browse items, add them to a cart, and complete purchases through secure payment systems. It helps businesses reach more customers while making shopping fast and convenient.",
    image: "/assets/online-store.png",
    alt: "Online Store",
    demo: "https://online-store-kappa-eight.vercel.app/",
    source: "https://github.com/prosperpaul/Online-Store",
    tags: ["Next.js", "Clerk", "Prisma", "Tailwind"],
  },
  {
    title: "Library Management System",
    description:
      "A library management system is a software application designed to manage and organize the operations of a library. It allows librarians to catalog books, manage user accounts, track borrowed items, and generate reports. It also provides a user-friendly interface for patrons to search for books, reserve them, and view their borrowing history.",
    image: "/assets/library.png",
    alt: "Library Management System",
    demo: "https://library-management-system-5.vercel.app/",
    source: "https://github.com/prosperpaul/Library-Management-System",
    tags: ["Next.js", "Tailwind", "Node.js", "MongoDB", "Express.js"],
  },
];
