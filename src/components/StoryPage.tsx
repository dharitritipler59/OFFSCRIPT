import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, Share2 } from 'lucide-react';
import type { Story } from '../data/content';
import { ZineImage } from './ZineImage';
import { SITE_URL } from '../utils/seo';

interface StoryPageProps {
  story: Story;
  prevStory: Story;
  nextStory: Story;
  relatedStories: Story[];
  isSaved: boolean;
  onToggleSave: (storyId: string) => void;
  onNavigate: (path: string) => void;
}

const ACCENT_BAR: Record<Story['accent'], string> = {
  volt: 'bg-volt text-pitch',
  vermilion: 'bg-vermilion text-offwhite',
  cobalt: 'bg-cobalt text-offwhite',
  lilac: 'bg-lilac text-pitch',
  offwhite: 'bg-offwhite text-pitch',
  pitch: 'bg-pitch text-volt',
};

export function StoryPage({
  story,
  prevStory,
  nextStory,
  relatedStories,
  isSaved,
  onToggleSave,
  onNavigate,
}: StoryPageProps) {
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setProgress(0);
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(100);
        return;
      }
      setProgress(Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [story.id]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleShare = async () => {
    const shareUrl = `${SITE_URL}/stories/${story.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback silently when clipboard is blocked
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-offwhite text-pitch">
      {/* Sticky Top Reading Progress Bar */}
      <div className="sticky top-[64px] z-30 h-1.5 bg-pitch w-full">
        <div
          className="h-full bg-volt transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${Math.max(progress, 3) / 100})` }}
        />
      </div>

      {/* Category & Action Strip */}
      <div className={`border-b-4 border-pitch ${ACCENT_BAR[story.accent]}`}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono-exp text-xs font-bold uppercase">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-1.5 hover:underline whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </a>
            <span aria-hidden="true">/</span>
            <span>{story.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="hidden sm:inline opacity-80">{story.issueCode}</span>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(story.id)}
              className="px-3 py-1.5 bg-pitch text-offwhite font-mono-exp text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:bg-volt hover:text-pitch transition-colors"
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="px-3 py-1.5 bg-offwhite text-pitch border-2 border-pitch font-mono-exp text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:bg-lilac transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Article Body */}
      <article className="max-w-5xl mx-auto px-6 py-12 sm:py-16">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-exp text-xs text-slate uppercase">
          <span className="bg-pitch text-volt px-2.5 py-0.5 font-bold">{story.tagLabel}</span>
          <span>{story.date}</span>
          <span aria-hidden="true">/</span>
          <span>Words: {story.author}</span>
          <span aria-hidden="true">/</span>
          <span>Photo: {story.photographer}</span>
          <span aria-hidden="true">/</span>
          <span>{story.readTime}</span>
        </div>

        <h1 className="font-exp text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.02] tracking-tight mt-5 text-balance">
          {story.title}
        </h1>

        <p className="text-lg sm:text-xl text-slate leading-relaxed mt-5 max-w-2xl">
          {story.excerpt}
        </p>

        {(story.image || story.posterVariant) && (
          <figure className="mt-8">
            <div className="border-4 border-pitch bg-pitch overflow-hidden aspect-[16/10]">
              <ZineImage
                src={story.image}
                alt={story.imageAlt || story.title}
                posterVariant={story.posterVariant}
                fallbackTone={story.accent === 'offwhite' ? 'pitch' : story.accent}
                fallbackLabel={story.issueCode}
              />
            </div>
            <figcaption className="font-mono-exp text-xs text-slate mt-2.5 uppercase">
              Fig. {story.issueCode.replace(/[^\d]/g, '') || '01'} — {story.credits}
            </figcaption>
          </figure>
        )}

        <div className="mt-10 space-y-6 max-w-2xl text-base sm:text-lg leading-relaxed text-pitch">
          {story.body.map((paragraph, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:font-exp first-letter:text-5xl first-letter:font-extrabold first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <blockquote className="mt-12 border-4 border-pitch bg-volt text-pitch p-6 sm:p-8 max-w-2xl -rotate-[0.5deg]">
          <h2 className="font-mono-exp text-xs font-bold uppercase tracking-wider mb-3">
            Pull Quote
          </h2>
          <p className="font-exp text-2xl sm:text-3xl font-extrabold leading-tight">
            &ldquo;{story.pullQuote}&rdquo;
          </p>
        </blockquote>

        {story.notes && story.notes.length > 0 && (
          <section className="mt-10 border-4 border-pitch bg-lilac/40 p-6 max-w-2xl">
            <h2 className="font-exp text-2xl font-extrabold uppercase mb-4">
              Editor Field Notes
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-pitch">
              {story.notes.map((note, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono-exp font-bold tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {/* Previous / Next Story Navigation */}
      <nav
        aria-label="Story navigation"
        className="border-t-4 border-b-4 border-pitch bg-pitch text-offwhite"
      >
        <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <a
            href={`/stories/${prevStory.id}`}
            onClick={(e) => handleLinkClick(e, `/stories/${prevStory.id}`)}
            className="group flex flex-col gap-1 items-start"
          >
            <span className="inline-flex items-center gap-1.5 font-mono-exp text-xs font-bold uppercase text-volt">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous Story</span>
            </span>
            <span className="font-exp text-lg sm:text-xl font-extrabold leading-snug group-hover:underline">
              {prevStory.title}
            </span>
          </a>

          <a
            href={`/stories/${nextStory.id}`}
            onClick={(e) => handleLinkClick(e, `/stories/${nextStory.id}`)}
            className="group flex flex-col gap-1 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono-exp text-xs font-bold uppercase text-volt">
              <span>Next Story</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-exp text-lg sm:text-xl font-extrabold leading-snug group-hover:underline">
              {nextStory.title}
            </span>
          </a>
        </div>
      </nav>

      {/* Related Stories */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-b-4 border-pitch">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="font-exp text-3xl sm:text-4xl font-extrabold uppercase leading-none">
            More From CTRL+STYLE
          </h2>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-mono-exp text-xs font-bold uppercase bg-volt text-pitch border-2 border-pitch px-3 py-1.5 hover:bg-lilac transition-colors"
          >
            All Stories
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedStories.map((rel) => (
            <a
              key={rel.id}
              href={`/stories/${rel.id}`}
              onClick={(e) => handleLinkClick(e, `/stories/${rel.id}`)}
              className="group border-4 border-pitch bg-offwhite p-4 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1"
            >
              {(rel.image || rel.posterVariant) && (
                <div className="aspect-[16/10] overflow-hidden border-2 border-pitch bg-pitch">
                  <ZineImage
                    src={rel.image}
                    alt={rel.imageAlt || rel.title}
                    posterVariant={rel.posterVariant}
                    fallbackTone={rel.accent === 'offwhite' ? 'pitch' : rel.accent}
                    fallbackLabel={rel.issueCode}
                  />
                </div>
              )}
              <span className="bg-pitch text-volt font-mono-exp text-[11px] font-bold uppercase px-2 py-0.5 self-start">
                {rel.tagLabel}
              </span>
              <h3 className="font-exp text-xl font-extrabold leading-tight group-hover:underline">
                {rel.title}
              </h3>
              <p className="text-xs text-slate leading-relaxed">{rel.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1 font-mono-exp text-xs font-bold uppercase pt-1">
                Read Story <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
