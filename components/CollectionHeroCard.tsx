import { FC } from 'react';
import { BlogPost } from '../lib/types';
import { twMerge } from 'tailwind-merge';

export interface CollectionHeroCardProps {
    blog: BlogPost;
    className?: string;
}

const CollectionHeroCard: FC<CollectionHeroCardProps> = (props) => {
    const { blog, className } = props;
    console.log(blog);
    const images = blog.photographsCollection.items.map((image) => image.url).slice(0, 2);

    return (
        <div
            className={twMerge('isolate relative p-6 grid gap-4 grid-cols-5 rounded overflow-hidden', className)}
            style={{
                backgroundImage: `url(${blog.banner.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                // height: '360px',
            }}
        >
            <div className="flex flex-col text-white">
                <h1 className="text-2xl font-serif font-bold text-white">{blog.title}</h1>
                <p className="text-sm">{blog.location}</p>
                <p className="text-sm">{new Date(blog.date).toLocaleDateString()}</p>
            </div>
            {/* {images.map((image, index) => (
                <div key={index} className="col-span-2">
                    <img src={image} className="w-full rounded-full h-[340px] object-cover" />
                </div>
            ))} */}
            {/* <div className="col-span-2"></div>
            <div className="col-span-2"></div> */}
            <div className="absolute -z-10 top-0 left-0 w-full h-full bg-slate-900 bg-opacity-50 "></div>
        </div>
    );
};

export default CollectionHeroCard;
