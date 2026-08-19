import { FC, useEffect, useMemo, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

export interface AlbumProps {
    imageUrls: string[];
    gridSize?: 1 | 2 | 3;
    allImageUrls?: string[];
}

const slideVariants = {
    enter: (dir: number) => ({
        x: dir > 0 ? '100%' : dir < 0 ? '-100%' : 0,
        opacity: dir === 0 ? 0 : 0.4,
        scale: dir === 0 ? 0.94 : 0.98,
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1,
        zIndex: 1,
    },
    exit: (dir: number) => ({
        x: dir < 0 ? '100%' : dir > 0 ? '-100%' : 0,
        opacity: 0,
        scale: 0.98,
        zIndex: 0,
    }),
};

const Album: FC<AlbumProps> = ({ imageUrls, gridSize = 3, allImageUrls }) => {
    const [selected, setSelected] = useState<string>();
    const [direction, setDirection] = useState<number>(0);
    const [mounted, setMounted] = useState(false);

    const previewList = useMemo(() => allImageUrls || imageUrls, [allImageUrls, imageUrls]);

    const selectedRef = useRef(selected);
    selectedRef.current = selected;

    const previewListRef = useRef(previewList);
    previewListRef.current = previewList;

    const handleSelect = (image: string) => {
        setDirection(0);
        setSelected(image);
    };

    const handleDeselect = () => {
        setSelected(undefined);
    };

    const slideImageLeft = useCallback(() => {
        const cur = selectedRef.current;
        if (!cur) return;
        const list = previewListRef.current;
        const index = list.indexOf(cur);
        if (index <= 0) return;
        setDirection(-1);
        setSelected(list[index - 1]);
    }, []);

    const slideImageRight = useCallback(() => {
        const cur = selectedRef.current;
        if (!cur) return;
        const list = previewListRef.current;
        const index = list.indexOf(cur);
        if (index === -1 || index >= list.length - 1) return;
        setDirection(1);
        setSelected(list[index + 1]);
    }, []);

    // Disable background page scrolling when preview lightbox is open
    useEffect(() => {
        if (selected) {
            const originalBodyOverflow = document.body.style.overflow;
            const originalHtmlOverflow = document.documentElement.style.overflow;
            const originalTouchAction = document.body.style.touchAction;

            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';

            return () => {
                document.body.style.overflow = originalBodyOverflow;
                document.documentElement.style.overflow = originalHtmlOverflow;
                document.body.style.touchAction = originalTouchAction;
            };
        }
    }, [selected]);

    // Preload next and previous images for instant transitions
    useEffect(() => {
        if (!selected) return;
        const idx = previewList.indexOf(selected);
        if (idx > 0) {
            const img = new Image();
            img.src = previewList[idx - 1];
        }
        if (idx < previewList.length - 1) {
            const img = new Image();
            img.src = previewList[idx + 1];
        }
    }, [selected, previewList]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                handleDeselect();
            } else if (e.key === 'ArrowLeft') {
                slideImageLeft();
            } else if (e.key === 'ArrowRight') {
                slideImageRight();
            }
        };

        setMounted(true);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [slideImageLeft, slideImageRight]);

    const gridClass = useMemo(() => {
        if (gridSize === 1) return 'grid-cols-1 justify-items-center';
        if (gridSize === 2) return 'grid-cols-2 justify-items-center';
        return 'lg:grid-cols-3 grid-cols-2 justify-items-center';
    }, [gridSize]);

    const currentIndex = selected ? previewList.indexOf(selected) : -1;

    return (
        <>
            <div className={`grid ${gridClass} gap-4`}>
                {imageUrls.map((imageUrl, index) => (
                    <img
                        onClick={() => handleSelect(imageUrl)}
                        key={index}
                        src={imageUrl}
                        className="rounded object-contain hover:scale-[1.03] scale-100 transition duration-500 cursor-pointer mx-auto max-w-full"
                    />
                ))}
            </div>
            {mounted && createPortal(
                <AnimatePresence>
                    {selected && (
                        <motion.div
                            key="lightbox"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="z-[9999] fixed inset-0 bg-[#1f2021] flex items-center justify-center select-none p-0 overflow-hidden touch-none overscroll-none"
                            onClick={handleDeselect}
                            onWheel={(e) => e.stopPropagation()}
                        >
                            {/* Close button */}
                            <button
                                onClick={handleDeselect}
                                className="z-[10000] absolute top-6 right-6 w-8 h-8 flex items-center justify-center bg-transparent border-none outline-none focus:outline-none text-white/60 hover:text-amber-500 hover:scale-110 active:scale-95 transition-all duration-300 rounded-full cursor-pointer"
                                aria-label="Close"
                            >
                                <span className="material-symbols-outlined text-lg">close</span>
                            </button>

                            {/* Left Navigation Arrow */}
                            {currentIndex > 0 && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        slideImageLeft();
                                    }}
                                    className="z-[10000] hidden md:flex absolute left-4 md:left-8 w-12 h-12 items-center justify-center border border-white/10 bg-white/10 text-white hover:border-amber-600 hover:bg-amber-600 hover:text-white hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] transition-all duration-300 rounded-full shadow-md cursor-pointer"
                                    aria-label="Previous image"
                                >
                                    <span className="material-symbols-outlined text-3xl">chevron_left</span>
                                </button>
                            )}

                            {/* Right Navigation Arrow */}
                            {currentIndex >= 0 && currentIndex < previewList.length - 1 && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        slideImageRight();
                                    }}
                                    className="z-[10000] hidden md:flex absolute right-4 md:right-8 w-12 h-12 items-center justify-center border border-white/10 bg-white/10 text-white hover:border-amber-600 hover:bg-amber-600 hover:text-white hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] transition-all duration-300 rounded-full shadow-md cursor-pointer"
                                    aria-label="Next image"
                                >
                                    <span className="material-symbols-outlined text-3xl">chevron_right</span>
                                </button>
                            )}

                            {/* Mobile Navigation controls at the bottom */}
                            <div className="z-[10000] absolute bottom-8 left-1/2 -translate-x-1/2 flex md:hidden gap-6 items-center">
                                {currentIndex > 0 ? (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            slideImageLeft();
                                        }}
                                        className="w-12 h-12 flex items-center justify-center border border-white/10 bg-white/10 text-white rounded-full shadow-md active:scale-95 transition-transform cursor-pointer"
                                        aria-label="Previous image"
                                    >
                                        <span className="material-symbols-outlined text-3xl">chevron_left</span>
                                    </button>
                                ) : (
                                    <div className="w-12 h-12 opacity-0 pointer-events-none" />
                                )}

                                {currentIndex >= 0 && currentIndex < previewList.length - 1 ? (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            slideImageRight();
                                        }}
                                        className="w-12 h-12 flex items-center justify-center border border-white/10 bg-white/10 text-white rounded-full shadow-md active:scale-95 transition-transform cursor-pointer"
                                        aria-label="Next image"
                                    >
                                        <span className="material-symbols-outlined text-3xl">chevron_right</span>
                                    </button>
                                ) : (
                                    <div className="w-12 h-12 opacity-0 pointer-events-none" />
                                )}
                            </div>

                            {/* Main Active Image container with Directional Sliding */}
                            <div
                                className="group relative w-full h-full flex items-center justify-center overflow-hidden"
                                onClick={(e) => {
                                    if (e.target === e.currentTarget) {
                                        handleDeselect();
                                    }
                                }}
                            >
                                <AnimatePresence initial={false} custom={direction}>
                                    <motion.div
                                        key={selected}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            x: { type: 'spring', stiffness: 320, damping: 32 },
                                            opacity: { duration: 0.22 },
                                            scale: { duration: 0.25 },
                                        }}
                                        drag="x"
                                        dragConstraints={{ left: 0, right: 0 }}
                                        dragElastic={0.7}
                                        onDragEnd={(_e, info) => {
                                            const swipeThreshold = 50;
                                            const velocityThreshold = 400;
                                            if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
                                                slideImageRight();
                                            } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
                                                slideImageLeft();
                                            }
                                        }}
                                        className="absolute inset-0 flex items-center justify-center p-0 cursor-grab active:cursor-grabbing touch-pan-y"
                                        onClick={(e) => {
                                            if (e.target === e.currentTarget) {
                                                handleDeselect();
                                            }
                                        }}
                                    >
                                        <img
                                            src={selected}
                                            alt="Preview"
                                            className="w-full h-full max-w-full max-h-full object-contain select-none pointer-events-none rounded-none"
                                            draggable={false}
                                        />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Image Counter */}
                                <div className="z-[10000] pointer-events-none absolute bottom-24 sm:bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest text-zinc-300 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-sm opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none">
                                    {currentIndex + 1} / {previewList.length}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
};

export default Album;
