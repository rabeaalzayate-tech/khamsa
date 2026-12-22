import React from 'react';
import Image from 'next/image';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Calendar,
  User as UserIcon,
  Tag,
  ArrowRight,
  Share2,
  Zap,
  Clock,
} from 'lucide-react';
import { articlesApi } from '@/lib/api/articles.api';
import { Article, ContentStatus } from '@/types/api';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TiptapRenderer } from '@/components/shared/TiptapRenderer';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { AuthorBox } from '@/components/articles/AuthorBox';
import { ArticleFaq } from '@/components/articles/ArticleFaq';
import { type TocItem } from '@/components/articles/TableOfContents';
import { ReadingProgressBar } from '@/components/articles/ReadingProgressBar';
import { LessonNavigationCards } from '@/components/articles/LessonNavigationCards';
import { ArticleDocumentationLayout } from '@/components/articles/ArticleDocumentationLayout';
import { AdSlot } from '@/components/ads/AdSlot';
import { slugifyHeading } from '@/lib/utils/slugify';
import {
  getStaticArticleBySlug,
  getStaticArticleSlugs,
  getRelatedStaticArticles,
  getAllStaticArticles,
  StaticArticle,
} from '@/data/static-articles';
import { DEFAULT_AUTHOR, ArticleAuthor } from '@/data/static-articles/types';
import { getSiteUrl } from '@/lib/seo/site-url';
import { getCurriculumContextBySlug } from '@/lib/docs/curriculum-lookup';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = new Set(getStaticArticleSlugs());

  // Public CMS articles are rendered into HTML at build time for search engines.
  // New or updated CMS content appears after the next Pages build.
  try {
    const res = await articlesApi.getArticles({ limit: 1000, sort: 'latest' });
    for (const article of res?.data?.items || []) {
      if (article.status === ContentStatus.PUBLISHED && article.slug?.trim()) {
        slugs.add(article.slug.trim());
      }
    }
  } catch {
    // Keep the curated static article set available when the API is temporarily down.
  }

  return [...slugs].map(slug => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const siteUrl = getSiteUrl();

  // 1. Check if it is a curated static article first (Static-First)
  const staticArt = getStaticArticleBySlug(slug);
  if (staticArt) {
    const canonical =
      staticArt.seo.canonicalUrl ||
      `${siteUrl}/articles/${encodeURIComponent(staticArt.slug.trim())}`;

    return {
      title: staticArt.seo.title || staticArt.title,
      description: staticArt.seo.description || staticArt.excerpt,
      keywords: staticArt.seo.keywords || staticArt.tags,
      alternates: {
        canonical,
      },
      openGraph: {
        title: staticArt.seo.ogTitle || staticArt.title,
        description: staticArt.seo.ogDescription || staticArt.excerpt,
        type: 'article',
        publishedTime: staticArt.publishedAt,
        modifiedTime: staticArt.updatedAt,
        authors: [staticArt.author.name],
        images: staticArt.coverImage
          ? [
              {
                url: staticArt.coverImage,
                width: 1200,
                height: 630,
                alt: staticArt.coverAlt || staticArt.title,
              },
            ]
          : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: staticArt.seo.ogTitle || staticArt.title,
        description: staticArt.seo.ogDescription || staticArt.excerpt,
        images: staticArt.coverImage ? [staticArt.coverImage] : [],
      },
    };
  }

  // 2. Fallback to dynamic DB for admin-published articles
  try {
    const res = await articlesApi.getArticleBySlug(slug);
    const article = res.data;

    if (article) {
      const title = article.seo?.title || article.title;
      const description = article.seo?.description || article.excerpt;
      const ogImage = article.seo?.ogImage || article.coverImage || '';
      const canonical =
        article.seo?.canonicalUrl ||
        `${siteUrl}/articles/${encodeURIComponent(article.slug.trim())}`;

      return {
        title: title,
        description,
        keywords: article.seo?.keywords || article.tags,
        alternates: {
          canonical,
        },
        openGraph: {
          title: article.seo?.ogTitle || title,
          description: article.seo?.ogDescription || description,
          type: 'article',
          publishedTime: article.publishedAt || article.createdAt,
          authors: [article.author?.name || 'ربيع شعبان'],
          images: ogImage ? [{ url: ogImage }] : [],
        },
        twitter: {
          card: 'summary_large_image',
          title: article.seo?.ogTitle || title,
          description: article.seo?.ogDescription || description,
          images: ogImage ? [ogImage] : [],
        },
      };
    }
  } catch {
    // ignore
  }

  notFound();
}

interface TipTapContentNode {
  type?: string;
  text?: string;
  attrs?: { level?: number; [key: string]: unknown };
  content?: TipTapContentNode[];
  [key: string]: unknown;
}

function getWordCount(content: unknown): number {
  if (!content) return 0;
  if (typeof content === 'string') {
    return content.trim().split(/\s+/).filter(Boolean).length;
  }
  if (typeof content === 'object') {
    let str = '';
    function traverse(node: TipTapContentNode | unknown) {
      if (!node || typeof node !== 'object') return;
      const n = node as TipTapContentNode;
      if (n.text) str += ' ' + n.text;
      if (Array.isArray(n.content)) n.content.forEach(traverse);
    }
    traverse(content);
    return str.trim().split(/\s+/).filter(Boolean).length;
  }
  return 0;
}

function extractTocFromContent(content: unknown): TocItem[] {
  if (!content) return [];
  const items: TocItem[] = [];

  if (typeof content === 'object') {
    function traverse(node: TipTapContentNode | unknown) {
      if (!node || typeof node !== 'object') return;
      const n = node as TipTapContentNode;
      if (n.type === 'heading' && (n.attrs?.level === 2 || n.attrs?.level === 3)) {
        const text = (n.content || [])
          .map((c: TipTapContentNode) => c.text || '')
          .join('')
          .trim();
        if (text) {
          items.push({
            id: slugifyHeading(text),
            title: text,
            level: n.attrs?.level as 2 | 3,
          });
        }
      }
      if (Array.isArray(n.content)) {
        n.content.forEach(traverse);
      }
    }
    traverse(content);
  } else if (typeof content === 'string') {
    const lines = content.split('\n');
    for (const line of lines) {
      const match = line.trim().match(/^(#{2,3})\s+(.*)$/);
      if (match) {
        const level = match[1].length as 2 | 3;
        const text = match[2].trim();
        items.push({
          id: slugifyHeading(text),
          title: text,
          level,
        });
      }
    }
  }

  return items;
}

export default async function ArticleDetailsPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const siteUrl = getSiteUrl();

  // 1. Detect curriculum context (JavaScript, React, HTML, CSS, or Static Series)
  const curriculum = getCurriculumContextBySlug(slug);

  // 2. Check curated static article first (Static-First)
  const staticArt = getStaticArticleBySlug(slug);

  // 3. Fallback to dynamic DB if no static article found
  let article: Article | null = null;
  if (!staticArt) {
    try {
      const res = await articlesApi.getArticleBySlug(slug);
      if (res?.data) {
        article = res.data;
      }
    } catch {
      // ignore
    }
  }

  if (!article && !staticArt) {
    notFound();
  }

  const currentCategory =
    curriculum?.trackTitle || staticArt?.category || article?.category || '';
  let staticRelated: StaticArticle[] = [];
  let dynamicRelated: Article[] = [];

  if (staticArt) {
    staticRelated = getRelatedStaticArticles(staticArt, 4);
  } else {
    // Fetch dynamic related articles from DB
    try {
      const relatedRes = await articlesApi.getArticles({
        limit: 4,
        category: article?.category || '',
        sort: 'latest',
      });

      if (relatedRes?.data?.items) {
        dynamicRelated = relatedRes.data.items.filter(
          (item: Article) =>
            item.slug !== slug &&
            (item.id || item._id) !== (article?.id || article?._id)
        );
      }
    } catch {
      // ignore
    }

    if (dynamicRelated.length < 2) {
      const allStatic = getAllStaticArticles();
      const needed = 4 - dynamicRelated.length;
      staticRelated = allStatic.filter(s => s.slug !== slug).slice(0, needed);
    }
  }

  const currentTitle = staticArt?.title || article?.title || '';
  const currentExcerpt = staticArt?.excerpt || article?.excerpt || '';
  const currentTags = staticArt?.tags || article?.tags || [];
  const currentCover = staticArt?.coverImage || article?.coverImage;
  const currentCoverAlt = staticArt?.coverAlt || currentTitle;
  const currentContent = staticArt?.content || article?.content || '';
  const currentAuthor: ArticleAuthor = {
    id: article?.author?.id || article?.author?._id || staticArt?.author?.id || DEFAULT_AUTHOR.id,
    name: article?.author?.name || staticArt?.author?.name || DEFAULT_AUTHOR.name,
    email: article?.author?.email || staticArt?.author?.email || DEFAULT_AUTHOR.email,
    role: staticArt?.author?.role || DEFAULT_AUTHOR.role,
    bio: article?.author?.bio || staticArt?.author?.bio || DEFAULT_AUTHOR.bio,
    avatar: article?.author?.avatar || staticArt?.author?.avatar || DEFAULT_AUTHOR.avatar,
    aboutUrl: staticArt?.author?.aboutUrl || DEFAULT_AUTHOR.aboutUrl,
    socials: {
      ...DEFAULT_AUTHOR.socials,
      ...(staticArt?.author?.socials || {}),
      ...(article?.author?.socials || {}),
    },
  };

  const rawPublishedDate = staticArt?.publishedAt || article?.publishedAt || article?.createdAt;
  const formattedDate = rawPublishedDate
    ? new Date(rawPublishedDate).toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const words = getWordCount(currentContent);
  const readTime =
    staticArt?.readTimeMinutes ||
    Math.max(1, Math.ceil(words / 200)) ||
    10;

  const tableOfContents =
    staticArt?.tableOfContents && staticArt.tableOfContents.length > 0
      ? (staticArt.tableOfContents as TocItem[])
      : extractTocFromContent(currentContent);

  const articleCanonicalUrl =
    staticArt?.seo?.canonicalUrl ||
    article?.seo?.canonicalUrl ||
    `${siteUrl}/articles/${encodeURIComponent((staticArt?.slug || article?.slug || slug).trim())}`;

  // Structured Article JSON-LD
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleCanonicalUrl,
    },
    headline: currentTitle,
    description: currentExcerpt,
    image: currentCover ? [currentCover] : undefined,
    datePublished: rawPublishedDate,
    dateModified: staticArt?.updatedAt || article?.updatedAt || rawPublishedDate,
    author: {
      '@type': 'Person',
      name: currentAuthor.name,
      jobTitle: currentAuthor.role,
      url: `${siteUrl}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'خمسة برمجة بالبلدي',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
  };

  const breadcrumbItems = curriculum
    ? [
        ...(curriculum.track === 'academy' ? [{ label: 'الأكاديمية', href: '/academy' }] : [{ label: 'قسم الفرونت إند', href: '/frontend' }]),
        { label: curriculum.trackTitle, href: curriculum.trackHubUrl },
        { label: currentTitle },
      ]
    : [
        { label: 'المقالات', href: '/articles' },
        { label: currentCategory, href: `/articles?category=${encodeURIComponent(currentCategory)}` },
        { label: currentTitle },
      ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? `${siteUrl}${item.href}` : articleCanonicalUrl,
    })),
  };

  return (
    <div className="w-full min-w-0 py-4 sm:py-6" dir="rtl">
      {/* Sticky Top Reading Progress Bar */}
      <ReadingProgressBar />

      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Structured 3-Area Documentation Layout */}
      <ArticleDocumentationLayout
        curriculum={curriculum}
        tableOfContents={tableOfContents}
        currentSlug={slug}
      >
        <div className="space-y-8 w-full min-w-0">
          {/* Breadcrumb Navigation */}
          <ArticleBreadcrumb disableJsonLd items={breadcrumbItems} />

          {/* Quick Hub Back Link */}
          {curriculum && (
            <div>
              <Link
                href={curriculum.trackHubUrl}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground-muted hover:text-primary transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
                <span>العودة لـ {curriculum.trackTitle}</span>
              </Link>
            </div>
          )}

          {/* Article Header */}
          <header className="space-y-5 text-start">
            <div className="flex flex-wrap items-center gap-2">
              {curriculum ? (
                <>
                  <Link href={curriculum.trackHubUrl}>
                    <Badge variant="primary" className="text-xs px-3 py-1 cursor-pointer">
                      {curriculum.trackTitle}
                    </Badge>
                  </Link>
                  {typeof curriculum.lessonNumber === 'number' && (
                    <Badge variant="secondary" className="text-xs px-2.5 py-1 font-mono font-bold">
                      الدرس {String(curriculum.lessonNumber).padStart(2, '0')} من {curriculum.totalLessons}
                    </Badge>
                  )}
                  {curriculum.phaseTitle && (
                    <Badge variant="secondary" className="text-xs px-2.5 py-1">
                      {curriculum.phaseTitle}
                    </Badge>
                  )}
                </>
              ) : (
                <Badge variant="primary" className="text-xs px-3 py-1">
                  {currentCategory}
                </Badge>
              )}

              {(staticArt?.isFeatured || article?.isFeatured) && (
                <Badge variant="gold" className="text-xs px-3 py-1 gap-1">
                  <Zap className="h-3 w-3" />
                  مقال مميز
                </Badge>
              )}

              <span className="inline-flex items-center gap-1 text-xs text-foreground-muted font-medium bg-surface border border-border px-2.5 py-1 rounded-full">
                <Clock className="h-3 w-3 text-primary" />
                <span>وقت القراءة: ~{readTime} دقيقة</span>
              </span>

              {words > 0 && (
                <span className="text-xs text-foreground-muted font-mono hidden sm:inline">
                  ({words.toLocaleString('en-US')} كلمة)
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-normal" style={{ lineHeight: 1.7 }}>
              {currentTitle}
            </h1>

            {currentExcerpt && (
              <p className="text-base sm:text-lg text-foreground-secondary leading-relaxed font-normal">
                {currentExcerpt}
              </p>
            )}

            {/* Author & Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-border/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15 text-primary font-black border border-primary/20 overflow-hidden">
                  {currentAuthor.avatar ? (
                    <Image
                      src={currentAuthor.avatar}
                      alt={currentAuthor.name}
                      width={40}
                      height={40}
                      quality={72}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserIcon className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <span className="block text-sm font-bold text-foreground">
                    {currentAuthor.name}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-foreground-muted">
                    <Calendar className="h-3 w-3" />
                    <time>{formattedDate}</time>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs font-bold">
                  <Share2 className="h-3.5 w-3.5" />
                  <span>مشاركة الدرس</span>
                </Button>
              </div>
            </div>
          </header>

          {/* Featured Cover Image */}
          {currentCover && (
            <div className="relative overflow-hidden rounded-3xl border border-border/80 shadow-card aspect-[16/9] w-full bg-surface">
              <Image
                src={currentCover}
                alt={currentCoverAlt}
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                priority
                quality={78}
                className="object-cover"
              />
            </div>
          )}

          {/* Safe Ad Placement: After Introduction */}
          <AdSlot slot="article-after-intro" />

          {/* Main Structured Lesson Content */}
          <main className="py-2 w-full min-w-0 overflow-hidden">
            <TiptapRenderer content={currentContent} tocItems={tableOfContents} />
          </main>

          {/* Safe Ad Placement: Before Navigation */}
          <AdSlot slot="article-mid-content" />

          {/* Previous & Next Lesson Navigation Cards */}
          {curriculum && (
            <LessonNavigationCards
              previousLesson={curriculum.previousLesson}
              nextLesson={curriculum.nextLesson}
              trackHubUrl={curriculum.trackHubUrl}
              trackTitle={curriculum.trackTitle}
              currentSlug={slug}
              storageKey={curriculum.storageKey}
              lessonNumber={curriculum.lessonNumber}
            />
          )}

          {/* Tags Section */}
          {currentTags && currentTags.length > 0 && (
            <div className="pt-6 border-t border-border/80 flex items-center gap-2 flex-wrap">
              <span className="flex items-center gap-1 text-xs font-bold text-foreground-muted ml-2">
                <Tag className="h-3.5 w-3.5" />
                الوسوم التقنية:
              </span>
              {currentTags.map((tag: string, idx: number) => (
                <Link key={idx} href={`/articles?search=${encodeURIComponent(tag)}`}>
                  <Badge
                    variant="secondary"
                    className="hover:border-primary/40 transition-colors cursor-pointer font-mono text-xs"
                  >
                    #{tag}
                  </Badge>
                </Link>
              ))}
            </div>
          )}

          {/* Interactive FAQ Section with Schema */}
          {staticArt?.faq && staticArt.faq.length > 0 && (
            <ArticleFaq faq={staticArt.faq} />
          )}

          {/* Verified Author Box */}
          <AuthorBox author={currentAuthor} />

          {/* Safe Ad Placement: Above Related Content */}
          <AdSlot slot="article-bottom" />

          {/* Related Articles */}
          {(staticRelated.length > 0 || dynamicRelated.length > 0) && (
            <section className="pt-10 border-t border-border/80 space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-black text-foreground">
                  شروحات ومقالات موصى بها
                </h3>
                <p className="text-xs text-foreground-muted">
                  استكمل رحلتك البرمجية مع هذه الموضوعات الهندسية المترابطة
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {staticRelated.map(s => (
                  <ArticleCard
                    key={s.id}
                    article={{
                      _id: s.id,
                      title: s.title,
                      slug: s.slug,
                      excerpt: s.excerpt,
                      content: s.content,
                      coverImage: s.coverImage,
                      category: s.category,
                      tags: s.tags,
                      author: {
                        _id: 'author-rabie',
                        name: s.author.name,
                        email: 'info@khamsaprogramming.com',
                        avatar: s.author.avatar,
                      },
                      status: ContentStatus.PUBLISHED,
                      createdAt: s.publishedAt,
                      updatedAt: s.updatedAt,
                    }}
                  />
                ))}
                {dynamicRelated.map((rel: Article) => (
                  <ArticleCard key={rel.id || rel._id || rel.slug} article={rel} />
                ))}
              </div>
            </section>
          )}
        </div>
      </ArticleDocumentationLayout>
    </div>
  );
}
