import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

const STORAGE_KEY = 'the_edit_newsletter_email';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setSubscribedEmail(saved);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter a valid email address for the Sunday drop.');
      return;
    }
    setError(null);
    setSubscribedEmail(cleaned);
    setEmail('');
    try {
      window.localStorage.setItem(STORAGE_KEY, cleaned);
    } catch {
      // Ignore storage failures
    }
  };

  const handleReset = () => {
    setSubscribedEmail(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <section className="bg-cobalt text-offwhite py-16 border-b-4 border-pitch">
      <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-6">
        <span className="bg-volt text-pitch border-2 border-pitch font-mono-exp text-xs font-bold uppercase px-4 py-1 -rotate-2">
          SUNDAY ZINE DROP
        </span>
        <h2 className="font-exp text-4xl md:text-6xl font-extrabold uppercase leading-none text-balance">
          A little fashion in your inbox.
        </h2>
        <p className="text-base text-offwhite max-w-lg">
          Five unfiltered stories every week—underground runways, visual collages, and youth
          culture.
        </p>

        {subscribedEmail ? (
          <div className="w-full max-w-md bg-volt text-pitch border-4 border-pitch p-5 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-2 font-impact text-base uppercase">
              <Check className="w-5 h-5" aria-hidden="true" />
              <span>You&rsquo;re on the list</span>
            </div>
            <p className="font-mono-exp text-xs break-all">
              Next Sunday drop queued for <strong>{subscribedEmail}</strong>.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-1 px-4 py-1.5 bg-pitch text-offwhite font-mono-exp text-[11px] font-bold uppercase hover:bg-vermilion transition-colors"
            >
              Change email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-2" noValidate>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="YOUR@EMAIL.COM"
                aria-label="Email address"
                className="flex-1 bg-offwhite text-pitch border-4 border-pitch px-4 py-3 font-mono-exp text-xs focus:outline-none focus:border-volt"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-volt text-pitch border-4 border-pitch font-impact uppercase text-sm hover:bg-lilac transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p className="font-mono-exp text-xs text-volt text-left">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
