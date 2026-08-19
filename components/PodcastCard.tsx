import { FC, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';

export interface PodcastCardProps {
    variant?: 'vertical' | 'horizontal';
    title: string;
    description: string;
    imgUrl?: string;
    iframeUrl?: string;
    dark?: boolean;
}

const PodcastCard: FC<PodcastCardProps> = (props) => {
    const { variant = 'horizontal', description, imgUrl, title, iframeUrl, dark = false } = props;
    const [isPlaying, setIsPlaying] = useState(false);
    const [showFullDesc, setShowFullDesc] = useState(false);

    // Extract YouTube ID from iframeUrl
    let youtubeId = '';
    if (iframeUrl) {
        const match = iframeUrl.match(/(?:embed\/|v\/|watch\?v=|youtu\.be\/)([^&?\/\s]+)/);
        if (match) {
            youtubeId = match[1];
        }
    }

    const thumbnail = youtubeId 
        ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg` 
        : (imgUrl || '/images/chintu-1.webp');

    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={twMerge(
                'podcast-card group',
                dark
                    ? 'flex p-5 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/[0.06] hover:border-orange-500/30 hover:shadow-[0_12px_30px_rgba(0,0,0,0.2)] transition-all duration-500 items-stretch gap-6 rounded-xl'
                    : 'flex p-5 glass-card border border-black/[0.04] bg-white/40 backdrop-blur-md gap-6 rounded-xl hover:border-amber-600/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-colors duration-500 items-stretch',
                variant === 'vertical' ? 'flex-col' : 'flex-col lg:flex-row'
            )}
        >
            <div className={twMerge(
                'w-full flex-shrink-0 overflow-hidden rounded-lg shadow-inner relative bg-zinc-950',
                variant === 'vertical' ? 'aspect-video' : 'lg:w-[240px] aspect-video'
            )}>
                {iframeUrl && isPlaying ? (
                    <iframe
                        className="w-full h-full border-0 absolute inset-0"
                        src={`${iframeUrl}?autoplay=1&rel=0&modestbranding=1`}
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <div 
                        className="w-full h-full relative cursor-pointer select-none group/thumb"
                        onClick={() => setIsPlaying(true)}
                    >
                        <img
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            src={thumbnail}
                            alt={title}
                            onError={(e) => {
                                if (youtubeId && e.currentTarget.src.includes('maxresdefault')) {
                                    e.currentTarget.src = `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`;
                                } else {
                                    e.currentTarget.src = '/images/chintu-1.webp';
                                }
                            }}
                        />
                        {/* Dark Overlay Shade */}
                        <div className="absolute inset-0 bg-black/10 group-hover/thumb:bg-black/25 transition-colors duration-300" />
                        
                        {/* Play Button overlay - only visible on hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 pointer-events-none">
                            <div className="w-12 h-12 rounded-full bg-orange-600/90 border border-orange-400/20 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                                <FaPlay className="text-xs ml-0.5" />
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="flex flex-col justify-center flex-1 text-left mt-2 lg:mt-0">
                <span className={twMerge(
                    "text-[10px] tracking-widest font-bold uppercase mb-1",
                    dark ? "text-orange-400" : "text-amber-700"
                )}>Featured Episode</span>
                <h3 className={twMerge(
                    "font-bold font-display text-xl transition-colors duration-300",
                    dark ? "text-zinc-100 group-hover:text-orange-400" : "text-zinc-900 group-hover:text-amber-700"
                )}>
                    {title}
                </h3>
                <p className={twMerge(
                    "text-sm mt-2 font-sans leading-relaxed",
                    dark ? "text-zinc-300" : "text-zinc-600"
                )}>
                    {(() => {
                        const words = description ? description.split(/\s+/) : [];
                        const hasMore = words.length > 7;
                        if (!hasMore) return description;
                        
                        return (
                            <>
                                {showFullDesc ? description : words.slice(0, 7).join(' ') + '...'}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowFullDesc(!showFullDesc);
                                    }}
                                    className={twMerge(
                                        "text-[11px] font-bold ml-1.5 focus:outline-none hover:underline transition-colors",
                                        dark ? "text-zinc-400 hover:text-zinc-100" : "text-zinc-500 hover:text-zinc-900"
                                    )}
                                >
                                    {showFullDesc ? 'show less' : 'view more'}
                                </button>
                            </>
                        );
                    })()}
                </p>
            </div>
        </motion.div>
    );
};

export default PodcastCard;
