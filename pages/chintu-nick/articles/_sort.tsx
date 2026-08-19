import { FC, useMemo, useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';

export interface SortProps { }

const SORT_OPTIONS = [
  { value: 'title_ASC', label: 'TITLE ASCENDING' },
  { value: 'title_DESC', label: 'TITLE DESCENDING' },
  { value: 'date_ASC', label: 'DATE ASCENDING' },
  { value: 'date_DESC', label: 'DATE DESCENDING' },
];

const Sort: FC<SortProps> = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeValue = useMemo(() => {
    return (router.query?.sort as string) || 'date_DESC';
  }, [router.query?.sort]);

  const activeOption = useMemo(() => {
    return SORT_OPTIONS.find(opt => opt.value === activeValue) || SORT_OPTIONS[3];
  }, [activeValue]);

  const handleSelect = (val: string) => {
    router.push({
      pathname: router.pathname,
      query: { ...router.query, sort: val, page: 1 }
    });
    setIsOpen(false);
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 font-typewriter relative z-50" ref={dropdownRef}>
      <span className="text-xs uppercase tracking-wider font-bold text-amber-900 bg-amber-200/60 px-3 py-1.5 rounded border border-amber-400/40 whitespace-nowrap shadow-sm">
        SORT BY
      </span>
      
      <div className="relative min-w-[190px]">
        {/* Dropdown Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-3 bg-[#FAF7ED] border-2 border-dashed border-amber-900/20 hover:border-amber-700/40 px-4 py-2 rounded-xl text-xs font-bold text-zinc-800 transition-all shadow-sm cursor-pointer focus:outline-none font-typewriter"
        >
          <span>{activeOption.label}</span>
          <span className={`material-symbols-outlined text-sm text-amber-900 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            keyboard_arrow_down
          </span>
        </button>

        {/* Dropdown Menu Overlay */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#FAF7ED] border-2 border-dashed border-amber-900/20 rounded-xl shadow-xl z-50 py-1 flex flex-col font-typewriter overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            {SORT_OPTIONS.map((opt) => {
              const isActive = opt.value === activeValue;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full px-4 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer border-l-2 ${
                    isActive
                      ? 'bg-amber-100 text-amber-900 border-amber-800 font-extrabold'
                      : 'text-zinc-700 hover:bg-amber-100/60 hover:text-amber-900 border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sort;