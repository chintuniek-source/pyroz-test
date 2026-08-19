import Link from 'next/link';
import { FC } from 'react';
import { twMerge } from 'tailwind-merge';
import { formatDate } from '../lib/utils';
import { motion } from 'framer-motion';

import { useRouter } from 'next/router';

export interface BlogCardProps {
    blog: any;
    variant?: 'card' | 'list';
    className?: string;
    link?: string;
    dark?: boolean;
}

const BlogCard: FC<BlogCardProps> = ({ blog, variant = 'list', className, link, dark = false }) => {
    const router = useRouter();
    const isRishab = blog?.authorSlug === 'rishab-bayan' || blog?.author === 'Rishab Bayan' || router?.pathname?.includes('rishab-bayan');
    const cardContent = (
        <>
            {variant === 'card' ? (
                <div className={twMerge(
                    dark
                        ? "group overflow-hidden flex flex-col h-full bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/[0.06] hover:border-purple-400/40 transition-all duration-500 rounded-xl shadow-sm"
                        : "group glass-card overflow-hidden flex flex-col h-full hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-black/[0.04] hover:border-amber-600/30 transition-all duration-500",
                    className
                )}>
                    <div className="overflow-hidden aspect-square relative">
                        <img
                            src={blog?.thumbnail?.url || blog?.banner?.url}
                            className="transition-transform duration-700 ease-out group-hover:scale-105 w-full h-full object-cover"
                            alt={blog.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-500" />
                    </div>
                    
                    <div className={twMerge(
                        "pt-5 pb-4 px-4 flex flex-col flex-grow justify-between backdrop-blur-sm",
                        dark ? "bg-white/[0.02]" : "bg-white/40"
                    )}>
                        <div>
                            {blog.author && (
                                <span className={twMerge(
                                    "inline-block text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded border mb-3",
                                    dark 
                                        ? "bg-purple-500/15 text-purple-300 border-purple-500/20" 
                                        : "bg-amber-600/10 text-amber-800 border-amber-600/20"
                                )}>
                                    {blog.author}
                                </span>
                            )}
                            <h3 className={twMerge(
                                "text-lg font-bold font-display transition-colors duration-300 line-clamp-2 mt-2",
                                dark ? "text-zinc-100 group-hover:text-purple-400" : "text-zinc-900 group-hover:text-amber-700"
                            )}>
                                {blog.title}
                            </h3>
                            {blog.location && (
                                <p className={twMerge("text-xs flex items-center mt-2.5 gap-1", dark ? "text-zinc-400" : "text-zinc-500")}>
                                    <span className={twMerge("material-symbols-outlined text-xs", dark ? "text-purple-400" : "text-purple-700")}>location_on</span>
                                    {blog.location}
                                </p>
                            )}
                        </div>
                        
                        <div className={twMerge(
                            "mt-4 pt-4 border-t flex items-center justify-between text-xs",
                            dark ? "border-white/[0.06] text-zinc-400" : "border-black/[0.04] text-zinc-500"
                        )}>
                            <span className="flex items-center gap-1.5">
                                <span className={twMerge("material-symbols-outlined text-xs", dark ? "text-purple-400" : "text-purple-700")}>calendar_month</span>
                                {formatDate(blog.date)}
                            </span>
                            {blog.location && (
                                <span className="flex items-center gap-1">
                                    <span className={twMerge("material-symbols-outlined text-xs", dark ? "text-purple-400" : "text-purple-700")}>location_on</span>
                                    {blog.location}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                <div className={twMerge(
                    dark
                        ? "group flex md:flex-row flex-col gap-6 p-4 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/[0.06] hover:border-purple-400/40 transition-all duration-500 items-stretch rounded-xl shadow-sm"
                        : "group flex md:flex-row flex-col gap-6 p-4 glass-card hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-black/[0.04] hover:border-purple-600/20 transition-all duration-500 items-stretch",
                    className
                )}>
                    <div className="overflow-hidden rounded-lg md:w-[160px] w-full aspect-square flex-shrink-0 relative">
                        <img
                            src={blog?.thumbnail?.url || blog?.banner?.url}
                            className="transition-transform duration-700 ease-out group-hover:scale-105 w-full h-full object-cover"
                            alt={blog.title}
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                    
                    <div className="flex flex-col justify-between flex-1 py-1">
                        <div>
                            {blog.author && (
                                <span className={twMerge(
                                    "inline-block text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded border mb-2 w-fit",
                                    dark 
                                        ? "bg-purple-500/15 text-purple-300 border-purple-500/20" 
                                        : "bg-purple-600/10 text-purple-800 border-purple-600/20"
                                )}>
                                    {blog.author}
                                </span>
                            )}
                            <h3 className={twMerge(
                                "text-xl font-bold font-display transition-colors duration-300 leading-tight",
                                dark ? "text-zinc-100 group-hover:text-purple-400" : "text-zinc-900 group-hover:text-purple-700"
                            )}>
                                {blog.title}
                            </h3>
                            {isRishab ? (
                                blog.location && (
                                    <p className={twMerge("text-xs flex items-center mt-2.5 gap-1", dark ? "text-zinc-400" : "text-zinc-500")}>
                                        <span className={twMerge("material-symbols-outlined text-xs", dark ? "text-purple-400" : "text-purple-700")}>location_on</span>
                                        {blog.location}
                                    </p>
                                )
                            ) : (
                                blog.excerpt && (
                                    <p className={twMerge("text-xs mt-2 line-clamp-2 leading-relaxed font-sans", dark ? "text-zinc-400" : "text-zinc-500")}>
                                        {blog.excerpt}
                                    </p>
                                )
                            )}
                        </div>
                        
                        <p className={twMerge("text-xs flex items-center mt-4 gap-1.5", dark ? "text-zinc-400" : "text-zinc-500")}>
                            <span className={twMerge("material-symbols-outlined text-xs", dark ? "text-purple-400" : "text-purple-700")}>calendar_month</span>
                            {formatDate(blog.date)}
                        </p>
                    </div>
                </div>
            )}
        </>
    );

    return (
        <Link href={link || `/rishab-bayan/collections/${blog.slug}`} className="block h-full">
            <motion.div 
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="h-full"
            >
                {cardContent}
            </motion.div>
        </Link>
    );
};

export default BlogCard;
