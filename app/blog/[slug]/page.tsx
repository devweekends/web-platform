import matter from "gray-matter";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleBody } from "@/components/content/article-body";
import { formatDate } from "@/components/content/format-date";
import { Button, Eyebrow, container } from "@/components/site/page-kit";
import { contentSlugs, readContent } from "@/lib/site-files";
import { SITE_NAME, blogPostingJsonLd, breadcrumbJsonLd, excerptOf, jsonLdString, pageTitle, snippetOf, withSocial } from "@/lib/seo";

const backLink =
  "inline-flex min-h-11 items-center text-[15px] font-medium text-[#5C5C5C] transition-colors hover:text-[#0A0A0A]";

// Only the posts that exist. Any other address is a real 404, not a page that
// says "not found" with a 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return contentSlugs("blog").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = readContent("blog", slug);
  if (raw === undefined) return { title: "Post not found", robots: { index: false } };
  const { data, content } = matter(raw);
  const date = data.date ? new Date(data.date) : undefined;
  const description = snippetOf(data.description) ?? excerptOf(content);
  return withSocial({
    // seoTitle is a shorter headline for the browser tab and search results only
    title: pageTitle(data.seoTitle ?? data.title),
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      title: data.title,
      description,
      url: `/blog/${slug}`,
      publishedTime: date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined,
      images: data.image ? [{ url: data.image }] : undefined,
    },
    twitter: data.image ? { images: [data.image] } : undefined,
  });
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const fileContent = readContent("blog", slug);

  if (fileContent === undefined) {
    return (
      <main className="bg-white">
        <div className={`${container} py-24 md:py-32`}>
          <Eyebrow>Blog</Eyebrow>
          <h1 className="mt-4 text-[clamp(32px,5vw,56px)] font-semibold leading-[1.05] tracking-[-0.04em]">
            Post not found
          </h1>
          <p className="mt-5 max-w-[48ch] text-[18px] leading-[1.65] text-[#404040]">
            This post does not exist or has moved.
          </p>
          <div className="mt-8">
            <Button href="/blog">Back to blog</Button>
          </div>
        </div>
      </main>
    );
  }

  const { data, content } = matter(fileContent);
  const date = formatDate(data.date instanceof Date ? data.date.toISOString() : data.date);

  // An optional button from the post's front matter, shown under the title and
  // again after the text. Markdown cannot make a button, and an announcement needs one.
  const cta =
    typeof data.cta?.label === "string" && /^(https:\/\/|\/)/.test(String(data.cta?.href ?? ""))
      ? { label: data.cta.label as string, href: data.cta.href as string }
      : null;

  const fit: "cover" | "contain" =
    data.imageFit ?? (slug === "gsoc" ? "contain" : "cover");

  const jsonLd = blogPostingJsonLd({
    slug,
    title: data.title,
    description: data.description ?? excerptOf(content),
    date: data.date,
    image: data.image,
  });

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(breadcrumbJsonLd([{ name: "Blog", path: "/blog" }, { name: data.seoTitle ?? data.title, path: `/blog/${slug}` }])),
        }}
      />
      <div className={`${container} pb-20 pt-8 md:pb-24`}>
        <Link href="/blog" className={backLink}>
          <span aria-hidden="true" className="mr-2">&larr;</span>
          All posts
        </Link>

        {/* HEADER */}
        <header className="mx-auto mt-8 max-w-[720px]">
          {data.category && <Eyebrow>{data.category}</Eyebrow>}
          <h1 className="mt-4 text-[clamp(34px,5vw,56px)] font-semibold leading-[1.05] tracking-[-0.045em] text-[#0A0A0A]">
            {data.title}
          </h1>
          {date && <p className="mt-6 text-[14px] text-[#5C5C5C]">{date}</p>}
          {cta && (
            <div className="mt-8">
              <Button href={cta.href}>{cta.label}</Button>
            </div>
          )}
        </header>

        {/* COVER IMAGE */}
        {data.image && (
          <div className="mx-auto mt-12 max-w-[720px] overflow-hidden rounded-[20px] bg-[#0A0A0A]">
            <div className={`relative w-full ${fit === "contain" ? "aspect-[4/5]" : "aspect-[16/9]"}`}>
              <Image
                src={data.image}
                alt={data.title}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 100vw, 720px"
                className={fit === "contain" ? "object-contain" : "object-cover object-center"}
              />
            </div>
          </div>
        )}

        {/* MARKDOWN */}
        <article className="mt-12">
          <ArticleBody content={content} optimizeImages />
        </article>

        {cta && (
          <div className="mx-auto mt-10 max-w-[720px]">
            <Button href={cta.href}>{cta.label}</Button>
          </div>
        )}

        {/* FOOTER */}
        <div className="mx-auto mt-16 max-w-[720px] border-t border-[#E6E6E6] pt-6">
          <Link href="/blog" className={backLink}>
            <span aria-hidden="true" className="mr-2">&larr;</span>
            More from the blog
          </Link>
        </div>
      </div>
    </main>
  );
}
