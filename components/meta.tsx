import Head from 'next/head';
import { CMS_NAME, HOME_OG_IMAGE_URL } from '../lib/constants';
import { FC } from 'react';

export interface MetaProps {
    ogImage?: string;
    description?: string;
}
const Meta: FC<MetaProps> = ({ description = "A curated tabloid showcasing the artists and their audio/visual art.", ogImage }) => {
    return (
        <Head>
            <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
            <link rel="manifest" href="/favicon/site.webmanifest" />
            <link rel="mask-icon" href="/favicon/favicon.png" color="#000000" />
            <link rel="shortcut icon" href="/favicon/favicon.png" />
            <meta name="msapplication-TileColor" content="#000000" />
            <meta name="msapplication-config" content="/favicon/browserconfig.xml" />
            <meta name="theme-color" content="#000" />
            <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
            <meta property="og:image" content={ogImage ?? 'favicon/pyroz.jpg'} />
            <meta name="description" content={description} />
        </Head>
    );
};

export default Meta;
