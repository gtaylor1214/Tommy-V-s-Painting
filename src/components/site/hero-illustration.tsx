import { rayPolygons } from "./sunburst";

const rays = rayPolygons(372, 214, 640, 28, 0, 360);
const rayFills = ["#FCE77A", "#FFF6C9", "#BFE3F6", "#FFF6C9"];

/** Sunburst over the Flatirons. Drawn, not photographed, so nobody mistakes it for a real job. */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 520"
      className={className}
      role="img"
      aria-label="Illustration of the sun rising over Boulder's Flatirons"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DDF0FB" />
          <stop offset="0.65" stopColor="#F3F8FC" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect width="600" height="520" fill="url(#hero-sky)" />
      <g className="hero-rays" style={{ transformOrigin: "372px 214px" }}>
        {rays.map((p, i) => (
          <polygon key={i} points={p} fill={rayFills[i % rayFills.length]} opacity="0.85" />
        ))}
      </g>
      <circle cx="372" cy="214" r="78" fill="#F5D42A" opacity="0.35" />
      <circle cx="372" cy="214" r="56" fill="#F5D42A" />

      {/* far ridge */}
      <path d="M0 330 L70 300 L130 312 L210 270 L300 300 L380 262 L470 292 L540 272 L600 288 V520 H0 Z" fill="#BFD6E6" />

      {/* the Flatirons: tilted slabs */}
      <g>
        <polygon points="60,400 168,214 186,208 262,400" fill="#2B4A5E" />
        <polygon points="168,214 186,208 262,400 214,400" fill="#3D6178" />
        <polygon points="200,400 318,150 340,142 448,400" fill="#1F3442" />
        <polygon points="318,150 340,142 448,400 382,400" fill="#33566C" />
        <polygon points="372,400 462,226 478,220 560,400" fill="#2B4A5E" />
        <polygon points="462,226 478,220 560,400 514,400" fill="#3D6178" />
        <path d="M236 330 L330 186 M262 360 L338 240 M412 330 L470 250" stroke="#4E7389" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* foothills and pines */}
      <path d="M0 392 Q90 360 180 388 T360 384 T600 378 V520 H0 Z" fill="#DCE6EE" />
      <g fill="#1F3442">
        {[24, 58, 96, 140, 452, 488, 530, 570].map((x, i) => (
          <polygon key={x} points={`${x},${404 - (i % 3) * 8} ${x - 14},${440} ${x + 14},${440}`} />
        ))}
      </g>
      <path d="M0 432 Q150 410 300 428 T600 424 V520 H0 Z" fill="#FFFFFF" />
      <path d="M0 470 Q160 450 320 466 T600 462" stroke="#F5D42A" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.9" />
      <path d="M0 486 Q160 468 320 482 T600 478" stroke="#3FA9E0" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}
