import Container from '../../../components/container';
import Layout from '../../../components/layout';
import Head from 'next/head';
import { article } from '../../../lib/api';
import { Article } from '../../../lib/types';
import Link from 'next/link';
import BreadCrumb from '../../../components/BreadCrumb';
import Sort from './_sort';
import Search from './_search';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { FaThumbtack, FaNewspaper, FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
import { formatDate } from '../../../lib/utils';

interface Props {
  articles: Article[];
  currentPage: number;
  limit: number;
  totalArticles: number;
}

// Scrapbook Polaroid Article Card
const PolaroidArticleCard = ({ 
  article, 
  rotateDeg = 'rotate-1' 
}: { 
  article: Article; 
  rotateDeg?: string; 
}) => {
  const imageUrl = article.thumbnail?.url || article.banner?.url || '/images/chintu-1.webp';
  const encodedImageUrl = encodeURI(imageUrl).replace(/'/g, "%27");
  const formattedDate = formatDate(article.date);

  return (
    <Link href={`/chintu-nick/articles/${article.slug}`} className="block h-full group">
      <motion.div 
        whileHover={{ scale: 1.02, rotate: 0, zIndex: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`bg-[#FAF7ED] p-3 sm:p-3.5 rounded-none shadow-xl border border-amber-900/15 relative cursor-pointer border-b-[5px] border-b-amber-900/10 transition-all duration-300 flex flex-col h-full ${rotateDeg}`}
      >
        {/* Washi Tape Strip at Top */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 tape-strip z-20 rotate-1 opacity-90" />
        
        {/* Red Pushpin Graphic */}
        <div className="absolute -top-2 right-3 z-20 text-red-600 drop-shadow-md">
          <FaThumbtack className="text-base transform rotate-45" />
        </div>

        {/* Paper Framed Cover Image (Square 1:1 Aspect Ratio) */}
        <div className="overflow-hidden bg-zinc-900 aspect-square relative border border-amber-900/20 shadow-inner rounded-none mb-3">
          <img
            src={encodedImageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = '/images/chintu-1.webp';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        </div>

        {/* Content Section */}
        <div className="flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-typewriter font-bold text-amber-800 mb-1.5">
              <FaCalendarAlt className="text-amber-700 text-[10px]" />
              <span>{formattedDate}</span>
              {article.location && (
                <>
                  <span className="text-amber-400">•</span>
                  <span>{article.location}</span>
                </>
              )}
            </div>

            <h3 className="font-typewriter font-bold text-base text-zinc-900 leading-snug group-hover:text-amber-800 transition-colors line-clamp-2">
              {article.title}
            </h3>

            {article.excerpt && (
              <p className="font-sans text-[11px] text-zinc-600 line-clamp-2 mt-1.5 leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </div>

          {/* Card Footer Link */}
          <div className="mt-3 pt-2 border-t border-amber-900/10 flex items-center justify-between font-handwriting text-amber-900 font-bold text-base">
            <span>Read Article</span>
            <FaArrowRight className="text-xs text-amber-800 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default function BlogsPage({ articles, currentPage, limit, totalArticles }: Props) {
  const router = useRouter();
  const ogImage = articles[0]?.thumbnail?.url || articles[0]?.banner?.url;
  
  useEffect(() => {
    if (typeof window !== 'undefined' && router.isReady) {
      sessionStorage.setItem('lastListingUrl', router.asPath);
    }
  }, [router.isReady, router.asPath]);
  
  const totalPages = Math.ceil(totalArticles / limit) || 1;

  const getPageUrl = (pageNumber: number) => {
    const { pathname, query } = router;
    return {
      pathname,
      query: { ...query, page: pageNumber }
    };
  };

  return (
    <Layout description="Articles by Chintu Nick" ogImage={ogImage}>
      <Head>
        <title>Pyroz | Chintu Nick Articles</title>
      </Head>
      <div className="scrapbook-paper-bg min-h-screen text-zinc-800 pb-28 pt-4 selection:bg-amber-200">
        <Container className="relative">
          <BreadCrumb
            links={[
              { label: 'Home', href: '/' },
              { label: 'Tabloid', href: '/Tabloid' },
              { label: 'Chintu Nick', href: '/chintu-nick' },
              { label: 'Articles', href: '/chintu-nick/articles' },
            ]}
          />

          {/* Torn Paper Header Scrapbook Banner */}
          <div className="mt-6 mb-10 bg-[#f9f4ec] border-2 border-dashed border-amber-900/20 rounded-3xl p-6 sm:p-10 md:p-12 shadow-md relative overflow-hidden text-center">
            {/* Decorative Stars */}
            <div className="absolute top-4 left-6 text-amber-700/30 text-2xl select-none hidden sm:block">
              ✦
            </div>
            <div className="absolute top-6 right-8 text-amber-700/40 font-handwriting text-3xl select-none hidden sm:block">
              ✦ Journal &amp; Articles ✦
            </div>

            <span className="font-handwriting text-2xl md:text-3xl text-amber-800 tracking-wider inline-block bg-amber-100/80 px-4 py-1 rounded-full border border-amber-300/60 shadow-sm mb-3">
              Editorial &amp; Written Works
            </span>
            
            <h1 className="font-marker text-4xl sm:text-6xl md:text-7xl tracking-tight text-zinc-900 drop-shadow-sm uppercase">
              ARTICLES
            </h1>
          </div>

          {/* Scrapbook Controls Bar: Search & Sort Pills */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-[#f9f4ec]/80 backdrop-blur-md p-3 sm:p-4 rounded-2xl border-2 border-dashed border-amber-900/20 shadow-md relative z-40">
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <Sort />
              <Link href={'/chintu-nick/articles'}>
                <button className="text-xs font-typewriter font-bold bg-[#FAF7ED] text-zinc-800 hover:bg-amber-100 border border-amber-900/20 px-3 py-2 rounded-xl transition-all duration-200 shadow-sm">
                  Clear Filter
                </button>
              </Link>
            </div>
            
            <div className="w-full md:w-auto">
              <Search />
            </div>
          </div>

          {/* Articles Grid */}
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {articles.map((article, idx) => (
                <PolaroidArticleCard
                  key={article.slug}
                  article={article}
                  rotateDeg={idx % 2 === 0 ? '-rotate-1' : 'rotate-1'}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#f9f4ec] rounded-2xl border-2 border-dashed border-amber-900/20 my-10">
              <FaNewspaper className="text-5xl text-amber-800/30 mx-auto mb-3" />
              <h3 className="text-xl font-marker font-bold text-zinc-900">No articles found</h3>
              <p className="font-typewriter text-sm text-zinc-600 mt-1">Try clearing your filters or search query.</p>
              <Link href="/chintu-nick/articles">
                <button className="mt-4 font-typewriter font-bold text-xs bg-amber-600 text-white px-4 py-2 rounded-xl hover:bg-amber-700 transition-colors shadow">
                  Clear Filters
                </button>
              </Link>
            </div>
          )}

          {/* Scrapbook Pagination Bar */}
          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-2 font-typewriter">
              {/* Prev Button */}
              {currentPage > 1 ? (
                <Link href={getPageUrl(currentPage - 1)}>
                  <button className="flex items-center justify-center w-10 h-10 rounded-xl border border-amber-900/20 hover:border-amber-800 text-zinc-700 hover:text-amber-900 bg-[#FAF7ED] transition-all shadow-sm">
                    <span className="material-symbols-outlined text-xl leading-none">chevron_left</span>
                  </button>
                </Link>
              ) : (
                <button disabled className="flex items-center justify-center w-10 h-10 rounded-xl border border-amber-900/10 text-zinc-400 cursor-not-allowed bg-[#FAF7ED]/50 opacity-60">
                  <span className="material-symbols-outlined text-xl leading-none">chevron_left</span>
                </button>
              )}

              {/* Page Numbers */}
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
                      <button className={`w-10 h-10 rounded-xl text-xs font-bold tracking-wider transition-all shadow-sm ${
                        isActive 
                          ? 'bg-amber-800 text-amber-50 border border-amber-900 shadow' 
                          : 'border border-amber-900/20 hover:border-amber-800 text-zinc-700 hover:text-amber-900 bg-[#FAF7ED]'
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
                  <button className="flex items-center justify-center w-10 h-10 rounded-xl border border-amber-900/20 hover:border-amber-800 text-zinc-700 hover:text-amber-900 bg-[#FAF7ED] transition-all shadow-sm">
                    <span className="material-symbols-outlined text-xl leading-none">chevron_right</span>
                  </button>
                </Link>
              ) : (
                <button disabled className="flex items-center justify-center w-10 h-10 rounded-xl border border-amber-900/10 text-zinc-400 cursor-not-allowed bg-[#FAF7ED]/50 opacity-60">
                  <span className="material-symbols-outlined text-xl leading-none">chevron_right</span>
                </button>
              )}
            </div>
          )}
        </Container>
      </div>
    </Layout>
  );
}

type Params = {
  query: Record<string, string>;
};

export const getServerSideProps = async ({ query }: Params) => {
  const currentPage = query.page ? parseInt(query.page) : 1;
  const limit = 6;
  const _articles = await article.getAllArticle({
    page: currentPage,
    limit: limit,
    query: query.q,
    sort: query.sort,
  }) || [];

  const total = await article.getTotalArticle().catch(() => 0);

  return {
    props: { 
      articles: _articles,
      currentPage,
      limit,
      totalArticles: total
    },
  };
};