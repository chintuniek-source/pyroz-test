import { useEffect } from 'react';
import { AppProps } from 'next/app';
import '../styles/index.css';

export default function MyApp({ Component, pageProps }: AppProps) {
    useEffect(() => {
        const handleExternalLinks = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a');
            if (anchor && anchor.href) {
                try {
                    const url = new URL(anchor.href, window.location.href);
                    // Check if the link goes to a different website
                    if (url.hostname && url.hostname !== window.location.hostname) {
                        anchor.target = '_blank';
                        anchor.rel = 'noopener noreferrer';
                    }
                } catch (err) {
                    // Fail silently for mailto, tel, or other custom protocols
                }
            }
        };

        document.addEventListener('click', handleExternalLinks);
        return () => {
            document.removeEventListener('click', handleExternalLinks);
        };
    }, []);

    return (
        <main>
            <Component {...pageProps} />
        </main>
    );
}
