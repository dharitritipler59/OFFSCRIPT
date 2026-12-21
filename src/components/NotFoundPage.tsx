import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="bg-vermilion text-offwhite border-b-4 border-pitch py-24">
      <div className="max-w-3xl mx-auto px-6 flex flex-col items-start gap-6">
        <span className="bg-pitch text-volt font-mono-exp text-xs font-bold uppercase px-3 py-1">
          [ 404 // ARCHIVE MISS ]
        </span>
        <h1 className="font-exp text-5xl sm:text-7xl font-extrabold leading-none tracking-tight text-pitch">
          Page not found.
        </h1>
        <h2 className="font-exp text-2xl sm:text-3xl font-extrabold text-offwhite">
          This story isn&apos;t in Issue 014.
        </h2>
        <p className="text-base sm:text-lg text-offwhite max-w-xl leading-relaxed">
          The link may have moved or been mistyped. Head back to the front page to explore fashion
          editorials, beauty features, and creative profiles.
        </p>
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-offwhite text-pitch border-4 border-pitch font-impact text-sm uppercase hover:bg-volt transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </a>
      </div>
    </section>
  );
}
