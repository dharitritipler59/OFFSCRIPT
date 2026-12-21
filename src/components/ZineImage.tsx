import { useState } from 'react';

export interface ZinePosterProps {
  variant: 'individuality' | 'statement' | 'designers' | 'sora' | 'camille' | 'zuri';
  label: string;
}

export function ZinePoster({ variant, label }: ZinePosterProps) {
  if (variant === 'individuality') {
    return (
      <div
        role="img"
        aria-label={label}
        className="w-full h-full bg-vermilion text-pitch relative overflow-hidden flex flex-col justify-between p-5 select-none"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="dots-ind" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="2.2" fill="#0A0A0A" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#dots-ind)" />
          <polygon points="240,0 400,0 400,220 180,150" fill="#D4FF33" />
          <circle cx="95" cy="215" r="78" fill="#F5F4EF" />
        </svg>
        <div className="relative z-10 flex items-center justify-between font-mono-exp text-[10px] font-bold uppercase">
          <span className="bg-pitch text-volt px-2 py-0.5">DIY // ONE-OF-ONE</span>
          <span className="bg-offwhite text-pitch border border-pitch px-1.5 py-0.5">02</span>
        </div>
        <div className="relative z-10 my-auto">
          <div className="font-impact text-5xl sm:text-6xl leading-[0.88] uppercase tracking-tighter text-offwhite">
            RAW
            <br />
            SELF
          </div>
          <div className="inline-block mt-2 bg-volt text-pitch border-2 border-pitch font-mono-exp text-[11px] font-bold uppercase px-2.5 py-0.5 -rotate-2">
            NO TEMPLATES
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between font-mono-exp text-[10px] font-bold uppercase text-pitch">
          <span>PECKHAM / SHIMO</span>
          <span>CUT &amp; PASTE</span>
        </div>
      </div>
    );
  }

  if (variant === 'statement') {
    return (
      <div
        role="img"
        aria-label={label}
        className="w-full h-full bg-pitch text-offwhite relative overflow-hidden flex flex-col justify-between p-5 select-none"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="400" height="300" fill="#0A0A0A" />
          <path d="M-20 260 L190 -20 L310 -20 L100 260 Z" fill="#1D3FD6" />
          <circle cx="310" cy="145" r="76" fill="#D4FF33" />
          <rect x="35" y="190" width="160" height="34" fill="#C93218" />
          <rect x="235" y="65" width="120" height="8" fill="#F5F4EF" />
        </svg>
        <div className="relative z-10 flex items-center justify-between font-mono-exp text-[10px] font-bold uppercase">
          <span className="bg-volt text-pitch px-2 py-0.5">LOUD VOLUME</span>
          <span className="text-offwhite">03 // 14</span>
        </div>
        <div className="relative z-10 my-auto">
          <div className="font-impact text-5xl sm:text-6xl leading-[0.86] uppercase tracking-tighter text-offwhite">
            FULL
            <br />
            FLASH
          </div>
          <div className="inline-block mt-2 bg-lilac text-pitch border-2 border-pitch font-mono-exp text-[11px] font-bold uppercase px-2.5 py-0.5 rotate-2">
            MAX SILHOUETTE
          </div>
        </div>
        <div className="relative z-10 font-mono-exp text-[10px] font-bold uppercase text-volt">
          ANTI-QUIET LUXURY
        </div>
      </div>
    );
  }

  if (variant === 'designers') {
    return (
      <div
        role="img"
        aria-label={label}
        className="w-full h-full bg-cobalt text-offwhite relative overflow-hidden flex flex-col justify-between p-5 select-none"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 300 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid-des" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#E4B8FF"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="300" height="400" fill="url(#grid-des)" />
          <polygon points="40,340 160,60 270,300" fill="#D4FF33" opacity="0.92" />
          <circle cx="90" cy="110" r="46" fill="#C93218" />
          <path d="M25 220 L275 180" stroke="#0A0A0A" strokeWidth="5" strokeDasharray="10 8" />
        </svg>
        <div className="relative z-10 flex items-center justify-between font-mono-exp text-[10px] font-bold uppercase">
          <span className="bg-pitch text-volt px-2 py-0.5">PATTERN LAB</span>
          <span className="bg-lilac text-pitch px-1.5 py-0.5">04</span>
        </div>
        <div className="relative z-10 my-auto">
          <div className="font-impact text-6xl leading-[0.86] uppercase tracking-tighter text-pitch">
            NEW
            <br />
            CUT
          </div>
          <div className="mt-2 inline-block bg-offwhite text-pitch border-2 border-pitch font-mono-exp text-[10px] font-bold uppercase px-2 py-0.5 -rotate-3">
            12-PIECE DROPS
          </div>
        </div>
        <div className="relative z-10 font-mono-exp text-[10px] font-bold uppercase bg-pitch text-offwhite px-2 py-1 self-start">
          BEDROOM ATELIER
        </div>
      </div>
    );
  }

  const profiles: Record<
    'sora' | 'camille' | 'zuri',
    {
      bg: string;
      ink: string;
      shapeA: string;
      shapeB: string;
      monogram: string;
      meta: string;
      stamp: string;
    }
  > = {
    sora: {
      bg: '#0A0A0A',
      ink: '#F5F4EF',
      shapeA: '#C93218',
      shapeB: '#D4FF33',
      monogram: 'ST',
      meta: 'KOENJI · 35.7°N',
      stamp: 'TAILORING',
    },
    camille: {
      bg: '#E4B8FF',
      ink: '#0A0A0A',
      shapeA: '#1D3FD6',
      shapeB: '#F5F4EF',
      monogram: 'CL',
      meta: 'BELLEVILLE · 120MM',
      stamp: 'MEDIUM FORMAT',
    },
    zuri: {
      bg: '#1D3FD6',
      ink: '#F5F4EF',
      shapeA: '#D4FF33',
      shapeB: '#C93218',
      monogram: 'ZM',
      meta: 'PECKHAM · SE15',
      stamp: 'ART DIRECTION',
    },
  };

  const p = profiles[variant];

  return (
    <div
      role="img"
      aria-label={label}
      className="w-full h-full relative overflow-hidden flex flex-col justify-between p-5 select-none"
      style={{ backgroundColor: p.bg, color: p.ink }}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 300 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`diag-${variant}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line x1="0" y1="0" x2="0" y2="16" stroke={p.ink} strokeOpacity="0.14" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="300" height="400" fill={`url(#diag-${variant})`} />
        {variant === 'sora' && (
          <>
            <polygon points="0,400 220,120 300,260 300,400" fill={p.shapeA} />
            <circle cx="220" cy="105" r="56" fill={p.shapeB} />
          </>
        )}
        {variant === 'camille' && (
          <>
            <rect x="135" y="45" width="140" height="230" fill={p.shapeA} />
            <circle cx="115" cy="245" r="78" fill={p.shapeB} />
          </>
        )}
        {variant === 'zuri' && (
          <>
            <circle cx="155" cy="175" r="108" fill={p.shapeA} />
            <polygon points="0,285 180,255 120,400 0,400" fill={p.shapeB} />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono-exp text-[10px] font-bold uppercase">
        <span className="bg-pitch text-volt px-2 py-0.5">{p.stamp}</span>
        <span className="bg-offwhite text-pitch border border-pitch px-1.5 py-0.5">014</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-start">
        <span
          className="font-impact text-8xl sm:text-9xl leading-none tracking-tighter"
          style={{
            color: variant === 'zuri' ? '#0A0A0A' : variant === 'camille' ? '#0A0A0A' : '#F5F4EF',
          }}
        >
          {p.monogram}
        </span>
      </div>

      <div className="relative z-10 pb-4 font-mono-exp text-[10px] font-bold uppercase">
        <span className="bg-pitch text-offwhite px-2 py-0.5">{p.meta}</span>
      </div>
    </div>
  );
}

interface ZineImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackTone?: 'volt' | 'lilac' | 'cobalt' | 'vermilion' | 'pitch';
  posterVariant?: ZinePosterProps['variant'];
}

const TONE_CLASSES: Record<NonNullable<ZineImageProps['fallbackTone']>, string> = {
  volt: 'bg-volt text-pitch',
  lilac: 'bg-lilac text-pitch',
  cobalt: 'bg-cobalt text-offwhite',
  vermilion: 'bg-vermilion text-offwhite',
  pitch: 'bg-smoke text-volt',
};

export function ZineImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'THE EDIT // ARCHIVE',
  fallbackTone = 'pitch',
  posterVariant,
}: ZineImageProps) {
  const [failed, setFailed] = useState(false);

  if (posterVariant) {
    return <ZinePoster variant={posterVariant} label={alt} />;
  }

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${TONE_CLASSES[fallbackTone]}`}
      >
        <span className="font-mono-exp text-[11px] font-bold uppercase tracking-widest opacity-80">
          {fallbackLabel}
        </span>
        <span className="font-exp text-lg font-extrabold leading-tight mt-2 uppercase">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
