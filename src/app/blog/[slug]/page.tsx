"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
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

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const { blogs } = useCms();

  const post = blogs.find((b) => b.slug === params?.slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-[family-name:var(--font-lexend)] text-2xl font-bold text-[#232935]">
          Article Not Found
        </h1>
        <p className="mt-2 text-sm text-[#4A5A6A]">
          This article may have been moved or removed by the editorial team.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#17595D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#063F38] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Articles</span>
        </Link>
      </div>
    );
  }

  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17595D] hover:text-[#063F38] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Blog</span>
        </Link>

        <header className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#17595D]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#4A5A6A]">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime || "4 min read"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#4A5A6A]">
              <User className="h-3.5 w-3.5 text-[#17595D]" />
              {post.authorName}
              {post.authorRole ? ` · ${post.authorRole}` : ""}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-lexend)] text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#232935]">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#4A5A6A]">
            {post.excerpt}
          </p>
        </header>

        {post.coverImage && (
          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#CDE0DD] bg-[#232935] shadow-md">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-9 space-y-5 text-[15px] sm:text-base leading-[1.8] text-[#232935]">
          {paragraphs.map((para, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {para}
            </p>
          ))}
        </div>

        <div className="mt-12 border-t border-[#E7F1EF] pt-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#17595D] hover:text-[#063F38]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Explore More Articles</span>
          </Link>
          <Link
            href="/join"
            className="inline-flex items-center rounded-full bg-[#17595D] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#063F38] transition-colors"
          >
            Join GSTU Career Club
          </Link>
        </div>
      </div>
    </article>
  );
}
