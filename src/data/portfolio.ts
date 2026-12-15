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
  cv: "/assets/Chiamaka_Nkwazema_CV.pdf",
  github: "https://github.com/prosperpaul",
  linkedin: "https://www.linkedin.com/in/chiamaka-prosper-nkwazema",
  twitter: "https://x.com/slimzzzy25576",
  facebook: "https://www.facebook.com/share/1EWoAgvQrk/",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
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
  /** Address of the project's page: /projects/<slug> */
  slug: string;
  /** Shown on the home page */
  featured?: boolean;
  /** For work that isn't finished yet, e.g. "In progress" */
  status?: string;
  title: string;
  /** One line on the value: what it's for and who it helps */
  description: string;
  /** Key functionality, shown as a short checklist on the card */
  highlights: string[];
  image: string;
  alt: string;
  /** Leave out if there's no public demo yet */
  demo?: string;
  source: string;
  tags: string[];
  /** Paragraphs for the project's own page */
  overview: string[];
  /** Full feature list for the project's own page */
  features: string[];
};

/** To add a project: put a screenshot in public/assets and copy one of these entries.
 *  Its card, page and sitemap entry are created automatically. */
export const projects: Project[] = [
  {
    slug: "pos-records",
    featured: true,
    title: "POS Records",
    description:
      "A notebook app for POS agents that shows their real profit each day and catches any missing money, even with no internet.",
    highlights: [
      "Works offline and installs on a phone like an app",
      "Counts cash and every machine, and flags shortages",
      "Owners see their attendants' records live",
    ],
    image: "/assets/pos-records.jpg",
    alt: "POS Records welcome screen with Kobo, its POS machine mascot",
    demo: "https://pos-records.vercel.app/",
    source: "https://github.com/prosperpaul/pos-records",
    tags: ["React", "Firebase", "Dexie", "PWA", "Vite"],
    overview: [
      "POS agents handle cash and several machines at once, so it's hard to know at the end of the day whether the money is right. POS Records covers the whole day: enter the opening figures, log each transaction, then close and count.",
      "Every record is saved on the phone first and backed up when there's a connection, so the app keeps working offline. It can be used with no account at all, or by an owner and their attendants together.",
    ],
    features: [
      "Start day, log transactions and close day, with profit worked out for you",
      "Expected against counted money, for cash and for each machine",
      "Overnight changes flagged when opening figures don't match the last close",
      "Owners invite attendants with a join code and see their work live",
      "Edits and deletions are kept in a history, so records can be checked",
      "Sign in with a phone number and 6-digit PIN",
    ],
  },
  {
    slug: "hr-dashboard",
    featured: true,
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
    overview: [
      "HR Dashboard brings a company's people operations into one app: staff records, leave, attendance, performance, recruitment and payroll.",
      "Access is checked on the server from a single permissions file, and a person's role is read from the database on every request. Anyone can try each role from the demo in one click; the sample data resets every night.",
    ],
    features: [
      "People, leave, attendance, performance, recruitment and payroll in one place",
      "Payroll in Naira with monthly pay runs and payslips",
      "Admin, HR, Manager and Employee roles, each with its own view",
      "Login attempts are rate-limited",
      "Light and dark themes, with a tab bar on phones",
      "Automated tests run with Vitest and GitHub Actions",
    ],
  },
  {
    slug: "school-management-system",
    featured: true,
    title: "School Management System",
    description:
      "Runs a school from one platform, with its own portal for admins, teachers, students and parents.",
    highlights: [
      "Teachers mark attendance, enter results and award stars",
      "Students and parents pay school fees through Paystack",
      "School library with borrowing, renewals and overdue checks",
    ],
    image: "/assets/school-management-system.jpg",
    alt: "Scholaris home page with its owl mascot: Where school feels like play!",
    demo: "https://scholaris-pearl.vercel.app",
    source: "https://github.com/prosperpaul/scholaris",
    tags: ["Next.js", "PostgreSQL", "Supabase", "Paystack"],
    overview: [
      "Scholaris runs a school from one platform. Admins, teachers, students, parents and the librarian each get a portal with only what they need, in a bright, friendly design with an owl mascot.",
      "It's built on Supabase, with row-level security protecting the records. Fees are paid through Paystack, which runs in test mode in the demo.",
    ],
    features: [
      "Admins manage students, teachers, classes, subjects, fees and the timetable",
      "Sessions and terms, with results and fees linked to each term",
      "School events calendar in every portal",
      "Teachers mark attendance and enter results",
      "Students see attendance, results and their timetable, and pay fees",
      "Parents follow their child's progress and pay fees",
      "Stars and badges from teachers, shown in a trophy room for pupils and parents",
      "Library with a catalogue, borrowing, renewals and a three-book limit, run by a librarian",
      "New sign-ups wait for an admin to assign their role",
    ],
  },
  {
    slug: "ngo-management-system",
    title: "NGO Management System",
    status: "In progress",
    description:
      "A public website and staff dashboard for a community NGO that shows donors exactly what each project has received and spent.",
    highlights: [
      "Every project shows the money received and spent",
      "Online giving through Paystack",
      "Staff dashboard for donors, volunteers, events and beneficiaries",
    ],
    image: "/assets/ngo-management-system.jpg",
    alt: "Phoenix NGO website home page",
    source: "https://github.com/David-Toas/NGO-Management-System",
    tags: ["Next.js", "TypeScript", "MongoDB", "Paystack", "Tailwind"],
    overview: [
      "A public website and a staff dashboard for a community NGO, in one Next.js app. The public side shows what each project has received and spent, so donors can see how their money is used.",
      "It started as a team project with an Express API, and I'm turning it into a single full-stack Next.js app with a redesigned public website. A gift only counts towards a project once its payment is confirmed.",
    ],
    features: [
      "Programme, project and story pages, with a source beside every figure",
      "Give online through Paystack, or pledge a bank transfer for staff to confirm",
      "Save a place at events and apply to volunteer",
      "Dashboard for projects, donations, donors, events, volunteers, beneficiaries and stories",
      "Public, donor, volunteer, staff and admin roles, each with its own access",
      "REST API documented at /api/docs",
    ],
  },
  {
    slug: "bankist",
    title: "Bankist",
    status: "In progress",
    description:
      "A digital banking app for Nigerian customers: check your balance, manage cards, send money and see where it all goes.",
    highlights: [
      "Balance, cards and recent activity on one home screen",
      "Send money with a passcode check",
      "Spending insights and full transaction history",
    ],
    image: "/assets/bankist.jpg",
    alt: "Bankist banking dashboard with balance, cards and recent activity",
    source: "https://github.com/prosperpaul/Bankist_fixed",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    overview: [
      "Bankist started as a simple banking app with login, transfers, loans and automatic logout after inactivity. I'm now rebuilding it with a new design called Tidewater, so it looks and works like a modern digital bank.",
      "Every screen has a phone layout and a desktop layout with a sidebar, and the sample data uses Nigerian names, banks and naira amounts.",
    ],
    features: [
      "Home screen with total balance, quick actions, cards and a 7-day spending chart",
      "Cards screen for physical and virtual cards",
      "Move money: send to anyone, request money, pay bills and exchange",
      "Passcode check before money is sent",
      "Transaction history and spending insights",
      "Create an account, forgot passcode, and security settings",
    ],
  },
  {
    slug: "afriwear",
    title: "AfriWear",
    description:
      "A marketplace for African traditional wear, where every piece is sold with the cultural story behind it.",
    highlights: [
      "Shop by region, with search and filters",
      "Cart, checkout and customer accounts",
      "A page for artisans who want to sell",
    ],
    image: "/assets/afriwear.jpg",
    alt: "AfriWear marketplace home page",
    demo: "https://afriwear-delta.vercel.app/",
    source: "https://github.com/prosperpaul/afriwear",
    tags: ["Next.js", "TypeScript", "Redux", "Supabase", "Tailwind"],
    overview: [
      "AfriWear is a marketplace for African traditional wear that I founded and lead the development of. It aims to preserve African heritage, support local artisans and make cultural fashion as easy to buy as any global brand.",
      "This is the first version of the storefront. Online payment through Paystack, vendor dashboards and logistics are planned for later phases.",
    ],
    features: [
      "Catalogue that can be searched and filtered",
      "Shop by African region",
      "Stories behind the garments",
      "Cart and checkout pages",
      "Customer accounts with saved addresses and orders",
      "Seller page with an earnings calculator and application form",
    ],
  },
  {
    slug: "social-storefront",
    title: "Social Storefront",
    description:
      "Gives Instagram and WhatsApp sellers their own shop page, so they stop retyping the same prices all day.",
    highlights: [
      "Buyers tap an item and WhatsApp opens with the order written",
      "Every order builds the seller's customer list",
      "Waitlist for sold-out items",
    ],
    image: "/assets/social-storefront.jpg",
    alt: "Social Storefront landing page",
    demo: "https://store-front-lime.vercel.app/",
    source: "https://github.com/prosperpaul/store-front",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    overview: [
      "Many sellers on Instagram and WhatsApp answer the same price question all day and have no record of who bought from them. Social Storefront gives each one a public shop page: post an item once and share the link.",
      "When a buyer orders, WhatsApp opens with the message already typed, and their details join the seller's customer list for the next time new stock arrives.",
    ],
    features: [
      "A public shop page for every seller",
      "Product management with photo upload",
      "WhatsApp orders written automatically",
      "Returning buyers reorder in a single tap",
      "“Notify me” waitlist on sold items",
      "Message drafts for new stock, with opt-outs respected",
    ],
  },
  {
    slug: "ecommerce-store",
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
    overview: [
      "A complete online shop, from browsing to payment. Shoppers can filter and sort the catalogue, save favourites, pay by card and look back at their orders.",
      "Stripe confirms each payment to the store directly, which moves the order from pending to paid. Checkout runs in Stripe's test mode, so the demo is safe to try.",
    ],
    features: [
      "Search, filter and sort the catalogue",
      "Cart and wishlist",
      "Email or Google sign-in with Clerk",
      "Stripe checkout with automatic payment confirmation",
      "“My Orders” page for past purchases",
    ],
  },
  {
    slug: "library-management-system",
    title: "Library Management System",
    description:
      "Helps a school library keep track of every book, student and loan in one place, so nothing goes missing.",
    highlights: [
      "Issue and return books, with overdue loans flagged",
      "Dashboard of stock, active loans and overdue items",
      "Admin and attendant roles with different permissions",
    ],
    image: "/assets/library.jpg",
    alt: "Library Management System",
    demo: "https://library-management-system-5.vercel.app/",
    source: "https://github.com/prosperpaul/Library-Management-System",
    tags: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    overview: [
      "LibraryOS keeps a school library's books, authors, students and loans in one system, so staff always know what's on the shelf and what's overdue.",
      "The interface is built with Next.js on top of an Express and MongoDB API, with secure sign-in for staff.",
    ],
    features: [
      "Records for books, authors, students and attendants",
      "Browse books by category, and read classic books online",
      "Issue and return books, with overdue loans flagged",
      "Dashboard of stock, active loans and overdue items",
      "Admin role with full control and a read-only attendant role",
    ],
  },
  {
    slug: "haven-properties",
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
    overview: [
      "Haven Properties is a real estate site that helps people find verified homes in Lagos, Abuja and beyond, and reach the agents behind them.",
      "It's designed to feel calm and premium, with motion that guides visitors from browsing to getting in touch.",
    ],
    features: [
      "Browse residences and save favourites",
      "Meet the agents behind each home",
      "Explore mortgage options",
      "List your own property for sale or rent",
    ],
  },
  {
    slug: "digital-accessories",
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
    overview: [
      "A storefront for gaming and tech gear, built to get shoppers from search to cart quickly.",
      "The cart is managed with Redux Toolkit, so quantities and totals stay in step across the whole app.",
    ],
    features: [
      "Live product search that filters as you type",
      "Cart that tracks items and quantities in real time",
      "User account dropdown",
      "Mobile-first layout with a slide-out menu",
    ],
  },
];

export type SmallProject = { title: string; description: string; tags: string[]; demo?: string; source: string };

/** Smaller builds, listed as compact rows under the main projects. */
export const moreProjects: SmallProject[] = [
  {
    title: "Task Manager",
    description: "Add, edit and filter tasks by status and priority, with progress stats. Saved in the browser.",
    tags: ["React", "Zustand", "Tailwind"],
    demo: "https://task-managing-app-alpha.vercel.app",
    source: "https://github.com/prosperpaul/Task-Managing-app",
  },
  {
    title: "TaskFlow",
    description: "Team productivity dashboard fed by an API, with search, filters by person and dark mode.",
    tags: ["React", "TypeScript", "Redux"],
    source: "https://github.com/prosperpaul/taskflow",
  },
  {
    title: "MDF Hospital",
    description: "Hospital website with departments, doctors and appointment booking.",
    tags: ["React", "TypeScript", "Zustand"],
    source: "https://github.com/prosperpaul/MDF-Website",
  },
  {
    title: "Library API",
    description: "REST API for a school library: books, loans, overdue tracking and secure sign-in.",
    tags: ["Node.js", "Express.js", "MongoDB"],
    source: "https://github.com/prosperpaul/library-system",
  },
  {
    title: "Synproxi",
    description: "Landing page for a tech training community, with courses and community links.",
    tags: ["HTML", "CSS"],
    demo: "https://synproxi-website.vercel.app",
    source: "https://github.com/prosperpaul/Synproxi-website",
  },
  {
    title: "Weather App",
    description: "Search a city for its temperature, humidity and wind speed.",
    tags: ["React", "Vite"],
    demo: "https://weather-app-eight-tau-58.vercel.app",
    source: "https://github.com/prosperpaul/weather-app",
  },
  {
    title: "Colour Guessing Game",
    description: "Match the target colour from six options and build up a score.",
    tags: ["JavaScript", "HTML", "CSS"],
    demo: "https://hng-color-guessing-game.vercel.app",
    source: "https://github.com/prosperpaul/HNG-color-guessing-game",
  },
];

/** From the CV (public/assets/Chiamaka_Nkwazema_CV.pdf). */
export const experience = [
  {
    role: "Frontend Engineer",
    company: "Caretekk",
    detail: "Digital healthcare platform · Remote",
    period: "Apr 2026 – Present",
    points: [
      "Sole frontend developer on a seven-person team that delivered a telehealth platform",
      "Integrated 15+ REST API endpoints for sign-in, patient records and appointment booking",
      "Fixed frontend issues and improved performance, helping cut page load times by about 35%",
      "Turned Figma designs into reusable, accessible React components",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
];

export const education = {
  degree: "B.Tech in Biotechnology (Bioinformatics option)",
  school: "Federal University of Technology Owerri (FUTO)",
};

export const certifications = [
  { title: "Winner, Africa Agility Hackathon", date: "2025", highlight: true },
  { title: "Hackathon laptop winner, 3MTT Software Engineering Programme", date: "Mar – Dec 2024", highlight: true },
  { title: "Software Engineering, LeapSchool Academy", date: "Mar – Dec 2025" },
  { title: "Backend Development, Africa Agility", date: "Feb – May 2025" },
  { title: "Fullstack Software Engineering, IBT Learning School", date: "Nov 2024 – Jul 2025" },
];
