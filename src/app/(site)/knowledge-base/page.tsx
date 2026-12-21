import type { Metadata } from "next";
import Link from "next/link";
import ScrollColorTransition from "@/shared/components/ScrollColorTransition";
import SectionAnimate from "@/shared/components/SectionAnimate";
import KnowledgeBaseBrowser from "@/features/knowledge-base/components/KnowledgeBaseBrowser";

const TITLE = "Knowledge Base | Growthpad Consulting Group";
const DESCRIPTION =
  "Guides and answers on starting a project, our services, tenders, partnerships and careers at Growthpad Consulting Group.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://growthpad.africa/knowledge-base",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://growthpad.africa/knowledge-base",
    images: [{ url: "/assets/images/seo/opengraph.png", alt: TITLE }],
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/images/seo/opengraph.png"],
  },
};

export default function KnowledgeBasePage() {
  return (
    <div className="flex flex-1 flex-col">
      <ScrollColorTransition />

      <main data-theme-section="light" className="theme-bg min-h-screen">
        <section className="w-full pt-16 sm:pt-24 lg:pt-28">
          <div className="container-fluid">
            <span className="text-primary block text-sm font-bold tracking-wider uppercase">
              Knowledge base
            </span>
            <h1 className="font-display theme-fg mt-4 max-w-4xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              How can we help you today?
            </h1>
            <p className="theme-fg mt-6 max-w-2xl text-lg leading-8 opacity-70">
              Guides on working with us, our services and opportunities. Looking
              for a quick answer?{" "}
              <Link href="/faq" className="underline hover:text-primary">
                Read the FAQ
              </Link>
              .
            </p>
          </div>
        </section>

        <SectionAnimate variant="fade-up">
          <section className="theme-bg relative w-full py-16 lg:py-24">
            <div className="container-fluid">
              <KnowledgeBaseBrowser />
            </div>
          </section>
        </SectionAnimate>
      </main>
    </div>
  );
}
