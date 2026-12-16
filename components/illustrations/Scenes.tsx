export function OpenBook({ className = 'h-28 w-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      <path d="M80 18c-18 8-38 8-62 2v72c24 8 44 6 62-2 18 8 38 10 62 2V20c-24 6-44 6-62-2z" className="fill-surface stroke-primary" strokeWidth="3" />
      <path d="M80 22v68" className="stroke-primary" strokeWidth="3" />
      <path d="M34 40h28M34 52h24M98 40h28M98 52h22" className="stroke-sky" strokeWidth="3" strokeLinecap="round" />
      <path d="M118 16l8 6-8 2 2-8z" className="fill-gold" />
    </svg>
  );
}

export function BookStack({ className = 'h-24 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="28" y="18" width="46" height="58" rx="4" className="fill-sky" transform="rotate(-8 51 47)" />
      <rect x="40" y="16" width="46" height="58" rx="4" className="fill-success" transform="rotate(6 63 45)" />
      <rect x="34" y="28" width="50" height="58" rx="4" className="fill-primary" />
      <path d="M46 46h26M46 56h18" className="stroke-surface" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function GamePad({ className = 'h-24 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <rect x="16" y="28" width="88" height="42" rx="20" className="fill-foreground" />
      <circle cx="38" cy="48" r="10" className="fill-surface" />
      <path d="M38 42v12M32 48h12" className="stroke-foreground" strokeWidth="2" />
      <circle cx="78" cy="44" r="4" className="fill-primary" />
      <circle cx="90" cy="52" r="4" className="fill-sky" />
      <rect x="86" y="18" width="22" height="18" rx="4" className="fill-gold" transform="rotate(18 97 27)" />
    </svg>
  );
}

export function QuizSheet({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
      <rect x="22" y="12" width="58" height="78" rx="8" className="fill-surface stroke-sky" strokeWidth="3" />
      <path d="M34 32h34M34 46h28M34 60h22" className="stroke-border" strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="74" r="16" className="fill-sky-soft stroke-sky-deep" strokeWidth="3" />
      <path d="M64 74h12M70 68v12" className="stroke-sky-deep" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function TreasureChest({ className = 'h-14 w-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" className={className} aria-hidden="true">
      <path d="M10 28h60v24a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" className="fill-gold-deep" />
      <path d="M8 28c0-14 14-22 32-22s32 8 32 22z" className="fill-gold" />
      <rect x="34" y="30" width="12" height="10" rx="2" className="fill-wood-deep" />
    </svg>
  );
}

export function GardenScene({ colored, onColor, label }: { colored: boolean; onColor: () => void; label: string }) {
  return (
    <button type="button" onClick={onColor} aria-label={label} className="rounded-3xl bg-sky-soft p-3 focus-visible:outline-2 focus-visible:outline-primary" aria-pressed={colored}>
      <svg viewBox="0 0 220 150" className="h-40 w-full">
        <ellipse cx="110" cy="128" rx="90" ry="14" className="fill-success-soft" />
        <path d="M108 128V78" className="stroke-wood-deep" strokeWidth="8" strokeLinecap="round" />
        <circle cx="108" cy="62" r="34" className={colored ? 'fill-leaf' : 'fill-primary-soft'} />
        <ellipse cx="70" cy="124" rx="16" ry="8" className="fill-water" />
        <path d="M150 116c8-18 20-18 28-4" className="stroke-wood" strokeWidth="4" fill="none" />
        <circle cx="168" cy="100" r="8" className="fill-skin" />
      </svg>
    </button>
  );
}

export function StoryScene({ scene }: { scene: string }) {
  const sky = scene === 'moon' ? 'bg-sky-deep' : 'bg-sky-soft';
  return (
    <div className={`flex h-44 items-end justify-center rounded-3xl ${sky} p-4`}>
      {scene === 'deer' ? <span className="text-6xl">🦌</span> : null}
      {scene === 'tree' ? <span className="text-6xl">🐦</span> : null}
      {scene === 'friends' ? <span className="text-6xl">🌱</span> : null}
      {scene === 'moon' ? <span className="text-6xl">🌙</span> : null}
      {scene === 'river' ? <span className="text-6xl">🐟</span> : null}
      {scene === 'garden' ? <span className="text-6xl">🌳</span> : null}
    </div>
  );
}

export function Bunting() {
  const colors = ['bg-primary', 'bg-sky', 'bg-success', 'bg-gold', 'bg-destructive'];
  return (
    <div className="flex gap-2" aria-hidden="true">
      {colors.map((color) => (
        <span key={color} className={`${color} h-5 w-4 [clip-path:polygon(0_0,100%_0,50%_100%)]`} />
      ))}
    </div>
  );
}
