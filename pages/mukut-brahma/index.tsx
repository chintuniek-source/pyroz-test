import Container from '../../components/container';
import Layout from '../../components/layout';
import Head from 'next/head';
import BreadCrumb from '../../components/BreadCrumb';
import { motion } from 'framer-motion';

export default function MukutBrahmaPage() {
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    };

    const staggerContainer = {
        initial: {},
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <Layout description="Mukut Brahma - Lead Full-Stack Developer & HCI Specialist">
            <Head>
                <title>Pyroz | Mukut Brahma - Full-Stack Developer & HCI Specialist</title>
            </Head>
            
            <Container className="pt-8 pb-32 relative z-10 font-sans">
                <BreadCrumb
                    links={[
                        { label: 'Home', href: '/' },
                        { label: 'Mukut Brahma', href: '/mukut-brahma' },
                    ]}
                />
                
                {/* Hero Section */}
                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    animate="animate"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 mb-16"
                >
                    {/* Left Sidebar Info */}
                    <div className="lg:col-span-4 flex flex-col gap-8">
                        {/* Profile Card */}
                        <motion.div 
                            variants={fadeInUp}
                            className="w-full overflow-hidden aspect-[4/5] rounded-2xl border border-black/[0.04] shadow-xl group relative bg-zinc-100"
                        >
                            <img
                                src="/images/mukut.jpg"
                                alt="Mukut Brahma"
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                onError={(e) => {
                                    e.currentTarget.src = '/images/chintu-1.webp';
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
                        </motion.div>

                        {/* Contact Details Card */}
                        <motion.div 
                            variants={fadeInUp}
                            className="glass-card bg-white/40 backdrop-blur-md p-6 rounded-xl border border-black/[0.04] flex flex-col gap-4 text-left shadow-sm"
                        >
                            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700 pb-2 border-b border-black/[0.04]">Contact & Info</h3>
                            
                            <div className="flex flex-col gap-3 text-sm text-zinc-600">
                                <a href="mailto:mukutb.mac@gmail.com" className="flex items-center gap-3 hover:text-amber-700 transition-colors">
                                    <span className="material-symbols-outlined text-zinc-400 text-lg">mail</span>
                                    mukutb.mac@gmail.com
                                </a>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-zinc-400 text-lg">location_on</span>
                                    Dharamshala, HP, India
                                </div>
                            </div>
                        </motion.div>

                        {/* Education Card */}
                        <motion.div 
                            variants={fadeInUp}
                            className="glass-card bg-white/40 backdrop-blur-md p-6 rounded-xl border border-black/[0.04] flex flex-col gap-4 text-left shadow-sm"
                        >
                            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700 pb-2 border-b border-black/[0.04]">Education</h3>
                            
                            <div className="flex flex-col gap-5 text-sm">
                                <div className="flex flex-col gap-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-zinc-900 leading-tight">M.Tech — Human Computer Interaction</h4>
                                        <span className="text-[10px] font-bold text-zinc-400 whitespace-nowrap pl-2">2016 – 2018</span>
                                    </div>
                                    <p className="text-xs text-zinc-500 font-medium">Indian Institute of Information Technology, Allahabad</p>
                                </div>
                                
                                <div className="flex flex-col gap-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-zinc-900 leading-tight">B.E. — Computer Science</h4>
                                        <span className="text-[10px] font-bold text-zinc-400 whitespace-nowrap pl-2">2012 – 2016</span>
                                    </div>
                                    <p className="text-xs text-zinc-500 font-medium">Sri Channabasaveshwara Institute of Technology, Gubbi</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Main Content */}
                    <div className="lg:col-span-8 flex flex-col gap-8 text-left">
                        {/* Title & Introduction */}
                        <motion.div variants={fadeInUp} className="flex flex-col gap-4">
                            <div>
                                <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-amber-700 bg-amber-600/5 px-2.5 py-1 rounded border border-amber-600/10">
                                    Full-Stack Developer & HCI Specialist
                                </span>
                                <h1 className="text-5xl md:text-6xl font-display font-extrabold mt-4 tracking-tight text-zinc-900">
                                    MUKUT BRAHMA
                                </h1>
                            </div>
                            
                            <div className="text-zinc-600 text-lg leading-relaxed font-sans flex flex-col gap-4">
                                <p>
                                    Mukut Brahma is a strategic Full-Stack Developer and Human-Computer Interaction specialist with nearly a decade of experience engineering premium web applications. He bridges the critical gap between clean code architecture and advanced front-end user design.
                                </p>
                                <p>
                                    His primary technical stack spans modern web ecosystems, focusing heavily on TypeScript, JavaScript, Python, Next.js, React.js, and Node.js.
                                </p>
                                <p>
                                    Academically, he holds a Bachelor of Engineering in Computer Science alongside a specialized Master of Technology in Human-Computer Interaction from the Indian Institute of Information Technology, Allahabad.
                                </p>
                                <p>
                                    Professionally, he has established an extensive tenure of over seven years as a Full-Stack Developer at Mithya Labs, where he applies clean coding methodologies to build and optimize enterprise-scale applications.
                                </p>
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </Container>
        </Layout>
    );
}
