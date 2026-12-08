"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import {
  knowledgeBaseArticles,
  knowledgeBaseCategories,
} from "@/features/knowledge-base/data/articles";

export default function KnowledgeBaseBrowser() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return null;
    return knowledgeBaseArticles.filter((article) =>
      [article.title, article.summary, article.category]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [q]);

  return (
    <div>
      <label htmlFor="kb-search" className="sr-only">
        Search the knowledge base
      </label>
      <div className="relative max-w-2xl">
        <Icon
          icon="solar:magnifer-linear"
          width={20}
          height={20}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 opacity-50"
        />
        <input
          id="kb-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, e.g. tenders or careers"
          className="theme-fg w-full rounded-full border-2 bg-transparent py-4 pr-6 pl-12 text-lg outline-none focus:border-primary"
          style={{
            borderColor: "color-mix(in srgb, var(--theme-fg) 20%, transparent)",
          }}
        />
      </div>

      {results ? (
        <section className="mt-12" aria-live="polite">
          <p className="theme-fg mb-6 text-sm opacity-70">
            {results.length} {results.length === 1 ? "result" : "results"} for
            &ldquo;{query.trim()}&rdquo;
          </p>
          {results.length > 0 ? (
            <ArticleList articles={results} />
          ) : (
            <p className="theme-fg text-lg opacity-80">
              No articles matched your search. Try another keyword, or{" "}
              <Link href="/contact" className="underline hover:text-primary">
                contact us
              </Link>
              .
            </p>
          )}
        </section>
      ) : (
        <div className="mt-16 grid gap-14">
          {knowledgeBaseCategories.map((category) => {
            const articles = knowledgeBaseArticles.filter(
              (article) => article.category === category.name,
            );
            if (articles.length === 0) return null;
            return (
              <section key={category.name}>
                <h2 className="font-display theme-fg text-3xl font-bold">
                  {category.name}
                </h2>
                <p className="theme-fg mt-2 mb-8 text-lg opacity-70">
                  {category.description}
                </p>
                <ArticleList articles={articles} />
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ArticleList({
  articles,
}: {
  articles: typeof knowledgeBaseArticles;
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {articles.map((article) => (
        <li key={article.slug}>
          <Link
            href={`/knowledge-base/${article.slug}`}
            className="group flex h-full flex-col gap-3 rounded-2xl border-2 p-6 transition-colors hover:border-primary"
            style={{
              borderColor: "color-mix(in srgb, var(--theme-fg) 15%, transparent)",
            }}
          >
            <span className="font-display theme-fg text-xl font-bold leading-snug group-hover:text-primary">
              {article.title}
            </span>
            <span className="theme-fg text-base leading-7 opacity-70">
              {article.summary}
            </span>
            <span className="text-primary mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold">
              Read article
              <Icon icon="solar:arrow-right-linear" width={16} height={16} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
