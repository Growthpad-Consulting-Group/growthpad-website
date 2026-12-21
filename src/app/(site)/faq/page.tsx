import type { Metadata } from "next";
import Link from "next/link";
import Accordion, { type AccordionItemData } from "@/shared/components/Accordion";
import ScrollColorTransition from "@/shared/components/ScrollColorTransition";
import SectionAnimate from "@/shared/components/SectionAnimate";

const TITLE = "Frequently Asked Questions | Growthpad Consulting Group";
const DESCRIPTION =
  "Answers to common questions about Growthpad Consulting Group: our services, how we work with clients, starting a project, tenders, careers and partnerships.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Growthpad FAQ",
    "Growthpad questions",
    "digital consulting FAQ Kenya",
    "Growthpad Consulting Group FAQ",
  ],
  alternates: {
    canonical: "https://growthpad.africa/faq",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://growthpad.africa/faq",
    images: [
      {
        url: "/assets/images/seo/opengraph.png",
        alt: TITLE,
      },
    ],
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/images/seo/opengraph.png"],
  },
};

const faqs: AccordionItemData[] = [
  {
    title: "What does Growthpad Consulting Group do?",
    description:
      "We are an impact-driven consulting group. We help organisations grow through strategic communication, performance marketing, pan-African communication, event management, digital products and service design, learning and evidence systems, MEL system development, learning management systems, and market and audience intelligence.",
  },
  {
    title: "Which practice areas do you cover?",
    description: (
      <>
        Our work spans these practice areas: Strategic Communication, Demand
        Generation and Adoption; Performance Marketing; Pan-African
        Communication; Event Management; Digital Products, Data and Service
        Design; Learning and Evidence Systems; MEL System Development; Learning
        Management Systems; and Market and Audience Intelligence. You can read
        more on our{" "}
        <Link href="/practice-areas" className="underline hover:text-primary">
          practice areas
        </Link>{" "}
        page.
      </>
    ),
  },
  {
    title: "How soon can you begin a new project?",
    description:
      "We typically kick off project planning within a week of our initial contact.",
  },
  {
    title: "Do you serve clients beyond East Africa?",
    description:
      "Yes! We proudly collaborate with clients worldwide, offering solutions tailored to meet global needs.",
  },
  {
    title: "How do I get in touch with your team?",
    description: (
      <>
        The quickest way is through our{" "}
        <Link href="/contact" className="underline hover:text-primary">
          contact page
        </Link>
        , where you can describe your project and we will respond. You can also
        connect with us on LinkedIn.
      </>
    ),
  },
  {
    title: "Do you organise events and conferences?",
    description: (
      <>
        Yes. We plan and deliver corporate events, including summits,
        workshops, expos and conferences, covering logistics, audiovisual
        production, vendor contracting and communication. See our{" "}
        <Link
          href="/knowledge-base/event-management"
          className="underline hover:text-primary"
        >
          event management
        </Link>{" "}
        guide for details.
      </>
    ),
  },
  {
    title: "Do you build learning management systems?",
    description: (
      <>
        Yes. We combine learning management systems with multimedia production,
        artificial intelligence and pedagogy to train teams and track learning
        outcomes. Read more in our{" "}
        <Link
          href="/knowledge-base/learning-management-systems"
          className="underline hover:text-primary"
        >
          learning management systems
        </Link>{" "}
        guide.
      </>
    ),
  },
  {
    title: "Where are your offices located?",
    description:
      "Our head office is at 7th Floor, Mitsumi Business Park, Westlands, Nairobi, Kenya. We also have a presence in Accra, Ghana.",
  },
  {
    title: "How can I find out about open tenders?",
    description: (
      <>
        We publish active procurement opportunities and supplier registration
        details on our{" "}
        <Link href="/tenders" className="underline hover:text-primary">
          tenders
        </Link>{" "}
        page. Check it regularly for new openings.
      </>
    ),
  },
  {
    title: "Are there job openings at Growthpad?",
    description: (
      <>
        Yes, when roles are open they are listed on our{" "}
        <Link href="/careers" className="underline hover:text-primary">
          careers
        </Link>{" "}
        page. If you do not see a role that fits you, you can still send a
        general application through the same page.
      </>
    ),
  },
  {
    title: "Do you offer training?",
    description: (
      <>
        Yes. We design learning programmes and evidence systems that help teams
        build skills and improve performance. Find out more on our{" "}
        <Link href="/training" className="underline hover:text-primary">
          training
        </Link>{" "}
        page.
      </>
    ),
  },
  {
    title: "Can I partner with Growthpad?",
    description: (
      <>
        We work with partners to extend our reach and deliver more impact. Learn
        about partnership opportunities on our{" "}
        <Link href="/for-partners" className="underline hover:text-primary">
          for partners
        </Link>{" "}
        page.
      </>
    ),
  },
  {
    title: "How do you handle my personal information?",
    description: (
      <>
        We collect and process personal data transparently and only for the
        purposes you agree to. For full details, please read our{" "}
        <Link href="/privacy-policy" className="underline hover:text-primary">
          privacy policy
        </Link>
        .
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <div className="flex flex-1 flex-col">
      <ScrollColorTransition />

      <main data-theme-section="light" className="theme-bg min-h-screen">
        <section className="w-full pt-16 sm:pt-24 lg:pt-28">
          <div className="container-fluid">
            <span className="text-primary block text-sm font-bold tracking-wider uppercase">
              Help centre
            </span>
            <h1 className="font-display theme-fg mt-4 max-w-4xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="theme-fg mt-6 max-w-2xl text-lg leading-8 opacity-70">
              Quick answers about who we are, how we work and how to get
              started. Can&apos;t find what you need?{" "}
              <Link href="/contact" className="underline hover:text-primary">
                Contact us
              </Link>
              .
            </p>
          </div>
        </section>

        <SectionAnimate variant="fade-up">
          <section className="theme-bg relative w-full py-16 lg:py-24">
            <div className="container-fluid">
              <div className="ml-auto max-w-4xl">
                <Accordion items={faqs} layout="stacked" defaultOpenIndex={null} />
              </div>
            </div>
          </section>
        </SectionAnimate>
      </main>
    </div>
  );
}
