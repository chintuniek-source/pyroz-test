import { useState, useRef, useEffect } from 'react';
import { otherWorks } from '../../data/chintuNickData';
import Link from 'next/link';
import Layout from '../../components/layout';
import Container from '../../components/container';
import { motion, AnimatePresence } from 'framer-motion';
import BreadCrumb from '../../components/BreadCrumb';
import { FaTimes, FaChevronLeft, FaChevronRight, FaImages, FaThumbtack, FaStar } from 'react-icons/fa';
import ConnectedThread from '../../components/ConnectedThread';

interface WorkItem {
  title: string;
  link: string;
  type?: string;
  year?: number | string;
  thumbnail: string;
  description?: string;
  images?: string[];
}

function getWorkThumbnail(link: string) {
  if (!link) return '/images/chintu-1.webp';
  
  // YouTube (High resolution maxresdefault.jpg)
  const ytMatch = link.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?\/\s]+)/);
  if (ytMatch) {
    return `https://img.youtube.com/vi/${ytMatch[1]}/maxresdefault.jpg`;
  }
  
  // Instagram (Large size)
  const igMatch = link.match(/(?:instagram\.com\/(?:p|reel)\/)([^&?\/\s]+)/);
  if (igMatch) {
    return `https://www.instagram.com/p/${igMatch[1]}/media/?size=l`;
  }
  
  return '/images/chintu-1.webp';
}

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
  const thumbnail = item.thumbnail || getWorkThumbnail(item.link);
  const encodedThumbnail = encodeURI(thumbnail).replace(/'/g, "%27");
  const galleryImages = item.images && item.images.length > 0 ? item.images : [thumbnail];
  const imageCount = galleryImages.length;

  return (
    <motion.div 
      data-thread-card="true"
      whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-white p-2.5 sm:p-3 rounded-sm shadow-xl border border-zinc-200/80 transition-all duration-300 relative group cursor-pointer ${rotateDeg}`}
      onClick={() => onSelect(item)}
    >
      {/* Washi Tape Strip on Top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 tape-strip z-10 rotate-1 opacity-90" />
      
      {/* Pushpin Graphic */}
      <div data-thread-pin="true" className="absolute -top-2 right-3 z-10 text-red-600 drop-shadow-md">
        <FaThumbtack className="text-base transform rotate-45" />
      </div>

      {/* Photo Container (Portrait 3:4 aspect ratio) */}
      <div className="overflow-hidden bg-zinc-900 aspect-[3/4] relative border border-zinc-300/60 shadow-inner group">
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

        {imageCount > 1 && (
          <div className="absolute top-2 right-2 bg-black/75 text-white px-1.5 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1 border border-white/20">
            <FaImages className="text-amber-400" />
            <span>{imageCount}</span>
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

export default function OtherWorksPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const gridRef = useRef<HTMLDivElement>(null);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(otherWorks.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = otherWorks.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openGallery = (item: WorkItem) => {
    setSelectedWork(item);
    setActiveImageIdx(0);
  };

  const closeGallery = () => {
    setSelectedWork(null);
    setActiveImageIdx(0);
  };

  const galleryImages = selectedWork
    ? (selectedWork.images && selectedWork.images.length > 0
        ? selectedWork.images
        : [selectedWork.thumbnail || getWorkThumbnail(selectedWork.link)])
    : [];

  const handlePrevImage = () => {
    if (galleryImages.length === 0) return;
    setActiveImageIdx((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (galleryImages.length === 0) return;
    setActiveImageIdx((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedWork) return;
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowLeft') handlePrevImage();
      if (e.key === 'ArrowRight') handleNextImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork, galleryImages.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5, 
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      } 
    }
  };

  return (
    <Layout description="Jyoti Ranjan Das - Other Works Catalog">
      <div className="scrapbook-paper-bg min-h-screen text-zinc-800 pb-28 pt-4 selection:bg-amber-200">
        <Container className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div ref={gridRef} className="scroll-mt-24">
            <BreadCrumb
              links={[
                { label: 'Home', href: '/' },
                { label: 'Chintu Nick', href: '/chintu-nick' },
                { label: 'Other Works', href: '/chintu-nick/other-works' },
              ]}
            />
          </div>
          
          {/* Scrapbook Torn Paper Header Banner */}
          <div className="relative mt-8 mb-16 text-center">
            <div className="bg-[#f9f4ec] border-2 border-dashed border-amber-900/20 rounded-3xl p-8 md:p-12 shadow-md relative overflow-hidden">
              {/* Decorative Star Doodles */}
              <div className="absolute top-4 left-6 text-amber-500/60 transform -rotate-12">
                <FaStar className="text-3xl" />
              </div>
              <div className="absolute bottom-4 right-8 text-amber-600/50 transform rotate-12">
                <FaStar className="text-2xl" />
              </div>

              <h1 className="font-marker text-4xl sm:text-6xl md:text-7xl tracking-tight text-zinc-900 drop-shadow-sm uppercase">
                Other Works
              </h1>
            </div>
          </div>
          
          {/* Pinned Scrapbook Polaroid Cards Grid */}
          <div ref={gridRef} className="relative min-h-[300px]">
            <ConnectedThread containerRef={gridRef} />
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              key={currentPage}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 relative z-20"
            >
              {currentItems.map((item, idx) => (
                <motion.div key={idx} variants={itemVariants}>
                  <PolaroidWorkCard 
                    item={item as WorkItem} 
                    onSelect={openGallery} 
                    rotateDeg={idx % 2 === 0 ? 'rotate-1' : '-rotate-2'}
                    numberBadge={`WORK #${startIndex + idx + 1}`}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Scrapbook Styled Pagination Navigation */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-16 font-typewriter">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-md flex items-center justify-center border border-amber-900/20 bg-amber-100/80 hover:bg-amber-200 text-amber-900 disabled:opacity-40 disabled:pointer-events-none transition-all shadow-sm"
                aria-label="Previous Page"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-md font-bold text-xs tracking-wider transition-all shadow-sm ${
                    currentPage === page
                      ? 'bg-amber-800 text-amber-50 border-2 border-amber-900 shadow-md'
                      : 'bg-amber-100/80 text-amber-900 border border-amber-900/20 hover:bg-amber-200'
                  }`}
                >
                  {page}
                </button>
              ))}
              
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

      {/* Full-Screen Cinema Gallery Lightbox */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col h-screen w-screen bg-[#1f2021]/95 backdrop-blur-xl overflow-hidden select-none"
            onClick={closeGallery}
          >
            {/* Top Header Bar */}
            <div 
              className="h-16 px-6 bg-[#1f2021]/90 border-b border-white/10 backdrop-blur-xl flex items-center justify-between z-30 flex-shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <h3 className="text-lg md:text-xl font-typewriter font-bold text-white truncate">
                  {selectedWork.title}
                </h3>
                {selectedWork.year && (
                  <span className="text-xs font-typewriter text-amber-400 hidden sm:inline flex-shrink-0">
                    ({selectedWork.year})
                  </span>
                )}
              </div>

              {/* Counter Tag */}
              {galleryImages.length > 1 && (
                <div className="hidden md:flex items-center justify-center bg-[#1f2021] border border-white/10 px-4 py-1.5 rounded-full text-xs font-typewriter font-bold text-zinc-300 tracking-wider">
                  Photo <span className="text-amber-400 ml-1">{activeImageIdx + 1}</span> / {galleryImages.length}
                </div>
              )}

              {/* Top Actions */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={closeGallery}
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
                  key={activeImageIdx}
                  src={encodeURI(galleryImages[activeImageIdx]).replace(/'/g, "%27")}
                  alt={`${selectedWork.title} - Image ${activeImageIdx + 1}`}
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
                    onClick={handlePrevImage}
                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#1f2021]/80 hover:bg-amber-600 text-white flex items-center justify-center backdrop-blur-md transition-all duration-300 border border-white/15 shadow-2xl hover:scale-110 active:scale-95 group"
                    aria-label="Previous Image"
                  >
                    <FaChevronLeft className="text-base md:text-lg group-hover:-translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={handleNextImage}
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
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                        activeImageIdx === idx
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
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}