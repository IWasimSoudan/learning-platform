export type HassanPose = 'wave' | 'celebrate' | 'thinking' | 'trophy' | 'point' | 'listen';

export default function Hassan({ pose = 'wave', className = 'h-40 w-32' }: { pose?: HassanPose; className?: string }) {
  const waving = pose === 'wave' || pose === 'point';
  return (
    <svg viewBox="0 0 160 210" className={className} role="img" aria-hidden="true">
      {pose === 'celebrate' ? (
        <g className="fill-gold">
          <circle cx="22" cy="36" r="4" />
          <circle cx="138" cy="28" r="5" />
          <path d="M18 70l8 3-8 3-3-8zM146 78l-8 2 8 3 2-8z" />
        </g>
      ) : null}
      <ellipse cx="80" cy="198" rx="34" ry="8" className="fill-border" />
      <path d="M55 122c2 34 6 62 25 68 19-6 23-34 25-68-16 8-34 8-50 0z" className="fill-surface" />
      <path d="M60 128c4 28 10 52 20 58 10-6 16-30 20-58-12 8-28 8-40 0z" className="fill-vest" />
      <path d="M72 140h6M86 140h6M80 150v18" className="stroke-gold" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="74" r="34" className="fill-skin" />
      <path d="M50 68c4-28 20-42 30-42s26 14 30 42c-18 8-42 8-60 0z" className="fill-primary" />
      <path d="M58 62c8-4 36-4 44 0" className="stroke-surface" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="68" cy="78" r="4.5" className="fill-foreground" />
      <circle cx="96" cy="78" r="4.5" className="fill-foreground" />
      <circle cx="69.5" cy="76.5" r="1.4" className="fill-surface" />
      <circle cx="97.5" cy="76.5" r="1.4" className="fill-surface" />
      <path d="M70 96c6 8 16 8 22 0" className="stroke-hair" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="90" r="5" className="fill-destructive opacity-40" />
      <circle cx="104" cy="90" r="5" className="fill-destructive opacity-40" />
      {pose === 'thinking' ? (
        <path d="M104 96c8 8 8 18 2 24" className="stroke-skin" strokeWidth="8" strokeLinecap="round" />
      ) : null}
      {pose === 'listen' ? (
        <path d="M108 78c10 2 12 14 4 18" className="stroke-skin" strokeWidth="8" strokeLinecap="round" />
      ) : null}
      <g className={waving ? 'wave-arm' : undefined}>
        <path
          d={pose === 'point' ? 'M108 126c24-8 36-6 42 2' : pose === 'trophy' ? 'M108 128c16 8 22 20 18 32' : 'M108 124c18-16 28-18 34-8'}
          className="stroke-skin"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        {pose === 'trophy' ? (
          <g transform="translate(112 150)">
            <path d="M6 0h16v12a8 8 0 0 1-16 0z" className="fill-gold" />
            <path d="M6 4H0a8 8 0 0 0 8 8M22 4h6a8 8 0 0 1-8 8" className="stroke-gold-deep" strokeWidth="2" fill="none" />
            <path d="M12 20v8M6 28h12" className="stroke-gold-deep" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : null}
      </g>
      <path d="M52 126c-16 10-20 28-12 40" className="stroke-skin" strokeWidth="10" strokeLinecap="round" fill="none" />
    </svg>
  );
}
