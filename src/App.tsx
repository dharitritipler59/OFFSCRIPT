import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bookmark } from 'lucide-react';
import {
  ALL_STORIES,
  EDITORS_PICKS,
  FASHION_TRENDS_CARDS,
  HERO_MEDIA,
  PEOPLE_PROFILES,
  TRENDING_FILTERS,
  TRENDING_STORIES,
} from './data/content';
import { Header } from './components/Header';
import { ZineImage } from './components/ZineImage';
import { StoryPage } from './components/StoryPage';
import { PersonPage } from './components/PersonPage';
import { NotFoundPage } from './components/NotFoundPage';
import { NewsletterSection } from './components/NewsletterSection';
import { applySeoMeta, HOME_SEO, NOT_FOUND_SEO, SITE_URL } from './utils/seo';

const SAVED_STORAGE_KEY = 'the_edit_saved_stories';
const SECTION_IDS = ['home', 'trending', 'editors-picks', 'fashion-trends', 'people', 'about'];

type TrendingFilter = (typeof TRENDING_FILTERS)[number];

type RouteMatch =
  | { type: 'home' }
  | { type: 'story'; slug: string }
  | { type: 'person'; slug: string }
  | { type: 'not-found' };

function parseRoute(pathname: string): RouteMatch {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { type: 'home' };
  const storyMatch = clean.match(/^\/stories\/([^/]+)$/);
  if (storyMatch) return { type: 'story', slug: decodeURIComponent(storyMatch[1]) };
  const personMatch = clean.match(/^\/people\/([^/]+)$/);
  if (personMatch) return { type: 'person', slug: decodeURIComponent(personMatch[1]) };
  return { type: 'not-found' };
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [trendingFilter, setTrendingFilter] = useState<TrendingFilter>('All');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const route = useMemo(() => parseRoute(pathname), [pathname]);

  const currentStory = useMemo(() => {
    if (route.type !== 'story') return null;
    return ALL_STORIES.find((s) => s.id === route.slug) ?? null;
  }, [route]);

  const currentPerson = useMemo(() => {
    if (route.type !== 'person') return null;
    return PEOPLE_PROFILES.find((p) => p.id === route.slug) ?? null;
  }, [route]);

  // Keep localStorage bookmarks synced
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage failures
    }
  }, [savedIds]);

  // Browser back/forward button support
  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      if (window.location.hash) {
        const targetId = window.location.hash.slice(1);
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll-spy active section inside the lilac header
  useEffect(() => {
    if (route.type === 'story') {
      if (currentStory?.category === 'Beauty') {
        setActiveSection('editors-picks');
      } else if (
        currentStory?.section === 'trends-grid' ||
        currentStory?.category === 'Fashion' ||
        currentStory?.category === 'Trends' ||
        currentStory?.category === 'Street Style'
      ) {
        setActiveSection('fashion-trends');
      } else {
        setActiveSection('trending');
      }
      return;
    }

    if (route.type === 'person') {
      setActiveSection('people');
      return;
    }

    if (route.type === 'not-found') {
      setActiveSection('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [route, currentStory]);

  // Dynamic per-page SEO title, meta description, OpenGraph, canonical URL, and JSON-LD
  useEffect(() => {
    const origin = SITE_URL;

    if (route.type === 'home') {
      applySeoMeta({
        ...HOME_SEO,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'CTRL+STYLE',
          url: `${origin}/`,
          description: HOME_SEO.description,
        },
      });
      return;
    }

    if (route.type === 'story' && currentStory) {
      const imageUrl = currentStory.image ? `${origin}${currentStory.image}` : undefined;
      applySeoMeta({
        title: currentStory.seoTitle,
        description: currentStory.seoDescription,
        path: `/stories/${currentStory.id}`,
        type: 'article',
        image: currentStory.image,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: currentStory.title,
          description: currentStory.seoDescription,
          author: {
            '@type': 'Person',
            name: currentStory.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'CTRL+STYLE',
          },
          mainEntityOfPage: `${origin}/stories/${currentStory.id}`,
          ...(imageUrl ? { image: imageUrl } : {}),
        },
      });
      return;
    }

    if (route.type === 'person' && currentPerson) {
      const imageUrl = currentPerson.image ? `${origin}${currentPerson.image}` : undefined;
      applySeoMeta({
        title: currentPerson.seoTitle,
        description: currentPerson.seoDescription,
        path: `/people/${currentPerson.id}`,
        type: 'profile',
        image: currentPerson.image,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          mainEntity: {
            '@type': 'Person',
            name: currentPerson.name,
            jobTitle: currentPerson.discipline,
            homeLocation: {
              '@type': 'Place',
              name: currentPerson.city,
            },
            description: currentPerson.bio,
            ...(imageUrl ? { image: imageUrl } : {}),
          },
        },
      });
      return;
    }

    applySeoMeta({
      ...NOT_FOUND_SEO,
      path: pathname,
    });
  }, [route, currentStory, currentPerson, pathname]);

  const navigate = useCallback((target: string) => {
    setSearchOpen(false);
    const [rawPath, hash] = target.split('#');
    const nextPath = rawPath || '/';
    const nextUrl = hash ? `${nextPath}#${hash}` : nextPath;
    const samePath = (window.location.pathname || '/') === nextPath;

    if (!samePath) {
      window.history.pushState({}, '', nextUrl);
      setPathname(nextPath);
    } else if (hash) {
      window.history.pushState({}, '', nextUrl);
    } else {
      window.history.pushState({}, '', nextPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (hash) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  const toggleSaveStory = (storyId: string) => {
    setSavedIds((prev) =>
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId]
    );
  };

  const matchingStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_STORIES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tagLabel.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const matchingPeople = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PEOPLE_PROFILES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.roleLabel.toLowerCase().includes(q) ||
        p.discipline.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const visibleTrendingStories = useMemo(() => {
    if (trendingFilter === 'All') return TRENDING_STORIES;
    if (trendingFilter === 'Saved') return ALL_STORIES.filter((s) => savedIds.includes(s.id));
    return TRENDING_STORIES.filter((s) => s.category === trendingFilter);
  }, [trendingFilter, savedIds]);

  const handleOpenSavedFilter = () => {
    setTrendingFilter('Saved');
    navigate('/#trending');
  };

  const [leadPick, sidePick] = EDITORS_PICKS;
  const [story1, story2, story3, story4] = TRENDING_STORIES;

  const renderPageContent = () => {
    if (route.type === 'story' && currentStory) {
      const idx = ALL_STORIES.findIndex((s) => s.id === currentStory.id);
      const prevStory = ALL_STORIES[(idx - 1 + ALL_STORIES.length) % ALL_STORIES.length];
      const nextStory = ALL_STORIES[(idx + 1) % ALL_STORIES.length];
      const relatedStories = ALL_STORIES.filter((s) => s.id !== currentStory.id).slice(0, 3);
      return (
        <StoryPage
          story={currentStory}
          prevStory={prevStory}
          nextStory={nextStory}
          relatedStories={relatedStories}
          isSaved={savedIds.includes(currentStory.id)}
          onToggleSave={toggleSaveStory}
          onNavigate={navigate}
        />
      );
    }

    if (route.type === 'person' && currentPerson) {
      const relatedStory =
        ALL_STORIES.find((s) => s.id === currentPerson.relatedStoryId) ?? null;
      const otherPeople = PEOPLE_PROFILES.filter((p) => p.id !== currentPerson.id);
      return (
        <PersonPage
          person={currentPerson}
          relatedStory={relatedStory}
          otherPeople={otherPeople}
          onNavigate={navigate}
        />
      );
    }

    if (route.type !== 'home') {
      return <NotFoundPage onNavigate={navigate} />;
    }

    return (
      <>
        {/* Section 1: Vermilion Stage + Giant Layered Type + Cutout Photo Collage */}
        <section
          id="home"
          className="bg-vermilion text-offwhite border-b-4 border-pitch py-12 lg:py-16"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="font-exp text-[24px] font-bold not-italic leading-[25px] text-[#ffffff] border-0 border-[#000000] uppercase tracking-tighter mb-8 text-center text-balance">
              REWRITE THE RULES OF FASHION.
            </div>

            <div className="flex flex-col items-center gap-10">
              {/* Centered Overlapping Collage Stack */}
              <div className="w-full max-w-2xl mx-auto flex items-center justify-center">
                <div className="w-[54%] sm:w-[48%] border-4 border-pitch bg-volt p-1.5 -rotate-2 transition-transform duration-200 hover:rotate-0 shrink-0">
                  <div className="aspect-[3/4] overflow-hidden bg-pitch">
                    <ZineImage
                      src={HERO_MEDIA.primary.src}
                      alt={HERO_MEDIA.primary.alt}
                      fallbackLabel={HERO_MEDIA.primary.label}
                      fallbackTone="pitch"
                    />
                  </div>
                </div>
                <div className="w-[50%] sm:w-[44%] -ml-10 sm:-ml-12 z-10 flex flex-col gap-3 shrink-0">
                  <span className="bg-volt text-pitch border-2 border-pitch font-mono-exp text-xs font-bold uppercase px-3 py-1 self-start rotate-3">
                    NO RULES // GEN-Z
                  </span>
                  <div className="border-4 border-pitch bg-lilac p-1.5 rotate-2 transition-transform duration-200 hover:rotate-0">
                    <div className="aspect-[3/4] overflow-hidden bg-pitch">
                      <ZineImage
                        src={HERO_MEDIA.secondary.src}
                        alt={HERO_MEDIA.secondary.alt}
                        fallbackLabel={HERO_MEDIA.secondary.label}
                        fallbackTone="cobalt"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Centered Editorial Statement + Sticker CTA */}
              <div className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
                <span className="font-mono-exp text-xs font-bold uppercase bg-pitch text-volt px-3 py-1">
                  [ UNDERGROUND FASHION ZINE ]
                </span>

                <h1 className="font-exp text-4xl sm:text-5xl md:text-6xl font-extrabold leading-none tracking-tight text-offwhite text-balance">
                  Fashion is more than what you wear.
                </h1>

                <p className="text-base md:text-lg text-offwhite leading-relaxed max-w-xl text-pretty">
                  Cutouts, raw flash photography, and anti-algorithmic style—documenting the next
                  wave of underground designers and youth culture.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <a
                    href="#trending"
                    className="inline-flex items-center gap-3 px-7 py-4 bg-offwhite text-pitch border-4 border-pitch font-impact text-sm uppercase tracking-wider hover:bg-volt transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Stories</span>
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href={`/stories/${sidePick.id}`}
                    onClick={(e) => handleLinkClick(e, `/stories/${sidePick.id}`)}
                    className="px-5 py-3 bg-pitch text-offwhite border-2 border-offwhite font-mono-exp text-xs uppercase hover:bg-volt hover:text-pitch hover:border-pitch transition-colors whitespace-nowrap shrink-0"
                  >
                    Featured: System Error
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Asymmetrical Collage Grid for Trending Stories */}
        <section id="trending" className="max-w-7xl mx-auto px-6 py-16 border-b-4 border-pitch">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="font-exp text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-none">
              Trending Stories
            </h2>
            <span className="bg-cobalt text-offwhite font-mono-exp text-xs font-bold uppercase px-4 py-2 -rotate-2 border-2 border-pitch tabular-nums">
              {visibleTrendingStories.length}{' '}
              {trendingFilter === 'Saved'
                ? 'SAVED'
                : visibleTrendingStories.length === 1
                  ? 'RAW COLLAGE'
                  : 'RAW COLLAGES'}
            </span>
          </div>

          {/* Interactive Zine Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter trending stories"
            className="flex flex-wrap items-center gap-2 mb-10 font-mono-exp text-xs font-bold uppercase"
          >
            {TRENDING_FILTERS.map((filter) => {
              const active = trendingFilter === filter;
              const label = filter === 'Saved' ? `Saved (${savedIds.length})` : filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTrendingFilter(filter)}
                  className={
                    active
                      ? 'bg-pitch text-volt border-2 border-pitch px-3 py-1.5 transition-colors whitespace-nowrap shrink-0'
                      : 'bg-offwhite text-pitch border-2 border-pitch px-3 py-1.5 hover:bg-volt transition-colors whitespace-nowrap shrink-0'
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>

          {trendingFilter === 'All' ? (
            /* Exact Stitch Asymmetric 12-Col Collage Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Story 1: Wide Horizontal Feature (7 cols) */}
              <article className="lg:col-span-7">
                <a
                  href={`/stories/${story1.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${story1.id}`)}
                  className="group border-4 border-pitch bg-volt p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="sm:col-span-6 aspect-[3/4] overflow-hidden border-2 border-pitch bg-pitch">
                    <ZineImage
                      src={story1.image!}
                      alt={story1.imageAlt!}
                      fallbackLabel={story1.issueCode}
                      fallbackTone="pitch"
                    />
                  </div>
                  <div className="sm:col-span-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-pitch text-volt font-mono-exp text-xs font-bold uppercase px-2.5 py-1">
                        {story1.tagLabel}
                      </span>
                      <BookmarkButton
                        saved={savedIds.includes(story1.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleSaveStory(story1.id);
                        }}
                        tone="dark"
                      />
                    </div>
                    <h3 className="font-exp text-3xl font-extrabold leading-none text-pitch group-hover:underline">
                      {story1.title}
                    </h3>
                    <p className="text-sm text-pitch leading-relaxed">{story1.excerpt}</p>
                    <span className="inline-flex items-center gap-1 font-mono-exp text-xs font-bold uppercase pt-1">
                      Read Collage <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </article>

              {/* Story 2: Offset Sticker Card (5 cols) */}
              <article className="lg:col-span-5 lg:mt-10">
                <a
                  href={`/stories/${story2.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${story2.id}`)}
                  className="group border-4 border-pitch bg-offwhite p-5 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-vermilion text-offwhite font-mono-exp text-xs font-bold uppercase px-2.5 py-1">
                      {story2.tagLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-exp text-xs text-slate">{story2.issueCode}</span>
                      <BookmarkButton
                        saved={savedIds.includes(story2.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleSaveStory(story2.id);
                        }}
                        tone="dark"
                      />
                    </div>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden border-2 border-pitch bg-pitch">
                    <ZineImage
                      src={story2.image}
                      alt={story2.imageAlt || story2.title}
                      posterVariant={story2.posterVariant}
                      fallbackLabel={story2.issueCode}
                      fallbackTone="vermilion"
                    />
                  </div>
                  <h3 className="font-exp text-2xl font-extrabold leading-tight group-hover:underline">
                    {story2.title}
                  </h3>
                  <p className="text-sm text-slate">{story2.excerpt}</p>
                </a>
              </article>

              {/* Story 3: Cobalt Cutout Block (5 cols) */}
              <article className="lg:col-span-5">
                <a
                  href={`/stories/${story3.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${story3.id}`)}
                  className="group bg-cobalt text-offwhite border-4 border-pitch p-5 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden border-2 border-offwhite -rotate-1 bg-pitch">
                    <ZineImage
                      src={story3.image}
                      alt={story3.imageAlt || story3.title}
                      posterVariant={story3.posterVariant}
                      fallbackLabel={story3.issueCode}
                      fallbackTone="pitch"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-volt text-pitch font-mono-exp text-xs font-bold uppercase px-2.5 py-1">
                      {story3.tagLabel}
                    </span>
                    <BookmarkButton
                      saved={savedIds.includes(story3.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleSaveStory(story3.id);
                      }}
                      tone="light"
                    />
                  </div>
                  <h3 className="font-exp text-2xl font-extrabold leading-tight group-hover:underline">
                    {story3.title}
                  </h3>
                  <p className="text-sm text-offwhite">{story3.excerpt}</p>
                </a>
              </article>

              {/* Story 4: Lilac Collage Block (7 cols) */}
              <article className="lg:col-span-7">
                <a
                  href={`/stories/${story4.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${story4.id}`)}
                  className="group bg-lilac text-pitch border-4 border-pitch p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="sm:col-span-7 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-pitch text-offwhite font-mono-exp text-xs font-bold uppercase px-2.5 py-1">
                        {story4.tagLabel}
                      </span>
                      <BookmarkButton
                        saved={savedIds.includes(story4.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleSaveStory(story4.id);
                        }}
                        tone="dark"
                      />
                    </div>
                    <h3 className="font-exp text-3xl font-extrabold leading-none group-hover:underline">
                      {story4.title}
                    </h3>
                    <p className="text-sm text-pitch leading-relaxed">{story4.excerpt}</p>
                    <span className="inline-flex items-center gap-1 font-mono-exp text-xs font-bold uppercase pt-1">
                      Read Collage <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="sm:col-span-5 aspect-[3/4] overflow-hidden border-2 border-pitch rotate-1 bg-pitch">
                    <ZineImage
                      src={story4.image}
                      alt={story4.imageAlt || story4.title}
                      posterVariant={story4.posterVariant}
                      fallbackLabel={story4.issueCode}
                      fallbackTone="cobalt"
                    />
                  </div>
                </a>
              </article>
            </div>
          ) : visibleTrendingStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {visibleTrendingStories.map((story) => (
                <article key={story.id}>
                  <a
                    href={`/stories/${story.id}`}
                    onClick={(e) => handleLinkClick(e, `/stories/${story.id}`)}
                    className="group border-4 border-pitch bg-offwhite p-5 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-1 h-full"
                  >
                    {(story.image || story.posterVariant) && (
                      <div className="aspect-[16/10] overflow-hidden border-2 border-pitch bg-pitch">
                        <ZineImage
                          src={story.image}
                          alt={story.imageAlt || story.title}
                          posterVariant={story.posterVariant}
                          fallbackLabel={story.issueCode}
                          fallbackTone={story.accent === 'offwhite' ? 'pitch' : story.accent}
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-pitch text-volt font-mono-exp text-xs font-bold uppercase px-2.5 py-1">
                        {story.tagLabel}
                      </span>
                      <BookmarkButton
                        saved={savedIds.includes(story.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleSaveStory(story.id);
                        }}
                        tone="dark"
                      />
                    </div>
                    <h3 className="font-exp text-2xl font-extrabold leading-tight group-hover:underline">
                      {story.title}
                    </h3>
                    <p className="text-sm text-slate">{story.excerpt}</p>
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-4 border-pitch bg-lilac/35 p-10 text-center flex flex-col items-center gap-4">
              <p className="font-exp text-2xl font-extrabold">No saved stories yet.</p>
              <p className="text-sm text-slate max-w-md">
                Tap the bookmark icon on any collage or feature to build your personal reading list.
              </p>
              <button
                type="button"
                onClick={() => setTrendingFilter('All')}
                className="px-5 py-2.5 bg-pitch text-volt font-mono-exp text-xs font-bold uppercase hover:bg-vermilion hover:text-offwhite transition-colors"
              >
                Show All Stories
              </button>
            </div>
          )}
        </section>

        {/* Section 3: Brutalist Dark Editor's Picks */}
        <section id="editors-picks" className="bg-pitch text-offwhite py-16 border-b-4 border-volt">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Main Motion-Blur Spread (8 cols) */}
              <article className="lg:col-span-8">
                <a
                  href={`/stories/${leadPick.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${leadPick.id}`)}
                  className="group flex flex-col gap-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-impact text-3xl sm:text-5xl md:text-7xl uppercase italic tracking-tight text-offwhite leading-none">
                      EDITOR&apos;S PICKS
                    </h2>
                    <span className="font-mono-exp text-xs text-volt border border-volt px-3 py-1">
                      {leadPick.issueCode}
                    </span>
                  </div>

                  <div className="border-2 border-offwhite overflow-hidden aspect-[16/9] bg-smoke">
                    <ZineImage
                      src={leadPick.image!}
                      alt={leadPick.imageAlt!}
                      fallbackLabel={leadPick.issueCode}
                      fallbackTone="pitch"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <h3 className="md:col-span-7 font-exp text-3xl font-extrabold text-volt leading-tight group-hover:underline">
                      {leadPick.title}
                    </h3>
                    <div className="md:col-span-5 flex flex-col gap-3">
                      <p className="text-sm text-ash leading-relaxed">{leadPick.excerpt}</p>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1 font-mono-exp text-xs font-bold uppercase text-volt">
                          Read Spread <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <BookmarkButton
                          saved={savedIds.includes(leadPick.id)}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleSaveStory(leadPick.id);
                          }}
                          tone="light"
                        />
                      </div>
                    </div>
                  </div>
                </a>
              </article>

              {/* Asymmetric Side Rail (4 cols) */}
              <aside className="lg:col-span-4">
                <a
                  href={`/stories/${sidePick.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${sidePick.id}`)}
                  className="group border-2 border-volt bg-smoke p-5 flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-vermilion text-offwhite font-mono-exp text-xs font-bold uppercase px-2.5 py-1">
                      {sidePick.issueCode}
                    </span>
                    <BookmarkButton
                      saved={savedIds.includes(sidePick.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleSaveStory(sidePick.id);
                      }}
                      tone="light"
                    />
                  </div>
                  <div className="aspect-[3/4] overflow-hidden border-2 border-offwhite bg-pitch">
                    <ZineImage
                      src={sidePick.image!}
                      alt={sidePick.imageAlt!}
                      fallbackLabel={sidePick.issueCode}
                      fallbackTone="vermilion"
                    />
                  </div>
                  <h3 className="font-exp text-2xl font-extrabold text-offwhite group-hover:text-volt transition-colors">
                    {sidePick.title}
                  </h3>
                  <p className="text-xs text-ash leading-relaxed">{sidePick.excerpt}</p>
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* Section 4: Acid Volt Collage Band for Fashion & Trends */}
        <section id="fashion-trends" className="bg-volt text-pitch py-16 border-b-4 border-pitch">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 relative">
                <span className="bg-cobalt text-offwhite font-mono-exp text-xs font-bold uppercase px-3 py-1 inline-block mb-4 -rotate-2 border-2 border-pitch">
                  [ STREET COLLAGE ]
                </span>
                <h2 className="font-impact text-5xl md:text-6xl uppercase leading-none mb-6">
                  Fashion &amp; Trends
                </h2>
                <div className="border-4 border-pitch bg-vermilion p-2 rotate-1">
                  <div className="aspect-[4/3] overflow-hidden border-2 border-pitch bg-pitch">
                    <ZineImage
                      src={HERO_MEDIA.streetCollage.src}
                      alt={HERO_MEDIA.streetCollage.alt}
                      fallbackLabel={HERO_MEDIA.streetCollage.label}
                      fallbackTone="vermilion"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {FASHION_TRENDS_CARDS.map((card, index) => {
                  const cardStyles = [
                    'bg-offwhite text-pitch -rotate-1',
                    'bg-lilac text-pitch rotate-1',
                    'bg-offwhite text-pitch rotate-1',
                    'bg-cobalt text-offwhite -rotate-1',
                  ][index];
                  const tagStyles = [
                    'bg-pitch text-volt',
                    'bg-pitch text-offwhite',
                    'bg-vermilion text-offwhite',
                    'bg-volt text-pitch',
                  ][index];
                  const bodyText =
                    index === 3 ? 'text-offwhite' : index === 1 ? 'text-pitch' : 'text-slate';

                  return (
                    <article key={card.id}>
                      <a
                        href={`/stories/${card.id}`}
                        onClick={(e) => handleLinkClick(e, `/stories/${card.id}`)}
                        className={`group border-4 border-pitch p-5 flex flex-col gap-2 transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 h-full ${cardStyles}`}
                      >
                        <span
                          className={`font-mono-exp text-xs font-bold uppercase px-2 py-0.5 self-start ${tagStyles}`}
                        >
                          {card.tagLabel}
                        </span>
                        <h3 className="font-exp text-xl font-extrabold mt-1 group-hover:underline">
                          {card.title}
                        </h3>
                        <p className={`text-xs leading-relaxed ${bodyText}`}>{card.excerpt}</p>
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Staggered Cutout Portraits — People Behind Fashion */}
        <section id="people" className="max-w-7xl mx-auto px-6 py-16 border-b-4 border-pitch">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <h2 className="font-exp text-5xl md:text-6xl font-extrabold uppercase leading-none">
              People Behind Fashion
            </h2>
            <span className="font-mono-exp text-xs uppercase bg-lilac border-2 border-pitch px-3 py-1 font-bold">
              CREATIVE ROLL CALL
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {PEOPLE_PROFILES.map((person, index) => {
              const cardClasses = [
                'border-4 border-vermilion bg-offwhite',
                'border-4 border-cobalt bg-offwhite md:mt-10',
                'border-4 border-pitch bg-volt',
              ][index];
              const badgeClasses = [
                'bg-vermilion text-offwhite border-2 border-pitch',
                'bg-cobalt text-offwhite border-2 border-pitch',
                'bg-pitch text-volt',
              ][index];
              const quoteClasses = index === 2 ? 'text-pitch' : 'text-slate';

              return (
                <article key={person.id}>
                  <a
                    href={`/people/${person.id}`}
                    onClick={(e) => handleLinkClick(e, `/people/${person.id}`)}
                    className={`group p-4 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1 ${cardClasses}`}
                  >
                    <div className="aspect-[3/4] overflow-hidden border-2 border-pitch bg-pitch">
                      <ZineImage
                        src={person.image}
                        alt={person.imageAlt}
                        posterVariant={person.posterVariant}
                        fallbackLabel={person.roleLabel}
                        fallbackTone={person.accent}
                      />
                    </div>
                    <span
                      className={`font-mono-exp text-xs font-bold uppercase px-2.5 py-1 self-start -mt-7 z-10 ${badgeClasses}`}
                    >
                      {person.roleLabel}
                    </span>
                    <h3 className="font-exp text-2xl font-extrabold text-pitch group-hover:underline">
                      {person.name}
                    </h3>
                    <p className={`text-xs leading-relaxed ${quoteClasses}`}>{person.quote}</p>
                  </a>
                </article>
              );
            })}
          </div>
        </section>
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-offwhite text-pitch font-grotesk">
      <Header
        activeSection={activeSection}
        searchOpen={searchOpen}
        onToggleSearch={() => setSearchOpen((v) => !v)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchingStories={matchingStories}
        matchingPeople={matchingPeople}
        onNavigate={navigate}
        savedCount={savedIds.length}
        onOpenSaved={handleOpenSavedFilter}
      />

      <main className="flex-1">
        {renderPageContent()}
        {/* Section 6: Electric Cobalt Newsletter */}
        <NewsletterSection />
      </main>

      {/* Underground Colophon Footer */}
      <footer id="about" className="bg-pitch text-offwhite py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-smoke">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="font-exp text-3xl font-extrabold text-volt uppercase"
            >
              CTRL+STYLE
            </a>
            <p className="text-sm text-ash mt-3 max-w-sm">
              Experimental digital fashion &amp; youth culture publication for Gen-Z creatives.
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-2 font-mono-exp text-xs uppercase">
            <span className="text-volt font-bold mb-1">Sections</span>
            <a
              href="/#fashion-trends"
              onClick={(e) => handleLinkClick(e, '/#fashion-trends')}
              className="hover:text-volt transition-colors"
            >
              Fashion
            </a>
            <a
              href="/#editors-picks"
              onClick={(e) => handleLinkClick(e, '/#editors-picks')}
              className="hover:text-volt transition-colors"
            >
              Beauty
            </a>
            <a
              href="/#trending"
              onClick={(e) => handleLinkClick(e, '/#trending')}
              className="hover:text-volt transition-colors"
            >
              Culture
            </a>
            <a
              href="/#people"
              onClick={(e) => handleLinkClick(e, '/#people')}
              className="hover:text-volt transition-colors"
            >
              People
            </a>
          </div>
          <div className="md:col-span-4 flex flex-col gap-2 font-mono-exp text-xs uppercase">
            <span className="text-volt font-bold mb-1">Connect</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-volt transition-colors"
            >
              Instagram // @theeditmag
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-volt transition-colors"
            >
              Pinterest // @theeditarchive
            </a>
            <a
              href="mailto:editorial@theeditmagazine.com"
              className="text-ash lowercase pt-2 hover:text-volt transition-colors"
            >
              editorial@theeditmagazine.com
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-6 flex flex-wrap justify-between gap-2 font-mono-exp text-xs text-ash uppercase">
          <span>© 2026 CTRL+STYLE // EXPERIMENTAL PRESS</span>
          <span>ANTI-CORPORATE FASHION MEDIA</span>
        </div>
      </footer>
    </div>
  );
}

interface BookmarkButtonProps {
  saved: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  tone: 'dark' | 'light';
}

function BookmarkButton({ saved, onClick, tone }: BookmarkButtonProps) {
  const colorClasses =
    tone === 'light'
      ? saved
        ? 'bg-volt text-pitch border-volt'
        : 'bg-pitch/60 text-offwhite border-offwhite hover:bg-volt hover:text-pitch hover:border-volt'
      : saved
        ? 'bg-pitch text-volt border-pitch'
        : 'bg-offwhite/80 text-pitch border-pitch hover:bg-pitch hover:text-volt';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={saved ? 'Remove bookmark' : 'Save story'}
      aria-pressed={saved}
      className={`w-7 h-7 border-2 flex items-center justify-center transition-colors shrink-0 ${colorClasses}`}
    >
      <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
    </button>
  );
}
