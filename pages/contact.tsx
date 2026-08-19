import { FC, useState, FormEvent, useEffect } from 'react';
import Layout from '../components/layout';
import Container from '../components/container';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaYoutube, FaInstagram, FaGlobe, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { useRouter } from 'next/router';

const Contact: FC = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        inquiryType: 'issue',
        subject: '',
        message: '',
    });

    useEffect(() => {
        if (!router.isReady) return;

        const { inquiryType, subject, message } = router.query;
        setFormData((prev) => ({
            ...prev,
            inquiryType: (inquiryType as string) || prev.inquiryType,
            subject: (subject as string) || prev.subject,
            message: (message as string) || prev.message,
        }));
    }, [router.isReady, router.query]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [statusMessage, setStatusMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');
        setStatusMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setSubmitStatus('success');
                setStatusMessage(data.message || 'Your message has been sent successfully!');
                setFormData({ name: '', email: '', inquiryType: 'issue', subject: '', message: '' });
            } else {
                setSubmitStatus('error');
                setStatusMessage(data.message || 'Failed to send message. Please try again.');
            }
        } catch (error) {
            setSubmitStatus('error');
            setStatusMessage('An unexpected error occurred. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
                duration: 0.8, 
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number] 
            } 
        },
    };

    return (
        <Layout description="Get in touch with Pyroz Creative Studio. For inquiries, collaborations, and bookings.">
            <Head>
                <title>Pyroz | Contact</title>
            </Head>

            <section className="relative z-10 pt-28 pb-16">
                <Container className="max-w-6xl mx-auto">
                    {/* Header Block */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                        className="text-center mb-16"
                    >
                        <span className="text-xs uppercase font-extrabold tracking-widest px-4.5 py-2 rounded-full bg-amber-500/10 text-amber-800 border border-amber-500/20 font-sans">
                            Get in Touch
                        </span>
                        
                        <p className="text-sm md:text-base text-zinc-650 max-w-xl mx-auto mt-6 font-sans leading-relaxed">
                            Want to collaborate, feature on our tabloid, or ask a question? Drop us a line.
                        </p>
                    </motion.div>

                    {/* Columns Grid */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
                    >
                        {/* Info Column */}
                        <motion.div
                            variants={itemVariants}
                            className="lg:col-span-5 flex flex-col"
                        >
                            <div className="flex-1 flex flex-col justify-between p-8 md:p-10 rounded-3xl bg-white border border-zinc-200/80 shadow-xl shadow-zinc-100/50 relative overflow-hidden">
                                {/* Decorative Gradient Glow */}
                                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 to-transparent pointer-events-none" />
                                
                                <div className="relative z-10 flex flex-col gap-10">
                                    <div>
                                        <h3 className="text-xl font-display font-black tracking-tight text-zinc-900">
                                            Contact Information
                                        </h3>
                                        <p className="text-xs text-zinc-500 mt-2 font-sans leading-relaxed">
                                            We are always excited to hear about new creative endeavors. Reach out directly or use the contact form.
                                        </p>
                                    </div>

                                    <ul className="flex flex-col gap-7 text-left">
                                        <li className="flex items-start gap-4">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-700 border border-amber-500/10 shrink-0">
                                                <FaEnvelope className="text-sm" />
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-sans">Email Us</span>
                                                <a 
                                                    href="mailto:connect.pyroz@gmail.com" 
                                                    className="text-sm font-semibold text-zinc-800 hover:text-amber-600 transition-colors"
                                                >
                                                    connect.pyroz@gmail.com
                                                </a>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        {/* Form Column */}
                        <motion.div
                            variants={itemVariants}
                            className="lg:col-span-7"
                        >
                            <div className="p-8 md:p-10 rounded-3xl bg-white border border-zinc-200/80 shadow-xl shadow-zinc-100/50">
                                <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="name" className="text-xs font-bold text-zinc-700 uppercase tracking-wider font-sans">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                required
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl bg-zinc-50/50 border border-zinc-200 focus:border-amber-600 focus:bg-white text-zinc-900 text-sm focus:outline-none transition-all duration-300 shadow-sm focus:ring-4 focus:ring-amber-500/10 placeholder:text-zinc-400"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="email" className="text-xs font-bold text-zinc-700 uppercase tracking-wider font-sans">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                required
                                                placeholder="johndoe@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 rounded-2xl bg-zinc-50/50 border border-zinc-200 focus:border-amber-600 focus:bg-white text-zinc-900 text-sm focus:outline-none transition-all duration-300 shadow-sm focus:ring-4 focus:ring-amber-500/10 placeholder:text-zinc-400"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="inquiryType" className="text-xs font-bold text-zinc-700 uppercase tracking-wider font-sans">
                                            Inquiry Type
                                        </label>
                                        <select
                                            id="inquiryType"
                                            name="inquiryType"
                                            value={formData.inquiryType}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 rounded-2xl bg-zinc-50/50 border border-zinc-200 focus:border-amber-600 focus:bg-white text-zinc-900 text-sm focus:outline-none transition-all duration-300 shadow-sm focus:ring-4 focus:ring-amber-500/10 appearance-none cursor-pointer"
                                            style={{
                                                backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                                                backgroundRepeat: 'no-repeat',
                                                backgroundPosition: 'right 1.25rem center',
                                                backgroundSize: '1rem',
                                                paddingRight: '3rem'
                                            }}
                                        >
                                            <option value="general">General Message</option>
                                            <option value="collab">Business & Collaboration</option>
                                            <option value="issue">Report an Issue / Query</option>
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="subject" className="text-xs font-bold text-zinc-700 uppercase tracking-wider font-sans">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            required
                                            placeholder="Collaboration project details..."
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 rounded-2xl bg-zinc-50/50 border border-zinc-200 focus:border-amber-600 focus:bg-white text-zinc-900 text-sm focus:outline-none transition-all duration-300 shadow-sm focus:ring-4 focus:ring-amber-500/10 placeholder:text-zinc-400"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="message" className="text-xs font-bold text-zinc-700 uppercase tracking-wider font-sans">
                                            Your Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows={5}
                                            placeholder="Tell us about your project or share your ideas..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-5 py-4 rounded-2xl bg-zinc-50/50 border border-zinc-200 focus:border-amber-600 focus:bg-white text-zinc-900 text-sm focus:outline-none transition-all duration-300 shadow-sm focus:ring-4 focus:ring-amber-500/10 placeholder:text-zinc-400 resize-none"
                                        />
                                    </div>

                                    <div className="relative mt-2">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full md:w-auto px-10 py-4 rounded-2xl bg-zinc-900 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-amber-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-md shadow-zinc-900/10 hover:shadow-lg hover:shadow-amber-500/20 disabled:opacity-75 disabled:pointer-events-none"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                    </svg>
                                                    Sending Message...
                                                </>
                                            ) : (
                                                <>
                                                    <FaPaperPlane className="text-[10px]" />
                                                    Send Message
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <AnimatePresence mode="wait">
                                        {submitStatus !== 'idle' && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                                className={`flex items-start gap-3 p-4 rounded-2xl border text-sm mt-4 ${
                                                    submitStatus === 'success'
                                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800'
                                                        : 'bg-red-500/10 border-red-500/20 text-red-800'
                                                }`}
                                            >
                                                {submitStatus === 'success' ? (
                                                    <FaCheckCircle className="text-base mt-0.5 shrink-0" />
                                                ) : (
                                                    <FaExclamationCircle className="text-base mt-0.5 shrink-0" />
                                                )}
                                                <div className="font-sans leading-relaxed">
                                                    {statusMessage}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </form>
                            </div>
                        </motion.div>
                    </motion.div>
                </Container>
            </section>
        </Layout>
    );
};

export default Contact;
