import Alert from './alert';
import Footer from './footer';
import Header from './header';
import Meta, { MetaProps } from './meta';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';

interface Props extends MetaProps {
    preview?: boolean;
    children: React.ReactNode;
    dark?: boolean;
    customBgClass?: string;
}

const Layout = ({ preview, children, dark, customBgClass, ...metaProps }: Props) => {
    const router = useRouter();
    const isHeavyBudget = router.pathname.startsWith('/heavy-budget-films');

    const bgClass = customBgClass || (dark
        ? 'bg-[#020617] text-zinc-100 selection:bg-purple-600 selection:text-white'
        : isHeavyBudget
            ? 'bg-[#faf9f6] text-[#18181b] selection:bg-amber-600 selection:text-white'
            : 'scrapbook-paper-bg text-zinc-800 selection:bg-amber-200');

    return (
        <div className={`relative min-h-screen transition-colors duration-300 ${bgClass}`}>
            <Meta {...metaProps} />
            
            {/* Ambient Background Glowing Blobs (GPU Optimized) */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 select-none" style={{ contain: 'paint' }}>
                {dark ? (
                    <>
                        {/* Purple glow top right */}
                        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 to-transparent ambient-glow-1"></div>
                        {/* Indigo/Blue glow bottom left */}
                        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/8 to-transparent ambient-glow-2"></div>
                    </>
                ) : (
                    <>
                        {/* Purple/Indigo glow top right */}
                        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/8 to-transparent ambient-glow-1"></div>
                        {/* Gold/Amber glow bottom left */}
                        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/8 to-transparent ambient-glow-2"></div>
                    </>
                )}
            </div>

            <div className="relative z-10 flex flex-col min-h-screen">
                <Header dark={dark} />
                <main className="flex-grow">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    >
                        {children}
                    </motion.div>
                </main>
                <Footer dark={dark} />
            </div>
        </div>
    );
};

export default Layout;
