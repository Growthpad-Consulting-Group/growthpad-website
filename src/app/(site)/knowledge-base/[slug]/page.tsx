import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/shared/components/Breadcrumb";
import ScrollColorTransition from "@/shared/components/ScrollColorTransition";
import SectionAnimate from "@/shared/components/SectionAnimate";
import {
  getArticle,
  knowledgeBaseArticles,
} from "@/features/knowledge-base/data/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return knowledgeBaseArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found | Growthpad Consulting Group" };

  const title = `${article.title} | Knowledge Base | Growthpad Consulting Group`;
  const url = `https://growthpad.africa/knowledge-base/${article.slug}`;

  return {
    title,
    description: article.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: article.summary,
      url,
      images: [{ url: "/assets/images/seo/opengraph.png", alt: article.title }],
    },
    twitter: {
      title,
      description: article.summary,
      images: ["/assets/images/seo/opengraph.png"],
    },
  };
}

export default async function KnowledgeBaseArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = (article.related ?? [])
    .map((relatedSlug) => getArticle(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const updated = new Date(article.updated).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-1 flex-col">
      <ScrollColorTransition />

      <main data-theme-section="light" className="theme-bg min-h-screen">
        <section className="w-full pt-12 sm:pt-16 lg:pt-20">
          <div className="container-fluid">
            <Breadcrumb
              variant="dark"
              items={[
                { label: "Knowledge base", href: "/knowledge-base" },
                { label: article.category },
              ]}
            />
            <h1 className="font-display theme-fg mt-6 max-w-4xl text-4xl leading-tight font-bold sm:text-5xl">
              {article.title}
            </h1>
            <p className="theme-fg mt-6 max-w-2xl text-lg leading-8 opacity-70">
              {article.summary}
            </p>
            <p className="theme-fg mt-4 text-sm opacity-50">
              Last updated: {updated}
            </p>
          </div>
        </section>

        <SectionAnimate variant="fade-up">
          <section className="theme-bg w-full py-16 lg:py-20">
            <div className="container-fluid">
              <article className="theme-fg mx-auto max-w-3xl space-y-10">
                {article.sections.map((section, i) => (
                  <div key={i} className="space-y-4">
                    {section.heading && (
                      <h2 className="font-display text-2xl font-bold">
                        {section.heading}
                      </h2>
                    )}
                    {section.paragraphs?.map((p, j) => (
                      <p key={j} className="text-lg leading-8 opacity-80">
                        {p}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="list-disc space-y-2 pl-6 text-lg leading-8 opacity-80">
                        {section.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <p className="text-lg leading-8 opacity-80">
                  Still have a question?{" "}
                  <Link href="/contact" className="text-primary underline">
                    Contact us
                  </Link>
                  .
                </p>
              </article>

              {related.length > 0 && (
                <aside className="mx-auto mt-16 max-w-3xl border-t-2 pt-10"
                  style={{
                    borderColor: "color-mix(in srgb, var(--theme-fg) 15%, transparent)",
                  }}
                >
                  <h2 className="font-display theme-fg text-2xl font-bold">
                    Related articles
                  </h2>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/knowledge-base/${item.slug}`}
                          className="theme-fg text-lg font-semibold underline-offset-4 hover:text-primary hover:underline"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </section>
        </SectionAnimate>
      </main>
    </div>
  );
}
