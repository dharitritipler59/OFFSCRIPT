import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { PersonProfile, Story } from '../data/content';
import { ZineImage } from './ZineImage';

interface PersonPageProps {
  person: PersonProfile;
  relatedStory: Story | null;
  otherPeople: PersonProfile[];
  onNavigate: (path: string) => void;
}

const ACCENT_CLASSES: Record<
  PersonProfile['accent'],
  { bar: string; frame: string; tag: string }
> = {
  vermilion: {
    bar: 'bg-vermilion text-offwhite',
    frame: 'border-vermilion',
    tag: 'bg-vermilion text-offwhite',
  },
  cobalt: {
    bar: 'bg-cobalt text-offwhite',
    frame: 'border-cobalt',
    tag: 'bg-cobalt text-offwhite',
  },
  volt: {
    bar: 'bg-volt text-pitch',
    frame: 'border-pitch',
    tag: 'bg-pitch text-volt',
  },
};

export function PersonPage({
  person,
  relatedStory,
  otherPeople,
  onNavigate,
}: PersonPageProps) {
  const styles = ACCENT_CLASSES[person.accent];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-offwhite text-pitch">
      {/* Breadcrumb Accent Bar */}
      <div className={`border-b-4 border-pitch ${styles.bar}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono-exp text-xs font-bold uppercase"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-1.5 hover:underline whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/#people"
              onClick={(e) => handleLinkClick(e, '/#people')}
              className="hover:underline whitespace-nowrap"
            >
              People
            </a>
            <span aria-hidden="true">/</span>
            <span>{person.city}</span>
          </nav>

          <span className="font-mono-exp text-xs font-bold uppercase">
            CREATIVE ROLL CALL // {person.city}
          </span>
        </div>
      </div>

      {/* Main Profile Split */}
      <article className="max-w-6xl mx-auto px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 flex flex-col gap-5">
            <div className={`border-4 ${styles.frame} bg-pitch overflow-hidden aspect-[3/4]`}>
              <ZineImage
                src={person.image}
                alt={person.imageAlt}
                posterVariant={person.posterVariant}
                fallbackTone={person.accent}
                fallbackLabel={person.roleLabel}
              />
            </div>
            <span
              className={`font-mono-exp text-xs font-bold uppercase px-3 py-1.5 self-start border-2 border-pitch ${styles.tag}`}
            >
              {person.roleLabel}
            </span>

            <section className="border-4 border-pitch bg-offwhite p-5">
              <h2 className="font-exp text-xl font-extrabold uppercase mb-3">
                Signature Elements
              </h2>
              <ul className="space-y-2 text-sm font-medium">
                {person.signaturePieces.map((piece) => (
                  <li key={piece}>— {piece}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="md:col-span-7 flex flex-col gap-6">
            <div>
              <span className="font-mono-exp text-xs uppercase text-slate">
                {person.discipline}
              </span>
              <h1 className="font-exp text-4xl sm:text-6xl font-extrabold leading-none mt-2">
                {person.name}
              </h1>
            </div>

            <blockquote className="border-4 border-pitch bg-volt text-pitch p-5 font-exp text-xl sm:text-2xl font-extrabold leading-snug">
              {person.quote}
            </blockquote>

            <p className="text-base sm:text-lg leading-relaxed text-pitch">{person.bio}</p>

            <section className="space-y-6 pt-4 border-t-4 border-pitch">
              <h2 className="font-exp text-2xl sm:text-3xl font-extrabold uppercase">
                Quick Q&amp;A
              </h2>
              {person.interview.map((qa, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="font-exp text-xl font-extrabold leading-snug">{qa.question}</h3>
                  <p className="text-base text-slate leading-relaxed">{qa.answer}</p>
                </div>
              ))}
            </section>

            {relatedStory && (
              <div className="pt-2">
                <a
                  href={`/stories/${relatedStory.id}`}
                  onClick={(e) => handleLinkClick(e, `/stories/${relatedStory.id}`)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-pitch text-volt border-2 border-pitch font-mono-exp text-xs font-bold uppercase hover:bg-vermilion hover:text-offwhite transition-colors"
                >
                  <span>Read Featured Story: {relatedStory.tagLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Other Creatives */}
      <section className="border-t-4 border-b-4 border-pitch bg-lilac/35 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-exp text-3xl sm:text-4xl font-extrabold uppercase leading-none">
              More Creatives
            </h2>
            <a
              href="/#people"
              onClick={(e) => handleLinkClick(e, '/#people')}
              className="font-mono-exp text-xs font-bold uppercase bg-pitch text-volt px-3 py-1.5 hover:bg-vermilion hover:text-offwhite transition-colors"
            >
              Back to Roll Call
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {otherPeople.map((other) => (
              <a
                key={other.id}
                href={`/people/${other.id}`}
                onClick={(e) => handleLinkClick(e, `/people/${other.id}`)}
                className="group border-4 border-pitch bg-offwhite p-4 grid grid-cols-12 gap-4 items-center transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="col-span-4 aspect-[3/4] overflow-hidden border-2 border-pitch bg-pitch">
                  <ZineImage
                    src={other.image}
                    alt={other.imageAlt}
                    posterVariant={other.posterVariant}
                    fallbackTone={other.accent}
                    fallbackLabel={other.roleLabel}
                  />
                </div>
                <div className="col-span-8 flex flex-col gap-2">
                  <span className="font-mono-exp text-[11px] font-bold uppercase text-slate">
                    {other.roleLabel}
                  </span>
                  <h3 className="font-exp text-2xl font-extrabold leading-tight group-hover:underline">
                    {other.name}
                  </h3>
                  <p className="text-xs text-slate leading-relaxed">{other.quote}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
