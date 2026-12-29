import type { Metadata } from "next";
import { getLiveCmsData } from "@/lib/cms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { blogs } = await getLiveCmsData();
    const post = blogs.find((b) => b.slug === slug);
    if (post) {
      return {
        title: post.title,
        description: post.excerpt,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: {
          type: "article",
          title: `${post.title} | GSTU Career Club (GSTUCC)`,
          description: post.excerpt,
          url: `/blog/${post.slug}`,
          publishedTime: post.publishedAt,
          authors: [post.authorName],
          images: post.coverImage ? [{ url: post.coverImage, alt: post.title }] : undefined,
        },
      };
    }
  } catch {
    // fallback below
  }
  return {
    title: "Career Blog Article",
    description: "Career insights and student guides from GSTU Career Club (GSTUCC).",
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default function BlogSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
