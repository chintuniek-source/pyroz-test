import Container from './container';
import Link from 'next/link';
import { FaEnvelope } from 'react-icons/fa';

const Footer = ({ dark }: { dark?: boolean }) => {
    return (
        <footer className={`border-t text-sm py-16 mt-24 relative overflow-hidden transition-all duration-300 ${
            dark 
                ? 'bg-[#01030a] border-white/10' 
                : 'bg-[#f5f3ef] border-black/15'
        } ${dark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            {/* Subtle background glow */}
            <div className={`absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-[80px] pointer-events-none ${
                dark ? 'bg-purple-500/5' : 'bg-amber-500/5'
            }`}></div>
            
            <Container className="relative z-10">
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b ${
                    dark ? 'border-white/10' : 'border-black/15'
                }`}>
                    
                    {/* Brand Column */}
                    <div className="lg:col-span-5 flex flex-col gap-4 text-left">
                        <img 
                            src="/images/pyroz.jpg" 
                            alt="Pyroz Logo" 
                            className="w-28 h-28 object-cover shadow-sm border border-black/10 dark:border-white/10" 
                        />
                        <p className={`text-xs leading-relaxed font-sans max-w-sm ${
                            dark ? 'text-zinc-400' : 'text-zinc-500'
                        }`}>
                            A curated tabloid showcasing the artists and their audio/visual art.
                        </p>

                    </div>

                    {/* Quick Links Column */}
                    <div className="lg:col-span-3 flex flex-col gap-4 text-left">
                        <h4 className={`text-xs font-bold uppercase tracking-widest border-b pb-2 ${
                            dark ? 'text-zinc-200 border-white/12' : 'text-zinc-800 border-black/12'
                        }`}>
                            Explore
                        </h4>
                        <ul className="flex flex-col gap-2.5 text-xs">
                            <li>
                                <Link 
                                    href="/" 
                                    className={`transition-colors duration-200 ${
                                        dark ? 'hover:text-orange-400 text-zinc-400' : 'hover:text-orange-600 text-zinc-600'
                                    }`}
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/Tabloid" 
                                    className={`transition-colors duration-200 ${
                                        dark ? 'hover:text-orange-400 text-zinc-400' : 'hover:text-orange-600 text-zinc-600'
                                    }`}
                                >
                                    Tabloid
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/Studio" 
                                    className={`transition-colors duration-200 ${
                                        dark ? 'hover:text-orange-400 text-zinc-400' : 'hover:text-orange-600 text-zinc-600'
                                    }`}
                                >
                                    Studio
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/heavy-budget-films" 
                                    className={`transition-colors duration-200 ${
                                        dark ? 'hover:text-orange-400 text-zinc-400' : 'hover:text-orange-600 text-zinc-600'
                                    }`}
                                >
                                    Heavy Budget
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    href="/contact" 
                                    className={`transition-colors duration-200 ${
                                        dark ? 'hover:text-orange-400 text-zinc-400' : 'hover:text-orange-600 text-zinc-600'
                                    }`}
                                >
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:col-span-4 flex flex-col gap-4 text-left">
                        <h4 className={`text-xs font-bold uppercase tracking-widest border-b pb-2 ${
                            dark ? 'text-zinc-200 border-white/12' : 'text-zinc-800 border-black/12'
                        }`}>
                            Contact
                        </h4>
                        <ul className="flex flex-col gap-2.5 text-xs mt-1">
                            <li className="flex items-center gap-2.5">
                                <FaEnvelope className={dark ? 'text-zinc-500' : 'text-zinc-400'} />
                                <a 
                                    href="mailto:connect.pyroz@gmail.com" 
                                    className={`transition-colors duration-200 ${
                                        dark ? 'hover:text-orange-400 text-zinc-400' : 'hover:text-orange-600 text-zinc-600'
                                    }`}
                                >
                                    connect.pyroz@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Footer Bottom Credits */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left pt-8 text-xs text-zinc-500 font-sans">
                    <div>
                        &copy; {new Date().getFullYear()} Pyroz. All rights reserved.
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span>Designed & developed by</span>
                        <Link 
                            href="/mukut-brahma" 
                            className={`transition-colors font-medium ${
                                dark ? 'text-zinc-300 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'
                            }`}
                        >
                            MUKUT BRAHMA
                        </Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
