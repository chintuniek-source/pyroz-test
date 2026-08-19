import Link from 'next/link';
import React, { useRef, useState } from 'react';
import Slider, { Settings } from 'react-slick';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

interface CarouselItem {
    image: string;
    title: string;
    description: string;
    link: string;
}

interface CarouselV2Props {
    items: CarouselItem[];
    initialSlide?: number;
    settings?: Settings;
    imageClassName?: string;
    className?: string;
    disableDoubleClick?: boolean;
    imageContainerClassName?: string;
}

function CarouselV2({
    items,
    initialSlide = 0,
    settings: settingsProps = {},
    className,
    disableDoubleClick = false,
    imageContainerClassName,
    imageClassName,
}: CarouselV2Props) {
    const [currentSlide, setCurrentSlide] = useState(initialSlide);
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
                    'group slick-arrow slick-prev !absolute !left-2 md:!left-6 !top-1/2 !-translate-y-1/2 !z-20 !w-10 !h-10 !rounded-full !border !border-black/10 !bg-white/80 !backdrop-blur-md !text-zinc-800 !flex !items-center !justify-center hover:!border-amber-600 hover:!text-amber-600 focus:!outline-none !shadow-md transition-all duration-300',
                    className
                )}
                style={{
                    ...style,
                    display: 'flex',
                    top: '50%',
                    transform: 'translateY(-50%)',
                }}
                onClick={onClick}
            >
                <span className="!text-zinc-800 group-hover:!text-amber-600 material-symbols-outlined !text-2xl !leading-none">chevron_left</span>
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
                    'group slick-arrow slick-next !absolute !right-2 md:!right-6 !top-1/2 !-translate-y-1/2 !z-20 !w-10 !h-10 !rounded-full !border !border-black/10 !bg-white/80 !backdrop-blur-md !text-zinc-800 !flex !items-center !justify-center hover:!border-amber-600 hover:!text-amber-600 focus:!outline-none !shadow-md transition-all duration-300',
                    className
                )}
                style={{
                    ...style,
                    display: 'flex',
                    right: 'auto',
                    top: '50%',
                    transform: 'translateY(-50%)',
                }}
                onClick={onClick}
            >
                <span className="!text-zinc-800 group-hover:!text-amber-600 material-symbols-outlined !text-2xl !leading-none">chevron_right</span>
            </button>
        );
    }

    var settings: Settings = {
        initialSlide,
        dots: true,
        infinite: true,
        speed: 600,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        arrows: true,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        beforeChange: (current, next) => setCurrentSlide(next),
        ...settingsProps,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                    dots: false,
                },
            },
            ...(settingsProps?.responsive || []),
        ],
    };

    const sliderRef = useRef<Slider>(null);

    return (
        <div className="relative">
            <Slider ref={sliderRef} {...settings} className={twMerge("relative py-4 px-0 -mx-5 sm:mx-0 sm:px-16 md:px-24", className)}>
                {items.map((item, index) => (
                    <div key={index} className="px-1.5 sm:px-3">
                        <Link href={item.link} className="block group">
                            <motion.div
                                className={twMerge(
                                    'w-full relative flex flex-col aspect-portrait rounded-2xl overflow-hidden border border-black/[0.04] hover:border-black/[0.1] bg-white/40 shadow-md transition-all duration-500',
                                    imageContainerClassName
                                )}
                            >
                                <div className="w-full h-full overflow-hidden absolute inset-0">
                                    <img 
                                        src={item.image} 
                                        alt={item.title} 
                                        className={twMerge(
                                            'object-cover w-full h-full object-center transition-transform duration-700 ease-out group-hover:scale-105', 
                                            imageClassName
                                        )} 
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-500"></div>
                                <div className="flex flex-col gap-2 p-6 absolute bottom-0 left-0 right-0 text-white z-10">
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-amber-400">Explore Item</span>
                                    <h3 className="text-2xl font-bold font-display leading-tight">{item.title}</h3>
                                    {item.description && (
                                        <p className="text-sm text-zinc-200 font-sans line-clamp-2 leading-relaxed mt-1">{item.description}</p>
                                    )}
                                </div>
                            </motion.div>
                        </Link>
                    </div>
                ))}
            </Slider>
            
            {/* Custom pill indicator positioned below the slider on mobile view */}
            <div className="flex sm:hidden justify-center mt-4">
                <div className="px-4 py-1.5 rounded-full bg-zinc-200/90 backdrop-blur-sm border border-black/5 text-xs font-sans font-bold text-zinc-700 tracking-wider shadow-sm">
                    {currentSlide + 1} / {items.length}
                </div>
            </div>
        </div>
    );
}

export default CarouselV2;
