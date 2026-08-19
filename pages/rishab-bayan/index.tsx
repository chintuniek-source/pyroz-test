import Container from '../../components/container';
import Layout from '../../components/layout';
import Head from 'next/head';
import { RISHAB_IMAGE_PUBLIC_URL } from '../../lib/constants';
import { blog, getAllPosts } from '../../lib/api';
import BlogCard from '../../components/BlogCard';
import { BlogPost } from '../../lib/types';
import SvgBlob from '../../components/SvgBlob';
import Carousel from '../../components/Carousel';
import RecentPhotographs from '../../components/RecentPhotographs';
import Link from 'next/link';
import BreadCrumb from '../../components/BreadCrumb';
import CollectionHeroCard from '../../components/CollectionHeroCard';

interface Props {
    blogs: BlogPost[];
}

import { motion } from 'framer-motion';

export default function Page({ blogs = [] }: Props) {
    const rishabExperienceInYears = new Date().getFullYear() - 2014;

    const fadeInUp: any = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.8, ease: "easeOut" }
    };

    return (
        <Layout description="Professional photographer" ogImage={RISHAB_IMAGE_PUBLIC_URL}>
            <Head>
                <title>Pyroz | Rishab Bayan - Professional Photography</title>
            </Head>
            <div className="pb-20 relative z-10">
                <Container>
                    <BreadCrumb
                        links={[
                            { label: 'Home', href: '/' },
                            { label: 'Rishab Bayan', href: '/rishab-bayan' },
                        ]}
                    />
                </Container>
                
                <Container>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <RecentPhotographs blogs={blogs} />
                    </motion.div>
                </Container>
            </div>
            
            {/* Biography Split Section */}
            <div className="relative overflow-hidden bg-white/80 border-t border-b border-black/[0.05] py-20 mt-12">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 to-transparent pointer-events-none"></div>
                
                <Container className="isolate pb-8 pt-8 lg:grid lg:grid-cols-12 gap-16 items-center relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5 w-full overflow-hidden rounded-2xl aspect-square relative shadow-xl group"
                    >
                        <img
                            src="images/rishab.jpg"
                            alt="Rishab Bayan"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/5 to-transparent" />
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-7 flex flex-col gap-6 text-left mt-10 lg:mt-0"
                    >
                        <div>
                            <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-purple-700">Photographer</span>
                            <h4 className="text-4xl md:text-5xl font-display font-extrabold mt-2 tracking-tight leading-tight text-zinc-900">
                                RISHAB BAYAN
                            </h4>
                        </div>
                        
                        <p className="text-zinc-600 leading-relaxed font-sans text-md">
                            Transitioning from a painter to a photographer in 2014, I've left my artistic mark with
                            notable achievements. My debut photo featured in <b>"Streets of Assam"</b> in 2015, followed
                            by another in <b>"Stories of NorthEast"</b> in 2016. The Ministry of Sports and Youth
                            Affairs honored me as the Best Photographer of the Year in 2017. Additionally, I hold a
                            Photography Society of America (PSA) certification, showcasing my dedication to the craft.
                        </p>
                        
                        <div className="pt-2 flex justify-end">
                            <img src="/images/rishab-logo.png" alt="Rishab Bayan Logo" className="h-16 md:h-24 lg:h-28 w-auto object-contain ml-auto" />
                        </div>
                    </motion.div>
                </Container>
            </div>

            {/* Gallery Collections */}
            <div className="relative overflow-hidden bg-[#020617] border-t border-b border-black/[0.05] py-24 mt-12">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 to-transparent pointer-events-none"></div>
                <Container className="relative z-10">
                    <motion.div 
                        {...fadeInUp}
                        className="text-left mb-12"
                    >
                        <span className="text-[10px] uppercase tracking-wider text-purple-300 font-bold">Artistic Portfolios</span>
                        <h2 className="text-3xl font-display font-bold mt-1 bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400">LATEST COLLECTIONS</h2>
                    </motion.div>
                    
                    <motion.div 
                        variants={{
                            initial: {},
                            whileInView: {
                                transition: {
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        {blogs.map((blog) => (
                            <motion.div key={blog.slug} variants={fadeInUp}>
                                <BlogCard
                                    className="h-full"
                                    blog={blog}
                                    dark={true}
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                    
                    <motion.div 
                        {...fadeInUp}
                        className="flex items-center mt-20 justify-center"
                    >
                        <Link href="/rishab-bayan/collections">
                            <button className="border border-white/10 bg-transparent text-zinc-300 hover:border-amber-600 hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] hover:bg-amber-600 hover:text-white transition-all duration-500 ease-out px-6 py-2.5 text-xs font-bold tracking-wider rounded-xl uppercase">
                                SEE ALL COLLECTIONS
                            </button>
                        </Link>
                    </motion.div>
                </Container>
            </div>
        </Layout>
    );
}

type Params = {
    query: Record<string, string>;
};

export const getServerSideProps = async (params: Params) => {
    const _blogs = await blog.getAllBlog({
        page: 1,
        limit: 4,
        query: '',
        sort: 'date_DESC',
    }) || [];

    return {
        props: { blogs: _blogs },
    };
};
