import React, { useRef, useState } from 'react';
import Slider, { Settings } from 'react-slick';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

interface CarouselProps {
    images: string[];

    initialSlide?: number;
    settings?: Settings;
    imageClassName?: string;
    className?: string;
    disableDoubleClick?: boolean;
    imageContainerClassName?: string;
}

function Carousel({
    images,
    initialSlide = 0,
    settings: settingsProps = {},
    className,
    disableDoubleClick = false,
    imageContainerClassName,
    imageClassName,
}: CarouselProps) {
    interface SlickArrowProps {
        className?: string;
        style?: React.CSSProperties;
        onClick?: () => void;
    }

    function PrevArrow({ className, style, onClick }: SlickArrowProps) {
        if (style && (style as any).display === 'none') {
            return null;
        }
        return (
            <button
                type="button"
                aria-label="Previous"
                className={twMerge(
                    'slick-arrow slick-prev !absolute !left-8 !top-1/2 !-translate-y-1/2 !z-20 !w-10 !h-10 !rounded-full !bg-white/80 backdrop-blur-sm !text-black !flex !items-center !justify-center hover:!bg-white !shadow-lg !border !border-gray-200 focus:!outline-none transition-colors',
                    className
                )}
                style={{
                    ...style,
                    left: '2rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                }}
                onClick={onClick}
            >
                <span className="text-black material-symbols-outlined text-4xl leading-none">chevron_left</span>
            </button>
        );
    }

    function NextArrow({ className, style, onClick }: SlickArrowProps) {
        if (style && (style as any).display === 'none') {
            return null;
        }
        return (
            <button
                type="button"
                aria-label="Next"
                className={twMerge(
                    'slick-arrow slick-next !absolute !right-8 !top-1/2 !-translate-y-1/2 !z-20 !w-10 !h-10 !rounded-full !bg-white/80 backdrop-blur-sm !text-black !flex !items-center !justify-center hover:!bg-white !shadow-lg !border !border-gray-200 focus:!outline-none transition-colors',
                    className
                )}
                style={{
                    ...style,
                    right: '2rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                }}
                onClick={onClick}
            >
                <span className="text-black material-symbols-outlined text-4xl leading-none">chevron_right</span>
            </button>
        );
    }

    var settings: Settings = {
        ...settingsProps,
        initialSlide,
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                },
            },
            ...(settingsProps?.responsive || []),
        ],
    };

    const [selected, setSelected] = useState<string>();
    const [mounted, setMounted] = useState(false);
    const sliderRef = useRef<Slider>(null);

    React.useEffect(() => {
        setMounted(true);
    }, []);


    const handleSelect = (image: string) => {
        setSelected(image);
    };

    const handleDeselect = () => {
        setSelected(undefined);
    };

    const goToPrev = () => {
        sliderRef.current?.slickPrev();
    };

    const goToNext = () => {
        sliderRef.current?.slickNext();
    };

    return (
        <>
            <Slider ref={sliderRef} {...settings} className={twMerge("relative", className)}>
                {images.map((image, index) => (
                    <div
                        onDoubleClick={disableDoubleClick ? undefined : () => handleSelect(image)}
                        key={index}
                        className={twMerge('w-full px-4 aspect-portrait', imageContainerClassName)}
                    >

                        <img src={image} alt="" className={twMerge('object-cover w-full h-full object-center rounded', imageClassName)} />
                    </div>
                ))}
            </Slider>
            {mounted && createPortal(
                <AnimatePresence>
                    {selected && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="z-[9999] fixed inset-0 bg-[#FAF9F6] flex items-center justify-center select-none p-4 sm:p-12 md:p-16"
                            onClick={handleDeselect}
                        >
                            <button
                                onClick={handleDeselect}
                                className="z-[10000] absolute top-6 right-6 w-9 h-9 flex items-center justify-center bg-black/10 hover:bg-black/20 backdrop-blur-sm border-none outline-none focus:outline-none text-zinc-700 hover:text-black active:scale-95 transition-all duration-300 rounded-full cursor-pointer"
                                aria-label="Close"
                            >
                                <span className="material-symbols-outlined text-xl">close</span>
                            </button>
                            <motion.img
                                src={selected}
                                alt="Preview"
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}

export default Carousel;
