import { useEffect, useRef, useState } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';
import { searchCity, type GeoResult } from '../lib/openMeteo';
import { useDebounce } from '../lib/useDebounce';
import type { Location } from '../lib/useWeather';

interface Props {
  onSelect: (loc: Location) => void;
  onUseLocation: () => void;
  locating: boolean;
}

function describeResult(r: GeoResult): string {
  const parts = [r.admin1, r.country].filter(Boolean);
  return parts.length ? `${r.name}, ${parts.join(', ')}` : r.name;
}

export function SearchBar({ onSelect, onUseLocation, locating }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debounced = useDebounce(query, 350);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!debounced.trim()) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    searchCity(debounced, controller.signal)
      .then((r) => {
        setResults(r);
        setOpen(true);
        setActiveIndex(-1);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [debounced]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  function pick(r: GeoResult) {
    onSelect({ name: describeResult(r), latitude: r.latitude, longitude: r.longitude });
    setQuery('');
    setResults([]);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open || results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      pick(results[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="flex items-center gap-2 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 px-3 py-2.5 focus-within:ring-2 focus-within:ring-white/60 transition">
        <Search className="w-5 h-5 text-white/70 shrink-0" aria-hidden />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search for a city…"
          aria-label="Search for a city"
          className="w-full bg-transparent outline-none text-white placeholder-white/60 text-sm sm:text-base"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            className="text-white/60 hover:text-white cursor-pointer shrink-0"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onUseLocation}
          disabled={locating}
          className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer disabled:cursor-wait shrink-0"
          aria-label="Use current location"
          title="Use current location"
        >
          {locating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <MapPin className="w-4 h-4" />
          )}
        </button>
      </div>

      {open && (loading || results.length > 0) && (
        <ul
          role="listbox"
          className="absolute z-20 mt-2 w-full rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/15 shadow-xl overflow-hidden max-h-72 overflow-y-auto"
        >
          {loading && <li className="px-4 py-3 text-sm text-white/60">Searching…</li>}
          {!loading &&
            results.map((r, i) => (
              <li key={r.id} role="option" aria-selected={i === activeIndex}>
                <button
                  type="button"
                  onClick={() => pick(r)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`w-full text-left px-4 py-3 text-sm text-white cursor-pointer transition ${
                    i === activeIndex ? 'bg-white/15' : 'hover:bg-white/10'
                  }`}
                >
                  {describeResult(r)}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
