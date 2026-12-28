"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { ScrollReveal, SpotlightCard } from "@/components/MotionPrimitives";
import type { BlogPost } from "@/lib/cmsTypes";

function formatBlogDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  } catch {
    return iso;
  }
}

export function BlogSection({
  blogs,
  eyebrow = "Insights & Career Stories",
  title = "GSTU Career Club Blog",
  subtitle = "Practical career guides, workshop takeaways, and student leadership stories written by our wings and alumni.",
}: {
  blogs: BlogPost[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}) {
  const published = blogs.filter((b) => b.isPublished).slice(0, 3);

  return (
    <section
      id="blog"
      aria-label="GSTU Career Club Blog and Career Insights"
      className="scroll-mt-28 relative bg-[#E7F1EF]/55 py-20 lg:py-24 border-t border-[#CDE0DD]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#17595D]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-bold tracking-tight text-[#232935]">
              {title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5A6A]">
              {subtitle}
            </p>
          </div>

          <Link
            href="/blog"
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#17595D]/35 bg-white px-5 py-2 text-sm font-semibold text-[#17595D] shadow-2xs transition-colors hover:bg-[#17595D] hover:text-white cursor-pointer self-start md:self-auto shrink-0"
          >
            <span>Read All Articles</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </ScrollReveal>

        {published.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {published.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17595D] rounded-2xl"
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
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#17595D]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatBlogDate(post.publishedAt)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#4A5A6A]">
                          <Clock className="h-3 w-3" />
                          {post.readTime || "4 min read"}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-[family-name:var(--font-lexend)] text-lg font-bold leading-snug text-[#232935] group-hover:text-[#17595D] transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#4A5A6A] line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E7F1EF] pt-3.5 text-xs">
                      <span className="font-medium text-[#232935] truncate pr-2">
                        {post.authorName}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#17595D] shrink-0">
                        <span>Read</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#CDE0DD] bg-white p-10 text-center text-sm text-[#4A5A6A]">
            New career articles and club stories coming soon.
          </div>
        )}
      </div>
    </section>
  );
}
