import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaBookOpen } from 'react-icons/fa';

export interface JournalSpread {
    id: number;
    type: 'image' | 'garo-basti';
    L?: string;
    R?: string;
    place: string;
    country: string;
    date?: string;
    note?: string;
}

const defaultSpreads: JournalSpread[] = [
    { 
        id: 1, 
        type: 'image',
        L: '/images/journals/2L.jpg', 
        R: '/images/journals/2R.jpg', 
        place: 'Bangalore', 
        country: 'India', 
        date: 'Monsoon 2024', 
        note: 'Cafes, specialty coffee & metro rides' 
    },
    { 
        id: 2, 
        type: 'image',
        L: '/images/journals/6L.jpg', 
        R: '/images/journals/6R.jpg', 
        place: 'Chennai', 
        country: 'India', 
        date: 'Summer 2025', 
        note: 'Filter kaapi, coastline & train stamps' 
    },
    { 
        id: 3, 
        type: 'garo-basti',
        place: 'Garo Basti', 
        country: 'Assam, India', 
        date: 'Winter 2019', 
        note: 'Tea gardens, Royal Enfield rides & endless green trails' 
    }
];

// --- Chennai-Themed Aesthetic Scrapbook Elements ---

// 0. Authentic Textured Paper Background with Grain & Fibers
const TexturedPaperBackground = ({ side }: { side: 'L' | 'R' }) => (
    <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* 1. Base Warm Parchment Color & Organic Lighting */}
        <div 
            className="absolute inset-0"
            style={{
                backgroundColor: '#f5edd8',
                backgroundImage: side === 'L' 
                    ? 'radial-gradient(ellipse at 70% 45%, #faf4e8 0%, #f3ebdb 55%, #ede1cb 100%)'
                    : 'radial-gradient(ellipse at 30% 45%, #faf4e8 0%, #f3ebdb 55%, #ede1cb 100%)'
            }}
        />

        {/* 2. Micro Paper Texture / Fine Noise */}
        <div 
            className="absolute inset-0 opacity-40 mix-blend-multiply"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.5 0 0 0 0 0.42 0 0 0 0 0.32 0 0 0 0.4 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperGrain)'/%3E%3C/svg%3E")`,
                backgroundSize: '200px 200px'
            }}
        />

        {/* 3. Subtle Paper Fiber Flecks */}
        <div 
            className="absolute inset-0 opacity-20 mix-blend-color-burn"
            style={{
                backgroundImage: `
                    radial-gradient(rgba(100, 70, 35, 0.4) 1px, transparent 1px),
                    radial-gradient(rgba(80, 50, 20, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '28px 28px, 43px 43px',
                backgroundPosition: '0 0, 15px 22px'
            }}
        />

        {/* 4. Natural Spine Depth & Edge Vignette */}
        <div 
            className={`absolute inset-0 ${
                side === 'L'
                    ? 'bg-gradient-to-r from-black/8 via-transparent to-black/10'
                    : 'bg-gradient-to-l from-black/8 via-transparent to-black/10'
            }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/4 via-transparent to-black/5" />
    </div>
);

// 1. Paper Lace Doily Rosette SVG
const PaperLaceDoily = ({ className = "" }: { className?: string }) => (
    <div className={`pointer-events-none select-none ${className}`}>
        <svg viewBox="0 0 200 200" className="w-full h-full text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]" fill="currentColor">
            <circle cx="100" cy="100" r="94" fill="#faf8f5" stroke="#efe9de" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="82" fill="none" stroke="#e8dfce" strokeWidth="2" />
            <circle cx="100" cy="100" r="68" fill="#fdfcfb" stroke="#e0d5c1" strokeWidth="1" strokeDasharray="2 4" />
            {/* Scalloped Petal Rings */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <g key={deg} transform={`rotate(${deg} 100 100)`}>
                    <circle cx="100" cy="12" r="10" fill="#fcfbfa" stroke="#e5dcce" strokeWidth="1" />
                    <circle cx="100" cy="12" r="4" fill="#e8dfd0" />
                    <circle cx="100" cy="36" r="3" fill="#e8dfd0" />
                    <path d="M96 50 Q100 42 104 50 T100 62 Z" fill="#eee5d6" opacity="0.6" />
                </g>
            ))}
        </svg>
    </div>
);

// 2. Brown Kraft Cardboard Scrap
const KraftCard = ({ className = "" }: { className?: string }) => (
    <div 
        className={`pointer-events-none select-none rounded-[1px] shadow-[0_3px_8px_rgba(0,0,0,0.12)] border border-[#a87a46]/30 ${className}`}
        style={{
            backgroundColor: '#c0935e',
            backgroundImage: 'radial-gradient(rgba(80, 45, 15, 0.15) 1px, transparent 0)',
            backgroundSize: '8px 8px'
        }}
    />
);

// 3. Embroidered Canvas Fabric Patch (Exact replica of "chennai" patch in 6L.jpg)
const EmbroideredFabricPatch = ({ text = "garo basti", className = "" }: { text?: string; className?: string }) => (
    <div 
        className={`relative inline-flex items-center justify-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-[1px] shadow-[0_4px_10px_rgba(0,0,0,0.18)] select-none ${className}`}
        style={{
            backgroundColor: '#cca370',
            backgroundImage: `
                linear-gradient(45deg, rgba(80,45,15,0.08) 25%, transparent 25%),
                linear-gradient(-45deg, rgba(80,45,15,0.08) 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, rgba(80,45,15,0.08) 75%),
                linear-gradient(-45deg, transparent 75%, rgba(80,45,15,0.08) 75%)
            `,
            backgroundSize: '6px 6px',
            border: '2px dashed rgba(85, 45, 10, 0.45)'
        }}
    >
        <span 
            className="font-serif italic font-black text-base sm:text-xl md:text-2xl text-[#1c1208] tracking-wide"
            style={{
                fontFamily: "'Playfair Display', Georgia, cursive, serif",
                textShadow: '0.5px 0.5px 0px rgba(255,255,255,0.3)'
            }}
        >
            {text}
        </span>
    </div>
);

// 4. Daisy Floral Washi Tape
const DaisyTape = ({ className = "" }: { className?: string }) => (
    <div 
        className={`pointer-events-none select-none shadow-[0_2px_6px_rgba(0,0,0,0.14)] opacity-95 ${className}`}
        style={{
            backgroundColor: '#f5edd8',
            backgroundImage: `
                radial-gradient(#e0a13c 2px, transparent 2px),
                radial-gradient(circle at 50% 50%, #ffffff 5px, transparent 5px)
            `,
            backgroundSize: '18px 18px',
            backgroundPosition: '0 0, 9px 9px'
        }}
    />
);

// 5. Retro Die-Cut Sticker ("Main Character Energy" / "Tea Trail Vibes")
const RetroDieCutSticker = ({ text = "Main Character Energy", className = "" }: { text?: string; className?: string }) => (
    <div className={`pointer-events-none select-none inline-block ${className}`}>
        <div 
            className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white border-2 border-white shadow-[0_4px_12px_rgba(230,80,120,0.25)] transform -rotate-3"
            style={{
                background: 'linear-gradient(135deg, #fff0f5 0%, #ffe4ec 100%)'
            }}
        >
            <span 
                className="font-marker text-[9px] sm:text-xs md:text-sm text-[#e0457b] tracking-wider uppercase flex items-center gap-1 font-bold"
                style={{
                    textShadow: '1px 1px 0px #ffffff, 2px 2px 0px rgba(220,50,100,0.3)'
                }}
            >
                <span>✦</span>
                <span>{text}</span>
                <span>✦</span>
            </span>
        </div>
    </div>
);

// 6. Air India / Vistara Boarding Pass Snippet with Barcode (Exact replica from 6L/6R)
const BoardingPassSnippet = ({
    from = "GAU",
    to = "DEL",
    passenger = "CHINTU NICK",
    date = "16JAN19",
    flight = "AI 764156",
    className = ""
}: {
    from?: string;
    to?: string;
    passenger?: string;
    date?: string;
    flight?: string;
    className?: string;
}) => (
    <div className={`bg-[#fbf9f4] p-1.5 sm:p-2.5 rounded-[1px] shadow-[0_3px_8px_rgba(0,0,0,0.12)] border border-[#ded5c2] font-mono select-none ${className}`}>
        {/* Airline Banner */}
        <div className="flex items-center justify-between border-b border-zinc-300 pb-1 mb-1">
            <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-red-600 flex items-center justify-center text-white text-[6px] font-bold">
                    ✈
                </div>
                <div className="flex flex-col">
                    <span className="text-[8px] sm:text-[9.5px] font-black text-red-700 leading-none tracking-tighter">AIR INDIA</span>
                    <span className="text-[5px] sm:text-[6px] text-zinc-500 leading-none">STAR ALLIANCE</span>
                </div>
            </div>
            <span className="text-[8px] sm:text-[10px] font-black text-zinc-800 bg-zinc-200 px-1 py-0.2 rounded-sm">40</span>
        </div>

        {/* Flight Details */}
        <div className="text-[7px] sm:text-[8.5px] leading-tight text-zinc-700 space-y-0.5">
            <div className="flex justify-between font-bold text-zinc-900">
                <span>{from} &rarr; {to}</span>
                <span>{flight}</span>
            </div>
            <div className="truncate text-zinc-600">{passenger}</div>
            <div className="flex justify-between text-[6px] sm:text-[7px] text-zinc-500 pt-0.5">
                <span>PRINT: {date}</span>
                <span>1/15KG</span>
            </div>
        </div>

        {/* Realistic Barcode */}
        <div className="mt-1 pt-0.5 border-t border-dashed border-zinc-300 flex flex-col items-center">
            <div className="flex items-center gap-[1px] h-3 sm:h-4">
                {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2, 4, 1, 2].map((w, i) => (
                    <div 
                        key={i} 
                        className="bg-zinc-800 h-full" 
                        style={{ width: `${w}px` }} 
                    />
                ))}
            </div>
            <span className="text-[6px] text-zinc-500 font-mono tracking-widest mt-0.5">0 098 764156</span>
        </div>
    </div>
);

// 7. Dark Green & Gold Tea Estate / Bistro Emblem (Like Toscano in 6L)
const ToscanoEstateEmblem = ({
    title = "Garo Basti",
    subtitle = "Tea Estate | Assam Valley",
    className = ""
}: {
    title?: string;
    subtitle?: string;
    className?: string;
}) => (
    <div className={`bg-[#203e22] text-amber-100 p-1.5 sm:p-2 rounded-sm shadow-[0_4px_12px_rgba(0,0,0,0.22)] border-2 border-[#d4af37] text-center select-none ${className}`}>
        <div className="border border-[#d4af37]/60 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-[1px]">
            <h5 
                className="font-serif italic font-bold text-xs sm:text-sm md:text-base text-[#f0d078] tracking-wider leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
                ❧ {title} ❧
            </h5>
            <p className="text-[6.5px] sm:text-[7.5px] font-sans uppercase tracking-widest text-amber-200/90 mt-0.5">
                {subtitle}
            </p>
        </div>
    </div>
);

// 8. White Restaurant / Sweets Oval Sticker (Like A2B in 6L)
const OvalRestaurantSticker = ({ text = "A2B", subtext = "TEA & SNACKS", className = "" }: { text?: string; subtext?: string; className?: string }) => (
    <div className={`bg-white px-2 py-0.5 sm:py-1 rounded-full border-2 border-[#1e4b8a] text-center shadow-[0_2px_6px_rgba(0,0,0,0.12)] select-none ${className}`}>
        <span className="font-sans font-black text-[10px] sm:text-xs md:text-sm text-[#1e4b8a] block leading-none">{text}</span>
        <span className="text-[5.5px] sm:text-[6.5px] font-bold text-[#e63946] uppercase tracking-tighter block mt-0.5">{subtext}</span>
    </div>
);

// 9. Vintage Tax Invoice / Cloth Napkin Patch (Like ZARA & SOWL in 6R)
const NapkinInvoiceScrap = ({ className = "" }: { className?: string }) => (
    <div className={`bg-[#f4efe6] p-1.5 rounded-[1px] shadow-sm border border-zinc-300/80 font-serif select-none ${className}`}>
        <span className="font-serif font-black text-[10px] sm:text-xs tracking-widest text-zinc-900 block leading-none">ASSAM TEA</span>
        <span className="text-[5.5px] text-zinc-500 font-mono uppercase tracking-wider block mt-0.5">ESTATE TAX INVOICE</span>
    </div>
);

// 10. Clean Chennai-Styled Polaroid Photo Component
const ChennaiPolaroid = ({
    src,
    alt = "Journal photo",
    rotateDeg = "rotate-0",
    aspectRatio = "aspect-[3/4]",
    className = ""
}: {
    src: string;
    alt?: string;
    rotateDeg?: string;
    aspectRatio?: string;
    className?: string;
}) => (
    <div 
        className={`relative group/polaroid select-none transition-transform duration-300 hover:scale-[1.02] hover:z-30 ${rotateDeg} ${className}`}
    >
        {/* Polaroid White Photo Paper Frame */}
        <div className="bg-[#ffffff] p-1 sm:p-2 pb-3 sm:pb-5 rounded-[2px] shadow-[0_6px_18px_rgba(30,15,5,0.16)] border border-[#e5ded0]">
            <div className={`relative overflow-hidden bg-zinc-900 ${aspectRatio} rounded-[1px] shadow-inner`}>
                <img 
                    src={src} 
                    alt={alt} 
                    className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 group-hover/polaroid:scale-105"
                />
            </div>
        </div>
    </div>
);

// Render Individual Page Content for Spreads
const SpreadPage = ({
    spread,
    side
}: {
    spread: JournalSpread;
    side: 'L' | 'R';
}) => {
    // 1. Static Image Spreads (Bangalore, Chennai)
    if (spread.type === 'image') {
        const imageSrc = side === 'L' ? spread.L : spread.R;
        return (
            <div className="relative h-full w-full overflow-hidden bg-[#faf8f5]">
                {imageSrc && (
                    <img 
                        src={imageSrc} 
                        alt={`${spread.place} journal ${side} spread`} 
                        className="h-full w-full object-cover select-none pointer-events-none"
                    />
                )}
                <div 
                    className={`absolute inset-0 pointer-events-none ${
                        side === 'L' 
                            ? 'bg-gradient-to-r from-black/5 via-transparent to-transparent' 
                            : 'bg-gradient-to-l from-black/5 via-transparent to-transparent'
                    }`} 
                />
            </div>
        );
    }

    // 2. Single Unified Garo Basti Spread (Exact Chennai 6L & 6R Structure & Aesthetic)
    if (spread.type === 'garo-basti') {
        if (side === 'L') {
            return (
                <div className="relative h-full w-full p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
                    {/* Authentic Textured Paper Background */}
                    <TexturedPaperBackground side="L" />

                    {/* Background Vintage Botanical Rose (Bottom Right corner) */}
                    <div className="absolute bottom-1 right-2 opacity-20 pointer-events-none select-none text-rose-900 font-serif text-3xl sm:text-4xl z-10">
                        ❦
                    </div>

                    {/* Paper Lace Doily on Mid-Left */}
                    <PaperLaceDoily className="absolute -left-6 top-6 w-32 h-32 sm:w-44 sm:h-44 opacity-85 -rotate-12 z-10" />

                    {/* Brown Kraft Paper backing top-left */}
                    <KraftCard className="absolute left-4 top-3 w-16 h-24 sm:w-24 sm:h-32 -rotate-3 z-10" />

                    {/* Top Row: Bistro badge & Squad Polaroid on left, Main Bike Photo on right */}
                    <div className="relative z-10 grid grid-cols-12 gap-1.5 sm:gap-2 items-start">
                        {/* Top-Left: Embroidered Bistro Badge + Squad mini-polaroid */}
                        <div className="col-span-5 flex flex-col gap-1.5 pt-0.5">
                            <div className="bg-[#fcfbf9] px-1.5 sm:px-2 py-1 rounded-[1px] border-2 border-dashed border-zinc-800 shadow-sm text-center -rotate-2">
                                <span className="font-marker text-[8px] sm:text-[10px] text-zinc-900 block leading-tight">The BISTRO</span>
                                <span className="font-marker text-[10px] sm:text-xs text-zinc-950 font-black tracking-widest block leading-none">GRAPH</span>
                            </div>

                            {/* Squad Group Photo */}
                            <ChennaiPolaroid
                                src="/images/journals/garo-basti/garo-basti-3.webp"
                                alt="4 Friends group portrait"
                                rotateDeg="-rotate-2"
                                aspectRatio="aspect-[4/3]"
                            />
                        </div>

                        {/* Top-Right: Main Portrait Polaroid Photo (Bike Rider) */}
                        <div className="col-span-7 pl-1">
                            <ChennaiPolaroid
                                src="/images/journals/garo-basti/garo-basti-1.webp"
                                alt="Royal Enfield ride in Assam"
                                rotateDeg="rotate-1"
                                aspectRatio="aspect-[3/4]"
                            />
                        </div>
                    </div>

                    {/* Center Layer: Toscano Dark Green Badge & A2B Sticker */}
                    <div className="relative z-20 -my-1.5 flex items-center justify-between px-1">
                        <ToscanoEstateEmblem 
                            title="Garo Basti"
                            subtitle="TEA ESTATE | ASSAM VALLEY"
                            className="w-32 sm:w-44 -rotate-1"
                        />
                        <OvalRestaurantSticker 
                            text="A2B"
                            subtext="VEG. SNACKS"
                            className="rotate-6 -ml-3 sm:-ml-4"
                        />
                    </div>

                    {/* Bottom Row: Air India Boarding Pass & Stitched Fabric Patch */}
                    <div className="relative z-10 grid grid-cols-12 gap-1.5 sm:gap-2 items-end pt-1">
                        {/* Bottom-Left: Boarding Pass */}
                        <div className="col-span-6">
                            <BoardingPassSnippet
                                from="GAU"
                                to="DEL"
                                passenger="CHINTU NICK"
                                date="16JAN19"
                                flight="AI 764156"
                                className="-rotate-1"
                            />
                        </div>

                        {/* Bottom-Right: Piggyback Photo + Embroidered Fabric "Garo Basti" Tag */}
                        <div className="col-span-6 flex flex-col items-end gap-1 pb-1">
                            <div className="w-full pl-2">
                                <ChennaiPolaroid
                                    src="/images/journals/garo-basti/garo-basti-7.webp"
                                    alt="Piggyback in tea garden"
                                    rotateDeg="rotate-2"
                                    aspectRatio="aspect-[4/3]"
                                />
                            </div>
                            <EmbroideredFabricPatch 
                                text="garo basti" 
                                className="rotate-[-2deg] mt-0.5" 
                            />
                        </div>
                    </div>
                </div>
            );
        } else {
            // Right Side (Exact replica of Chennai 6R layout)
            return (
                <div className="relative h-full w-full p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden">
                    {/* Authentic Textured Paper Background */}
                    <TexturedPaperBackground side="R" />

                    {/* Paper Lace Doily on Mid-Left */}
                    <PaperLaceDoily className="absolute -left-6 bottom-8 w-28 h-28 sm:w-40 sm:h-40 opacity-80 rotate-45 z-10" />

                    {/* Brown Kraft Paper on Mid-Top */}
                    <KraftCard className="absolute left-12 sm:left-16 top-6 sm:top-10 w-14 h-24 sm:w-20 sm:h-36 rotate-2 z-10" />

                    {/* Top Row: Photo on Left, Boarding Ticket on Right */}
                    <div className="relative z-10 grid grid-cols-12 gap-1.5 sm:gap-2 items-start">
                        {/* Top-Left: Portrait Polaroid Photo (Girl in Hooded Coat) */}
                        <div className="col-span-6 pr-1">
                            <ChennaiPolaroid
                                src="/images/journals/garo-basti/garo-basti-6.webp"
                                alt="Morning in the tea hills"
                                rotateDeg="-rotate-2"
                                aspectRatio="aspect-[3/4]"
                            />
                        </div>

                        {/* Top-Right: Vistara Boarding Pass Ticket */}
                        <div className="col-span-6 pl-1">
                            <div className="bg-[#fbf9f4] p-1.5 sm:p-2 rounded-[1px] shadow-[0_3px_8px_rgba(0,0,0,0.12)] border border-[#ded5c2] font-mono text-[6.5px] sm:text-[8.5px] text-zinc-700 rotate-1">
                                <div className="flex justify-between border-b border-zinc-300 pb-0.5 mb-0.5 font-bold">
                                    <span>JAIN / SAANVI</span>
                                    <span>1/11KG</span>
                                </div>
                                <div className="flex justify-between text-zinc-600 text-[6px] sm:text-[7.5px]">
                                    <span>ASSAM &bull; UK833</span>
                                    <span>16JAN 07:45</span>
                                </div>
                                {/* Purple Vistara Stripe */}
                                <div className="my-1 py-0.5 px-1 bg-[#531b4b] text-white flex items-center justify-between text-[6.5px] sm:text-[7px] font-sans rounded-[1px]">
                                    <span className="font-bold">vistara</span>
                                    <span className="text-[4.5px] sm:text-[5px]">Fly the new feeling</span>
                                </div>
                                <div className="flex items-center justify-center h-2.5 sm:h-3 gap-[1px]">
                                    {[2,1,3,2,1,4,1,2,3,1,2,4,2,1,3].map((w, i) => (
                                        <div key={i} className="bg-zinc-800 h-full" style={{ width: `${w}px` }} />
                                    ))}
                                </div>
                            </div>

                            {/* Trail / Swing photo thumbnail */}
                            <div className="mt-1.5">
                                <ChennaiPolaroid
                                    src="/images/journals/garo-basti/garo-basti-4.webp"
                                    alt="Tea estate trail walk"
                                    rotateDeg="rotate-2"
                                    aspectRatio="aspect-[4/3]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Center Layer: Daisy Washi Tape & Retro Die-Cut Sticker */}
                    <div className="relative z-20 flex items-center justify-between px-1 sm:px-2 -my-1.5">
                        {/* Die-Cut Pop Sticker */}
                        <RetroDieCutSticker 
                            text="Main Character Energy" 
                            className="-rotate-3"
                        />

                        {/* Daisy Floral Tape Strip */}
                        <DaisyTape className="w-10 sm:w-16 h-3.5 sm:h-5 -rotate-6" />
                    </div>

                    {/* Bottom Row: Cafe Receipts on Left, Action Photos on Right */}
                    <div className="relative z-10 grid grid-cols-12 gap-1.5 sm:gap-2 items-end pt-1">
                        {/* Bottom-Left: ZARA Invoice, Ananda Bhavan Sticker & Swing Photo */}
                        <div className="col-span-5 flex flex-col gap-1 pb-1">
                            <ChennaiPolaroid
                                src="/images/journals/garo-basti/garo-basti-10.webp"
                                alt="Tree swing golden hour"
                                rotateDeg="-rotate-2"
                                aspectRatio="aspect-[4/3]"
                            />
                            <div className="flex items-center gap-1">
                                <NapkinInvoiceScrap className="-rotate-2 scale-90 origin-left" />
                                <OvalRestaurantSticker 
                                    text="Ananda" 
                                    subtext="SNACKS" 
                                    className="rotate-2 scale-90" 
                                />
                            </div>
                        </div>

                        {/* Bottom-Right: Main Action Jumping Photo + Karate Kick */}
                        <div className="col-span-7 pl-1">
                            <div className="flex flex-col gap-1.5">
                                <ChennaiPolaroid
                                    src="/images/journals/garo-basti/garo-basti-2.webp"
                                    alt="Jumping in tea garden"
                                    rotateDeg="rotate-1"
                                    aspectRatio="aspect-[4/3]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    }

    return null;
};

export default function JournalBook() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipping, setIsFlipping] = useState(false);
    const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
    const [prevIndex, setPrevIndex] = useState(0);

    const total = defaultSpreads.length;
    const safeCurrentIndex = total > 0 ? Math.min(Math.max(0, currentIndex), total - 1) : 0;
    const safePrevIndex = total > 0 ? Math.min(Math.max(0, prevIndex), total - 1) : 0;
    const current = defaultSpreads[safeCurrentIndex] || defaultSpreads[0];
    const previous = defaultSpreads[safePrevIndex] || defaultSpreads[0];

    const flip = (direction: 'next' | 'prev') => {
        if (isFlipping) return;

        if (direction === 'next') {
            if (currentIndex >= total - 1) {
                setPrevIndex(currentIndex);
                setFlipDirection('next');
                setIsFlipping(true);
                setCurrentIndex(0);
            } else {
                setPrevIndex(currentIndex);
                setFlipDirection('next');
                setIsFlipping(true);
                setCurrentIndex(currentIndex + 1);
            }
        } else {
            if (currentIndex <= 0) {
                setPrevIndex(currentIndex);
                setFlipDirection('prev');
                setIsFlipping(true);
                setCurrentIndex(total - 1);
            } else {
                setPrevIndex(currentIndex);
                setFlipDirection('prev');
                setIsFlipping(true);
                setCurrentIndex(currentIndex - 1);
            }
        }
    };

    const handleBookClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        if (clickX < rect.width / 2) {
            flip('prev');
        } else {
            flip('next');
        }
    };

    const goToSpread = (idx: number) => {
        if (isFlipping || idx === currentIndex) return;
        setPrevIndex(currentIndex);
        setFlipDirection(idx > currentIndex ? 'next' : 'prev');
        setIsFlipping(true);
        setCurrentIndex(idx);
    };

    return (
        <section className="my-28 relative z-20">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto px-4 mb-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-800/10 border border-amber-800/20 text-amber-900 font-typewriter text-xs uppercase tracking-widest font-bold mb-3">
                    <FaBookOpen className="text-amber-700" />
                    <span>OFF THE CLOCK</span>
                </div>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#3b1d11] font-bold tracking-tight leading-tight">
                    From my journals
                </h2>
                <p className="font-handwriting text-xl sm:text-2xl text-amber-950/80 mt-3 flex items-center justify-center gap-2">
                    <span>I keep a travel journal wherever I go. Flip through a few spreads</span>
                    <span className="font-sans text-amber-800 text-lg">&rarr;</span>
                </p>
            </div>

            {/* 3D Interactive Open Journal Book */}
            <div className="flex flex-col items-center justify-center px-4">
                <div className="w-full max-w-[800px] relative">
                    {/* Floating decorative prompt */}
                    <div className="absolute -top-5 left-6 z-30 font-handwriting text-sm text-amber-900/70 rotate-[-6deg] select-none hidden sm:block">
                        ✎ tap left / right page to flip spreads
                    </div>

                    <div 
                        className="relative w-full cursor-pointer select-none rounded-[6px] shadow-[0_28px_65px_rgba(40,20,10,0.22)] border border-amber-900/15 overflow-hidden bg-[#faf7f2] transform -rotate-1 hover:rotate-0 transition-transform duration-500 ease-out group"
                        style={{
                            aspectRatio: '760 / 543',
                            perspective: '2400px',
                            touchAction: 'pan-y'
                        }}
                        onClick={handleBookClick}
                    >
                        {/* Static Left Page (Current Spread) */}
                        <div 
                            className="absolute top-0 left-0 h-full w-1/2 overflow-hidden bg-[#faf8f5]"
                            style={{
                                transform: 'translateZ(0)',
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden'
                            }}
                        >
                            <SpreadPage 
                                spread={current} 
                                side="L" 
                            />
                        </div>

                        {/* Static Right Page (Current Spread) */}
                        <div 
                            className="absolute top-0 left-1/2 h-full w-1/2 overflow-hidden bg-[#faf8f5]"
                            style={{
                                transform: 'translateZ(0)',
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden'
                            }}
                        >
                            <SpreadPage 
                                spread={current} 
                                side="R" 
                            />
                        </div>

                        {/* Center Binding Crease Realistic Gradient */}
                        <div 
                            aria-hidden="true" 
                            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-16 -translate-x-1/2"
                            style={{
                                background: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0.12) 52%, rgba(0,0,0,0) 100%)'
                            }}
                        />

                        {/* Center Thread / Spine Ribbon */}
                        <div 
                            aria-hidden="true" 
                            className="pointer-events-none absolute inset-y-0 left-1/2 z-25 w-[1.5px] -translate-x-1/2 bg-amber-900/30 shadow-sm"
                        />

                        {/* Flipping Leaf Animation */}
                        <AnimatePresence>
                            {isFlipping && (
                                <motion.div
                                    key={`${currentIndex}-${flipDirection}`}
                                    className="absolute left-1/2 top-0 z-30 h-full w-1/2"
                                    style={{
                                        transformOrigin: 'left center',
                                        transformStyle: 'preserve-3d',
                                        willChange: 'transform'
                                    }}
                                    initial={{ rotateY: flipDirection === 'next' ? 0 : -180 }}
                                    animate={{ rotateY: flipDirection === 'next' ? -180 : 0 }}
                                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                    onAnimationComplete={() => setIsFlipping(false)}
                                >
                                    {/* Front of leaf */}
                                    <div 
                                        className="absolute inset-0 overflow-hidden bg-[#faf8f5]"
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            WebkitBackfaceVisibility: 'hidden'
                                        }}
                                    >
                                        <SpreadPage 
                                            spread={flipDirection === 'next' ? previous : current} 
                                            side="R" 
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-black/15 to-transparent pointer-events-none" />
                                    </div>

                                    {/* Back of leaf */}
                                    <div 
                                        className="absolute inset-0 overflow-hidden bg-[#faf8f5]"
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            WebkitBackfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)'
                                        }}
                                    >
                                        <SpreadPage 
                                            spread={flipDirection === 'next' ? current : previous} 
                                            side="L" 
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-l from-black/15 to-transparent pointer-events-none" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Perimeter Book Border & Depth Ring */}
                        <div 
                            aria-hidden="true" 
                            className="pointer-events-none absolute inset-0 z-40 rounded-[6px] ring-1 ring-black/10"
                        />

                        {/* Page Turn Hint Buttons (Appear on Hover) */}
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 z-40 opacity-0 group-hover:opacity-90 transition-opacity duration-300">
                            <button
                                type="button"
                                aria-label="Previous spread"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    flip('prev');
                                }}
                                className="w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-transform active:scale-95 shadow-lg"
                            >
                                <FaChevronLeft className="text-sm -translate-x-0.5" />
                            </button>
                        </div>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 z-40 opacity-0 group-hover:opacity-90 transition-opacity duration-300">
                            <button
                                type="button"
                                aria-label="Next spread"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    flip('next');
                                }}
                                className="w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-transform active:scale-95 shadow-lg"
                            >
                                <FaChevronRight className="text-sm translate-x-0.5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Spread Navigation & Location Pills */}
                <div className="mt-8 flex flex-col md:flex-row items-center justify-between w-full max-w-[800px] gap-3">
                    {/* Location Pills - all in one single line without scrollbar */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 no-scrollbar">
                        {defaultSpreads.map((spread, idx) => {
                            const isActive = idx === safeCurrentIndex;
                            return (
                                <button
                                    key={spread.id}
                                    type="button"
                                    onClick={() => goToSpread(idx)}
                                    className={`px-3 py-1 rounded-full font-typewriter text-xs shrink-0 whitespace-nowrap transition-all duration-200 ${
                                        isActive
                                            ? 'bg-amber-900 text-amber-50 shadow-sm font-bold scale-105'
                                            : 'bg-amber-100/80 text-amber-900/80 hover:bg-amber-200/90 border border-amber-900/10'
                                    }`}
                                >
                                    <span>{spread.place}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Page counter badge */}
                    <div className="flex items-center gap-1.5 font-typewriter text-xs text-amber-950/70 shrink-0 whitespace-nowrap">
                        <span className="font-bold text-amber-900">SPREAD {safeCurrentIndex + 1}</span>
                        <span>/</span>
                        <span>{total}</span>
                        <span className="text-amber-800/40">·</span>
                        <span className="uppercase text-amber-800 font-bold">{current.place}, {current.country}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}



