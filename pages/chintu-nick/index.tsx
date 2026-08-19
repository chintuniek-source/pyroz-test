import Container from '../../components/container';
import Layout from '../../components/layout';
import Head from 'next/head';
import BreadCrumb from '../../components/BreadCrumb';
import { FaInstagram, FaPlay, FaTimes, FaEnvelope, FaChevronLeft, FaChevronRight, FaImages, FaThumbtack, FaStar, FaSmile, FaCalendarAlt, FaArrowRight, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { works, otherWorks, profileInfo } from "../../data/chintuNickData";
import Link from 'next/link';
import { article } from "../../lib/api";
import { Article } from "../../lib/types";
import BlogCard from "../../components/BlogCard";
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConnectedThread from '../../components/ConnectedThread';
import JournalBook from '../../components/JournalBook';

interface WorkItem {
    title: string;
    link: string;
    type: string;
    year?: number | string;
    thumbnail?: string;
    description?: string;
    images?: string[];
}

function getWorkThumbnail(item: WorkItem) {
    if (item.thumbnail) {
        return item.thumbnail
            .replace('/hqdefault.jpg', '/maxresdefault.jpg')
            .replace('/mqdefault.jpg', '/maxresdefault.jpg');
    }
    if (!item.link) return '/images/chintu-1.webp';
    
    // YouTube (High resolution maxresdefault.jpg)
    const ytMatch = item.link.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?\/\s]+)/);
    if (ytMatch) {
        return `https://img.youtube.com/vi/${ytMatch[1]}/maxresdefault.jpg`;
    }
    
    // Instagram (Medium size)
    const igMatch = item.link.match(/(?:instagram\.com\/(?:p|reel)\/)([^&?\/\s]+)/);
    if (igMatch) {
        return `https://www.instagram.com/p/${igMatch[1]}/media/?size=l`;
    }
    
    return '/images/chintu-1.webp';
}

function getYoutubeId(link: string): string | null {
    if (!link) return null;
    const ytMatch = link.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?\/\s]+)/);
    return ytMatch ? ytMatch[1] : null;
}

// Scrapbook Polaroid Work Card
const PolaroidWorkCard = ({ 
    item, 
    onSelect, 
    rotateDeg = 'rotate-1',
    numberBadge,
    aspectRatio = 'aspect-[3/4]'
}: { 
    item: WorkItem; 
    onSelect?: (item: WorkItem) => void; 
    rotateDeg?: string;
    numberBadge?: string;
    aspectRatio?: string;
}) => {
    const thumbnail = getWorkThumbnail(item);
    const encodedThumbnail = encodeURI(thumbnail).replace(/'/g, "%27");
    const youtubeId = getYoutubeId(item.link);
    
    return (
        <motion.div 
            data-thread-card="true"
            whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`bg-white p-2.5 sm:p-3 rounded-sm shadow-xl border border-zinc-200/80 transition-all duration-300 relative group cursor-pointer ${rotateDeg}`}
            onClick={() => onSelect && onSelect(item)}
        >
            {/* Washi Tape Strip on Top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 tape-strip z-10 rotate-1 opacity-90" />
            
            {/* Pushpin Graphic */}
            <div data-thread-pin="true" className="absolute -top-2 right-3 z-10 text-red-600 drop-shadow-md">
                <FaThumbtack className="text-base transform rotate-45" />
            </div>

            {/* Photo Container */}
            <div className={`overflow-hidden bg-zinc-900 ${aspectRatio} relative border border-zinc-300/60 shadow-inner group`}>
                <img
                    src={encodedThumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src.includes('/maxresdefault.jpg')) {
                            target.src = target.src.replace('/maxresdefault.jpg', '/hqdefault.jpg');
                        } else if (target.src.includes('/hqdefault.jpg')) {
                            target.src = target.src.replace('/hqdefault.jpg', '/mqdefault.jpg');
                        } else {
                            target.src = '/images/chintu-1.webp';
                        }
                    }}
                />
                
                {/* Number Badge */}
                {numberBadge && (
                    <div className="absolute top-2 left-2 bg-amber-500 text-zinc-950 font-typewriter text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                        {numberBadge}
                    </div>
                )}

                {/* Play icon overlay */}
                {youtubeId && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                        <div className="w-9 h-9 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg border-2 border-white/80 group-hover:scale-110 transition-transform">
                            <FaPlay className="text-xs ml-0.5" />
                        </div>
                    </div>
                )}

                {item.images && item.images.length > 1 && (
                    <div className="absolute top-2 right-2 bg-black/75 text-white px-1.5 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1 border border-white/20">
                        <FaImages className="text-amber-400" />
                        <span>{item.images.length}</span>
                    </div>
                )}
            </div>

            {/* Polaroid Bottom Caption Area */}
            <div className="pt-2.5 pb-0.5 text-center">
                <span className="inline-block text-[9px] uppercase font-typewriter font-bold tracking-wider text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded border border-amber-300/50 mb-1">
                    {item.type || 'WORK'}
                </span>
                <h4 className="font-typewriter font-bold text-xs sm:text-sm text-zinc-900 leading-tight group-hover:text-amber-700 transition-colors line-clamp-1">
                    {item.title}
                </h4>
                {item.year && (
                    <p className="font-handwriting text-base text-zinc-600 mt-0.5">
                        {item.year}
                    </p>
                )}
            </div>
        </motion.div>
    );
};

const formatDate = (dateString?: string) => {
  if (!dateString) return 'Undated';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

// Scrapbook Polaroid Article Card
// Horizontal Scrapbook Article Card (preserves horizontal list alignment & spacing)
const HorizontalScrapbookArticleCard = ({ 
  articleItem, 
  rotateDeg = 'rotate-1' 
}: { 
  articleItem: Article; 
  rotateDeg?: string; 
}) => {
  const imageUrl = articleItem.thumbnail?.url || articleItem.banner?.url || '/images/chintu-1.webp';
  const encodedImageUrl = encodeURI(imageUrl).replace(/'/g, "%27");
  const formattedDate = formatDate(articleItem.date);

  return (
    <Link href={`/chintu-nick/articles/${articleItem.slug}`} className="block h-full group">
      <motion.div 
        whileHover={{ scale: 1.02, rotate: 0, zIndex: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`bg-[#FAF7ED] p-3 sm:p-4 rounded-none shadow-xl border border-amber-900/15 relative cursor-pointer border-b-[5px] border-b-amber-900/10 transition-all duration-300 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch h-full ${rotateDeg}`}
      >
        {/* Washi Tape Strip */}
        <div className="absolute -top-3 left-4 w-16 h-4 tape-strip z-20 -rotate-2 opacity-90" />
        
        {/* Red Pushpin Graphic */}
        <div className="absolute -top-2 right-3 z-20 text-red-600 drop-shadow-md">
          <FaThumbtack className="text-base transform rotate-45" />
        </div>

        {/* Left Side: Paper Framed Image (1:1 Aspect Ratio) */}
        <div className="w-full sm:w-36 md:w-40 aspect-square flex-shrink-0 bg-zinc-900 relative border border-amber-900/20 shadow-inner rounded-none overflow-hidden">
          <img
            src={encodedImageUrl}
            alt={articleItem.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = '/images/chintu-1.webp';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
        </div>

        {/* Right Side: Content Details */}
        <div className="flex flex-col flex-1 justify-between py-0.5">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-typewriter font-bold text-amber-800 mb-1">
              <FaCalendarAlt className="text-amber-700 text-[10px]" />
              <span>{formattedDate}</span>
              {articleItem.location && (
                <>
                  <span className="text-amber-400">•</span>
                  <span>{articleItem.location}</span>
                </>
              )}
            </div>

            <h3 className="font-typewriter font-bold text-sm sm:text-base text-zinc-900 leading-snug group-hover:text-amber-800 transition-colors line-clamp-2">
              {articleItem.title}
            </h3>

            {articleItem.excerpt && (
              <p className="font-sans text-[11px] text-zinc-600 line-clamp-2 mt-1 leading-relaxed">
                {articleItem.excerpt}
              </p>
            )}
          </div>

          {/* Card Footer Link */}
          <div className="mt-2 pt-2 border-t border-amber-900/10 flex items-center justify-between font-handwriting text-amber-900 font-bold text-base">
            <span>Read Article</span>
            <FaArrowRight className="text-xs text-amber-800 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default function ChintuNickPage({ articles }: { articles: Article[] }) {
    const displayArticles = (articles || []).slice(0, 6);
    const [selectedVideo, setSelectedVideo] = useState<WorkItem | null>(null);
    const [selectedGalleryWork, setSelectedGalleryWork] = useState<WorkItem | null>(null);
    const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

    const otherWorksRef = useRef<HTMLDivElement>(null);

    // Latest items for Table of Contents cards
    const latestArticle = articles && articles.length > 0 ? articles[0] : null;
    const latestArticleCover = latestArticle?.thumbnail?.url || latestArticle?.banner?.url || '/images/chintu-1.webp';
    const latestArticleTitle = latestArticle?.title || 'Latest Journal & Updates';
    const latestArticleLink = latestArticle?.slug ? `/chintu-nick/articles/${latestArticle.slug}` : '#journal-section';

    const latestVideo = works && works.length > 0 ? works[0] : null;
    const latestVideoThumb = latestVideo ? getWorkThumbnail(latestVideo) : '/images/PREM_XL_Poster.webp';
    const latestVideoTitle = latestVideo?.title || 'PREM XL Title Announcement';

    const latestCatalog = otherWorks && otherWorks.length > 0 ? otherWorks[0] : null;
    const latestCatalogThumb = latestCatalog?.thumbnail || '/images/Million_Ways_-_Cover.webp';
    const latestCatalogTitle = latestCatalog?.title || "Men's CSK vs RR";

    const handleWorkSelect = (item: WorkItem) => {
        const youtubeId = getYoutubeId(item.link);
        if (youtubeId) {
            setSelectedVideo(item);
        } else {
            setSelectedGalleryWork(item);
            setActiveGalleryIdx(0);
        }
    };

    return (
        <Layout description="Filmmaker, Director, Editor - Scrapbook Portfolio">
            <Head>
                <title>Pyroz | Chintu Nick - Artist Portfolio</title>
            </Head>
            
            <div className="scrapbook-paper-bg min-h-screen text-zinc-800 pb-28 pt-4 selection:bg-amber-200">
                <Container className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
                    <BreadCrumb
                        links={[
                            { label: 'Home', href: '/' },
                            { label: 'Chintu Nick', href: '/chintu-nick' },
                        ]}
                    />
                    
                    {/* Top Artist Header Banner */}
                    <div className="relative mt-8 mb-16 text-center">
                        {/* Background Torn Paper Header Scrap */}
                        <div className="bg-[#f9f4ec] border-2 border-dashed border-amber-900/20 rounded-3xl p-8 md:p-12 shadow-md relative overflow-hidden">
                            {/* Decorative Star Doodles */}
                            <div className="absolute top-4 left-6 text-amber-500/60 transform -rotate-12">
                                <FaStar className="text-3xl" />
                            </div>
                            <div className="absolute bottom-4 right-8 text-amber-600/50 transform rotate-12">
                                <FaStar className="text-2xl" />
                            </div>
                            <div className="absolute top-6 right-16 text-amber-700/40 font-handwriting text-3xl select-none hidden sm:block">
                                ✦ Artist Folio ✦
                            </div>

                            <span className="font-handwriting text-2xl md:text-3xl text-amber-800 tracking-wider inline-block bg-amber-100/80 px-4 py-1 rounded-full border border-amber-300/60 shadow-sm mb-3">
                                Filmmaker
                            </span>
                            
                            <h1 className="font-marker text-5xl sm:text-7xl md:text-8xl tracking-tight text-zinc-900 drop-shadow-sm uppercase">
                                Portfolio
                            </h1>
                            
                            <p className="font-typewriter text-sm sm:text-base text-zinc-700 max-w-xl mx-auto mt-3 font-bold uppercase tracking-widest">
                                Jyoti Ranjan Das <span className="opacity-60">(chintu Nick)</span>
                            </p>
                        </div>
                    </div>

                    {/* About Me Section - Math Graph Paper & Postage Stamp Overlay */}
                    <motion.div 
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="relative mb-28"
                    >
                        {/* Background Vintage Rubber Postmark Seal */}
                        <div className="absolute -top-10 -left-6 opacity-35 pointer-events-none select-none text-red-900 font-typewriter">
                            <div className="w-28 h-28 rounded-full border-2 border-dashed border-red-800/80 p-1 flex items-center justify-center transform -rotate-12">
                                <div className="w-full h-full rounded-full border-2 border-red-800/70 flex flex-col items-center justify-center p-2 text-center">
                                    <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-red-900 leading-none mb-0.5">PYROZ ARCHIVE</span>
                                    <div className="w-12 h-[1px] bg-red-800/60 my-0.5" />
                                    <span className="text-[10px] font-extrabold tracking-wider uppercase text-red-950 leading-tight">DIRECTOR'S<br />CUT</span>
                                    <div className="w-12 h-[1px] bg-red-800/60 my-0.5" />
                                    <span className="text-[7px] font-bold tracking-widest text-red-900/80">★ OFFICIAL ★</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -top-8 right-4 opacity-25 pointer-events-none select-none text-blue-900 hidden md:block">
                            <svg width="120" height="90" viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M10 30 L40 10 L80 10 L50 30 Z M10 30 L10 70 L50 70 L50 30 Z M50 30 L80 10 L80 50 L50 70 Z" />
                                <path d="M40 10 L40 50 L10 70 M40 50 L80 50" strokeDasharray="3 3" />
                            </svg>
                        </div>

                        {/* Main Graph Paper Card Container */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
                            {/* Blue Grid Graph Paper Sheet */}
                            <div className="order-2 lg:order-1 lg:col-span-8 relative">
                                <div className="graph-paper-bg border border-blue-200/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl relative transform -rotate-1 border-b-8 border-b-zinc-200">
                                    {/* Binder Punch Holes along left edge */}
                                    <div className="absolute top-0 bottom-0 left-2 sm:left-3 flex flex-col justify-between py-6 pointer-events-none">
                                        {[...Array(7)].map((_, i) => (
                                            <div key={i} className="w-3.5 h-3.5 rounded-full bg-zinc-800/20 shadow-inner border border-zinc-400/40" />
                                        ))}
                                    </div>

                                    {/* Red Margin Vertical Line */}
                                    <div className="pl-6 sm:pl-10 border-l-2 border-red-400/70">
                                        {/* Green Washi Tape "About me" Label */}
                                        <div className="mb-4 inline-block">
                                            <div className="green-tape-strip text-emerald-950 font-handwriting text-3xl sm:text-4xl font-bold px-6 py-1 rounded shadow-sm transform -rotate-3 border border-emerald-400/80">
                                                About me
                                            </div>
                                        </div>

                                        {/* Handwritten Bio in Reddish / Burnt Sienna Ink */}
                                        <p className="font-handwriting text-2xl sm:text-3xl text-red-700/90 leading-relaxed font-bold tracking-wide mb-6">
                                            Hello! I'm Jyoti Ranjan Das, a filmmaker, and I enjoy expressing emotions through cinema and music videos.
                                        </p>

                                        {/* Divider into Skills & Contacts */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-blue-200/80">
                                            {/* Languages */}
                                            <div>
                                                <h4 className="font-handwriting text-2xl font-bold text-zinc-900 mb-2">
                                                    Languages
                                                </h4>
                                                <ul className="font-handwriting text-xl text-zinc-800 space-y-1.5">
                                                    {profileInfo?.languages ? (
                                                        profileInfo.languages.map((lang) => (
                                                            <li key={lang}>&bull; {lang}</li>
                                                        ))
                                                    ) : (
                                                        <>
                                                            <li>&bull; English</li>
                                                            <li>&bull; Hindi</li>
                                                            <li>&bull; Assamese</li>
                                                            <li>&bull; Bodo</li>
                                                        </>
                                                    )}
                                                </ul>
                                            </div>

                                            {/* Technical Skills & Contacts */}
                                            <div className="sm:border-l sm:border-blue-200/80 sm:pl-6">
                                                <h4 className="font-handwriting text-2xl font-bold text-zinc-900 mb-2">
                                                    Technical skills
                                                </h4>
                                                
                                                {/* Software Badges */}
                                                <div className="flex flex-wrap items-center gap-2 mb-5">
                                                    <span className="px-2.5 py-1 bg-blue-900 text-blue-200 font-typewriter text-xs font-bold rounded shadow-sm" title="Adobe Photoshop">Ps</span>
                                                    <span className="px-2.5 py-1 bg-amber-950 text-amber-300 font-typewriter text-xs font-bold rounded shadow-sm" title="Adobe Illustrator">Ai</span>
                                                    <span className="px-2.5 py-1 bg-purple-950 text-purple-200 font-typewriter text-xs font-bold rounded shadow-sm" title="Adobe Premiere Pro">Pr</span>
                                                    <span className="p-0.5 bg-[#121915] rounded shadow-sm border border-emerald-600/40 flex items-center justify-center" title="Final Draft 13">
                                                        <img 
                                                            src="/images/final-draft-13.webp" 
                                                            alt="Final Draft 13 Logo" 
                                                            className="w-[22px] h-[22px] rounded-full object-cover shadow-xs" 
                                                        />
                                                    </span>
                                                </div>

                                                <h4 className="font-handwriting text-xl font-bold text-zinc-900 mb-1">
                                                    Contacts
                                                </h4>
                                                <div className="font-handwriting text-xl text-zinc-800 space-y-1">
                                                    <a href="mailto:chintu.niek@gmail.com" className="flex items-center gap-2 hover:text-red-700 transition-colors">
                                                        <FaEnvelope className="text-blue-600 text-base" />
                                                        <span>chintu.niek@gmail.com</span>
                                                    </a>
                                                    <a href="https://www.instagram.com/chintu_nick/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-red-700 transition-colors">
                                                        <FaInstagram className="text-pink-600 text-base" />
                                                        <span>@chintu_nick</span>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Pinned Postage Stamp Photo (Overlapping Right Side) */}
                            <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center lg:justify-start relative lg:-ml-8 lg:mt-12 z-20">
                                <div className="relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                    {/* Red Pushpin */}
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 text-red-600 drop-shadow-lg">
                                        <FaThumbtack className="text-3xl transform rotate-12" />
                                    </div>

                                    <div className="postage-stamp-scallop w-64 sm:w-72 aspect-[3/4] relative bg-white">
                                        <div className="w-full h-full overflow-hidden rounded-sm border border-zinc-200 relative">
                                            <img
                                                src="/images/chintu-1.webp"
                                                alt="Chintu Nick"
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-red-900/30 via-transparent to-transparent" />
                                        </div>

                                        {/* Vintage Postage / Director Archive Badge */}
                                        <div className="absolute bottom-3 right-3 bg-zinc-950/90 text-amber-300 font-typewriter text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-lg transform -rotate-6 border border-amber-400/40 select-none flex items-center gap-1.5 backdrop-blur-sm">
                                            <span className="text-amber-400 text-[8px]">★</span>
                                            <span>DIRECTOR &bull; PYROZ</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>


                    {/* Table of Content - Green Cutting Mat Pinboard */}
                    <div className="mb-28">
                        <div className="text-center mb-6">
                            <span className="font-handwriting text-2xl font-bold text-amber-800 block mb-0.5">Overview</span>
                            <h2 className="font-marker text-4xl sm:text-5xl text-zinc-900 tracking-tight uppercase">
                                TABLE OF CONTENT
                            </h2>
                        </div>

                        <div className="max-w-5xl mx-auto cutting-mat-bg rounded-none p-6 sm:p-8 md:p-10 border-[6px] border-[#251810] shadow-2xl relative">
                            {/* Yellow Star Sticker (Top Left) */}
                            <div className="absolute top-4 left-5 text-yellow-400 text-3xl transform -rotate-12 drop-shadow z-30 select-none">
                                <FaStar />
                            </div>

                            {/* Yellow Smiley Sticker (Bottom Right) */}
                            <div className="absolute bottom-4 right-5 text-yellow-400 text-3xl transform rotate-12 drop-shadow z-30 select-none">
                                <FaSmile />
                            </div>

                            {/* SVG Red Thread / Dashed String overlay connecting pushpins */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 hidden md:block">
                                <line x1="18%" y1="26%" x2="50%" y2="26%" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 4" />
                                <line x1="50%" y1="26%" x2="82%" y2="26%" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 4" />
                            </svg>

                            {/* Pinned Paper-Style Cards Row for Table of Content */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-20">
                                {/* TOC Item 1: Latest Uploaded Issue / Articles */}
                                <a href={latestArticleLink} className="block group">
                                    <motion.div 
                                        whileHover={{ y: -6, scale: 1.03, rotate: 0 }}
                                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                        className="bg-[#FAF7ED] p-4 sm:p-5 rounded-none shadow-2xl relative cursor-pointer border border-amber-900/15 transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 border-b-[6px] border-b-amber-900/10"
                                    >
                                        {/* Washi Tape Strip at Top Left */}
                                        <div className="absolute -top-3.5 left-4 w-16 h-4 tape-strip z-20 -rotate-3 opacity-90" />
                                        
                                        {/* Red Pushpin with Shadow */}
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center drop-shadow-md">
                                            <div className="w-5 h-5 rounded-full bg-red-600 border-2 border-red-300 flex items-center justify-center shadow-lg">
                                                <div className="w-2 h-2 rounded-full bg-white/80" />
                                            </div>
                                            <div className="w-0.5 h-3 bg-zinc-700/80 -mt-0.5 shadow" />
                                        </div>

                                        {/* Paper Corner Vintage Stamp / Badge */}
                                        <div className="absolute top-2 right-2 z-20 bg-red-700 text-white font-typewriter text-[9px] font-bold uppercase px-2 py-0.5 rounded-none shadow transform rotate-6 border border-red-400/60 tracking-wider">
                                            {latestArticle ? "LATEST ISSUE" : "ISSUE #1"}
                                        </div>

                                        {/* Paper Framed Photo Container (1:1 Aspect Ratio) */}
                                        <div className="aspect-square bg-zinc-900 overflow-hidden rounded-none mb-3.5 relative border border-amber-900/20 shadow-inner group">
                                            <img 
                                                src={encodeURI(latestArticleCover).replace(/'/g, "%27")} 
                                                alt={latestArticleTitle} 
                                                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" 
                                                onError={(e) => {
                                                    e.currentTarget.src = '/images/chintu-1.webp';
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                                            <div className="absolute bottom-2 left-2 right-2 text-white">
                                                <span className="text-[10px] font-typewriter uppercase tracking-widest text-amber-300 block font-bold">
                                                    {latestArticle ? "Read Latest Upload" : "Journal & Updates"}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-center pt-1 pb-1">
                                            <div className="flex items-center justify-center gap-1.5 mb-1">
                                                <span className="font-marker text-amber-900 text-base sm:text-lg uppercase tracking-wide">
                                                    1. ARTICLES
                                                </span>
                                            </div>
                                            <h4 className="font-typewriter text-zinc-900 text-sm font-bold line-clamp-1 group-hover:text-amber-800 transition-colors">
                                                {latestArticleTitle}
                                            </h4>
                                            <p className="font-handwriting text-amber-800 text-base font-bold mt-0.5 flex items-center justify-center gap-1">
                                                <span>Explore Journal</span>
                                                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                                            </p>
                                        </div>
                                    </motion.div>
                                </a>

                                {/* TOC Item 2: Latest Video / Featured Films */}
                                <a href="#videos-section" className="block group">
                                    <motion.div 
                                        whileHover={{ y: -6, scale: 1.03, rotate: 0 }}
                                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                        className="bg-[#FAF7ED] p-4 sm:p-5 rounded-none shadow-2xl relative cursor-pointer border border-amber-900/15 transform rotate-1 group-hover:rotate-0 transition-transform duration-300 border-b-[6px] border-b-amber-900/10"
                                    >
                                        {/* Washi Tape Strip at Top Right */}
                                        <div className="absolute -top-3.5 right-4 w-16 h-4 tape-strip z-20 rotate-3 opacity-90" />
                                        
                                        {/* Red Pushpin with Shadow */}
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center drop-shadow-md">
                                            <div className="w-5 h-5 rounded-full bg-red-600 border-2 border-red-300 flex items-center justify-center shadow-lg">
                                                <div className="w-2 h-2 rounded-full bg-white/80" />
                                            </div>
                                            <div className="w-0.5 h-3 bg-zinc-700/80 -mt-0.5 shadow" />
                                        </div>

                                        {/* Paper Corner Vintage Stamp / Badge */}
                                        <div className="absolute top-2 right-2 z-20 bg-amber-700 text-white font-typewriter text-[9px] font-bold uppercase px-2 py-0.5 rounded-none shadow transform -rotate-3 border border-amber-400/60 tracking-wider">
                                            FEATURED FILM
                                        </div>

                                        {/* Paper Framed Photo Container */}
                                        <div className="aspect-video bg-zinc-900 overflow-hidden rounded-none mb-3.5 relative border border-amber-900/20 shadow-inner group">
                                            <img 
                                                src={encodeURI(latestVideoThumb).replace(/'/g, "%27")} 
                                                alt={latestVideoTitle} 
                                                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" 
                                                onError={(e) => {
                                                    e.currentTarget.src = '/images/PREM_XL_Poster.webp';
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                                                <div className="w-10 h-10 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg border-2 border-white/80 group-hover:scale-110 transition-transform">
                                                    <FaPlay className="text-xs ml-0.5" />
                                                </div>
                                            </div>
                                            <div className="absolute bottom-2 left-2 right-2 text-white">
                                                <span className="text-[10px] font-typewriter uppercase tracking-widest text-amber-300 block font-bold">
                                                    Featured Release
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-center pt-1 pb-1">
                                            <div className="flex items-center justify-center gap-1.5 mb-1">
                                                <span className="font-marker text-amber-900 text-base sm:text-lg uppercase tracking-wide">
                                                    2. VIDEOS
                                                </span>
                                            </div>
                                            <h4 className="font-typewriter text-zinc-900 text-sm font-bold line-clamp-1 group-hover:text-amber-800 transition-colors">
                                                {latestVideoTitle}
                                            </h4>
                                            <p className="font-handwriting text-amber-800 text-base font-bold mt-0.5 flex items-center justify-center gap-1">
                                                <span>Watch Videos</span>
                                                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                                            </p>
                                        </div>
                                    </motion.div>
                                </a>

                                {/* TOC Item 3: Latest Catalog / Other Works */}
                                <a href="#other-works-section" className="block group">
                                    <motion.div 
                                        whileHover={{ y: -6, scale: 1.03, rotate: 0 }}
                                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                        className="bg-[#FAF7ED] p-4 sm:p-5 rounded-none shadow-2xl relative cursor-pointer border border-amber-900/15 transform -rotate-1 group-hover:rotate-0 transition-transform duration-300 border-b-[6px] border-b-amber-900/10"
                                    >
                                        {/* Washi Tape Strip at Top Left */}
                                        <div className="absolute -top-3.5 left-4 w-16 h-4 tape-strip z-20 -rotate-2 opacity-90" />
                                        
                                        {/* Red Pushpin with Shadow */}
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center drop-shadow-md">
                                            <div className="w-5 h-5 rounded-full bg-red-600 border-2 border-red-300 flex items-center justify-center shadow-lg">
                                                <div className="w-2 h-2 rounded-full bg-white/80" />
                                            </div>
                                            <div className="w-0.5 h-3 bg-zinc-700/80 -mt-0.5 shadow" />
                                        </div>

                                        {/* Paper Corner Vintage Stamp / Badge */}
                                        <div className="absolute top-2 right-2 z-20 bg-emerald-800 text-white font-typewriter text-[9px] font-bold uppercase px-2 py-0.5 rounded-none shadow transform rotate-3 border border-emerald-400/60 tracking-wider">
                                            LATEST CATALOG
                                        </div>

                                        {/* Paper Framed Photo Container */}
                                        <div className="aspect-[4/3] bg-zinc-900 overflow-hidden rounded-none mb-3.5 relative border border-amber-900/20 shadow-inner group">
                                            <img 
                                                src={encodeURI(latestCatalogThumb).replace(/'/g, "%27")} 
                                                alt={latestCatalogTitle} 
                                                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" 
                                                onError={(e) => {
                                                    e.currentTarget.src = '/images/Million_Ways_-_Cover.webp';
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                                            <div className="absolute bottom-2 left-2 right-2 text-white">
                                                <span className="text-[10px] font-typewriter uppercase tracking-widest text-amber-300 block font-bold">
                                                    Gallery &amp; Posters
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-center pt-1 pb-1">
                                            <div className="flex items-center justify-center gap-1.5 mb-1">
                                                <span className="font-marker text-amber-900 text-base sm:text-lg uppercase tracking-wide">
                                                    3. CATALOG
                                                </span>
                                            </div>
                                            <h4 className="font-typewriter text-zinc-900 text-sm font-bold line-clamp-1 group-hover:text-amber-800 transition-colors">
                                                {latestCatalogTitle}
                                            </h4>
                                            <p className="font-handwriting text-amber-800 text-base font-bold mt-0.5 flex items-center justify-center gap-1">
                                                <span>View Other Works</span>
                                                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                                            </p>
                                        </div>
                                    </motion.div>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Section 1: Concept / Articles */}
                    <section id="journal-section" className="mb-28 scroll-mt-10">
                        {/* Stamped Section Header with Gold Seal Badge */}
                        <div className="flex items-center gap-4 mb-10 pb-4 border-b-2 border-dashed border-amber-900/20">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 font-typewriter font-extrabold text-xl flex items-center justify-center shadow-lg border-2 border-amber-200 flex-shrink-0 transform -rotate-6">
                                1.
                            </div>
                            <div>
                                <span className="font-handwriting text-2xl text-amber-800">Journal &amp; Writings</span>
                                <h2 className="font-marker text-4xl sm:text-5xl text-zinc-900">
                                    Articles
                                </h2>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                            {displayArticles.map((articleItem, idx) => (
                                <HorizontalScrapbookArticleCard
                                    key={articleItem.slug}
                                    articleItem={articleItem}
                                    rotateDeg={idx % 2 === 0 ? '-rotate-1' : 'rotate-1'}
                                />
                            ))}
                        </div>

                        <div className="flex justify-center">
                            <Link 
                                href="/chintu-nick/articles" 
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 font-typewriter text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                            >
                                <span>Browse All Articles</span>
                                <span>&rarr;</span>
                            </Link>
                        </div>
                    </section>

                    {/* Section 2: Featured Videos */}
                    <section id="videos-section" className="mb-28 scroll-mt-10">
                        {/* Stamped Section Header with Gold Seal Badge */}
                        <div className="flex items-center gap-4 mb-10 pb-4 border-b-2 border-dashed border-amber-900/20">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 font-typewriter font-extrabold text-xl flex items-center justify-center shadow-lg border-2 border-amber-200 flex-shrink-0 transform rotate-6">
                                2.
                            </div>
                            <div>
                                <span className="font-handwriting text-2xl text-amber-800">Featured Films &amp; Direction</span>
                                <h2 className="font-marker text-4xl sm:text-5xl text-zinc-900">
                                    Videos
                                </h2>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                            {works.slice(0, 4).map((item, idx) => (
                                <PolaroidWorkCard 
                                    key={idx} 
                                    item={item} 
                                    onSelect={handleWorkSelect} 
                                    rotateDeg={idx % 2 === 0 ? '-rotate-2' : 'rotate-2'}
                                    numberBadge={`#0${idx + 1}`}
                                    aspectRatio="aspect-video"
                                />
                            ))}
                        </div>

                        <div className="flex justify-center">
                            <Link 
                                href="/chintu-nick/works" 
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 font-typewriter text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                            >
                                <span>View Video Gallery</span>
                                <span>&rarr;</span>
                            </Link>
                        </div>
                    </section>

                    {/* Section 3: Other Works */}
                    <section id="other-works-section" className="mb-20 scroll-mt-10">
                        {/* Stamped Section Header with Gold Seal Badge */}
                        <div className="flex items-center gap-4 mb-10 pb-4 border-b-2 border-dashed border-amber-900/20">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 font-typewriter font-extrabold text-xl flex items-center justify-center shadow-lg border-2 border-amber-200 flex-shrink-0 transform -rotate-3">
                                3.
                            </div>
                            <div>
                                <span className="font-handwriting text-2xl text-amber-800">Additional Portfolio</span>
                                <h2 className="font-marker text-4xl sm:text-5xl text-zinc-900">
                                    Other Works
                                </h2>
                            </div>
                        </div>

                        <div ref={otherWorksRef} className="relative mb-10 min-h-[300px]">
                            <ConnectedThread containerRef={otherWorksRef} />
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 relative z-20">
                                {otherWorks.slice(0, 4).map((item, idx) => (
                                    <PolaroidWorkCard 
                                        key={idx} 
                                        item={item} 
                                        onSelect={handleWorkSelect} 
                                        rotateDeg={idx % 2 === 0 ? 'rotate-1' : '-rotate-2'}
                                        numberBadge={`WORK ${idx + 1}`}
                                        aspectRatio="aspect-[3/4]"
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <Link 
                                href="/chintu-nick/other-works" 
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-amber-800 text-amber-50 hover:bg-amber-900 font-typewriter text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                            >
                                <span>Explore Full Catalog</span>
                                <span>&rarr;</span>
                            </Link>
                        </div>
                    </section>

                    {/* Section 4: From My Journals (Interactive 3D Travel Flipbook) */}
                    <JournalBook />
                </Container>
            </div>

            {/* Video Modal Player */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
                        onClick={() => setSelectedVideo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-4xl bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedVideo(null)}
                                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-amber-600 transition-colors"
                            >
                                <FaTimes />
                            </button>

                            {/* Video Embed */}
                            <div className="relative aspect-video w-full bg-black">
                                {getYoutubeId(selectedVideo.link) ? (
                                    <iframe
                                        className="w-full h-full absolute inset-0"
                                        src={`https://www.youtube.com/embed/${getYoutubeId(selectedVideo.link)}?autoplay=1&rel=0`}
                                        title={selectedVideo.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    />
                                ) : null}
                            </div>

                            {/* Video Details */}
                            <div className="p-6 text-left bg-zinc-900 text-white">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-[10px] uppercase font-typewriter font-bold tracking-widest px-2.5 py-1 rounded bg-amber-600/20 text-amber-400 border border-amber-500/30">
                                        {selectedVideo.type || 'WORK'}
                                    </span>
                                    {selectedVideo.year && (
                                        <span className="text-xs text-zinc-400 font-sans">
                                            {selectedVideo.year}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-xl font-display font-bold text-white">{selectedVideo.title}</h3>
                                {selectedVideo.description && (
                                    <p className="text-zinc-300 text-sm mt-2 font-sans leading-relaxed">{selectedVideo.description}</p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {selectedGalleryWork && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex flex-col h-screen w-screen bg-[#1f2021]/95 backdrop-blur-2xl overflow-hidden select-none"
                        onClick={() => setSelectedGalleryWork(null)}
                    >
                        {(() => {
                            const galleryImages = selectedGalleryWork.images && selectedGalleryWork.images.length > 0
                                ? selectedGalleryWork.images
                                : [getWorkThumbnail(selectedGalleryWork)];
                            const currentImage = galleryImages[activeGalleryIdx] || galleryImages[0];

                            const handlePrev = () => {
                                setActiveGalleryIdx((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
                            };

                            const handleNext = () => {
                                setActiveGalleryIdx((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
                            };

                            return (
                                <>
                                    {/* Top Header Bar */}
                                    <div 
                                        className="h-16 px-6 bg-[#1f2021]/90 border-b border-white/10 backdrop-blur-xl flex items-center justify-between z-30 flex-shrink-0"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <h3 className="text-lg md:text-xl font-typewriter font-bold text-white truncate">
                                                {selectedGalleryWork.title}
                                            </h3>
                                            {selectedGalleryWork.year && (
                                                <span className="text-xs font-typewriter text-amber-400 hidden sm:inline flex-shrink-0">
                                                    ({selectedGalleryWork.year})
                                                </span>
                                            )}
                                        </div>

                                        {/* Counter Tag */}
                                        {galleryImages.length > 1 && (
                                            <div className="hidden md:flex items-center justify-center bg-[#1f2021] border border-white/10 px-4 py-1.5 rounded-full text-xs font-typewriter font-bold text-zinc-300 tracking-wider">
                                                Photo <span className="text-amber-400 ml-1">{activeGalleryIdx + 1}</span> / {galleryImages.length}
                                            </div>
                                        )}

                                        {/* Top Actions */}
                                        <div className="flex items-center gap-3 flex-shrink-0">
                                            <button
                                                onClick={() => setSelectedGalleryWork(null)}
                                                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-amber-600 text-white flex items-center justify-center transition-all border border-white/10 shadow-sm group"
                                                aria-label="Close Lightbox"
                                            >
                                                <FaTimes className="text-sm" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Main Stage Image Display Area */}
                                    <div 
                                        className="relative flex-1 bg-[#1f2021] flex items-center justify-center p-1 sm:p-2 overflow-hidden group"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <AnimatePresence mode="wait">
                                            <motion.img
                                                key={activeGalleryIdx}
                                                src={encodeURI(currentImage).replace(/'/g, "%27")}
                                                alt={`${selectedGalleryWork.title} - Image ${activeGalleryIdx + 1}`}
                                                initial={{ opacity: 0, scale: 0.98 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.98 }}
                                                transition={{ duration: 0.2, ease: "easeOut" }}
                                                className="w-full h-full max-w-full max-h-full object-contain select-none shadow-2xl rounded-none sm:rounded-lg border border-white/5"
                                                onError={(e) => {
                                                    e.currentTarget.src = '/images/chintu-1.webp';
                                                }}
                                            />
                                        </AnimatePresence>

                                        {/* Floating Navigation Controls */}
                                        {galleryImages.length > 1 && (
                                            <>
                                                <button
                                                    onClick={handlePrev}
                                                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#1f2021]/80 hover:bg-amber-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 border border-white/15 shadow-2xl hover:scale-110 active:scale-95 group"
                                                    aria-label="Previous Image"
                                                >
                                                    <FaChevronLeft className="text-base md:text-lg group-hover:-translate-x-0.5 transition-transform" />
                                                </button>

                                                <button
                                                    onClick={handleNext}
                                                    className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#1f2021]/80 hover:bg-amber-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 border border-white/15 shadow-2xl hover:scale-110 active:scale-95 group"
                                                    aria-label="Next Image"
                                                >
                                                    <FaChevronRight className="text-base md:text-lg group-hover:translate-x-0.5 transition-transform" />
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {/* Bottom Bar & Filmstrip */}
                                    {galleryImages.length > 1 && (
                                        <div 
                                            className="bg-[#1f2021]/90 border-t border-white/10 backdrop-blur-xl px-4 sm:px-8 py-3 flex items-center justify-center gap-3 z-30 flex-shrink-0"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            {/* Interactive Thumbnail Filmstrip */}
                                            <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1 no-scrollbar justify-center">
                                                {galleryImages.map((imgUrl, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => setActiveGalleryIdx(idx)}
                                                        className={`relative w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                                                            activeGalleryIdx === idx
                                                                ? 'border-amber-500 ring-2 ring-amber-500/50 scale-105 opacity-100 shadow-lg'
                                                                : 'border-transparent opacity-40 hover:opacity-90'
                                                        }`}
                                                    >
                                                        <img
                                                            src={encodeURI(imgUrl).replace(/'/g, "%27")}
                                                            alt={`Thumbnail ${idx + 1}`}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </>
                            );
                        })()}
                    </motion.div>
                )}
            </AnimatePresence>
        </Layout>
    );
}

export async function getServerSideProps() {
    const articles = await article.getAllArticle({ page: 1, limit: 16, query: "" }) || [];
    return { props: { articles } };
}
