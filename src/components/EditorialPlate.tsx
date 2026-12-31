import { useState } from 'react';
import { ASSETS } from '../data/editorial';
import type { ArticleMedia, PlateKind } from '../types/editorial';

interface EditorialPlateProps {
  media: ArticleMedia;
  className?: string;
  imgClassName?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

function CustomPlate({ kind, alt }: { kind: PlateKind; alt: string }) {
  if (kind === 'charred-monoliths') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative w-full h-full bg-[#0d0d0d] overflow-hidden flex items-center justify-center film-grain"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-[#0b0b0b] to-[#050505]"
        />
        <svg
          viewBox="0 0 400 400"
          className="relative z-10 w-full h-full transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="monoLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a3834" />
              <stop offset="45%" stopColor="#141414" />
              <stop offset="100%" stopColor="#070707" />
            </linearGradient>
            <linearGradient id="ceramicSheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#56524b" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#090909" stopOpacity="0.95" />
            </linearGradient>
            <radialGradient id="galleryPool" cx="50%" cy="68%" r="45%">
              <stop offset="0%" stopColor="#f2f0eb" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#090909" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#galleryPool)" />
          <line x1="0" y1="312" x2="400" y2="312" stroke="#2A2A2A" strokeWidth="1" />
          {/* Charred cedar monoliths */}
          <rect x="64" y="96" width="54" height="216" fill="url(#monoLight)" />
          <line x1="64" y1="96" x2="64" y2="312" stroke="#888888" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="134" y="54" width="66" height="258" fill="url(#monoLight)" />
          <line x1="134" y1="54" x2="134" y2="312" stroke="#F2F0EB" strokeOpacity="0.45" strokeWidth="1" />
          <rect x="216" y="128" width="46" height="184" fill="url(#monoLight)" />
          <line x1="216" y1="128" x2="216" y2="312" stroke="#888888" strokeOpacity="0.3" strokeWidth="1" />
          {/* Ceramic vessel */}
          <path d="M278 312 L286 208 Q304 196 322 208 L330 312 Z" fill="url(#ceramicSheen)" />
          <ellipse cx="304" cy="208" rx="18" ry="4" fill="#2A2A2A" />
          {/* Fine wood scoring lines */}
          <line x1="150" y1="70" x2="150" y2="298" stroke="#F2F0EB" strokeOpacity="0.06" strokeWidth="1" />
          <line x1="168" y1="88" x2="168" y2="304" stroke="#F2F0EB" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="184" y1="62" x2="184" y2="300" stroke="#F2F0EB" strokeOpacity="0.05" strokeWidth="1" />
          <rect x="134" y="54" width="2" height="258" fill="#A52A2A" fillOpacity="0.65" />
          <text
            x="24"
            y="366"
            fill="#888888"
            fontSize="10"
            fontFamily="Source Code Pro, monospace"
            letterSpacing="2"
          >
            PLATE 04 — HALLE NORD
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'selvedge-oxidation') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative w-full h-full bg-[#111111] overflow-hidden film-grain"
      >
        <svg
          viewBox="0 0 640 480"
          className="w-full h-full transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <pattern id="woolWeave" width="16" height="16" patternUnits="userSpaceOnUse">
              <rect width="16" height="16" fill="#121212" />
              <path d="M0 4 H16 M0 12 H16" stroke="#242424" strokeWidth="2" />
              <path d="M4 0 V16 M12 0 V16" stroke="#1b1b1b" strokeWidth="2" />
            </pattern>
            <linearGradient id="brassOxide" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6a5844" />
              <stop offset="50%" stopColor="#2c241b" />
              <stop offset="100%" stopColor="#14110e" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#woolWeave)" />
          {/* Overlapping raw wool panels */}
          <path d="M0 0 H332 L292 480 H0 Z" fill="#181818" fillOpacity="0.88" />
          <line x1="332" y1="0" x2="292" y2="480" stroke="#F2F0EB" strokeOpacity="0.25" strokeWidth="1.5" />
          {/* Hand-waxed linen basting stitches */}
          {Array.from({ length: 18 }).map((_, i) => {
            const t = (i + 0.5) / 18;
            const x = 318 - t * 40;
            const y = t * 480;
            return (
              <line
                key={i}
                x1={x - 10}
                y1={y - 6}
                x2={x + 12}
                y2={y + 6}
                stroke="#F2F0EB"
                strokeOpacity="0.72"
                strokeWidth="1.5"
              />
            );
          })}
          {/* Red selvedge marker thread */}
          <line x1="348" y1="0" x2="308" y2="480" stroke="#A52A2A" strokeWidth="2" strokeDasharray="6 6" />
          {/* Oxidized brass hook & stud */}
          <circle cx="242" cy="240" r="24" fill="url(#brassOxide)" stroke="#888888" strokeOpacity="0.45" />
          <circle cx="242" cy="240" r="6" fill="#090909" />
          <circle cx="388" cy="240" r="24" fill="url(#brassOxide)" stroke="#888888" strokeOpacity="0.35" />
          <rect x="266" y="236" width="98" height="8" fill="url(#brassOxide)" />
          <text
            x="32"
            y="444"
            fill="#888888"
            fontSize="11"
            fontFamily="Source Code Pro, monospace"
            letterSpacing="2.4"
          >
            MACRO 1:1 — WAXED LINEN / OXIDIZED BRASS
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'darkroom-sheet') {
    const frames = [
      { src: ASSETS.heroUndergroundFashion, label: '01A' },
      { src: ASSETS.storyTokyoSilver, label: '02A' },
      { src: ASSETS.featuredAtelierSilhouette, label: '03A' },
      { src: ASSETS.storyConcreteSilk, label: '04A' },
      { src: ASSETS.articleDetailCover, label: '05A' },
      { src: ASSETS.storyNightShift, label: '06A' },
    ];
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative w-full h-full bg-[#0b0b0b] overflow-hidden p-gutter-md md:p-gutter-xl flex flex-col justify-between film-grain"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#090909] via-[#121212]/60 to-[#1f0c0c]/30 pointer-events-none"
        />
        <div className="relative z-10 flex items-center justify-between border-b border-outline pb-gutter-sm font-mono text-label-sm text-on-surface-variant uppercase">
          <span>CONTACT SHEET — ROLL 14 / TRI-X 400</span>
          <span className="tabular-nums">PUSH +2 · SELENIUM TONED</span>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-gutter-sm md:gap-gutter-md my-auto py-gutter-md">
          {frames.map((frame, idx) => (
            <div
              key={frame.label}
              className="relative border border-outline bg-surface p-1.5 flex flex-col gap-1"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface-container">
                <img
                  src={frame.src}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-125 opacity-80"
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-on-surface-variant px-0.5 tabular-nums">
                <span>{frame.label}</span>
                {idx === 1 || idx === 4 ? (
                  <span className="text-accent">SELECT</span>
                ) : (
                  <span>—</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-outline pt-gutter-sm font-mono text-label-sm text-on-surface-variant uppercase">
          <span>BELLEVILLE DARKROOM · PARIS XVIII</span>
          <span className="tabular-nums">14.11.2026</span>
        </div>
      </div>
    );
  }

  if (kind === 'print-zines') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative w-full h-full bg-[#121212] p-gutter-lg flex items-center justify-center overflow-hidden film-grain"
      >
        <div className="grid grid-cols-2 gap-gutter-md w-full max-w-sm">
          {['VOL. 11', 'VOL. 12', 'VOL. 13', 'VOL. 14'].map((vol, i) => (
            <div
              key={vol}
              className="aspect-[3/4] border border-outline bg-surface p-gutter-md flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-on-surface-variant tabular-nums">
                <span>NOIR</span>
                <span>{i === 3 ? 'ED. 250' : 'ARCHIVE'}</span>
              </div>
              <div className="font-display text-headline-sm text-on-surface uppercase">
                {vol}
              </div>
              <div
                className={`h-0.5 w-8 ${i === 3 ? 'bg-accent' : 'bg-outline'}`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Contributor plates
  const contributorMap: Record<
    string,
    { initials: string; city: string; code: string; role: string }
  > = {
    'contributor-klara': {
      initials: 'KL',
      city: 'PARIS',
      code: 'ED. 01',
      role: 'EDITOR-IN-CHIEF',
    },
    'contributor-sora': {
      initials: 'ST',
      city: 'TOKYO',
      code: 'ED. 02',
      role: 'PHOTOGRAPHY',
    },
    'contributor-mateo': {
      initials: 'MR',
      city: 'BERLIN',
      code: 'ED. 03',
      role: 'CRITICISM',
    },
  };

  const info = contributorMap[kind] ?? contributorMap['contributor-klara'];

  return (
    <div
      role="img"
      aria-label={alt}
      className="relative w-full h-full bg-[#121212] border border-outline-variant p-gutter-md flex flex-col justify-between overflow-hidden film-grain"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/60 via-transparent to-[#090909]/90"
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-on-surface-variant tracking-widest tabular-nums">
        <span>{info.code}</span>
        <span>{info.city}</span>
      </div>
      <div className="relative z-10 my-auto text-center">
        <span className="font-display text-display-md md:text-display-lg text-on-surface tracking-tight select-none">
          {info.initials}
        </span>
        <div className="w-6 h-0.5 bg-accent mx-auto mt-gutter-xs" aria-hidden="true" />
      </div>
      <div className="relative z-10 border-t border-outline-variant pt-gutter-xs font-mono text-[10px] text-on-surface-variant tracking-widest text-center uppercase">
        {info.role}
      </div>
    </div>
  );
}

export function EditorialPlate({
  media,
  className = '',
  imgClassName = '',
  hoverZoom = false,
  priority = false,
}: EditorialPlateProps) {
  const [imgError, setImgError] = useState(false);

  if (media.plate || !media.src || imgError) {
    return (
      <div className={`w-full h-full ${className}`}>
        <CustomPlate
          kind={media.plate ?? 'charred-monoliths'}
          alt={media.alt}
        />
      </div>
    );
  }

  return (
    <img
      src={media.src}
      alt={media.alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setImgError(true)}
      className={`w-full h-full object-cover ${
        hoverZoom
          ? 'transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105'
          : ''
      } ${imgClassName} ${className}`}
    />
  );
}
