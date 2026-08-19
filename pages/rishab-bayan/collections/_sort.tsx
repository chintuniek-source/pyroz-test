'use client';

import { FC, useMemo, useState, useRef, useEffect } from 'react';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';

export interface SortProps { }

const SORT_OPTIONS = [
  { value: 'title_ASC', label: 'TITLE ASCENDING' },
  { value: 'title_DESC', label: 'TITLE DESCENDING' },
  { value: 'date_ASC', label: 'DATE ASCENDING' },
  { value: 'date_DESC', label: 'DATE DESCENDING' },
];

const Sort: FC<SortProps> = (props) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeValue = useMemo(() => {
    return searchParams.get('sort') || 'date_DESC';
  }, [searchParams]);

  const activeOption = useMemo(() => {
    return SORT_OPTIONS.find(opt => opt.value === activeValue) || SORT_OPTIONS[3];
  }, [activeValue]);

  const handleSelect = (val: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', val);
    replace(`${pathname}?${params.toString()}`);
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
    <div className="flex items-center gap-4 font-sans relative" ref={dropdownRef}>
      <span className="text-[10px] uppercase tracking-[0.15em] font-extrabold text-amber-700 bg-amber-600/5 px-2.5 py-1.5 rounded border border-amber-600/10 whitespace-nowrap">
        SORT BY
      </span>
      
      <div className="relative min-w-[180px]">
        {/* Dropdown Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-3 bg-white/40 backdrop-blur-sm hover:bg-white/70 border border-black/[0.06] hover:border-amber-600/30 px-4 py-1.5 rounded-lg text-xs font-bold text-zinc-700 transition-all shadow-sm cursor-pointer focus:outline-none"
        >
          <span>{activeOption.label}</span>
          <span className={`material-symbols-outlined text-sm text-zinc-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            keyboard_arrow_down
          </span>
        </button>

        {/* Dropdown Menu Overlay */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#faf9f6]/95 backdrop-blur-md border border-black/[0.06] rounded-xl shadow-lg z-50 py-1 flex flex-col font-sans overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            {SORT_OPTIONS.map((opt) => {
              const isActive = opt.value === activeValue;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full px-4 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer border-l-2 ${
                    isActive
                      ? 'bg-amber-600/5 text-amber-800 border-amber-600 font-extrabold'
                      : 'text-zinc-600 hover:bg-amber-600/10 hover:text-amber-800 border-transparent'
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
