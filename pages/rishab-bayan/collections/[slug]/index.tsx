import Container from '../../../../components/container';
import Layout from '../../../../components/layout';
import { getPostAndMorePosts, article as articleApi, blog as blogApi } from '../../../../lib/api';
import { documentToReactComponents, Options } from '@contentful/rich-text-react-renderer';
import { BLOCKS, MARKS, INLINES } from '@contentful/rich-text-types';
import { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { IoArrowBackOutline, IoFlagOutline } from 'react-icons/io5';
import BlogCard from '../../../../components/BlogCard';
import Album from '../../../../components/Album';
import { BlogPost } from '../../../../lib/types';
import Link from 'next/link';
import BreadCrumb from '../../../../components/BreadCrumb';
import Head from 'next/head';

type Props = {
    blog: BlogPost;
    moreBlogs: any[];
};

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

export default function Post({ blog, moreBlogs }: Props) {
    const router = useRouter();
    const [collectionsHref, setCollectionsHref] = useState('/rishab-bayan/collections');
    const [tabloidHref, setTabloidHref] = useState('/Tabloid');
    const [lastUrl, setLastUrl] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = sessionStorage.getItem('lastListingUrl');
            if (saved) {
                setLastUrl(saved);
                if (saved.includes('/rishab-bayan/collections')) {
                    setCollectionsHref(saved);
                } else if (saved.includes('/Tabloid')) {
                    setTabloidHref(saved);
                }
            } else if (document.referrer && document.referrer.includes(window.location.host)) {
                try {
                    const url = new URL(document.referrer);
                    setLastUrl(url.pathname + url.search);
                    if (url.pathname.includes('/rishab-bayan/collections')) {
                        setCollectionsHref(url.pathname + url.search);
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
            title: blog.title,
            date: new Date(blog.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }),
            location: blog.location,
            bannerImg: blog.banner?.url,
            description: blog.description,
            images: (blog.photographsCollection?.items || []).map((item) => item.url),
            thumbnailUrl: blog.thumbnail?.url,
            youtubeUrl: blog.videos || [],
        };
    }, [blog]);

    return (
        <Layout preview={false} description={data.title} ogImage={data.thumbnailUrl} customBgClass="sugandha-paper-backdrop text-[#2b2626] selection:bg-zinc-300 selection:text-zinc-950">
            <Head>
                <title>{`Pyroz | Collection | ${data.title.toString()}`}</title>
            </Head>
            <Container>
                <BreadCrumb
                    links={[
                        { label: 'Home', href: '/' },
                        { label: 'Tabloid', href: tabloidHref },
                        { label: 'Rishab Bayan', href: '/rishab-bayan' },
                        { label: 'Collections', href: collectionsHref },
                        { label: data.title, href: `/rishab-bayan/collections/${blog.slug}` },
                    ]}
                />
            </Container>
            <Container className="mb-10 mt-8">
                <div className="flex items-center justify-center flex-col">
                    <img src="/images/rishab-logo.png" className="w-[100px]" alt="Rishab Bayan Logo" />
                    <h1 className="max-w-[900px] lg:text-6xl text-5xl font-bold font-serif mb-3 uppercase text-center text-[#2b2626]">
                        {data.title}
                    </h1>
                    <p className="text-secondary text-xs lg:text-sm flex items-center">
                        <span className="material-symbols-outlined mr-1" style={{ fontSize: 14 }}>
                            calendar_month
                        </span>
                        {data.date}
                    </p>
                    {data.location && (
                        <p className="text-secondary text-xs lg:text-sm mt-2 flex items-center">
                            <span className="material-symbols-outlined mr-1" style={{ fontSize: 14 }}>
                                push_pin
                            </span>
                            {data.location}
                        </p>
                    )}
                </div>
            </Container>
            {data.bannerImg && (
                <img src={data.bannerImg} alt={data.title} className="w-full aspect-video object-cover" />
            )}
            <Container className="mt-14">
                {blog.contentfulMetadata?.tags && blog.contentfulMetadata.tags.length > 0 && (
                    <div className="flex items-center gap-4 my-10">
                        {blog.contentfulMetadata.tags.map((tag) => (
                            <span key={tag.id} className="text-sm text-secondary bg-surface-1 px-4 py-2 rounded">
                                {tag.name}
                            </span>
                        ))}
                    </div>
                )}
                <div className="editorial-prose prose max-w-none">
                    {documentToReactComponents(blog.description.json, sugandhaRichTextOptions)}
                </div>
            </Container>
            <Container className="mt-14 pb-24">
                <Album imageUrls={data.images} />
            </Container>
            {data.youtubeUrl.length > 0 ? (
                <Container className="mt-14 pb-24">
                    <div className="mb-6">
                        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8f8f] font-medium flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#b81919] inline-block" />
                            VIDEOS
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {data.youtubeUrl.map((url) => (
                            <iframe
                                key={url}
                                width="100%"
                                height="315"
                                src={url}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            ></iframe>
                        ))}
                    </div>
                </Container>
            ) : null}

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
                        const message = encodeURIComponent(`Hi Pyroz Team,\n\nI would like to report an issue with the collection "${data.title}" (URL: /rishab-bayan/collections/${blog.slug}).\n\nDetails of the issue:\n`);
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
                        OTHER COLLECTIONS
                    </h2>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                    {moreBlogs.map((blog, index) => (
                        <BlogCard
                            variant="card"
                            className={`hover:scale-105 transition-all ${index === 4 ? 'hidden lg:block' : ''}`}
                            blog={blog}
                            key={`${blog.authorSlug}-${blog.slug}`}
                            link={blog.link}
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
    const { blog } = await getPostAndMorePosts(params.slug, false);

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

    // Filter out the current collection from the list
    const filteredBlogs = normalizedBlogs.filter((item) => item.slug !== params.slug);

    // Merge datasets
    const combined = [...normalizedArticles, ...filteredBlogs];

    // Fisher-Yates shuffle
    for (let i = combined.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [combined[i], combined[j]] = [combined[j], combined[i]];
    }

    const selectRandomBlogs = combined.slice(0, 5);

    return {
        props: { blog: blog, moreBlogs: selectRandomBlogs },
    };
};
