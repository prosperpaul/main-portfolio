import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact",
  "Get in touch with Chiamaka Prosper about your website or app by email, WhatsApp or LinkedIn.",
  "/contact",
);

export default function ContactPage() {
  return <Contact />;
}
