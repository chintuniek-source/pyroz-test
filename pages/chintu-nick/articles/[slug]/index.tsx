import Container from '../../../../components/container';
import Layout from '../../../../components/layout';
import { getArticleAndMoreArticles, article as articleApi, blog as blogApi } from '../../../../lib/api';
import { documentToReactComponents, Options } from '@contentful/rich-text-react-renderer';
import { BLOCKS, MARKS, INLINES } from '@contentful/rich-text-types';
import { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { IoArrowBackOutline, IoFlagOutline } from 'react-icons/io5';
import BlogCard from '../../../../components/BlogCard';
import { Article } from '../../../../lib/types';
import BreadCrumb from '../../../../components/BreadCrumb';
import Head from 'next/head';
import Album from '../../../../components/Album';
import { formatDate } from '../../../../lib/utils';

interface Props {
  article: Article;
  moreArticles: any[];
}

// Sugandha Jain text design options for Contentful rich-text rendering
const sugandhaRichTextOptions: Options = {
  renderMark: {
    [MARKS.BOLD]: (text) => <strong className="font-medium text-[#1a1a1a]">{text}</strong>,
    [MARKS.ITALIC]: (text) => <em className="italic text-[#2b2626]">{text}</em>,
    [MARKS.UNDERLINE]: (text) => <u className="pencil-underline">{text}</u>,
    [MARKS.CODE]: (text) => (
      <code className="font-mono text-xs px-2 py-0.5 rounded bg-[#f2f0ea] text-[#b81919] border border-[#e5e2da]">
        {text}
      </code>
    ),
  },
  renderNode: {
    [BLOCKS.HEADING_1]: (_node, children) => (
      <h1 className="font-serif text-3xl sm:text-4xl text-[#2b2626] font-medium tracking-tight mt-12 mb-5 leading-tight">
        {children}
      </h1>
    ),
    [BLOCKS.HEADING_2]: (_node, children) => (
      <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8f8f] font-medium mt-12 mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#b81919] inline-block" />
        {children}
      </h2>
    ),
    [BLOCKS.HEADING_3]: (_node, children) => (
      <h3 className="font-serif text-xl sm:text-2xl text-[#2b2626] font-medium mt-8 mb-3">
        {children}
      </h3>
    ),
    [BLOCKS.PARAGRAPH]: (_node, children) => (
      <p className="text-[16px] sm:text-[17px] leading-[1.75] text-[#2b2626] mb-4 font-normal tracking-[-0.01em]">
        {children}
      </p>
    ),
    [BLOCKS.QUOTE]: (_node, children) => {
      const getRawText = (item: any): string => {
        if (!item) return '';
        if (typeof item === 'string') return item;
        if (item.value) return item.value;
        if (Array.isArray(item)) return item.map(getRawText).join('');
        if (item.content && Array.isArray(item.content)) return item.content.map(getRawText).join('');
        if (item.props && item.props.children) return getRawText(item.props.children);
        return '';
      };
      const text = getRawText(_node || children).trim();
      const cleanText = text.replace(/^[\s“"”'‘`]+/, '').replace(/[\s“"”'‘`]+$/, '').trim();
      return (
        <blockquote className="my-8 py-4 px-6 max-w-2xl mx-auto text-center font-mono not-italic text-sm sm:text-base text-[#1a1a1a] leading-relaxed bg-transparent border-none">
          "{cleanText}"
        </blockquote>
      );
    },
    [BLOCKS.UL_LIST]: (_node, children) => (
      <ul className="my-6 space-y-2.5 pl-6 list-disc marker:text-[#b81919] text-[16px] sm:text-[17px] leading-[1.8] text-[#2b2626]">
        {children}
      </ul>
    ),
    [BLOCKS.OL_LIST]: (_node, children) => (
      <ol className="my-6 space-y-2.5 pl-6 list-decimal marker:font-mono marker:text-xs marker:text-[#8f8f8f] text-[16px] sm:text-[17px] leading-[1.8] text-[#2b2626]">
        {children}
      </ol>
    ),
    [BLOCKS.LIST_ITEM]: (_node, children) => (
      <li className="pl-1">{children}</li>
    ),
    [BLOCKS.HR]: () => (
      <hr className="my-12 border-t border-[#e8e6e1]" />
    ),
    [BLOCKS.TABLE]: (_node, children) => (
      <div className="my-8 overflow-x-auto">
        <table className="w-full max-w-2xl border-collapse text-sm">
          <tbody>{children}</tbody>
        </table>
      </div>
    ),
    [BLOCKS.TABLE_ROW]: (_node, children) => (
      <tr className="border-b border-[#2b2626]/12 hover:bg-black/[0.015] transition-colors">
        {children}
      </tr>
    ),
    [BLOCKS.TABLE_CELL]: (_node, children) => (
      <td className="py-3 px-2 first:pl-0 last:pr-0 align-top text-[#1a1a1a] font-mono text-[13.5px] first:w-[44%] first:uppercase first:tracking-[0.05em] first:font-medium [&>p]:mb-0 [&>p]:leading-normal">
        {children}
      </td>
    ),
    [BLOCKS.TABLE_HEADER_CELL]: (_node, children) => (
      <th className="py-2.5 px-2 first:pl-0 last:pr-0 text-left font-mono text-xs uppercase tracking-[0.1em] text-[#1a1a1a] font-semibold border-b border-[#2b2626]/20">
        {children}
      </th>
    ),
    [BLOCKS.EMBEDDED_ASSET]: (node: any) => {
      const url = node?.data?.target?.fields?.file?.url;
      const title = node?.data?.target?.fields?.title || 'Article image';
      if (!url) return null;
      return (
        <div className="my-8 flex justify-center">
          <img
            src={url.startsWith('//') ? `https:${url}` : url}
            alt={title}
            className="rounded max-w-full h-auto mx-auto object-contain"
          />
        </div>
      );
    },
    [INLINES.HYPERLINK]: (node, children) => (
      <a
        href={node.data.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="pencil-underline text-[#2b2626] font-medium hover:text-[#09090b] transition-colors duration-200"
      >
        {children}
      </a>
    ),
  },
};

export default function ArticlePage({ article, moreArticles }: Props) {
  const router = useRouter();
  const [articlesHref, setArticlesHref] = useState('/chintu-nick/articles');
  const [tabloidHref, setTabloidHref] = useState('/Tabloid');
  const [lastUrl, setLastUrl] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('lastListingUrl');
      if (saved) {
        setLastUrl(saved);
        if (saved.includes('/chintu-nick/articles')) {
          setArticlesHref(saved);
        } else if (saved.includes('/Tabloid')) {
          setTabloidHref(saved);
        }
      } else if (document.referrer && document.referrer.includes(window.location.host)) {
        try {
          const url = new URL(document.referrer);
          setLastUrl(url.pathname + url.search);
          if (url.pathname.includes('/chintu-nick/articles')) {
            setArticlesHref(url.pathname + url.search);
          } else if (url.pathname.includes('/Tabloid')) {
            setTabloidHref(url.pathname + url.search);
          }
        } catch (e) {
          // ignore
        }
      }
    }
  }, []);

  const handleGoBack = () => {
    if (lastUrl) {
      router.push(lastUrl);
    } else {
      router.back();
    }
  };

  const data = useMemo(() => {
    return {
      title: article.title,
      date: formatDate(article.date),
      bannerImg: article.banner?.url,
      description: article.description,
      thumbnailUrl: article.thumbnail?.url,
      images: article.photographsCollection?.items?.map((image) => image.url),
      description2: article.description2,
      images2: article.photographs2Collection?.items?.map((image) => image.url),
      images3: article.photographs3Collection?.items?.map((image) => image.url) || [],
      description3: article.description3,
    };
  }, [article]);

  const allImages = useMemo(() => {
    const list: string[] = [];
    if (article.photographsCollection?.items) {
      article.photographsCollection.items.forEach((img) => img?.url && list.push(img.url));
    }
    if (article.photographs3Collection?.items) {
      article.photographs3Collection.items.forEach((img) => img?.url && list.push(img.url));
    }
    if (article.photographs2Collection?.items) {
      article.photographs2Collection.items.forEach((img) => img?.url && list.push(img.url));
    }
    return list;
  }, [article]);

  return (
    <Layout preview={false} description={data.title} ogImage={data.thumbnailUrl} customBgClass="sugandha-paper-backdrop text-[#2b2626] selection:bg-zinc-300 selection:text-zinc-950">
      <Head>
        <title>{`Pyroz | Article | ${data.title.toString()}`}</title>
      </Head>
      <Container>
        <BreadCrumb
          links={[
            { label: 'Home', href: '/' },
            { label: 'Tabloid', href: tabloidHref },
            { label: 'Chintu Nick', href: '/chintu-nick' },
            { label: 'Articles', href: articlesHref },
            { label: data.title, href: `/chintu-nick/articles/${article.slug}` },
          ]}
        />
      </Container>
      
      <Container className="mb-10 mt-8">
        <div className="flex items-center justify-center flex-col">
          <h1 className="max-w-[900px] lg:text-6xl text-5xl font-bold font-serif mb-3 uppercase text-center text-[#2b2626]">
            {data.title}
          </h1>
          <p className="text-secondary text-xs lg:text-sm flex items-center">
            <span className="material-symbols-outlined mr-1" style={{ fontSize: 14 }}>
              calendar_month
            </span>
            {data.date}
          </p>
        </div>
      </Container>
      {data.bannerImg && (
        <img src={data.bannerImg} className="w-full aspect-video object-cover" />
      )}
      <Container className="mt-14">
        <div className="prose max-w-none mt-6 editorial-prose text-[#2b2626]">
          {documentToReactComponents(article.description.json, sugandhaRichTextOptions)}
        </div>
      </Container>
      <Container className="mt-14 pb-24">
        {/* <h1 className="text-3xl font-bold mb-6 font-serif uppercase">PHOTOGRAPHS</h1> */}
        <Album imageUrls={data.images} allImageUrls={allImages} />
      </Container>
      <Container className="mt-14">
        <div className="prose max-w-none mt-6 editorial-prose text-[#2b2626]">
          {documentToReactComponents(article.description2.json, sugandhaRichTextOptions)}
        </div>
      </Container>
      {data.images3 && data.images3.length > 0 && (
        <Container className="mt-14 pb-24">
          {/* <h1 className="text-3xl font-bold mb-6 font-serif uppercase">PHOTOGRAPHS</h1> */}
          <Album imageUrls={data.images3} allImageUrls={allImages} />
        </Container>
      )}
      {data.description3 && (
        <Container className="mt-14">
          <div className="prose max-w-none mt-6 editorial-prose text-[#2b2626]">
            {documentToReactComponents(data.description3.json, sugandhaRichTextOptions)}
          </div>
        </Container>
      )}
      <Container className="mt-14 pb-24">
        {/* <h1 className="text-3xl font-bold mb-6 font-serif uppercase">PHOTOGRAPHS</h1> */}
        <Album imageUrls={data.images2} gridSize={1} allImageUrls={allImages} />
      </Container>
      <Container className="pb-14 relative flex items-center justify-center">
        <button
          onClick={handleGoBack}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-sky-600 transition-colors duration-300 group bg-transparent border border-black/10 hover:border-sky-600 px-6 py-3 rounded-full outline-none cursor-pointer shadow-sm hover:shadow-md"
        >
          <IoArrowBackOutline className="text-sm transition-transform duration-300 group-hover:-translate-x-1" />
          Go Back
        </button>
        <button
          onClick={() => {
            const subject = encodeURIComponent(`Report Issue: ${data.title}`);
            const message = encodeURIComponent(`Hi Pyroz Team,\n\nI would like to report an issue with the article "${data.title}" (URL: /chintu-nick/articles/${article.slug}).\n\nDetails of the issue:\n`);
            router.push(`/contact?inquiryType=issue&subject=${subject}&message=${message}`);
          }}
          title="Report Issue"
          className="absolute right-4 sm:right-10 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 hover:text-amber-600 transition-colors duration-300 bg-transparent border border-black/[0.06] hover:border-amber-600/30 px-3 py-1.5 rounded-full outline-none cursor-pointer"
        >
          <IoFlagOutline className="text-xs" />
          <span className="hidden sm:inline">Report Issue</span>
        </button>
      </Container>
      <Container className="pb-32 border-t border-black/[0.06] pt-14">
        <div className="mb-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8f8f] font-medium">
            OTHER ARTICLES
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {moreArticles.map((article, index) => (
            <BlogCard
              variant="card"
              className={`hover:scale-105 transition-all ${index === 4 ? 'hidden lg:block' : ''}`}
              blog={article}
              key={`${article.authorSlug}-${article.slug}`}
              link={article.link}
            />
          ))}
        </div>
      </Container>
    </Layout>
  );
}

type Params = {
  params: {
    slug: string;
  };
};

export const getServerSideProps = async ({ params }: Params) => {
  const { article } = await getArticleAndMoreArticles(params.slug, false);

  let articles: any[] = [];
  let blogs: any[] = [];

  try {
    const res = await articleApi.getAllArticle({ page: 1, limit: 30, query: '' });
    articles = res || [];
  } catch (err) {
    console.error("Error fetching articles:", err);
  }

  try {
    const res = await blogApi.getAllBlog({ page: 1, limit: 30, query: '' });
    blogs = res || [];
  } catch (err) {
    console.error("Error fetching blogs:", err);
  }

  // Normalize and clean articles (Chintu Nick)
  const normalizedArticles = articles.map((item) => ({
    title: item.title || '',
    date: item.date || '',
    location: item.location || '',
    thumbnail: item.thumbnail ? { url: item.thumbnail.url } : null,
    banner: item.banner ? { url: item.banner.url } : null,
    excerpt: item.excerpt || '',
    slug: item.slug || '',
    author: 'Chintu Nick',
    link: `/chintu-nick/articles/${item.slug}`,
    authorSlug: 'chintu-nick',
  }));

  // Normalize and clean blogs (Rishab Bayan)
  const normalizedBlogs = blogs.map((item) => ({
    title: item.title || '',
    date: item.date || '',
    location: item.location || '',
    thumbnail: item.thumbnail ? { url: item.thumbnail.url } : null,
    banner: item.banner ? { url: item.banner.url } : null,
    excerpt: item.excerpt || '',
    slug: item.slug || '',
    author: 'Rishab Bayan',
    link: `/rishab-bayan/collections/${item.slug}`,
    authorSlug: 'rishab-bayan',
  }));

  // Filter out the current article from the list
  const filteredArticles = normalizedArticles.filter((item) => item.slug !== params.slug);

  // Merge datasets
  const combined = [...filteredArticles, ...normalizedBlogs];

  // Fisher-Yates shuffle
  for (let i = combined.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [combined[i], combined[j]] = [combined[j], combined[i]];
  }

  const selectRandomArticles = combined.slice(0, 5);

  return {
    props: { article, moreArticles: selectRandomArticles },
  };
};