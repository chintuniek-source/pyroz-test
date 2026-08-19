import Link from 'next/link';
import Container from './container';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ dark }: { dark?: boolean }) => {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const isLinkActive = (path: string) => {
        return router.pathname === path;
    };

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        closed: {
            opacity: 0,
            y: -8,
            transition: {
                duration: 0.15,
                ease: 'easeInOut' as any
            }
        },
        open: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.25,
                ease: 'easeOut' as any
            }
        }
    };

    return (
        <header className={`sticky top-0 z-50 w-full py-4 px-4 backdrop-blur-md transform-gpu transition-colors duration-300 ${
            dark 
                ? 'bg-[#020617]/90 border-b border-white/[0.08] text-zinc-100' 
                : 'bg-[#faf9f6]/90 border-b border-black/[0.06] text-[#18181b]'
        }`}>
            <Container className="flex justify-between items-center py-1 relative">
                <h2 className="text-2xl font-bold tracking-tight">
                    <Link 
                        href="/" 
                        className={`font-display bg-clip-text text-transparent bg-gradient-to-r hover:opacity-85 transition-all ${
                            dark 
                                ? 'from-zinc-100 via-zinc-200 to-zinc-400' 
                                : 'from-zinc-900 via-zinc-800 to-zinc-600'
                        }`}
                    >
                        Pyroz
                    </Link>
                </h2>
                
                {/* Desktop navigation */}
                <nav className="hidden md:flex items-center text-sm gap-8 font-medium">
                    <Link 
                        href="/Tabloid" 
                        className={`transition-colors relative py-1 ${
                            isLinkActive('/Tabloid') 
                                ? (dark ? 'text-purple-400 font-semibold' : 'text-amber-700 font-semibold') 
                                : (dark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-black')
                        }`}
                    >
                        Tabloid
                        {isLinkActive('/Tabloid') && (
                            <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                                dark 
                                    ? 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.4)]' 
                                    : 'bg-amber-600 shadow-[0_0_8px_rgba(217,119,6,0.3)]'
                            }`} />
                        )}
                    </Link>
                    <Link 
                        href="/Studio" 
                        className={`transition-colors relative py-1 ${
                            isLinkActive('/Studio') 
                                ? (dark ? 'text-orange-400 font-semibold' : 'text-orange-600 font-semibold') 
                                : (dark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-black')
                        }`}
                    >
                        Studio
                        {isLinkActive('/Studio') && (
                            <span className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full ${
                                dark 
                                    ? 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]' 
                                    : 'bg-orange-600 shadow-[0_0_8px_rgba(249,115,22,0.3)]'
                            }`} />
                        )}
                    </Link>
                </nav>

                {/* Mobile hamburger menu toggle */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden flex items-center justify-center p-1.5 rounded-full hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-colors focus:outline-none"
                    aria-label="Toggle Navigation Menu"
                >
                    <span className="material-symbols-outlined text-2xl select-none leading-none">
                        {isOpen ? 'close' : 'menu'}
                    </span>
                </button>
            </Container>

            {/* Responsive Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className={`md:hidden absolute left-0 right-0 top-full border-b backdrop-blur-xl flex flex-col p-5 gap-3 z-40 shadow-lg transition-colors ${
                            dark 
                                ? 'bg-[#020617]/95 border-white/[0.05]' 
                                : 'bg-[#faf9f6]/95 border-black/[0.05]'
                        }`}
                    >
                        <Link 
                            href="/Tabloid" 
                            onClick={() => setIsOpen(false)}
                            className={`text-base font-semibold py-2.5 px-4 rounded-xl transition-colors ${
                                isLinkActive('/Tabloid') 
                                    ? (dark ? 'text-purple-400 bg-white/[0.03]' : 'text-amber-700 bg-black/[0.02]') 
                                    : (dark ? 'text-zinc-400 hover:text-white hover:bg-white/[0.02]' : 'text-zinc-500 hover:text-black hover:bg-black/[0.01]')
                            }`}
                        >
                            Tabloid
                        </Link>
                        <Link 
                            href="/Studio" 
                            onClick={() => setIsOpen(false)}
                            className={`text-base font-semibold py-2.5 px-4 rounded-xl transition-colors ${
                                isLinkActive('/Studio') 
                                    ? (dark ? 'text-orange-400 bg-white/[0.03]' : 'text-orange-600 bg-black/[0.02]') 
                                    : (dark ? 'text-zinc-400 hover:text-white hover:bg-white/[0.02]' : 'text-zinc-500 hover:text-black hover:bg-black/[0.01]')
                            }`}
                        >
                            Studio
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
