import Container from '../../../components/container';
import Layout from '../../../components/layout';
import Head from 'next/head';
import { RISHAB_IMAGE_PUBLIC_URL } from '../../../lib/constants';
import { blog, getAllPosts } from '../../../lib/api';
import BlogCard from '../../../components/BlogCard';
import { BlogPost } from '../../../lib/types';
import RecentPhotographs from '../../../components/RecentPhotographs';
import Link from 'next/link';
import BreadCrumb from '../../../components/BreadCrumb';
import Sort from './_sort';
import Search from './_search';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

interface Props {
    blogs: BlogPost[];
    currentPage: number;
    limit: number;
    totalBlogs: number;
}

export default function Page({ blogs, currentPage, limit, totalBlogs }: Props) {
    const ogImage = blogs[0]?.thumbnail.url;
    const router = useRouter();

    useEffect(() => {
        if (typeof window !== 'undefined' && router.isReady) {
            sessionStorage.setItem('lastListingUrl', router.asPath);
        }
    }, [router.isReady, router.asPath]);

    const totalPages = Math.ceil(totalBlogs / limit) || 1;

    const getPageUrl = (pageNumber: number) => {
        const { pathname, query } = router;
        return {
            pathname,
            query: { ...query, page: pageNumber }
        };
    };

    return (
        <Layout description="Photo Collections by Rishab Bayan" ogImage={ogImage || RISHAB_IMAGE_PUBLIC_URL}>
            <Head>
                <title>Pyroz | Rishab Bayan Collections</title>
            </Head>
            <Container className="pb-32 relative overflow-clip">
                <BreadCrumb
                    links={[
                        { label: 'Home', href: '/' },
                        { label: 'Tabloid', href: '/Tabloid' },
                        { label: 'Rishab Bayan', href: '/rishab-bayan' },
                        { label: 'Collections', href: '/rishab-bayan/collections' },
                    ]}
                />
                <h1 className="text-3xl mb-10 mt-10 font-serif text-text-primary font-bold">COLLECTIONS</h1>
                <div className="flex flex-col-reverse gap-4 items-start xl:flex-row xl:items-center justify-between">
                    <Sort />
                    <Search />
                </div>
                <Link href={'/rishab-bayan/collections'}>
                    <button className="mt-3 text-[10px] uppercase font-bold tracking-wider border border-black/20 hover:border-black text-text-primary px-2.5 py-1 rounded shadow-sm hover:bg-black/5 transition-all duration-200">
                        CLEAR FILTER
                    </button>
                </Link>
                <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {blogs.map((blog) => (
                        <BlogCard
                            className="hover:scale-105 hover:shadow-sm transition-all hover:border-purple-600/30"
                            blog={blog}
                            key={blog.slug}
                            variant="card"
                        />
                    ))}
                </div>

                {/* Premium Pagination Bar */}
                {totalPages > 1 && (
                    <div className="mt-16 flex items-center justify-center gap-2 font-sans">
                        {/* Prev Button */}
                        {currentPage > 1 ? (
                            <Link href={getPageUrl(currentPage - 1)}>
                                <button className="flex items-center justify-center w-10 h-10 rounded-full border border-border-1 hover:border-purple-600/30 text-text-secondary hover:text-purple-700 bg-white shadow-sm transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-xl leading-none">chevron_left</span>
                                </button>
                            </Link>
                        ) : (
                            <button disabled className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50 shadow-sm">
                                <span className="material-symbols-outlined text-xl leading-none">chevron_left</span>
                            </button>
                        )}

                        {/* Page Numbers (max 5 visible pages) */}
                        {(() => {
                            let start = Math.max(1, currentPage - 2);
                            let end = Math.min(totalPages, start + 4);
                            if (end - start < 4) {
                                start = Math.max(1, end - 4);
                            }
                            const pages = [];
                            for (let i = start; i <= end; i++) {
                                pages.push(i);
                            }
                            return pages.map((p) => {
                                const isActive = p === currentPage;
                                return (
                                    <Link key={p} href={getPageUrl(p)}>
                                        <button className={`w-10 h-10 rounded-full text-xs font-bold tracking-wider transition-all shadow-sm cursor-pointer ${
                                            isActive 
                                                ? 'bg-text-primary text-white' 
                                                : 'border border-border-1 hover:border-purple-600/30 text-text-secondary hover:text-purple-700 bg-white'
                                        }`}>
                                            {p}
                                        </button>
                                    </Link>
                                );
                            });
                        })()}

                        {/* Next Button */}
                        {currentPage < totalPages ? (
                            <Link href={getPageUrl(currentPage + 1)}>
                                <button className="flex items-center justify-center w-10 h-10 rounded-full border border-border-1 hover:border-purple-600/30 text-text-secondary hover:text-purple-700 bg-white shadow-sm transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-xl leading-none">chevron_right</span>
                                </button>
                            </Link>
                        ) : (
                            <button disabled className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50 shadow-sm">
                                <span className="material-symbols-outlined text-xl leading-none">chevron_right</span>
                            </button>
                        )}
                    </div>
                )}
            </Container>
        </Layout>
    );
}

type Params = {
    query: Record<string, string>;
};

export const getServerSideProps = async ({ query }: Params) => {
    const currentPage = query.page ? parseInt(query.page) : 1;
    const limit = 6;
    
    const _blogs = await blog.getAllBlog({
        page: currentPage,
        limit: limit,
        query: query.q,
        sort: query.sort,
    }) || [];

    const total = await blog.getTotalBlog().catch(() => 0);

    return {
        props: { 
            blogs: _blogs,
            currentPage,
            limit,
            totalBlogs: total
        },
    };
};
