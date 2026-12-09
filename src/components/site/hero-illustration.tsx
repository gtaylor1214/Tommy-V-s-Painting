import { rayPolygons } from "./sunburst";

const SUN = { x: 418, y: 176 };
const rays = rayPolygons(SUN.x, SUN.y, 680, 28, 0, 360);
const rayFills = ["#FCE77A", "#FFF6C9", "#BFE3F6", "#FFF6C9"];

/**
 * Sunrise over the Colorado National Monument's canyon walls and Independence
 * Monument, near Grand Junction. Drawn, not photographed, so nobody mistakes it for a real job.
 */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 520"
      className={className}
      role="img"
      aria-label="Illustration of the sun rising over the Colorado National Monument near Grand Junction"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DDF0FB" />
          <stop offset="0.65" stopColor="#F3F8FC" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect width="600" height="520" fill="url(#hero-sky)" />
      <g>
        {rays.map((p, i) => (
          <polygon key={i} points={p} fill={rayFills[i % rayFills.length]} opacity="0.85" />
        ))}
      </g>
      <circle cx={SUN.x} cy={SUN.y} r="76" fill="#F5D42A" opacity="0.35" />
      <circle cx={SUN.x} cy={SUN.y} r="54" fill="#F5D42A" />

      {/* Grand Mesa on the horizon */}
      <path d="M0 304 L48 292 L80 286 H520 L560 292 L600 300 V520 H0 Z" fill="#BFD6E6" />

      {/* left canyon wall, stepped sandstone */}
      <path d="M0 400 V244 L36 240 L58 232 H150 L162 252 H184 L196 270 L214 276 L232 312 L244 400 Z" fill="#2B4A5E" />
      <path d="M150 232 L162 252 H184 L196 270 L214 276 L232 312 L244 400 H210 L200 300 L176 268 L156 262 Z" fill="#3D6178" />
      <g stroke="#4E7389" strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <path d="M8 272 H150" />
        <path d="M8 304 H196" />
        <path d="M8 340 H220" />
      </g>

      {/* Independence Monument */}
      <path d="M280 400 L284 252 L290 214 L296 186 L304 172 L314 174 L320 196 L324 236 L328 400 Z" fill="#1F3442" />
      <path d="M314 174 L320 196 L324 236 L328 400 H310 L308 250 L306 200 Z" fill="#33566C" />
      <g stroke="#4E7389" strokeWidth="3" strokeLinecap="round" opacity="0.6">
        <path d="M288 240 H318" />
        <path d="M286 290 H322" />
        <path d="M284 340 H324" />
      </g>

      {/* right canyon wall */}
      <path d="M352 400 L364 318 L386 288 L412 278 L430 252 L456 244 L470 226 H600 V400 Z" fill="#2B4A5E" />
      <path d="M352 400 L364 318 L386 288 L412 278 L430 252 L446 250 L424 300 L398 316 L382 400 Z" fill="#3D6178" />
      <g stroke="#4E7389" strokeWidth="3" strokeLinecap="round" opacity="0.7">
        <path d="M440 270 H592" />
        <path d="M410 306 H592" />
        <path d="M390 344 H592" />
      </g>

      {/* desert floor and junipers */}
      <path d="M0 392 Q90 368 180 388 T360 384 T600 378 V520 H0 Z" fill="#DCE6EE" />
      <g fill="#1F3442">
        {[
          [36, 420, 14],
          [64, 428, 10],
          [128, 416, 12],
          [470, 418, 13],
          [506, 426, 9],
          [560, 414, 12],
        ].map(([x, y, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} />
            <circle cx={x + r * 0.8} cy={y + 4} r={r * 0.7} />
          </g>
        ))}
      </g>
      <path d="M0 436 Q150 414 300 432 T600 428 V520 H0 Z" fill="#FFFFFF" />
      <path d="M0 470 Q160 450 320 466 T600 462" stroke="#F5D42A" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.9" />
      <path d="M0 486 Q160 468 320 482 T600 478" stroke="#3FA9E0" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}
