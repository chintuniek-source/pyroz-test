import { FC, useState, useRef } from 'react';
import Container from './container';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaRegClock, FaFilm, FaMusic, FaCompass, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { works as chintuWorks } from '../data/chintuNickData';

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  type?: string;
  description: string;
  category: 'music' | 'short' | 'bts' | 'talk' | 'event' | 'lyrical';
  year: string;
  duration?: string;
  thumbnail?: string;
}

const VIDEOS: VideoItem[] = chintuWorks.map((item, index) => {
  const ytMatch = item.link.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?\/\s]+)/);
  const youtubeId = ytMatch ? ytMatch[1] : '';
  
  const mapTypeToCategory = (type: string, title: string): 'music' | 'short' | 'bts' | 'talk' | 'event' | 'lyrical' => {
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
    if (t.includes('podcast') || t.includes('talk') || t.includes('interview')) return 'talk';
    return 'event';
  };

  return {
    id: `work-${index}`,
    youtubeId,
    title: item.title,
    type: item.type,
    description: (item as any).description || `${item.title} is an official ${item.type} project released in ${item.year}.`,
    category: mapTypeToCategory(item.type, item.title),
    year: String(item.year),
    thumbnail: (item as any).thumbnail || '',
  };
}).filter(v => v.youtubeId !== '')
  .sort((a, b) => parseInt(b.year) - parseInt(a.year));

type CategoryFilter = 'all' | 'music' | 'short' | 'bts' | 'lyrical';

const CATEGORIES: { value: CategoryFilter; label: string; icon: any }[] = [
  { value: 'all', label: 'All Videos', icon: FaCompass },
  { value: 'music', label: 'Music Videos', icon: FaMusic },
  { value: 'lyrical', label: 'Lyrical', icon: FaMusic },
  { value: 'short', label: 'Short Films', icon: FaFilm },
  { value: 'bts', label: 'Docs', icon: FaFilm },
];

interface StudioComponentProps {
  title?: string;
  subtitle?: string;
  showSectionHeader?: boolean;
}

const StudioComponent: FC<StudioComponentProps> = ({ 
  title = "Studio Hub", 
  subtitle = "Interactive Cinema & Video Showcase",
  showSectionHeader = false 
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentVideo, setCurrentVideo] = useState<VideoItem>(VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;
  const [expandedVideos, setExpandedVideos] = useState<Record<string, boolean>>({});
  const [showFullCoverDesc, setShowFullCoverDesc] = useState<boolean>(false);

  const toggleExpand = (videoId: string, e: any) => {
    e.stopPropagation();
    setExpandedVideos(prev => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  const playerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleVideoSelect = (video: VideoItem) => {
    setCurrentVideo(video);
    setIsPlaying(false);
    setShowFullCoverDesc(false);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredVideos = VIDEOS.filter((video) => {
    const matchesCategory = activeCategory === 'all' || video.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (video.description && video.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredVideos.length / itemsPerPage);
  const currentWorks = filteredVideos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getCategoryLabel = (category: string, type?: string) => {
    if (type) return type;
    switch (category) {
      case 'music': return 'Music Video';
      case 'lyrical': return 'Lyrical';
      case 'short': return 'Short Film';
      case 'bts': return 'Docs';
      case 'talk': return 'Talk Show';
      case 'event': return 'Event Highlight';
      default: return 'Video';
    }
  };

  return (
    <div className="w-full">
      {showSectionHeader && (
        <div className="flex justify-between items-end border-b border-black/[0.05] pb-4 mb-10">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-amber-700 font-bold">{subtitle}</span>
            <h2 className="text-3xl font-display font-bold text-zinc-900 mt-1">{title}</h2>
          </div>
        </div>
      )}

      {/* Spotlight Video Player Component */}
      <section className="relative z-10 pt-4 pb-8" ref={playerRef}>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="w-full max-w-[1496px] mx-auto rounded-3xl overflow-hidden bg-white/40 border border-black/[0.06] shadow-2xl backdrop-blur-md group"
        >
          {/* Widescreen Video Box */}
          <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden">
            {isPlaying ? (
              <iframe
                className="w-full h-full absolute inset-0"
                src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={currentVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="absolute inset-0 w-full h-full select-none cursor-pointer group" onClick={() => setIsPlaying(true)}>
                {/* High Quality YouTube Thumbnail Overlay */}
                <img
                  src={currentVideo.thumbnail || `https://img.youtube.com/vi/${currentVideo.youtubeId}/maxresdefault.jpg`}
                  alt={currentVideo.title}
                  className="w-full h-full object-cover opacity-70 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                {/* Centered Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-amber-600/95 flex items-center justify-center text-white border border-amber-400/30 shadow-lg shadow-amber-600/30 group-hover:scale-110 group-hover:bg-amber-500 transition-all duration-500 ease-out z-20">
                    <FaPlay className="text-2xl md:text-3xl ml-1.5 animate-pulse" />
                  </div>
                </div>

                {/* Absolute Info Metadata Bottom Left */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col gap-2 md:gap-3 text-left pointer-events-none z-10">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-black/5 text-zinc-700 border border-black/10 backdrop-blur-md font-sans">
                      {getCategoryLabel(currentVideo.category, currentVideo.type)}
                    </span>
                    <span className="text-xs text-zinc-400 font-sans font-medium">
                      {currentVideo.year}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-display font-extrabold text-white tracking-tight">
                    {currentVideo.title}
                  </h2>
                  <p className="text-zinc-300 text-sm leading-relaxed max-w-2xl hidden md:block pointer-events-auto">
                    {(() => {
                      const words = currentVideo.description ? currentVideo.description.split(/\s+/) : [];
                      const hasMore = words.length > 8;
                      if (!hasMore) return currentVideo.description;
                      
                      return (
                        <>
                          {showFullCoverDesc ? currentVideo.description : words.slice(0, 8).join(' ') + '...'}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowFullCoverDesc(!showFullCoverDesc);
                            }}
                            className="text-xs font-bold text-zinc-400 hover:text-white ml-1.5 focus:outline-none hover:underline transition-colors"
                          >
                            {showFullCoverDesc ? 'show less' : 'view more'}
                          </button>
                        </>
                      );
                    })()}
                  </p>
                </div>
              </div>
            )}
          </div>
          
          {/* Inline Info panel for smaller devices if playing */}
          {isPlaying && (
            <div className="p-6 text-left border-t border-black/[0.05] bg-white/40">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-amber-600/10 text-amber-800 border border-amber-600/20 font-sans">
                  {getCategoryLabel(currentVideo.category, currentVideo.type)}
                </span>
                <span className="text-xs text-zinc-550 font-sans font-medium">
                  Released: {currentVideo.year}
                </span>
                {currentVideo.duration && (
                  <span className="text-xs text-zinc-550 font-sans font-medium flex items-center gap-1.5">
                    <FaRegClock className="text-zinc-500" />
                    {currentVideo.duration}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-900 mb-2">{currentVideo.title}</h3>
              <p className="text-zinc-600 text-xs md:text-sm font-sans leading-relaxed">{currentVideo.description}</p>
            </div>
          )}
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="relative z-30 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-center max-w-6xl mx-auto border-b border-black/[0.05] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap justify-center gap-1.5 p-1 rounded-full bg-black/[0.03] border border-black/[0.05] backdrop-blur-md">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => {
                      setActiveCategory(cat.value);
                      setCurrentPage(1);
                    }}
                    className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-all duration-300 ${
                      isActive 
                        ? 'text-white' 
                        : 'text-zinc-650 hover:text-zinc-950'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabUnderlineStudio"
                        className="absolute inset-0 bg-amber-600 rounded-full border border-amber-500/20 -z-10 shadow-sm"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Video Cards Grid */}
      <section className="relative z-10 pb-16" ref={gridRef}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs text-zinc-500 font-medium">
              Showing {filteredVideos.length > 0 ? `${Math.min((currentPage - 1) * itemsPerPage + 1, filteredVideos.length)}–${Math.min(currentPage * itemsPerPage, filteredVideos.length)} of ${filteredVideos.length}` : '0'} video{filteredVideos.length !== 1 ? 's' : ''}
            </p>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {currentWorks.map((video) => {
                const isCurrent = currentVideo.id === video.id;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={video.id}
                    className="group flex flex-col h-full bg-white border border-black/[0.04] rounded-2xl overflow-hidden hover:shadow-[0_12px_30px_rgba(0,0,0,0.05)] hover:border-amber-600/20 transition-all duration-500 text-left"
                  >
                    {/* Image Thumbnail Frame */}
                    <div 
                      className="relative aspect-video w-full overflow-hidden cursor-pointer"
                      onClick={() => handleVideoSelect(video)}
                    >
                      <img
                        src={video.thumbnail || `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Hover Overlay Shade */}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-orange-950/10 transition-colors duration-500" />
                      
                      {/* Widescreen play icon indicator on hover */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white shadow-lg border border-orange-400/20 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                          <FaPlay className="text-sm ml-0.5" />
                        </div>
                      </div>

                      {/* Top corner tags */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="text-[9px] uppercase font-extrabold tracking-wider bg-black/60 text-zinc-300 px-2 py-0.5 rounded border border-white/5 backdrop-blur-md">
                          {getCategoryLabel(video.category, video.type)}
                        </span>
                      </div>

                      {/* Bottom corner duration badge */}
                      {video.duration && (
                        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/80 px-2 py-0.5 rounded text-[10px] text-amber-100 font-sans border border-white/10 font-medium">
                          <FaRegClock className="text-[9px] text-amber-400" />
                          {video.duration}
                        </div>
                      )}

                      {/* Playing overlay border */}
                      {isCurrent && (
                        <div className="absolute inset-0 border-[3px] border-amber-600/80 rounded-2xl pointer-events-none z-20">
                          <div className="absolute top-2 right-2 bg-amber-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider shadow">
                            Playing
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Content details */}
                    <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-amber-700 font-sans">
                          {video.year}
                        </span>
                        <h4 
                          onClick={() => handleVideoSelect(video)}
                          className="text-lg font-display font-bold text-zinc-800 leading-snug group-hover:text-amber-700 cursor-pointer transition-colors line-clamp-1"
                        >
                          {video.title}
                        </h4>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          <span className={expandedVideos[video.id] ? "" : "line-clamp-1"}>
                            {video.description}
                          </span>
                          {video.description && video.description.length > 50 && (
                            <button
                              onClick={(e) => toggleExpand(video.id, e)}
                              className="text-[10px] font-bold text-zinc-400 hover:text-amber-700 ml-1.5 inline-block focus:outline-none hover:underline transition-colors"
                            >
                              {expandedVideos[video.id] ? 'show less' : 'view more'}
                            </button>
                          )}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2.5 mt-16 isolate">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-black/[0.08] bg-white text-zinc-600 hover:text-amber-755 hover:border-amber-600/50 hover:bg-amber-600/5 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-black/[0.08] disabled:hover:text-zinc-400 transition-all duration-300 shadow-sm"
              >
                <FaChevronLeft className="text-[10px]" />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const page = idx + 1;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 shadow-sm ${
                      currentPage === page
                        ? 'bg-amber-600 border border-amber-600/30 text-white shadow-md'
                        : 'border border-black/[0.08] bg-white text-zinc-650 hover:text-amber-700 hover:border-amber-600/50 hover:bg-amber-600/5'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-black/[0.08] bg-white text-zinc-600 hover:text-amber-755 hover:border-amber-600/50 hover:bg-amber-600/5 disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-black/[0.08] disabled:hover:text-zinc-400 transition-all duration-300 shadow-sm"
              >
                <FaChevronRight className="text-[10px]" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default StudioComponent;
