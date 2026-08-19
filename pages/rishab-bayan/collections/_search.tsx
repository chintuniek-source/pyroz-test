'use client';

import { FC, useEffect, useState } from 'react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';

export interface SearchProps { }

const Search: FC<SearchProps> = (props) => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        setSearchText(searchParams.get('q') || '');
    }, [searchParams]);

    const doSearch = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('q', searchText);
        replace(`${pathname}?${params.toString()}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            doSearch();
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
    };

    return (
        <div className="flex items-center gap-4 bg-white/40 backdrop-blur-sm hover:bg-white/70 border border-black/[0.06] hover:border-amber-600/30 px-4 py-1.5 rounded-lg w-80 shadow-sm transition-all font-sans">
            <input
                onKeyDown={handleKeyDown}
                value={searchText}
                onChange={handleChange}
                type="text"
                className="w-full bg-transparent text-xs font-semibold text-zinc-700 placeholder-zinc-400 focus:outline-none"
                placeholder="Search a collection"
            />
            <button className="text-[10px] uppercase tracking-wider font-extrabold text-amber-700 hover:text-amber-600 transition-colors" onClick={doSearch}>
                search
            </button>
        </div>
    );
};

export default Search;
