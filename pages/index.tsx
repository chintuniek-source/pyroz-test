import { useState, useEffect } from 'react';
import Container from '../components/container';
import MoreStories from '../components/more-stories';
import HeroPost from '../components/hero-post';
import Intro from '../components/intro';
import Layout from '../components/layout';
import { article, blog, getAllPosts } from '../lib/api';
import Head from 'next/head';
import { CMS_NAME } from '../lib/constants';
import Post from '../interfaces/post';
import Recent from '../blades/Recent';
import PyrozShow from '../blades/PyrozShow';
import PodcastCard from '../components/PodcastCard';
import { contentfulClient } from '../lib/contentful';
import Album from '../components/Album';
import Carousel from '../components/Carousel';
import Link from 'next/link';
import { Article, BlogPost } from '../lib/types';
import { formatDate } from '../lib/utils';
import CarouselV2 from '../components/CarouselV2';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaTimes } from 'react-icons/fa';
import { works as chintuWorks } from '../data/chintuNickData';

type Props = {
    articles: Article[];
    blogs: BlogPost[];
    recentBlogs: BlogPost[];
};

const IMAGE_OFFSET = 1;

export default function Index({ articles = [], blogs = [], recentBlogs = [] }: Props) {
    const [isPlayingPremXL, setIsPlayingPremXL] = useState(false);
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isReleased: false,
    });

    useEffect(() => {
        const targetDate = new Date('2026-10-02T00:00:00+05:30'); // Release date in IST

        const timer = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference <= 0) {
                setTimeLeft(prev => ({ ...prev, isReleased: true }));
                clearInterval(timer);
            } else {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);
                const seconds = Math.floor((difference / 1000) % 60);

                setTimeLeft({ days, hours, minutes, seconds, isReleased: false });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const burningDesireWork = chintuWorks.find(w => w.title === "The Burning Desire");
    const okhaWork = chintuWorks.find(w => w.title === "Okha");

    const burningDesireDesc = burningDesireWork?.description || "A short film narrative exploring the relentless pursuit of creative passion against societal expectations, shot on location in the high mountain passes.";
    const okhaDesc = okhaWork?.description || "An acoustic folk-contemporary visual tribute to traditional rhythms, weaving together scenic narratives of local heritage and modern musical production.";

    const topArticle = articles[0];
    const combinedList = [
        ...(articles || []).map(item => ({ ...item, isArticle: true })),
        ...(recentBlogs || []).map(item => ({ ...item, isArticle: false }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const combinedItems = combinedList.map((item) => ({
        image: item.banner?.url || '',
        title: item.title,
        description: item.excerpt,
        link: item.isArticle 
            ? `/chintu-nick/articles/${item.slug}` 
            : `/rishab-bayan/collections/${item.slug}`,
    }));

    const blogItems = (blogs || []).map((blog) => ({
        image: blog.banner?.url || '',
        title: blog.title,
        description: '',
        link: `/rishab-bayan/collections/${blog.slug}`,
    }));


    const fadeInUp: any = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.8, ease: "easeOut" }
    };

    const staggerContainer = {
        initial: {},
        whileInView: {
            transition: {
                staggerChildren: 0.15
            }
        },
        viewport: { once: true, margin: "-100px" }
    };

    return (
        <>
            <Layout>
                <Head>
                    <title>Pyroz | Creative Studio</title>
                </Head>

                {/* Hero Recents Slider Section (RECENT WORKS) */}
                <Container className="pt-4 sm:pt-8 md:pt-10 pb-8 sm:pb-12 flex flex-col gap-4 sm:gap-6 relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-black">
                            RECENT WORKS
                        </h1>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <CarouselV2 items={combinedItems} />
                    </motion.div>
                </Container>

                {/* Heavy Budget Films Section (PREM XL) */}
                <Container className="my-16 relative z-10">
                    <div className="glass-card overflow-hidden border border-white/10 hover:border-cyan-500/20 bg-zinc-950/70 rounded-3xl p-8 md:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-all duration-500 relative">
                        {/* Sky Blue Backdrop Image with Dark Gradient overlay for text contrast */}
                        <div className="absolute inset-0 z-0 pointer-events-none">
                            <img 
                                src="/images/heavy-budget-bg.webp" 
                                alt="Section Backdrop" 
                                className="w-full h-full object-cover opacity-100" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
                        </div>
                        
                        {/* Glow Spot (GPU Optimized) */}
                        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/15 to-transparent pointer-events-none z-0" />
                        
                        <div className="relative z-10 lg:grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div 
                                {...fadeInUp}
                                className="lg:col-span-7 flex flex-col gap-6 text-left"
                            >
                                <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight text-white leading-none">
                                    PREM XL
                                </h2>
                                <p className="text-sm md:text-base text-zinc-300 leading-relaxed font-sans mt-2">
                                    Heavy Budget Films & DMojo Art present the biggest, loudest comedy blockbuster of the year — <strong className="text-white font-extrabold">PREM XL</strong>! Follow the official countdown, listen to soundtrack previews, check out the Title announcement event, and meet the cast and crew.
                                </p>
                                
                                {/* Countdown timer displayed outside the picture */}
                                <div className="mt-2 flex flex-col gap-4">
                                    {!timeLeft.isReleased && (
                                        <div className="text-lg md:text-2xl font-display font-black text-white uppercase tracking-wide flex flex-col sm:flex-row sm:items-baseline gap-x-2">
                                            <span className="text-xs md:text-sm font-sans font-bold text-zinc-400 tracking-wider">Releasing on:</span>
                                            <span>2nd October 2026</span>
                                        </div>
                                    )}
                                    {timeLeft.isReleased ? (
                                        <span className="text-lg font-bold text-cyan-400 uppercase tracking-widest">
                                            PREM XL Is Now In Theatres!
                                        </span>
                                    ) : (
                                        <div className="flex flex-wrap gap-3">
                                            {[
                                                { value: timeLeft.days, label: 'Days' },
                                                { value: timeLeft.hours, label: 'Hours' },
                                                { value: timeLeft.minutes, label: 'Mins' },
                                                { value: timeLeft.seconds, label: 'Secs' },
                                            ].map((item, idx) => (
                                                <div key={idx} className="flex flex-col items-center p-2.5 min-w-[70px] bg-white/10 border border-white/15 rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.15)]">
                                                    <span className="text-2xl font-display font-black text-white">{item.value}</span>
                                                    <span className="text-[9px] uppercase tracking-wider text-zinc-400 mt-0.5">{item.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 flex flex-wrap gap-4">
                                    <Link href="/heavy-budget-films">
                                        <button className="border border-white/15 bg-white/5 hover:bg-sky-600 hover:border-sky-600 text-zinc-200 hover:text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                                            EXPLORE PROMO HUB
                                        </button>
                                    </Link>
                                    <a href="https://www.youtube.com/@HeavyBudget" target="_blank" rel="noopener noreferrer" className="border border-white/15 bg-white/5 hover:bg-transparent hover:border-white/30 backdrop-blur-sm text-zinc-200 hover:text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center gap-2">
                                        SUBSCRIBE ON YOUTUBE
                                    </a>
                                </div>
                            </motion.div>
                            
                            <motion.div 
                                {...fadeInUp}
                                className="lg:col-span-5 mt-12 lg:mt-0 relative overflow-hidden rounded-2xl aspect-[16/9] group w-full"
                            >
                                <img 
                                    src="/images/PREM XL.png" 
                                    alt="PREM XL Cover" 
                                    className="absolute inset-0 w-full h-full object-contain" 
                                />
                            </motion.div>
                        </div>
                    </div>
                </Container>

                {/* Featured Article Spot */}
                <Container className="pb-16 relative z-10">
                    <motion.div 
                        {...fadeInUp}
                        className="mt-20 flex flex-col gap-4"
                    >
                        {topArticle ? (
                            <div className='glass-card overflow-hidden border border-black/[0.04] hover:border-amber-600/20 bg-white/20 backdrop-blur-md p-6 rounded-2xl flex flex-col lg:grid lg:grid-cols-12 gap-8 items-center transition-all duration-500'>
                                <div className="lg:col-span-7 overflow-hidden rounded-xl aspect-video w-full relative group">
                                    <Link href={`/chintu-nick/articles/${topArticle.slug}`}>
                                        <img src={topArticle.banner.url} alt={topArticle.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                                    </Link>
                                </div>
                                <div className='lg:col-span-5 flex flex-col gap-4 text-left w-full'>
                                    <span className="text-[10px] tracking-widest text-amber-700 font-bold uppercase">Featured Narrative</span>
                                    <Link href={`/chintu-nick/articles/${topArticle.slug}`}>
                                        <h2 className="text-3xl font-display font-bold text-zinc-900 hover:text-amber-700 transition-colors duration-300 leading-tight">
                                            {topArticle.title}
                                        </h2>
                                    </Link>
                                    <p className="text-sm text-zinc-600 leading-relaxed font-sans line-clamp-3">
                                        {topArticle.excerpt}
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 pt-4 border-t border-black/[0.04] text-xs text-zinc-500">
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-xs text-amber-700">calendar_month</span>
                                            {formatDate(topArticle.date)}
                                        </span>
                                        <span>By&nbsp;
                                            <Link href={`/chintu-nick/`} className="text-amber-700 hover:underline font-bold">
                                                Chintu Nick
                                            </Link>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ) : null}
                        
                        <div className="mt-6 flex justify-center">
                            <Link href="/Tabloid">
                                <button className="border border-sky-600 bg-sky-600 text-white hover:border-amber-600 hover:bg-amber-600 hover:text-white hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] transition-all duration-500 ease-out px-6 py-2.5 text-xs font-bold tracking-wider rounded-xl uppercase">
                                    MORE NARRATIVES
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                </Container>

                {/* Photography Section */}
                <Container className='my-24 relative z-10'>
                    <motion.div 
                        {...fadeInUp}
                        className="text-center mb-10"
                    >
                        <h2 className="text-4xl md:text-5xl font-display font-extrabold mt-2 tracking-tight">
                            PHOTOGRAPHS BY
                        </h2>
                        <p className="text-sm mt-3">
                            <Link href="/rishab-bayan" className="group inline-flex items-center gap-1.5 text-amber-700 font-bold hover:text-amber-600 transition-all duration-300">
                                Rishab Bayan
                                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </Link>
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <CarouselV2 className='mt-10' items={blogItems} />
                    </motion.div>
                </Container>

                {/* PREM XL Title Announcement Featured Video Showcase */}
                <Container className="py-12 relative z-10">
                    <motion.div 
                        {...fadeInUp}
                        className="max-w-5xl mx-auto"
                    >
                        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl bg-zinc-950 border border-black/10 group aspect-video w-full">
                            {isPlayingPremXL ? (
                                <iframe
                                    className="w-full h-full absolute inset-0 border-0"
                                    src="https://www.youtube.com/embed/r4dzEE7XZQU?autoplay=1&rel=0"
                                    title="PREM XL Title Announcement"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                />
                            ) : (
                                <div 
                                    className="w-full h-full relative cursor-pointer select-none"
                                    onClick={() => setIsPlayingPremXL(true)}
                                >
                                    {/* Video Thumbnail */}
                                    <img 
                                        src="https://img.youtube.com/vi/r4dzEE7XZQU/maxresdefault.jpg" 
                                        alt="PREM XL Title Announcement" 
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                                        onError={(e) => {
                                            e.currentTarget.src = "https://img.youtube.com/vi/r4dzEE7XZQU/hqdefault.jpg";
                                        }}
                                    />
                                    
                                    {/* Dark Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                                    
                                    {/* Center Glowing Amber Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.5)] transform transition-all duration-300 group-hover:scale-110 active:scale-95">
                                            <FaPlay className="text-base sm:text-xl md:text-2xl ml-1 text-white drop-shadow" />
                                        </div>
                                    </div>

                                    {/* Bottom Left Content Overlay */}
                                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 right-4 sm:right-6 md:right-8 text-left text-white z-10 pointer-events-none">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-zinc-900/80 text-zinc-300 border border-white/10 backdrop-blur-sm">
                                                DOCS
                                            </span>
                                            <span className="text-xs sm:text-sm font-medium text-zinc-400 font-sans">
                                                2026
                                            </span>
                                        </div>
                                        
                                        <h3 className="text-xl sm:text-2xl md:text-4xl font-display font-extrabold text-white tracking-tight drop-shadow-md">
                                            PREM XL Title Announcement
                                        </h3>
                                        
                                        <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl font-sans mt-1.5 leading-relaxed drop-shadow line-clamp-1 sm:line-clamp-2">
                                            Watch the live graffiti title reveal for the upcoming film &ldquo;PREM XL&rdquo;. Artist Neelim Mahanta paints a massive mural to unveil the title to a live crowd. Directed by Tony Deori Basumatary, hitting theaters on October 2, 2026.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </Container>

                {/* Podcasting Show Section */}
                <div className="relative overflow-hidden bg-[#020617] border-t border-b border-black/[0.05] py-32 mt-24">
                    {/* Glowing Accent Spot (Optimized with radial gradient instead of heavy CSS blur) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 to-transparent pointer-events-none"></div>
                    
                    <Container className="relative z-10">
                        <div className="lg:grid lg:grid-cols-12 gap-16 items-center">
                            <motion.div 
                                {...fadeInUp}
                                className="lg:col-span-5 flex flex-col gap-6 text-left"
                            >
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-4xl md:text-5xl font-display font-black tracking-widest uppercase text-zinc-100">
                                            PYROZ
                                        </span>
                                        <span className="bg-amber-500 text-white text-base md:text-lg font-black px-2.5 py-1 rounded-md tracking-widest uppercase shadow-lg shadow-amber-500/10 leading-none">
                                            STUDIO
                                        </span>
                                    </div>
                                </div>
                                <p className="text-zinc-300 leading-relaxed text-md font-sans">
                                    It's a fiery mix of passion and entertainment that engages discussions, interviews, and loads of fun.
                                </p>
                            </motion.div>
                            
                            <motion.div 
                                variants={staggerContainer}
                                initial="initial"
                                whileInView="whileInView"
                                viewport={{ once: true }}
                                className="lg:col-span-7 flex flex-col gap-6 mt-12 lg:mt-0"
                            >
                                <motion.div variants={fadeInUp}>
                                    <PodcastCard
                                        variant="horizontal"
                                        description={burningDesireDesc}
                                        iframeUrl="https://www.youtube.com/embed/hWBFWpl6tx0"
                                        title="The Burning Desire"
                                        dark
                                    />
                                </motion.div>
                                <motion.div variants={fadeInUp}>
                                    <PodcastCard
                                        variant="horizontal"
                                        description={okhaDesc}
                                        iframeUrl="https://www.youtube.com/embed/IifXzI4P_q0"
                                        title="Okha"
                                        dark
                                    />
                                </motion.div>
                            </motion.div>
                        </div>
                        
                        <motion.div 
                            {...fadeInUp}
                            className="mt-16 flex justify-center"
                        >
                            <Link href="/Studio">
                                <button className="border border-white/10 bg-transparent text-zinc-300 hover:border-amber-600 hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] hover:bg-amber-600 hover:text-white transition-all duration-500 ease-out px-6 py-2.5 text-xs font-bold tracking-wider rounded-xl uppercase">
                                    EXPLORE ALL
                                </button>
                            </Link>
                        </motion.div>
                    </Container>
                </div>





            </Layout>
        </>
    );
}

export async function getStaticProps() {
    let articles = [];
    let blogs = [];
    let recentBlogs = [];

    try {
        const [fetchedArticles, fetchedBlogs, fetchedRecentBlogs] = await Promise.all([
            article.getAllArticle({ page: 1, limit: 7, query: "", sort: "date_DESC" }).catch(e => {
                console.error("Failed to fetch articles:", e);
                return [];
            }),
            blog.getAllBlog({
                page: 1,
                limit: 5,
                query: '',
                sort: 'date_ASC',
            }).catch(e => {
                console.error("Failed to fetch blogs:", e);
                return [];
            }),
            blog.getAllBlog({
                page: 1,
                limit: 7,
                query: '',
                sort: 'date_DESC',
            }).catch(e => {
                console.error("Failed to fetch recent blogs:", e);
                return [];
            })
        ]);

        articles = fetchedArticles || [];
        blogs = (fetchedBlogs || []).reverse();
        recentBlogs = fetchedRecentBlogs || [];
    } catch (e) {
        console.error("Failed in Promise.all static props:", e);
    }

    return { 
        props: { articles, blogs, recentBlogs },
        revalidate: 60,
    };
}
