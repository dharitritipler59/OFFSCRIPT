import { useEffect, useRef, useState } from 'react';
import { Bookmark, Menu, Search, X } from 'lucide-react';
import type { PersonProfile, Story } from '../data/content';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'fashion-trends', label: 'Fashion', path: '/#fashion-trends' },
  { id: 'editors-picks', label: 'Beauty', path: '/#editors-picks' },
  { id: 'trending', label: 'Culture', path: '/#trending' },
  { id: 'people', label: 'People', path: '/#people' },
  { id: 'about', label: 'About', path: '/#about' },
];

interface HeaderProps {
  activeSection: string;
  searchOpen: boolean;
  onToggleSearch: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  matchingStories: Story[];
  matchingPeople: PersonProfile[];
  onNavigate: (path: string) => void;
  savedCount: number;
  onOpenSaved: () => void;
}

export function Header({
  activeSection,
  searchOpen,
  onToggleSearch,
  searchQuery,
  onSearchChange,
  matchingStories,
  matchingPeople,
  onNavigate,
  savedCount,
  onOpenSaved,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !searchOpen && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        onToggleSearch();
      } else if (e.key === 'Escape' && searchOpen) {
        onToggleSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, onToggleSearch]);

  const trimmed = searchQuery.trim();
  const hasResults = matchingStories.length > 0 || matchingPeople.length > 0;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-lilac text-pitch border-b-4 border-pitch">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-exp text-2xl sm:text-3xl font-extrabold uppercase tracking-tighter text-pitch whitespace-nowrap shrink-0"
        >
          CTRL+STYLE
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 font-mono-exp text-xs font-bold uppercase tracking-wider"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={
                  isActive
                    ? 'bg-pitch text-volt px-2.5 py-1 whitespace-nowrap shrink-0 transition-colors'
                    : 'hover:underline px-1 py-1 whitespace-nowrap shrink-0 transition-colors'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {savedCount > 0 && (
            <button
              type="button"
              onClick={onOpenSaved}
              aria-label={`View ${savedCount} saved stories`}
              className="h-9 px-2.5 bg-offwhite text-pitch border-2 border-pitch font-mono-exp text-xs font-bold flex items-center gap-1.5 hover:bg-volt transition-colors whitespace-nowrap shrink-0"
            >
              <Bookmark className="w-3.5 h-3.5 fill-pitch" aria-hidden="true" />
              <span className="tabular-nums">{savedCount}</span>
            </button>
          )}
          <button
            id="search-btn"
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            onClick={onToggleSearch}
            className="w-9 h-9 bg-pitch text-volt flex items-center justify-center hover:bg-vermilion hover:text-offwhite transition-colors shrink-0"
          >
            {searchOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Search className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 bg-pitch text-offwhite flex items-center justify-center hover:bg-vermilion transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t-2 border-pitch bg-lilac px-6 py-4 grid grid-cols-2 gap-2 font-mono-exp text-xs font-bold uppercase"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={
                  isActive
                    ? 'bg-pitch text-volt px-3 py-2 text-center'
                    : 'bg-offwhite text-pitch border-2 border-pitch px-3 py-2 text-center hover:bg-volt transition-colors'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}

      {/* Underground Archive Search Bar */}
      {searchOpen && (
        <div
          id="search-bar"
          className="border-t-2 border-pitch bg-pitch text-offwhite px-6 py-4"
        >
          <div className="max-w-2xl mx-auto flex flex-col gap-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (matchingStories[0]) {
                  onNavigate(`/stories/${matchingStories[0].id}`);
                } else if (matchingPeople[0]) {
                  onNavigate(`/people/${matchingPeople[0].id}`);
                }
              }}
              className="flex gap-3"
            >
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="[ SEARCH UNDERGROUND ARCHIVE ]"
                className="flex-1 bg-smoke border-2 border-volt text-offwhite placeholder:text-ash font-mono-exp text-xs px-3 py-2.5 focus:outline-none focus:border-lilac"
              />
              {trimmed && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="px-4 py-2 bg-smoke text-offwhite border-2 border-ash font-mono-exp text-xs font-bold uppercase hover:bg-vermilion hover:border-vermilion transition-colors whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="px-5 py-2 bg-volt text-pitch font-mono-exp text-xs font-bold uppercase hover:bg-lilac transition-colors whitespace-nowrap shrink-0"
              >
                Go
              </button>
            </form>

            {trimmed ? (
              hasResults ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-h-64 overflow-y-auto">
                  {matchingStories.map((story) => (
                    <a
                      key={story.id}
                      href={`/stories/${story.id}`}
                      onClick={(e) => handleLinkClick(e, `/stories/${story.id}`)}
                      className="text-left border-2 border-smoke hover:border-volt bg-smoke p-3 transition-colors block"
                    >
                      <span className="font-mono-exp text-[10px] font-bold uppercase text-volt block">
                        {story.tagLabel} · {story.readTime}
                      </span>
                      <span className="font-exp text-sm font-extrabold text-offwhite leading-snug mt-1 block">
                        {story.title}
                      </span>
                    </a>
                  ))}
                  {matchingPeople.map((person) => (
                    <a
                      key={person.id}
                      href={`/people/${person.id}`}
                      onClick={(e) => handleLinkClick(e, `/people/${person.id}`)}
                      className="text-left border-2 border-smoke hover:border-lilac bg-smoke p-3 transition-colors block"
                    >
                      <span className="font-mono-exp text-[10px] font-bold uppercase text-lilac block">
                        {person.roleLabel}
                      </span>
                      <span className="font-exp text-sm font-extrabold text-offwhite leading-snug mt-1 block">
                        {person.name}
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="font-mono-exp text-xs text-ash pt-1">
                  No archive matches for &ldquo;{trimmed}&rdquo;. Try &ldquo;chrome&rdquo;,
                  &ldquo;runway&rdquo;, &ldquo;Tokyo&rdquo;, or &ldquo;volt&rdquo;.
                </p>
              )
            ) : (
              <div className="flex flex-wrap items-center gap-2 font-mono-exp text-[11px] text-ash">
                <span className="uppercase text-volt">Quick Index:</span>
                {['runway', 'chrome', 'individuality', 'Seoul', 'Tokyo'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onSearchChange(term)}
                    className="border border-slate hover:border-volt hover:text-volt px-2 py-0.5 uppercase transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
