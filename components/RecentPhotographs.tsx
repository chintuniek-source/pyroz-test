import { FC, useState } from 'react';
import Carousel from './Carousel';
import Container from './container';
import Link from 'next/link';
import { BlogPost } from '../lib/types';
import { twMerge } from 'tailwind-merge';
import Slider, { Settings } from 'react-slick';

export interface RecentPhotographsProps {
    blogs: BlogPost[];
}

var settings: Settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
};

const RecentPhotographs: FC<RecentPhotographsProps> = (props) => {
    const { blogs = [] } = props;

    const images = blogs.map((blog) => blog.banner?.url || blog.thumbnail?.url || "/images/rishab.jpg");

    // const [selected, setSelected] = useState<string>();

    // const handleSelect = (image: string) => {
    //     setSelected(image);
    // };

    // const handleDeselect = () => {
    //     setSelected(undefined);
    // };
    return (
        <>
            <div className="mt-10 text-text-primary">
                <h1 className="text-4xl font-serif font-bold mb-4">RECENT CAPTURES</h1>
            </div>
            <Slider {...settings}>
                {images.map((image, index) => (
                    <div key={index} className={twMerge('relative h-[180px] rounded overflow-clip md:h-[300px] xl:h-[60vh] w-full px-0')}>
                        <img src={image} alt="" className={twMerge('object-cover w-full h-full rounded')} />
                        <div
                            className="absolute text-white inset-0 p-4 flex items-end"
                            style={{
                                background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
                            }}
                        >
                            <div className="flex flex-row xl:flex-col w-full justify-between xl:justify-start items-end xl:items-start">
                                <div>
                                    <h5 className="text-sm font-bold xl:text-lg">{blogs[index]?.title || 'Untitled Collection'}</h5>
                                    {blogs[index]?.location && <p className="text-xs text-dark-text">{blogs[index].location}</p>}
                                    {blogs[index]?.date && (
                                        <p className="text-xs text-dark-text">
                                            {new Date(blogs[index].date).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>
                                {blogs[index]?.slug && (
                                    <Link href={`/rishab-bayan/collections/${blogs[index].slug}`}>
                                        <button className="mt-2 text-xs border transition-all hover:border-white hover:bg-slate-900 hover:text-white text-text-primary bg-white p-2 px-4 w-fit rounded">
                                            See Detail
                                        </button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
            {/* {selected && (
                <div className="z-40 fixed inset-0 bg-white flex items-center justify-center">
                    <button
                        onClick={handleDeselect}
                        className="w-10 h-10 flex items-center justify-center bg-white rounded-full absolute top-4 right-4 text-2xl text-black"
                    >
                        &times;
                    </button>
                    <img src={selected} alt="" className="object-cover h-[85vh]" />
                </div>
            )} */}
        </>
    );
};

export default RecentPhotographs;
