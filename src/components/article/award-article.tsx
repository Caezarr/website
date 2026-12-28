import Image from "next/image";
import { ArticleClipVideo } from "@/components/article/article-blocks";
import { PortableText } from "@/components/portable-text";
import { Cta } from "@/components/sections/cta";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/i18n/config";
import type { ArticleClip } from "@/lib/article-visuals";
import { headingClass, radius } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/lib/types";

export function AwardArticle({
  post,
  locale,
  bookingUrl,
  imageAlt,
  clip,
}: {
  post: BlogPost;
  locale: Locale;
  bookingUrl: string | null;
  imageAlt: string;
  clip?: ArticleClip;
}) {
  return (
    <>
      <Section className="pt-28 pb-8 md:pt-32">
        <article className="mx-auto max-w-2xl">
          <h1 className={headingClass.hero}>{post.title}</h1>
          {post.excerpt ? (
            <p className="type-body mt-5 text-text/70">{post.excerpt}</p>
          ) : null}
          <div className={cn(radius.sm, "relative mt-10 overflow-hidden")}>
            <Image
              src="/images/awards/bsa-2026-article.webp"
              alt={imageAlt}
              width={960}
              height={600}
              priority
              sizes="(min-width: 48rem) 42rem, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-10">
            {post.body?.length ? <PortableText value={post.body} /> : null}
          </div>
          {clip ? (
            <div className={cn(radius.sm, "mt-10 overflow-hidden")}>
              <ArticleClipVideo clip={clip} />
            </div>
          ) : null}
        </article>
      </Section>
      <Cta meetingUrl={bookingUrl} meetingTrackType="general" locale={locale} />
    </>
  );
}
