import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-page">
      <PageHeader label="404" title="Page not found" intro="That page doesn’t exist or has moved." />
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className={buttonClass("primary")}>
          Go Home
        </Link>
        <Link href="/projects" className={buttonClass("outline")}>
          See Projects
        </Link>
      </div>
    </div>
  );
}
