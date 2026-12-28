"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard } from "@/components/MotionPrimitives";
import { useCms } from "@/components/CmsProvider";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  } catch {
    return iso;
  }
}

export default function BlogListPage() {
  const { blogs, settings } = useCms();
  const [query, setQuery] = useState("");

  const published = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs
      .filter((b) => b.isPublished)
      .filter(
        (b) =>
          !q ||
          b.title.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q) ||
          b.authorName.toLowerCase().includes(q)
      );
  }, [blogs, query]);

  return (
    <div>
      <PageHeader
        eyebrow={settings.blogSection.eyebrow}
        title="GSTU Career Club"
        accent="Blog & Insights"
        description={settings.blogSection.subtitle}
        breadcrumb="Blog"
      />

      <section className="bg-[#E7F1EF]/45 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#4A5A6A]">
              Showing <strong className="text-[#232935]">{published.length}</strong> published article
              {published.length === 1 ? "" : "s"}
            </p>
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#17595D]" />
              <input
                type="text"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full min-h-[42px] rounded-full border border-[#CDE0DD] bg-white py-2 pl-10 pr-9 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear blog search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {published.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {published.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17595D]"
                >
                  <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#CDE0DD] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#17595D] hover:shadow-xl">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#232935]">
                      {post.coverImage ? (
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#063F38] to-[#232935] text-[#5EEAD4]">
                          <BookOpen className="h-10 w-10 opacity-60" />
                        </div>
                      )}
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#17595D]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDate(post.publishedAt)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#4A5A6A]">
                            <Clock className="h-3.5 w-3.5" />
                            {post.readTime || "4 min read"}
                          </span>
                        </div>
                        <h2 className="mt-2.5 font-[family-name:var(--font-lexend)] text-lg font-bold leading-snug text-[#232935] group-hover:text-[#17595D] transition-colors">
                          {post.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#E7F1EF] pt-3.5 text-xs">
                        <span className="font-medium text-[#232935] truncate pr-2">
                          {post.authorName}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#17595D] shrink-0">
                          <span>Read Article</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#CDE0DD] bg-white p-12 text-center">
              <p className="font-[family-name:var(--font-lexend)] text-base font-semibold text-[#232935]">
                No blog articles matched your search.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
