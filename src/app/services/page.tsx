import CallToAction from "@/components/CallToAction";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Services",
  "Mobile-first websites, scalable React and Next.js code, e-commerce, fintech interfaces and API integration by Chiamaka Prosper.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader label="What You Get Working With Me" title="My Services" />
      <Services />
      <Testimonials />
      <CallToAction />
    </>
  );
}
