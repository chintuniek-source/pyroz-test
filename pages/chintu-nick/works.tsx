import { useState, useRef, useMemo } from 'react';
import { works } from '../../data/chintuNickData';
import Layout from '../../components/layout';
import Container from '../../components/container';
import { motion, AnimatePresence } from 'framer-motion';
import BreadCrumb from '../../components/BreadCrumb';
import { FaPlay, FaTimes, FaSearch, FaCalendarAlt, FaFilm, FaThumbtack, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface WorkItem {
  title: string;
  link: string;
  type: string;
  year?: number | string;
  thumbnail?: string;
  description?: string;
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
  
  // Instagram (Large size)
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

type CategoryFilter = 'all' | 'music' | 'lyrical' | 'short' | 'bts';

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All Videos' },
  { value: 'music', label: 'Music Videos' },
  { value: 'lyrical', label: 'Lyrical' },
  { value: 'short', label: 'Short Films' },
  { value: 'bts', label: 'Docs' },
];

const mapTypeToCategory = (type: string, title: string): CategoryFilter => {
  const t = type?.toLowerCase() || '';
  const name = title?.toLowerCase() || '';
  
  if (
    name.includes('making of nazitora') ||
    name.includes('making of tree-ble in paradise') ||
    name.includes('delhi travelogue') ||
    name.includes('the blissed integration')
  ) {
    return 'bts';
  }

  if (t.includes('lyrical')) return 'lyrical';
  if (t.includes('music') || t.includes('cover') || t.includes('mashup')) return 'music';
  if (t.includes('short') || t.includes('film') || t.includes('trailer')) return 'short';
  if (t.includes('bts') || t.includes('behind') || t.includes('travel') || t.includes('doc')) return 'bts';
  return 'music';
};

// Scrapbook Polaroid Work Card (matching chintu-nick/index.tsx style)
const PolaroidWorkCard = ({ 
  item, 
  onSelect, 
  rotateDeg = 'rotate-1',
  numberBadge 
}: { 
  item: WorkItem; 
  onSelect: (item: WorkItem) => void; 
  rotateDeg?: string;
  numberBadge?: string;
}) => {
  const thumbnail = getWorkThumbnail(item);
  const encodedThumbnail = encodeURI(thumbnail).replace(/'/g, "%27");
  const youtubeId = getYoutubeId(item.link);
  
  return (
    <motion.div 
      whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-white p-2.5 sm:p-3 rounded-sm shadow-xl border border-zinc-200/80 transition-all duration-300 relative group cursor-pointer ${rotateDeg}`}
      onClick={() => onSelect(item)}
    >
      {/* Washi Tape Strip on Top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 tape-strip z-10 rotate-1 opacity-90" />
      
      {/* Pushpin Graphic */}
      <div className="absolute -top-2 right-3 z-10 text-red-600 drop-shadow-md">
        <FaThumbtack className="text-base transform rotate-45" />
      </div>

      {/* Photo Container (16:9 aspect ratio) */}
      <div className="overflow-hidden bg-zinc-900 aspect-video relative border border-zinc-300/60 shadow-inner group">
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

export default function WorksPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedVideo, setSelectedVideo] = useState<WorkItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filtered works with search and category
  const filteredWorks = useMemo(() => {
    return works.filter((item) => {
      const matchesCategory = activeCategory === 'all' || mapTypeToCategory(item.type, item.title) === activeCategory;
      const matchesSearch = searchQuery.trim() === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.type && item.type.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Category Counts
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: works.length,
      music: 0,
      lyrical: 0,
      short: 0,
      bts: 0,
    };
    works.forEach(item => {
      const cat = mapTypeToCategory(item.type, item.title);
      if (counts[cat] !== undefined) counts[cat]++;
    });
    return counts;
  }, []);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredWorks.length / itemsPerPage);
  
  const currentWorks = useMemo(() => {
    return filteredWorks.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [filteredWorks, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      if (containerRef.current) {
        window.scrollTo({
          top: containerRef.current.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleCategoryChange = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleWorkSelect = (item: WorkItem) => {
    const youtubeId = getYoutubeId(item.link);
    if (youtubeId) {
      setSelectedVideo(item);
    } else if (item.link) {
      window.open(item.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Layout description="Jyoti Ranjan Das - Comprehensive Works & Videography Portfolio">
      <div className="scrapbook-paper-bg min-h-screen text-zinc-800 pb-28 pt-4 selection:bg-amber-200">
        <Container className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div ref={containerRef} className="scroll-mt-24">
            <BreadCrumb
              links={[
                { label: 'Home', href: '/' },
                { label: 'Chintu Nick', href: '/chintu-nick' },
                { label: 'Videos', href: '/chintu-nick/works' },
              ]}
            />
          </div>
          
          {/* Scrapbook Torn Paper Header Banner */}
          <div className="relative mt-8 mb-12 text-center">
            <div className="bg-[#f9f4ec] border-2 border-dashed border-amber-900/20 rounded-3xl p-8 md:p-12 shadow-md relative overflow-hidden">
              {/* Decorative Star Doodles */}
              <div className="absolute top-4 left-6 text-amber-500/60 transform -rotate-12">
                <FaStar className="text-3xl" />
              </div>
              <div className="absolute bottom-4 right-8 text-amber-600/50 transform rotate-12">
                <FaStar className="text-2xl" />
              </div>
              <div className="absolute top-6 right-16 text-amber-700/40 font-handwriting text-3xl select-none hidden sm:block">
                ✦ Films &amp; Videos ✦
              </div>

              <span className="font-handwriting text-2xl md:text-3xl text-amber-800 tracking-wider inline-block bg-amber-100/80 px-4 py-1 rounded-full border border-amber-300/60 shadow-sm mb-3">
                Comprehensive Portfolio
              </span>
              
              <h1 className="font-marker text-4xl sm:text-6xl md:text-7xl tracking-tight text-zinc-900 drop-shadow-sm uppercase">
                All Videos
              </h1>
            </div>
          </div>

          {/* Scrapbook Controls Bar: Search & Category Filter Pills */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-[#f9f4ec]/80 backdrop-blur-md p-3 sm:p-4 rounded-2xl border-2 border-dashed border-amber-900/20 shadow-md">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 p-1 rounded-xl bg-amber-100/60 border border-amber-900/15 w-full md:w-auto">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.value;
                const count = categoryCounts[cat.value];
                return (
                  <button
                    key={cat.value}
                    onClick={() => handleCategoryChange(cat.value)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-typewriter font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                      isActive 
                        ? 'bg-amber-800 text-amber-50 shadow-md border border-amber-900' 
                        : 'text-amber-950 hover:bg-amber-200/60 hover:text-amber-900 border border-transparent'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-typewriter font-bold ${
                      isActive ? 'bg-amber-900/60 text-amber-200' : 'bg-amber-900/10 text-amber-800'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-72">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-800/60 text-xs pointer-events-none" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-8 py-2 text-xs font-typewriter font-bold bg-[#fffef9] border border-amber-900/20 rounded-xl text-zinc-900 placeholder-amber-800/50 focus:outline-none focus:border-amber-700 transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-800 hover:text-red-700 text-xs"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
          
          {/* Grid of Polaroid Work Cards */}
          {filteredWorks.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-12">
              <AnimatePresence mode="popLayout">
                {currentWorks.map((item, idx) => (
                  <motion.div key={item.title + idx} layout>
                    <PolaroidWorkCard 
                      item={item} 
                      onSelect={handleWorkSelect}
                      rotateDeg={idx % 2 === 0 ? '-rotate-1' : 'rotate-2'}
                      numberBadge={`#0${(currentPage - 1) * itemsPerPage + idx + 1}`}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-20 bg-[#f9f4ec] rounded-2xl border-2 border-dashed border-amber-900/20 my-8 shadow-inner">
              <FaFilm className="text-4xl text-amber-800/40 mx-auto mb-3" />
              <h3 className="text-xl font-marker font-bold text-zinc-900">No videos found</h3>
              <p className="text-sm font-handwriting text-amber-800 mt-1 font-bold">Try adjusting your search terms or category filter.</p>
              <button
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-4 text-xs font-typewriter font-bold text-amber-800 hover:text-red-700 uppercase tracking-wider underline"
              >
                Clear all filters
              </button>
            </div>
          )}
          
          {/* Scrapbook Styled Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12 font-typewriter">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-md flex items-center justify-center border border-amber-900/20 bg-amber-100/80 hover:bg-amber-200 text-amber-900 disabled:opacity-40 disabled:pointer-events-none transition-all shadow-sm"
                aria-label="Previous Page"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              
              {Array.from({ length: totalPages }).map((_, idx) => {
                const page = idx + 1;
                const isActive = currentPage === page;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-md font-bold text-xs tracking-wider transition-all shadow-sm ${
                      isActive 
                        ? 'bg-amber-800 text-amber-50 border-2 border-amber-900 shadow-md' 
                        : 'bg-amber-100/80 text-amber-900 border border-amber-900/20 hover:bg-amber-200'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
              
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-md flex items-center justify-center border border-amber-900/20 bg-amber-100/80 hover:bg-amber-200 text-amber-900 disabled:opacity-40 disabled:pointer-events-none transition-all shadow-sm"
                aria-label="Next Page"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          )}
        </Container>
      </div>

      {/* Video Cinema Lightbox Modal Player */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-xl"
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
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-amber-600 transition-colors shadow-lg border border-white/10"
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
                    <span className="text-xs text-zinc-400 font-typewriter flex items-center gap-1">
                      <FaCalendarAlt className="text-amber-500 text-[10px]" />
                      {selectedVideo.year}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-typewriter font-bold text-white">{selectedVideo.title}</h3>
                {selectedVideo.description && (
                  <p className="text-zinc-300 text-sm mt-2 font-sans leading-relaxed">{selectedVideo.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}