import { FC, useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export interface SearchProps { }

const Search: FC<SearchProps> = () => {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    if (router.isReady) {
      setSearchText((router.query?.q as string) || '');
    }
  }, [router.isReady, router.query?.q]);

  const doSearch = () => {
    const query: Record<string, any> = { ...router.query, page: 1 };
    if (searchText) {
      query.q = searchText;
    } else {
      delete query.q;
    }
    router.push({
      pathname: router.pathname,
      query
    });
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
    <div className="flex items-center gap-3 bg-[#FAF7ED] border-2 border-dashed border-amber-900/20 hover:border-amber-700/40 px-4 py-2 rounded-xl w-full sm:w-80 shadow-sm transition-all font-typewriter">
      <input
        onKeyDown={handleKeyDown}
        value={searchText}
        onChange={handleChange}
        type="text"
        className="w-full bg-transparent text-xs font-bold text-zinc-800 placeholder-zinc-500 focus:outline-none font-typewriter"
        placeholder="Search articles..."
      />
      <button className="text-xs uppercase tracking-wider font-extrabold text-amber-800 hover:text-amber-600 transition-colors font-typewriter flex-shrink-0" onClick={doSearch}>
        Search
      </button>
    </div>
  );
};

export default Search;