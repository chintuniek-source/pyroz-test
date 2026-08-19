import { FC } from 'react';
import Layout from '../../components/layout';
import Container from '../../components/container';
import Head from 'next/head';
import StudioComponent from '../../components/StudioComponent';

const Page: FC = () => {
  return (
    <Layout description="Immersive cinema-grade hub for upcoming videos, event aftermovies, talk shows, behind-the-scenes, and music videos by Pyroz.">
      <Head>
        <title>Pyroz | Studio</title>
      </Head>

      <section className="pt-6 sm:pt-10 md:pt-14 pb-16">
        <Container>
          <StudioComponent />
        </Container>
      </section>
    </Layout>
  );
};

export default Page;