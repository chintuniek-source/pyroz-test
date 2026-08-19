import React, { useEffect } from 'react';
import Container from '../components/container';
import PodcastCard from '../components/PodcastCard';

const imgUrl = 'https://via.placeholder.com/300x300';

function Recent() {
    return (
        <>
            <Container className="py-20">
                <h1 className="text-4xl font-bold mb-4">MOST RECENT</h1>
                <div className="flex items-center gap-4">
                    <PodcastCard
                        variant="vertical"
                        imgUrl={imgUrl}
                        description="Lorem ipsum dolor sit amet consectetur. Eget praesent velit sit auctor consectetur. Congue commodo tortor aliquam diam non enim nunc."
                        title="01. The Zero Podcast"
                    />
                    <PodcastCard
                        variant="vertical"
                        imgUrl={imgUrl}
                        description="Lorem ipsum dolor sit amet consectetur. Eget praesent velit sit auctor consectetur. Congue commodo tortor aliquam diam non enim nunc."
                        title="02. The First Podcast"
                    />
                </div>
            </Container>
        </>
    );
}

export default Recent;
