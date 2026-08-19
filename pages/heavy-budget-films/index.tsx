import { FC, useState, useEffect } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { FaPlay, FaYoutube, FaCalendarAlt, FaUsers, FaFilm, FaMusic, FaCamera, FaClock, FaVolumeUp, FaCogs, FaNewspaper, FaPalette } from 'react-icons/fa';

import Layout from '../../components/layout';
import Container from '../../components/container';
import { getArticleAndMoreArticles, getArticlesByTag } from '../../lib/api';
import { Article } from '../../lib/types';

interface Props {
  articles: Article[];
}


const HeavyBudgetFilms: FC<Props> = ({ articles }) => {
  // Countdown Timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isReleased: false,
  });

  const [activePoster, setActivePoster] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = articles || [];
  const totalSlides = slides.length;

  const getTabLabel = (title: string) => {
    if (title.toLowerCase().includes('reveal') || title.toLowerCase().includes('graffiti')) return 'Title Reveal Event';
    if (title.toLowerCase().includes('night') || title.toLowerCase().includes('prize')) return 'Film Night Event';
    return title;
  };

  const getSubheading2 = (slide: Article) => {
    const title = slide.title.toLowerCase();
    if (title.includes('reveal') || title.includes('graffiti') || slide.slug === 'premxl-Title-Release') {
      return 'COLLABORATION & PRODUCTION DETAILS';
    }
    if (title.includes('night') || title.includes('prize') || slide.slug === 'Heavy-Budget-Film-Night') {
      return 'AWARDS & JURY PRESENCE';
    }
    return 'EVENT HIGHLIGHTS';
  };


  // Handle keyboard events (Esc key) to close poster lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePoster(null);
      }
    };

    if (activePoster) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePoster]);

  // Calculate countdown to October 2, 2026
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

  // Music release state
  const [activeTrack, setActiveTrack] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const TRACKS = [
    { id: 1, title: 'Untitled 1', description: 'Description 1', release: 'June 2026', duration: '3:45' },
    { id: 2, title: 'Untitled 2', description: 'Description 2', release: 'July 2026', duration: '2:30' },
    { id: 3, title: 'Untitled 3', description: 'Description 3', release: 'August 2026', duration: '3:15' },
  ];

  const CAST = [
    { name: 'Anisha Hazarika', character: 'Diya', image: '/images/cast/Anisha Hazarika.webp' },
    { name: 'Sanjib Kalita', character: 'Mihir', image: '/images/cast/Sanjib Kalita.webp' },
    { name: 'Nandini Handique', character: 'Dhriti', image: '/images/cast/Nandini Handique.jpg' },
    { name: 'Mridupawan Parashar', character: 'Biki', image: '/images/cast/Mridupawan Parashar.webp' },
    { name: 'Jaanu Boruah', character: 'Gauri', image: '/images/cast/Jaanu Boruah.webp' },
    { name: 'Tanmay Das Bora', character: 'Tyre', image: '/images/cast/Tanmay Das Bora.webp' },
    { name: 'Bastob Borua', character: 'Kando', image: '/images/cast/Bastob Borua.webp' },
    { name: 'Chiam Shiu', character: '', image: '/images/cast/Chiam Shiu.webp' },
    { name: 'Nayan Jyoti', character: 'Modhu Baido', image: '/images/cast/Nayan Jyoti.jpg' },
    { name: 'Queen Laishram', character: 'Nayana', image: '/images/cast/Queen Laishram.jpg' },
    { name: 'Sarmistha Chakravorty', character: 'Ma', image: '/images/cast/Sarmistha Chakravorty.webp' },
    { name: 'Sudarson Nath', character: 'Deuta', image: '/images/cast/Sudarson Nath.jpg' },
    { name: 'Emon', character: '', image: '/images/cast/Emon.webp' },
    { name: 'Neelima', character: '', image: '/images/cast/Neelima.webp' },
  ];

  const CREATORS = [
    { name: 'Tony Deori Basumatary', role: '', desc: '', image: '/images/crew/Tony DB.webp' },
    { name: 'Jonny Deori', role: '', desc: '', image: '/images/crew/Jonny Deori.webp' },
    { name: 'Bonny Deori', role: '', desc: '', image: '/images/crew/Bonny Deori.webp' },
  ];

  const MUSIC_CREW = [
    { name: 'Anubhav Gogoi', role: 'Music Director', image: '/images/crew/Anubhav Gogoi.jpg' },
    { name: 'Pritom Gohain', role: 'Music Director', image: '/images/crew/Pritom Gohain.webp' },
    { name: 'Papon', role: 'Singer', image: '/images/crew/Papon.webp' },
    { name: 'Hansika Pareek', role: 'Singer', image: '/images/crew/Hansika Pareek.webp' },
    { name: 'Deeplina Deka', role: 'Singer', image: '/images/crew/Deeplina Deka.webp' },
    { name: 'Lokkhyyo', role: 'Singer', image: '/images/crew/Lokkhyyo.webp' },
    { name: 'Shreya Phukan', role: 'Singer', image: '/images/crew/Shreya Phukan.webp' },
    { name: 'Shankuraj Konwar', role: 'Singer', image: '/images/crew/Shankuraj Konwar.webp' },
    { name: 'Austriyana Dihingia', role: 'Singer', image: '/images/crew/Austriyana Dihingia.webp' },
    { name: 'EREKA', role: 'Singer', image: '/images/crew/EREKA.webp' },
    { name: 'Kool D', role: 'Singer', image: '/images/crew/Kool-D.webp' },
    { name: 'Karan Das', role: 'Singer', image: '/images/crew/Karan Das.webp' },
  ];

  const TECHNICAL_CREW = [
    { name: 'Prerona Borah Bordoloi', role: 'Producer', image: '' },
    { name: 'Debabrat Bordoloi', role: 'Executive Producer', image: '/images/crew/Debabrat Bordoloi.webp' },
    { name: 'Tony DB', role: 'Writer, Director & Editor', image: '/images/crew/Tony DB.webp' },
    { name: 'Bhaskar Tamuli', role: 'Director of Photography', image: '/images/crew/Bhaskar Tamuli.webp' },
    { name: 'Jonny Deori', role: 'Assistant Director', image: '/images/crew/Jonny Deori.webp' },
    { name: 'Bonny Deori', role: 'Assistant Director', image: '/images/crew/Bonny Deori.webp' },
    { name: 'Mizing Basumatary', role: 'Camera Assistant', image: '/images/crew/Mizing Basumatary.webp' },
    { name: 'Aiecheng Rajkonwar', role: 'Art & Costumes', image: '/images/crew/Aiecheng Rajkonwar.webp' },
    { name: 'Nikumoni Sarmah', role: 'Art & Costumes', image: '/images/crew/Nikumoni Sarmah.webp' },
    { name: 'Abhigyan Bishaya', role: 'DIT', image: '/images/crew/Abhigyan Bishaya.webp' },
    { name: 'Pulak Nath', role: 'Gaffer', image: '/images/crew/Pulak Nath.webp' },
    { name: 'Bhashkar Dutta', role: 'Choreographer', image: '/images/crew/Bhashkar Dutta.webp' },
    // { name: 'Chintu Nick', role: 'Sound Designer', image: '/images/chintu-1.webp' },
  ];

  const MAKEUP_CREW = [
    { name: 'Rita Bhorali', role: 'Makeup & Styling', image: '/images/crew/Rita Bhorali.webp' },
    // { name: 'Simi Baruah', role: '2nd Makeup', image: '/images/crew/Simi Baruah.webp' },
  ];

  const SOUND_CREW = [
    { name: 'Chintu Nick', role: 'Sound Designer', image: '/images/crew/Chintu Nick.webp' },
    { name: 'Ranjan Patnaik', role: 'Sound Designer', image: '/images/crew/Ranjan Patnaik.webp' },
  ];

  const BTS_CREW = [
    { name: 'Chintu Nick', role: 'Behind The Scenes Director', image: '/images/crew/Chintu Nick.webp' },
  ];

  const toggleTrack = (trackId: number) => {
    if (activeTrack === trackId) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveTrack(trackId);
      setIsPlaying(true);
    }
  };

  const bannerUrl = articles[0]?.banner?.url || 'https://images.ctfassets.net/0jsxeugalcmf/1RbRnReo0irnlJlxgIyAJ6/2246b8970458babd6ef4c2f0ba1e5e24/PREM_XL__8_.webp';

  return (
    <Layout dark={false} description="Heavy Budget Films presents PREM XL - coming to theatres on 2 October 2026. Official promotions, BTS, music releases, and interviews." ogImage={bannerUrl}>
      <Head>
        <title>Pyroz | Heavy Budget</title>
      </Head>

      {/* Page Background Style */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="/images/heavy-budget-bg.webp" 
          alt="Page Background Style" 
          className="w-full h-full object-cover opacity-100" 
        />
        {/* Subtle white overlay to boost text contrast on the sky blue background */}
        <div className="absolute inset-0 bg-[#faf9f6]/40" />
      </div>

      {/* Hero Header Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
        {/* Ambient light spots matching sky blue backdrop (GPU Optimized) */}
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 to-transparent pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-500/12 to-transparent pointer-events-none z-0" />

        <Container className="relative z-10 text-center flex flex-col items-center gap-8 max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-sky-900 bg-sky-900/5 px-4 py-1.5 rounded-full border border-sky-900/10 shadow-[0_0_15px_rgba(14,165,233,0.04)]">
              Heavy Budget Films & DMojo Art Present
            </span>
            <h1 className="mt-4 flex justify-center w-full max-w-[350px] md:max-w-[550px] drop-shadow-sm">
              <img 
                src="/images/premxl-logo.png" 
                alt="PREM XL Logo" 
                className="w-full h-auto object-contain" 
              />
            </h1>
            <p className="text-sm md:text-lg text-zinc-900 font-medium italic max-w-lg mt-2">
              &ldquo;Assamese cinema\'s biggest, loudest comedy blockbuster of the year!&rdquo;
            </p>
          </motion.div>

          {/* Real-time Countdown clock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full max-w-2xl bg-white/70 border border-white/50 backdrop-blur-md rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-[0_8px_32px_rgba(14,165,233,0.06)]"
          >
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-widest text-zinc-700 font-bold flex items-center gap-2">
                <FaClock className="text-sky-800" /> Count down to Release
              </span>
              <h3 className="text-lg font-bold text-zinc-900 flex flex-col sm:flex-row sm:items-center gap-x-2 justify-center">
                <span className="text-xs uppercase tracking-widest text-zinc-700 font-bold">Releasing on:</span>
                <span className="text-sky-850 font-display font-black">2 October, 2026</span>
              </h3>
            </div>

            {timeLeft.isReleased ? (
              <div className="text-2xl font-bold text-sky-850 uppercase tracking-widest">
                PREM XL Is Now In Theatres!
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-4 md:gap-8 max-w-md mx-auto w-full">
                {[
                  { value: timeLeft.days, label: 'Days' },
                  { value: timeLeft.hours, label: 'Hours' },
                  { value: timeLeft.minutes, label: 'Mins' },
                  { value: timeLeft.seconds, label: 'Secs' },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center p-3 md:p-4 bg-white/70 border border-white/40 rounded-2xl">
                    <span className="text-3xl md:text-4xl font-display font-black text-zinc-900">{item.value}</span>
                    <span className="text-[9px] uppercase tracking-wider text-zinc-700 font-bold mt-1">{item.label}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-2"
          >
            <a href="#trailer" className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl flex items-center gap-2 transition-all duration-300 shadow-[0_4px_20px_rgba(14,165,233,0.15)] hover:scale-[1.02]">
              <FaPlay className="text-[10px]" /> Watch Teaser
            </a>
            <a href="#about" className="border border-white/30 bg-white/40 hover:bg-white/70 text-zinc-800 hover:text-zinc-950 font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-[1.02]">
              <FaFilm className="text-sky-700" /> Discover Story
            </a>
          </motion.div>
        </Container>
      </section>

      {/* Trailer Release / Video Section */}
      <section id="trailer" className="py-24 border-t border-white/30 bg-white/10 relative">
        <Container className="max-w-5xl px-4 flex flex-col gap-12">
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-sky-850">First Looks & Promos</span>
            <h2 className="text-4xl md:text-5xl font-display font-black mt-2 tracking-tight text-zinc-900">
              OFFICIAL TRAILER & TEASER
            </h2>
            <p className="text-sm text-zinc-800 mt-3 max-w-xl mx-auto font-medium">
              Get an exclusive look at the announcement, and upcoming video drops of PREM XL.
            </p>
          </div>

          <div className="glass-card overflow-hidden border border-white/50 bg-white/70 rounded-3xl p-4 md:p-6 shadow-[0_8px_32px_rgba(14,165,233,0.03)]">
            <div className="aspect-video w-full rounded-2xl overflow-hidden relative bg-zinc-950 flex items-center justify-center border border-white/20">
              <div className="relative z-10 flex flex-col items-center gap-4 text-center max-w-md px-6">
                <div className="w-20 h-20 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center shadow-[0_0_30px_rgba(14,165,233,0.2)] animate-pulse">
                  <FaYoutube className="text-4xl" />
                </div>
                <h3 className="text-2xl font-display font-black text-zinc-100 uppercase tracking-wider mt-2">
                  Official Teaser Releasing Soon
                </h3>
                <p className="text-xs text-white leading-relaxed font-sans">
                  {"The teaser & trailer of PREM XL is currently in final editing and will be dropped directly on Heavy Budget's YouTube channel."}
                </p>
                <a
                  href="https://www.youtube.com/@HeavyBudget"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] uppercase tracking-widest px-6 py-2.5 rounded-lg flex items-center gap-2 transition-colors duration-300"
                >
                  <FaYoutube /> Subscribe Heavy Budget
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Official Poster Section */}
      <section id="poster" className="py-24 border-t border-white/30 bg-white/20 relative">
        <Container className="max-w-4xl px-4 flex flex-col gap-12">
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-sky-850">Official Artwork</span>
            <h2 className="text-4xl md:text-5xl font-display font-black mt-2 tracking-tight text-zinc-900">
              OFFICIAL POSTERS
            </h2>
            <p className="text-sm text-zinc-800 mt-3 max-w-xl mx-auto font-medium">
              Explore the official main poster and first look poster for PREM XL.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Main Poster */}
            <div className="flex flex-col items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-800">Main Poster</span>
              <button 
                onClick={() => setActivePoster('/images/Main Poster.webp')}
                className="relative w-full bg-white/70 border border-white/50 backdrop-blur-md rounded-3xl p-4 shadow-[0_8px_32px_rgba(14,165,233,0.05)] hover:scale-[1.01] transition-transform duration-500 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-500/45 rounded-3xl"
              >
                <img 
                  src="/images/Main Poster.webp" 
                  alt="PREM XL Main Poster" 
                  className="w-full h-auto rounded-2xl shadow-md border border-white/10"
                />
              </button>
            </div>

            {/* First Look Poster */}
            <div className="flex flex-col items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-800">First Look Poster</span>
              <button 
                onClick={() => setActivePoster('/images/PREM_XL_Poster.webp')}
                className="relative w-full bg-white/70 border border-white/50 backdrop-blur-md rounded-3xl p-4 shadow-[0_8px_32px_rgba(14,165,233,0.05)] hover:scale-[1.01] transition-transform duration-500 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-sky-500/45 rounded-3xl"
              >
                <img 
                  src="/images/PREM_XL_Poster.webp" 
                  alt="PREM XL First Look Poster" 
                  className="w-full h-auto rounded-2xl shadow-md border border-white/10"
                />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Upcoming Events Section - Redesigned */}
      <section id="upcoming-events" className="py-24 border-t border-white/30 bg-gradient-to-b from-white/10 via-amber-500/[0.03] to-white/10 relative overflow-hidden">
        {/* Glow Spheres (GPU Optimized) */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/15 to-transparent pointer-events-none z-0" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-500/15 to-transparent pointer-events-none z-0" />

        <Container className="max-w-5xl px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-black text-amber-700 bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20 shadow-sm mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Live Comedy Event
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight text-zinc-900">
              THE XL SHOW
            </h2>
            <p className="text-base text-zinc-700 mt-3 max-w-xl mx-auto font-medium leading-relaxed">
              Catch <strong className="text-zinc-900">Ravi Gupta</strong> live in Assam for the first time with his acclaimed stand-up comedy special <strong>&ldquo;Kal Ki Chinta Nahi Karta&rdquo;</strong>.
            </p>
          </div>

          {/* Main Card Container */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-6 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_70px_rgba(245,158,11,0.1)] transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Poster & Spotlight Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group w-full max-w-sm">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-sky-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-60 transition duration-500" />
                <button
                  onClick={() => setActivePoster('/images/The_XL_Show.webp')}
                  className="relative w-full overflow-hidden rounded-2xl bg-zinc-950 border border-white/20 shadow-xl cursor-pointer text-left block"
                >
                  <img
                    src="/images/The_XL_Show.webp"
                    alt="The XL Show - Ravi Gupta Stand Up Comedy Poster"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                    <span className="text-xs font-bold text-white uppercase tracking-wider bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">zoom_in</span>
                      Enlarge Poster
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Event Info Column */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                {/* Event Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 bg-amber-500/15 px-3 py-1 rounded-full border border-amber-500/25">
                    1st Time in Assam
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-800 bg-sky-500/15 px-3 py-1 rounded-full border border-sky-500/25">
                    Stand-Up Comedy
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-display font-extrabold text-zinc-900 leading-snug">
                  Kal Ki Chinta Nahi Karta
                </h3>
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-1 font-sans">
                  Featuring Ravi Gupta
                </p>
              </div>

              {/* Grid info cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date Card */}
                <div className="p-4 rounded-2xl bg-zinc-50/80 border border-black/[0.05] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 border border-amber-500/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl">calendar_today</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block font-sans">Date & Time</span>
                    <strong className="text-xs font-bold text-zinc-900 block mt-0.5">Aug 14, 2026 (Friday)</strong>
                    <span className="text-[11px] font-semibold text-amber-700 flex items-center gap-1 mt-1">
                      <span className="material-symbols-outlined text-xs">schedule</span> 7:00 PM Onwards
                    </span>
                  </div>
                </div>

                {/* Venue Card */}
                <div className="p-4 rounded-2xl bg-zinc-50/80 border border-black/[0.05] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-700 border border-rose-500/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl">location_on</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block font-sans">Auditorium & Location</span>
                    <strong className="text-xs font-bold text-zinc-900 block mt-0.5 line-clamp-1">Srimanta Sankaradeva Intl. Auditorium</strong>
                    <span className="text-[11px] font-medium text-zinc-500 block mt-1 line-clamp-1">
                      Panjabari, Guwahati - 781037
                    </span>
                  </div>
                </div>
              </div>

              {/* Organizations & Credits */}
              <div className="p-4 rounded-2xl bg-amber-500/[0.04] border border-amber-500/15 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-700 text-sm">groups</span>
                  <span className="text-zinc-600 font-medium">Organized by: <strong className="text-zinc-900 font-bold">D Mojo Art</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-zinc-600 font-medium">In Association with: <strong className="text-zinc-900 font-bold">Heavy Budget</strong></span>
                </div>
              </div>

              {/* Booking CTA Button */}
              <div className="pt-2">
                <a
                  href="https://in.bookmyshow.com/events/kal-ki-chinta-nahi-karta/ET00505910"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-extrabold text-xs uppercase tracking-wider py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_8px_25px_rgba(245,158,11,0.25)] hover:shadow-[0_12px_35px_rgba(245,158,11,0.4)] hover:scale-[1.01] group cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg font-bold group-hover:scale-110 transition-transform">confirmation_number</span>
                  <span>Book Tickets on BookMyShow</span>
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Dynamic Tabloids Carousel Section */}
      <section id="tabloids" className="py-24 border-t border-white/30 relative overflow-hidden">
        <Container className="max-w-4xl px-4 flex flex-col gap-8">
          <div className="text-center mb-4">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-sky-850">Tabloids & Highlights</span>
            <h2 className="text-4xl md:text-5xl font-display font-black mt-2 tracking-tight text-zinc-900">
              LATEST EVENTS
            </h2>
            <p className="text-sm text-zinc-800 mt-3 max-w-xl mx-auto font-medium">
              Catch up on the major promo events and community screenings hosted by the Heavy Budget team.
            </p>
          </div>

          {slides.length > 0 && (
            <>
              {/* Carousel Tabs */}
              <div className="flex justify-center flex-wrap gap-3">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.slug}
                    onClick={() => setCurrentSlide(idx)}
                    className={`px-6 py-2.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                      currentSlide === idx
                        ? 'bg-sky-600 border-sky-600 text-white shadow-md'
                        : 'bg-white/60 border-white/40 text-zinc-700 hover:bg-white/90'
                    }`}
                  >
                    {getTabLabel(slide.title)}
                  </button>
                ))}
              </div>

              {/* Slider Card Container */}
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="glass-card border border-white/50 bg-white/70 rounded-3xl p-8 md:p-12 shadow-[0_8px_32px_rgba(14,165,233,0.03)]"
                  >
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/30 mb-8">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-sky-855">location_on</span>
                        <span className="text-xs uppercase tracking-widest font-extrabold text-zinc-900">
                          {slides[currentSlide].location}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-zinc-800 font-semibold text-xs">
                        <FaCalendarAlt className="text-sky-855" />
                        <span>
                          {new Date(slides[currentSlide].date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-zinc max-w-none text-zinc-900 prose-p:text-zinc-900 prose-headings:text-zinc-950 prose-strong:text-zinc-950 leading-relaxed font-sans flex flex-col gap-6 text-sm md:text-base">
                      <div className="text-zinc-950 font-display text-xl md:text-2xl font-black border-l-4 border-sky-600 pl-4 mb-4">
                        {slides[currentSlide].title.toUpperCase()}
                      </div>
                      
                      {documentToReactComponents(slides[currentSlide].description.json, { preserveWhitespace: true })}
                      
                      {slides[currentSlide].description2 && (
                        <>
                          <div className="text-zinc-950 font-display text-lg md:text-xl font-black border-l-4 border-sky-600 pl-4 mt-6 mb-2">
                            {getSubheading2(slides[currentSlide])}
                          </div>
                          {documentToReactComponents(slides[currentSlide].description2.json, { preserveWhitespace: true })}
                        </>
                      )}

                      {slides[currentSlide].description3 && (
                        <>
                          <div className="text-zinc-950 font-display text-lg md:text-xl font-black border-l-4 border-sky-600 pl-4 mt-6 mb-2">
                            COMPETITION WINNERS & RECOGNITION
                          </div>
                          {documentToReactComponents(slides[currentSlide].description3.json, { preserveWhitespace: true })}
                        </>
                      )}
                    </div>

                    {/* Photographs collection */}
                    {slides[currentSlide].photographsCollection?.items?.length > 0 && (
                      <div className="mt-12 pt-8 border-t border-white/30">
                        <div className="text-zinc-950 font-display text-base md:text-lg font-black mb-6 uppercase tracking-wider">
                          Event Photographs
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {slides[currentSlide].photographsCollection.items.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className="overflow-hidden rounded-xl aspect-[4/3] border border-white shadow-sm hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                              onClick={() => setActivePoster(item.url)}
                            >
                              <img src={item.url} alt={`Event Photo ${idx + 1}`} className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Link */}
                    <div className="flex justify-center mt-8 pt-8 border-t border-white/30">
                      <Link
                        href={`/chintu-nick/articles/${slides[currentSlide].slug}`}
                        className="bg-sky-600 border border-sky-600 hover:bg-transparent text-white hover:text-sky-600 font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl flex items-center gap-2 transition-all duration-300 shadow-[0_4px_20px_rgba(14,165,233,0.15)] hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:scale-[1.02]"
                      >
                        <FaNewspaper className="text-[10px]" /> Show Tabloid
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Left/Right Arrow Navigation */}
                {totalSlides > 1 && (
                  <div className="flex justify-center gap-4 mt-6">
                    <button
                      onClick={() => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}
                      className="w-10 h-10 rounded-full border border-white/40 bg-white/50 hover:bg-white text-zinc-700 flex items-center justify-center shadow-sm hover:shadow transition-all duration-300"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">arrow_back</span>
                    </button>
                    <button
                      onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}
                      className="w-10 h-10 rounded-full border border-white/40 bg-white/50 hover:bg-white text-zinc-700 flex items-center justify-center shadow-sm hover:shadow transition-all duration-300"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </Container>
      </section>

      {/* Music releases section */}
      <section className="py-24 border-t border-white/30 bg-white/10 relative">
        <Container className="max-w-5xl px-4 flex flex-col gap-12">
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-sky-855">The Soundtrack Album</span>
            <h2 className="text-4xl md:text-5xl font-display font-black mt-2 tracking-tight text-zinc-900">
              MUSIC RELEASES
            </h2>
            <p className="text-sm text-zinc-800 mt-3 max-w-xl mx-auto font-medium">
              A curated lineup of tracks blending regional Assamese Bihu flavors with classical and hip-hop beats.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive player mock */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-64 h-64 rounded-full bg-zinc-950 border-4 border-zinc-800 flex items-center justify-center shadow-md group overflow-hidden">
                {/* Vinyl records tracks grid layout overlay */}
                <div className={`absolute inset-2 rounded-full border border-zinc-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-zinc-950 flex items-center justify-center ${isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''}`}>
                  <div className="w-24 h-24 rounded-full bg-sky-500/10 border-2 border-sky-500/20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-sky-500" />
                    </div>
                  </div>
                </div>
                {/* Groove lines on record */}
                <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none" />
                <div className="absolute inset-8 rounded-full border border-white/[0.02] pointer-events-none" />
                <div className="absolute inset-16 rounded-full border border-white/[0.02] pointer-events-none" />
                <div className="absolute inset-24 rounded-full border border-white/[0.02] pointer-events-none" />
              </div>

              {activeTrack !== null ? (
                <div className="text-center mt-6">
                  <h4 className="text-lg font-bold text-zinc-950">{TRACKS[activeTrack - 1].title}</h4>
                  <p className="text-xs text-sky-850 font-semibold">{TRACKS[activeTrack - 1].description}</p>
                  <div className="flex items-center gap-2 justify-center mt-3 text-xs text-zinc-700 font-medium">
                    <FaVolumeUp className="text-sky-800 animate-bounce" />
                    <span>Promo Track Playing</span>
                  </div>
                </div>
              ) : (
                <div className="text-center mt-6">
                  <h4 className="text-lg font-bold text-zinc-550">No Track Selected</h4>
                  <p className="text-xs text-zinc-700">Select a song from the tracklist to listen to the teaser</p>
                </div>
              )}
            </div>

            {/* Tracklist table */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {TRACKS.map((track, idx) => (
                <div
                  key={track.id}
                  onClick={() => toggleTrack(track.id)}
                  className={`glass-card p-5 border rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 ${
                    activeTrack === track.id
                      ? 'border-sky-500/40 bg-sky-500/[0.04] shadow-sm'
                      : 'border-white/50 bg-white/75 hover:bg-white/90 hover:border-white/70'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-display font-black text-zinc-700 w-4">0{idx + 1}</span>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-base font-bold text-zinc-955 flex items-center gap-2">
                        {track.title}
                        <span className="text-[9px] uppercase tracking-wider font-bold text-sky-800 bg-sky-800/5 px-2 py-0.5 rounded-full border border-sky-800/10">
                          {track.release}
                        </span>
                      </h4>
                      <p className="text-xs text-zinc-800 font-medium font-sans">{track.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-medium">
                    <span className="text-zinc-800 flex items-center gap-1.5">
                      <FaClock className="text-sky-800" /> {track.duration}
                    </span>
                    <button className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                      activeTrack === track.id && isPlaying
                        ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                        : 'border-white/45 hover:border-sky-600 text-zinc-700 hover:text-sky-600'
                    }`}>
                      <FaPlay className={`text-[10px] ${activeTrack === track.id && isPlaying ? 'hidden' : ''}`} />
                      <span className={`w-2.5 h-2.5 bg-white rounded-sm ${activeTrack === track.id && isPlaying ? '' : 'hidden'}`} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Cast list and crew */}
      <section className="py-24 border-t border-white/30 relative">
        <Container className="max-w-5xl px-4 flex flex-col gap-12">
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-sky-850">Starring & Production Crew</span>
            <h2 className="text-4xl md:text-5xl font-display font-black mt-2 tracking-tight text-zinc-900">
              CAST & CREATORS
            </h2>
            <p className="text-sm text-zinc-800 mt-3 max-w-xl mx-auto font-medium">
              Meet the cast and the creative team behind the comedy blockbuster of the year.
            </p>
          </div>



          {/* Creators Section */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaUsers className="text-sky-850" /> HEAVY BUDGET FILMS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CREATORS.map((creator, idx) => (
                <div key={idx} className="glass-card p-6 border border-white/50 bg-white/70 rounded-2xl flex items-center gap-4 shadow-sm hover:border-sky-600/20 hover:shadow-md transition-all duration-300 group">
                  {creator.image && (
                    <div className="w-16 h-16 rounded-full overflow-hidden border border-white/80 shadow-sm shrink-0 bg-zinc-100">
                      <img src={creator.image} alt={creator.name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    <h4 className="text-base font-bold text-zinc-950 group-hover:text-sky-700 transition-colors leading-tight">{creator.name}</h4>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-sky-850">{creator.role}</span>
                    {creator.desc && (
                      <p className="text-xs text-zinc-800 leading-relaxed font-sans font-medium mt-1">{creator.desc}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cast Grid */}
          <div className="flex flex-col gap-6 mt-8">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaCamera className="text-sky-700" /> Featuring Cast members
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {CAST.map((member, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/50 group-hover:border-sky-600 transition-colors duration-300 shadow-sm relative bg-zinc-100">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                  </div>
                  <h4 className="text-sm font-bold text-zinc-950 mt-3 group-hover:text-sky-700 transition-colors leading-tight">{member.name}</h4>
                  {member.character && (
                    <span className="text-[10px] text-zinc-700 mt-1 font-semibold tracking-wider uppercase">
                      {member.character}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technical Crew Grid */}
          <div className="flex flex-col gap-6 mt-12">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaCogs className="text-sky-800" /> Technical Crew
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {TECHNICAL_CREW.map((member, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/50 group-hover:border-sky-600 transition-colors duration-300 shadow-sm relative bg-zinc-100 flex items-center justify-center">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center font-display font-black text-xl select-none group-hover:scale-105 transition-all duration-500">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-zinc-955 mt-3 group-hover:text-sky-700 transition-colors leading-tight">{member.name}</h4>
                  <span className="text-[10px] text-zinc-700 mt-1 uppercase font-semibold tracking-wider">{member.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Music Section */}
          <div className="flex flex-col gap-6 mt-12">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaMusic className="text-sky-850" /> Music
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-6">
              {MUSIC_CREW.map((member, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/50 group-hover:border-sky-600 transition-colors duration-300 shadow-sm relative bg-zinc-100 flex items-center justify-center">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center font-display font-black text-xl select-none group-hover:scale-105 transition-all duration-500">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-zinc-955 mt-3 group-hover:text-sky-700 transition-colors leading-tight">{member.name}</h4>
                  <span className="text-[10px] text-zinc-700 mt-1 uppercase font-semibold tracking-wider">{member.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sound Design Grid */}
          <div className="flex flex-col gap-6 mt-12">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaVolumeUp className="text-sky-800" /> Sound Design
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {SOUND_CREW.map((member, idx) => {
                const isChintu = member.name === 'Chintu Nick';
                const cardContent = (
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/50 group-hover:border-sky-600 transition-colors duration-300 shadow-sm relative bg-zinc-100 flex items-center justify-center">
                      {member.image ? (
                        <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center font-display font-black text-xl select-none group-hover:scale-105 transition-all duration-500">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-zinc-955 mt-3 group-hover:text-sky-700 transition-colors leading-tight">{member.name}</h4>
                    <span className="text-[10px] text-zinc-700 mt-1 uppercase font-semibold tracking-wider">{member.role}</span>
                  </div>
                );

                return isChintu ? (
                  <Link key={idx} href="/chintu-nick" className="inline-block">
                    {cardContent}
                  </Link>
                ) : (
                  <div key={idx}>{cardContent}</div>
                );
              })}
            </div>
          </div>

          {/* Makeup & Styling Grid */}
          <div className="flex flex-col gap-6 mt-12">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaPalette className="text-sky-800" /> Makeup & Styling
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {MAKEUP_CREW.map((member, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/50 group-hover:border-sky-600 transition-colors duration-300 shadow-sm relative bg-zinc-100 flex items-center justify-center">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center font-display font-black text-xl select-none group-hover:scale-105 transition-all duration-500">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-zinc-955 mt-3 group-hover:text-sky-700 transition-colors leading-tight">{member.name}</h4>
                  <span className="text-[10px] text-zinc-700 mt-1 uppercase font-semibold tracking-wider">{member.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Behind The Scenes Grid */}
          <div className="flex flex-col gap-6 mt-12">
            <h3 className="text-lg font-bold text-zinc-905 uppercase tracking-widest border-b border-white/30 pb-2 flex items-center gap-2">
              <FaFilm className="text-sky-800" /> Behind The Scenes
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {BTS_CREW.map((member, idx) => {
                const isChintu = member.name === 'Chintu Nick';
                const cardContent = (
                  <div className="flex flex-col items-center text-center group cursor-pointer">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/50 group-hover:border-sky-600 transition-colors duration-300 shadow-sm relative bg-zinc-100 flex items-center justify-center">
                      {member.image ? (
                        <img 
                          src={member.image} 
                          alt={member.name} 
                          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" 
                          onError={(e) => {
                            e.currentTarget.src = '/images/chintu-1.webp';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center font-display font-black text-xl select-none group-hover:scale-105 transition-all duration-500">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-zinc-955 mt-3 group-hover:text-sky-700 transition-colors leading-tight">{member.name}</h4>
                    <span className="text-[10px] text-zinc-700 mt-1 uppercase font-semibold tracking-wider">{member.role}</span>
                  </div>
                );

                return isChintu ? (
                  <Link key={idx} href="/chintu-nick" className="inline-block">
                    {cardContent}
                  </Link>
                ) : (
                  <div key={idx}>{cardContent}</div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Poster Lightbox Modal */}
      <AnimatePresence>
        {activePoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="z-[9999] fixed inset-0 bg-[#1f2021] flex items-center justify-center select-none p-0 cursor-zoom-out"
            onClick={() => setActivePoster(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setActivePoster(null)}
              className="z-[10000] absolute top-6 right-6 w-8 h-8 flex items-center justify-center bg-transparent border-none outline-none focus:outline-none text-white/60 hover:text-amber-500 hover:scale-110 active:scale-95 transition-all duration-300 rounded-full"
              aria-label="Close"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>

            {/* Poster Image Container */}
            <div 
              className="relative w-full h-full flex items-center justify-center px-0 pt-16 pb-28 sm:pt-0 sm:pb-0 sm:px-20 md:px-28 group"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                src={activePoster}
                alt="PREM XL Poster Full Resolution"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full object-contain rounded-none cursor-grab active:cursor-grabbing"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async ({ preview = false }) => {
  try {
    // Try to fetch articles tagged with 'heavy-budget' dynamically
    const taggedArticles = await getArticlesByTag('heavy-budget', preview);
    
    if (taggedArticles && taggedArticles.length > 0) {
      return {
        props: {
          articles: taggedArticles,
        }
      };
    }

    // Fallback to the two hardcoded articles if no tagged articles are found
    const [data, prizeData] = await Promise.all([
      getArticleAndMoreArticles('premxl-Title-Release', preview),
      getArticleAndMoreArticles('Heavy-Budget-Film-Night', preview),
    ]);
    
    const fallbackArticles = [data?.article, prizeData?.article].filter(Boolean) as Article[];
    
    return {
      props: {
        articles: fallbackArticles,
      }
    };
  } catch (err) {
    console.error("Error fetching Heavy Budget article:", err);
    return {
      props: {
        articles: [],
      }
    };
  }
};

export default HeavyBudgetFilms;
