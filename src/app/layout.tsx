import type { Metadata } from "next";
import { Dancing_Script, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dancing",
});

const title = "Chiamaka Prosper | Frontend Developer";
const description =
  "Chiamaka Prosper Nkwazema - Frontend Developer with 3+ years of experience turning slow, underperforming websites and apps into fast, high-converting products with React, Next.js, TypeScript and Tailwind CSS.";

export const metadata: Metadata = {
  // Full site address, so shared links get absolute URLs for the preview image.
  metadataBase: new URL("https://chiamakaprosper-v1.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Chiamaka Prosper", type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
};

// Runs before first paint:
// - adds "js", which lets scroll-reveal content start hidden only when JS can reveal it
// - applies the saved theme, so light-mode users don't see a dark flash
// - adds "intro-play" on the first visit in a tab (and only if motion is allowed) to show the intro
const themeScript = `var d=document.documentElement;d.classList.add("js");try{if(localStorage.getItem("portfolio-theme")==="light")d.classList.add("light")}catch(e){}try{if(!sessionStorage.getItem("intro-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("intro-play");sessionStorage.setItem("intro-seen","1")}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${dancing.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
