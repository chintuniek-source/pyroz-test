import Container from '../../components/container';
import Layout from '../../components/layout';
import Head from 'next/head';
import { article, blog } from '../../lib/api';
import BlogCard from '../../components/BlogCard';
import Link from 'next/link';
import BreadCrumb from '../../components/BreadCrumb';
import Sort from './_sort';
import Search from './_search';
import { useState, useMemo, useEffect, useRef } from 'react';
import Slider from 'react-slick';
import { useRouter } from 'next/router';

import { RISHAB_IMAGE_PUBLIC_URL } from '../../lib/constants';

interface Props {
  posts: any[];
  heroPosts: any[];
}

export default function BlogsPage({ posts, heroPosts = [] }: Props) {
  const router = useRouter();
  const [selectedAuthor, setSelectedAuthor] = useState<'all' | 'chintu-nick' | 'rishab-bayan'>('all');
  const [heroIndex, setHeroIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (router.isReady && router.query.page) {
      const p = parseInt(router.query.page as string, 10);
      if (!isNaN(p) && p > 0) {
        setCurrentPage(p);
      }
    }
  }, [router.isReady, router.query.page]);

  useEffect(() => {
    if (typeof window !== 'undefined' && router.isReady) {
      sessionStorage.setItem('lastListingUrl', router.asPath);
    }
  }, [router.isReady, router.asPath]);

  const changePage = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, page: newPage },
      },
      undefined,
      { shallow: true }
    );
  };

  const ITEMS_PER_PAGE = 8;

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (selectedAuthor === 'all') return true;
      return post.authorSlug === selectedAuthor;
    });
  }, [posts, selectedAuthor]);

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setCurrentPage(1);
  }, [selectedAuthor]);

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  interface SlickArrowProps {
    className?: string;
    style?: React.CSSProperties;
    onClick?: () => void;
  }

  function PrevArrow({ className, style, onClick }: SlickArrowProps) {
    return (
      <button
        type="button"
        aria-label="Previous Featured Post"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 hover:scale-110 flex items-center justify-center text-white transition-all cursor-pointer border border-white/10"
        style={{ ...style, display: 'flex' }}
        onClick={onClick}
      >
        <span className="material-symbols-outlined text-2xl leading-none">chevron_left</span>
      </button>
    );
  }

  function NextArrow({ className, style, onClick }: SlickArrowProps) {
    return (
      <button
        type="button"
        aria-label="Next Featured Post"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 hover:scale-110 flex items-center justify-center text-white transition-all cursor-pointer border border-white/10"
        style={{ ...style, display: 'flex' }}
        onClick={onClick}
      >
        <span className="material-symbols-outlined text-2xl leading-none">chevron_right</span>
      </button>
    );
  }

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    beforeChange: (current: number, next: number) => {
      setHeroIndex(next);
    },
  };

  return (
    <Layout description="Explore combined blogs, articles, and photo collections from Chintu Nick and Rishab Bayan." ogImage={RISHAB_IMAGE_PUBLIC_URL}>
      <Head>
        <title>Pyroz | Tabloid</title>
      </Head>
      <Container className="pb-32 relative overflow-clip min-h-screen">
        <BreadCrumb
          links={[
            { label: 'Home', href: '/' },
            { label: 'Tabloid', href: '/Tabloid' },
          ]}
        />
        
        {/* Page Hero Banner */}
        {heroPosts.length > 0 ? (
          <div className="relative mt-10 mb-8 overflow-hidden rounded-2xl shadow-md">
            <Slider {...sliderSettings}>
              {heroPosts.map((post, idx) => (
                <div key={`${post.authorSlug}-${post.slug}`} className="outline-none">
                  <Link href={post.link}>
                    <div className="relative w-full h-[320px] md:h-[480px] cursor-pointer group overflow-hidden">
                      <img
                        src={post.banner?.url || post.thumbnail?.url || "/images/rishab.jpg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-all bg-gray-500"
                      />
                      {/* Rich Dark Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white z-10 pointer-events-none">
                        <span className="text-xs uppercase tracking-widest font-semibold text-brand-primary mb-2 drop-shadow-sm">LATEST UPLOAD</span>
                        <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight uppercase drop-shadow-md">
                          {post.title}
                        </h1>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </Slider>
            
            {/* Slider Slide Counter Indicator */}
            <div className="absolute top-6 right-6 z-20 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] tracking-widest font-bold text-white/90 border border-white/10 uppercase select-none">
              {heroIndex + 1} / {heroPosts.length}
            </div>
          </div>
        ) : (
          <div className="relative w-full h-[320px] md:h-[480px] rounded-2xl overflow-hidden mt-10 mb-8 shadow-md">
            <img
              src="/images/rishab.jpg"
              alt="Rishab Bayan Cover"
              className="w-full h-full object-cover bg-gray-500"
            />
            {/* Rich Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 text-white z-10 pointer-events-none">
              <span className="text-xs uppercase tracking-widest font-semibold text-brand-primary mb-2 drop-shadow-sm">Portfolio timeline</span>
              <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight drop-shadow-md">
                THE PYROZ FEED
              </h1>
            </div>
          </div>
        )}

        {/* Filter and Control Bar */}
        <div className="flex flex-col gap-6 border-y border-border-1 py-6 my-8 lg:flex-row lg:items-center lg:justify-end">


          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Sort />
            <Search />
          </div>
        </div>

        {/* Active Filters Summary / Clear Button */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-secondary font-medium">
            Showing {filteredPosts.length > 0 ? `${Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredPosts.length)}–${Math.min(currentPage * ITEMS_PER_PAGE, filteredPosts.length)} of ${filteredPosts.length}` : '0'} post{filteredPosts.length !== 1 ? 's' : ''}
          </p>
          <Link href={'/Tabloid'}>
            <button className="text-[10px] uppercase tracking-wider font-semibold border border-text-primary text-text-primary hover:border-amber-600 hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] hover:bg-amber-600 hover:text-white transition-all duration-500 ease-out px-2 py-1 rounded">
              Clear All Filters
            </button>
          </Link>
        </div>

        {filteredPosts.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
              {paginatedPosts.map((post) => (
                <BlogCard
                  link={post.link}
                  className="hover:scale-[1.02] hover:shadow-md transition-all duration-300 hover:border-brand-primary/40"
                  blog={post}
                  key={`${post.authorSlug}-${post.slug}`}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-16 border-t border-gray-150 pt-8">
                {/* Prev Button */}
                <button
                  onClick={() => {
                    const newPage = Math.max(currentPage - 1, 1);
                    changePage(newPage);
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                  disabled={currentPage === 1}
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white text-text-primary hover:bg-gray-50 hover:border-text-primary disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-300 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
                  aria-label="Previous Page"
                >
                  <span className="material-symbols-outlined text-xl leading-none">chevron_left</span>
                </button>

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
                  return pages.map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => {
                        changePage(pageNum);
                        window.scrollTo({ top: 350, behavior: 'smooth' });
                      }}
                      className={`w-10 h-10 rounded-full border text-sm font-semibold transition-all duration-300 shadow-sm ${
                        currentPage === pageNum
                          ? 'bg-text-primary border-text-primary text-white scale-105'
                          : 'bg-white border-gray-300 text-text-primary hover:bg-gray-50 hover:border-text-primary'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ));
                })()}

                {/* Next Button */}
                <button
                  onClick={() => {
                    const newPage = Math.min(currentPage + 1, totalPages);
                    changePage(newPage);
                    window.scrollTo({ top: 350, behavior: 'smooth' });
                  }}
                  disabled={currentPage === totalPages}
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white text-text-primary hover:bg-gray-50 hover:border-text-primary disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-300 disabled:cursor-not-allowed transition-all duration-300 shadow-sm"
                  aria-label="Next Page"
                >
                  <span className="material-symbols-outlined text-xl leading-none">chevron_right</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-20 py-16 flex flex-col items-center justify-center border border-dashed border-gray-300 rounded-xl bg-gray-50/50">
            <span className="material-symbols-outlined text-4xl text-gray-400 mb-2">
              search_off
            </span>
            <h3 className="text-lg font-bold font-serif text-text-primary">No Feed Items Found</h3>
            <p className="text-secondary text-sm mt-1 max-w-md text-center px-4">
              We couldn't find any articles or collections matching your search or filters. Try clearing filters or searching for something else.
            </p>
            <Link href={'/Tabloid'} className="mt-6">
              <button onClick={() => setSelectedAuthor('all')} className="text-sm font-semibold bg-text-primary text-white hover:bg-brand-primary px-6 py-2.5 rounded-lg transition-colors shadow-sm">
                RESET ALL FILTERS
              </button>
            </Link>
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
  const q = (query.q as string) || '';
  const sort = (query.sort as string) || 'date_DESC';

  console.log("getServerSideProps - starting fetch. q:", q, "sort:", sort);

  let articles: any[] = [];
  let blogs: any[] = [];

  try {
    const res = await article.getAllArticle({ page: 1, limit: 30, query: q, sort: sort });
    articles = res || [];
    console.log("getServerSideProps - articles fetched count:", articles.length);
  } catch (err) {
    console.error("getServerSideProps - error fetching articles:", err);
  }

  try {
    const res = await blog.getAllBlog({ page: 1, limit: 30, query: q, sort: sort });
    blogs = res || [];
    console.log("getServerSideProps - blogs fetched count:", blogs.length);
  } catch (err) {
    console.error("getServerSideProps - error fetching blogs:", err);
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

  // Merge datasets
  const combined = [...normalizedArticles, ...normalizedBlogs];
  console.log("getServerSideProps - merged combined count:", combined.length);

  // Sort in memory since merging separate queries breaks individual DB sorting
  if (sort === 'date_DESC') {
    combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } else if (sort === 'date_ASC') {
    combined.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } else if (sort === 'title_ASC') {
    combined.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  } else if (sort === 'title_DESC') {
    combined.sort((a, b) => (b.title || '').localeCompare(a.title || ''));
  }

  let heroPosts: any[] = [];
  if (!q && sort === 'date_DESC') {
    heroPosts = combined.slice(0, 5);
  } else {
    try {
      const [hArticlesRes, hBlogsRes] = await Promise.all([
        article.getAllArticle({ page: 1, limit: 5, query: '', sort: 'date_DESC' }),
        blog.getAllBlog({ page: 1, limit: 5, query: '', sort: 'date_DESC' }),
      ]);

      const hArticles = (hArticlesRes || []).map((item) => ({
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

      const hBlogs = (hBlogsRes || []).map((item) => ({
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

      const combinedHero = [...hArticles, ...hBlogs];
      combinedHero.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      heroPosts = combinedHero.slice(0, 5);
    } catch (err) {
      console.error("getServerSideProps - error fetching hero posts:", err);
      heroPosts = combined.slice(0, 5);
    }
  }

  return {
    props: { posts: combined, heroPosts },
  };
};
