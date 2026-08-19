import Link from 'next/link';
import { FC } from 'react';

export interface BreadCrumbProps {
    links: { label: string; href: string }[];
    className?: string;
}

const BreadCrumb: FC<BreadCrumbProps> = (props) => {
    const { links, className } = props;

    const Links = links
        .map((link, index) => {
            return (
                <Link href={link.href} key={index}>
                    <span className="text-xs xl:text:sm text-secondary">{link.label}</span>
                </Link>
            );
        })
        .reduce((acc, curr) => {
            return (
                <>
                    {acc}
                    <span className="mx-2">/</span>
                    {curr}
                </>
            );
        });

    return <div className="flex items-center flex-wrap">{Links}</div>;
};

export default BreadCrumb;
