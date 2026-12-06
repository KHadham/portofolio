'use client';

import type { ModeKey } from '@/data/portfolio';

export function ProfileIllustration({ mode }: { mode: ModeKey }) {
  if (mode === 'field') {
    return (
      <svg
        viewBox="0 0 560 400"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="fieldSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#111a12" />
            <stop offset="60%" stopColor="#242213" />
            <stop offset="100%" stopColor="#422c12" />
          </linearGradient>
          <radialGradient id="ridgeSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="jacketGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4d5d3b" />
            <stop offset="100%" stopColor="#2e3a23" />
          </linearGradient>
        </defs>

        {/* Mountain Sunrise Sky */}
        <rect width="560" height="400" fill="url(#fieldSky)" />
        <circle cx="145" cy="128" r="115" fill="url(#ridgeSun)" />
        <circle cx="145" cy="128" r="24" fill="#fde68a" fillOpacity="0.85" />

        {/* Distant Volcanic Peaks & Pine Ridge */}
        <path
          d="M0 295 L95 190 L195 255 L345 148 L470 242 L560 180 L560 400 L0 400 Z"
          fill="#182217"
        />
        <path
          d="M0 335 L130 265 L290 315 L455 252 L560 300 L560 400 L0 400 Z"
          fill="#111811"
        />

        {/* Basecamp Tent Detail on Left Ridge */}
        <g transform="translate(52, 274)">
          <polygon points="0,24 22,-6 44,24" fill="#f59e0b" fillOpacity="0.9" />
          <polygon points="22,-6 44,24 28,24" fill="#b45309" />
          <polygon points="15,24 22,8 29,24" fill="#fef3c7" />
        </g>

        {/* Elevation Waypoint Pill (Right Sky) */}
        <g transform="translate(402, 74)">
          <rect
            width="128"
            height="44"
            rx="10"
            fill="#111811"
            fillOpacity="0.85"
            stroke="#f59e0b"
            strokeOpacity="0.5"
          />
          <text
            x="12"
            y="20"
            fill="#fbbf24"
            fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
            fontSize="9"
          >
            ELEV · 3,265m
          </text>
          <text
            x="12"
            y="34"
            fill="#bef264"
            fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
            fontSize="9"
          >
            TRAIL CLEAR
          </text>
        </g>

        {/* 60L HIKING CARRIER BACKPACK BEHIND CHARACTER */}
        <g>
          {/* Trekking Pole Tucked Behind Pack */}
          <line
            x1="378"
            y1="86"
            x2="366"
            y2="345"
            stroke="#cbd5e1"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="373" y="82" width="10" height="22" rx="4" fill="#1e293b" />
          <circle cx="378" cy="112" r="5" fill="#f59e0b" />

          {/* Rolled Sleeping Mat on Top of Carrier */}
          <rect
            x="206"
            y="138"
            width="148"
            height="32"
            rx="16"
            fill="#d97706"
            stroke="#fbbf24"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <line x1="234" y1="138" x2="234" y2="170" stroke="#1c1917" strokeWidth="4" />
          <line x1="326" y1="138" x2="326" y2="170" stroke="#1c1917" strokeWidth="4" />

          {/* Main Carrier Pack Body */}
          <rect
            x="176"
            y="164"
            width="208"
            height="196"
            rx="26"
            fill="#2c3325"
            stroke="#84cc16"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Side Gear Pockets */}
          <rect x="164" y="214" width="22" height="86" rx="10" fill="#3f4a34" stroke="#1a2016" />
          <rect x="374" y="214" width="22" height="86" rx="10" fill="#3f4a34" stroke="#1a2016" />
        </g>

        {/* CHARACTER: Exact Shared Silhouette Center X=280 */}
        {/* Outdoor Field Jacket */}
        <path
          d="M180 400 C184 290, 206 232, 250 222 L310 222 C354 232, 376 290, 380 400 Z"
          fill="url(#jacketGrad)"
          stroke="#84cc16"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {/* Jacket Zipper & High Collar */}
        <line x1="280" y1="226" x2="280" y2="400" stroke="#1f2818" strokeWidth="3" />
        <path
          d="M248 218 L280 242 L312 218"
          fill="none"
          stroke="#657a4c"
          strokeWidth="8"
          strokeLinejoin="round"
        />

        {/* Carrier Padded Shoulder Straps & Chest Sternum Buckle */}
        <path
          d="M224 226 C216 280, 218 335, 224 400"
          fill="none"
          stroke="#1c1f1a"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M336 226 C344 280, 342 335, 336 400"
          fill="none"
          stroke="#1c1f1a"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M224 226 C216 280, 218 335, 224 400"
          fill="none"
          stroke="#f59e0b"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="10 10"
        />
        <path
          d="M336 226 C344 280, 342 335, 336 400"
          fill="none"
          stroke="#f59e0b"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="10 10"
        />
        {/* Chest Strap & Buckle */}
        <rect x="220" y="286" width="120" height="10" rx="4" fill="#18181b" />
        <rect x="268" y="283" width="24" height="16" rx="4" fill="#f59e0b" />

        {/* Handy Talkie / Mountain Radio Clipped on Left Strap */}
        <g transform="translate(206, 250)">
          <line
            x1="8"
            y1="0"
            x2="8"
            y2="-22"
            stroke="#94a3b8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect
            x="0"
            y="0"
            width="22"
            height="34"
            rx="5"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeWidth="1.2"
          />
          <circle cx="11" cy="12" r="3" fill="#84cc16" />
          <rect x="5" y="20" width="12" height="8" rx="2" fill="#334155" />
        </g>

        {/* Neck */}
        <rect x="264" y="192" width="32" height="34" rx="12" fill="#d9a074" />
        <path
          d="M264 202 Q280 212 296 202 L296 212 Q280 220 264 212 Z"
          fill="#b97f54"
          fillOpacity="0.45"
        />

        {/* Ears */}
        <circle cx="242" cy="158" r="9" fill="#d9a074" />
        <circle cx="318" cy="158" r="9" fill="#d9a074" />

        {/* Head */}
        <rect x="244" y="112" width="72" height="86" rx="34" fill="#e4b087" />

        {/* Face Features (Same Alignment!) */}
        <path
          d="M258 144 Q266 140 273 144"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M287 144 Q294 140 302 144"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="266" cy="154" r="3.2" fill="#0f172a" />
        <circle cx="294" cy="154" r="3.2" fill="#0f172a" />
        <path
          d="M270 175 Q280 183 290 175"
          fill="none"
          stroke="#7c4a2d"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* JUNGLE HAT (Boonie / Rimba Hat) + Chin Cord */}
        <g>
          {/* Chin Strap Cord Looping Under Chin */}
          <path
            d="M244 134 C244 184, 260 214, 280 216 C300 214, 316 184, 316 134"
            fill="none"
            stroke="#362f23"
            strokeWidth="2.2"
          />
          <circle cx="280" cy="216" r="4" fill="#f59e0b" />
          {/* Back Brim Shadow */}
          <ellipse cx="280" cy="128" rx="76" ry="18" fill="#524934" />
          {/* Hat Crown */}
          <path
            d="M238 124 C240 94, 254 88, 280 88 C306 88, 320 94, 322 124 Z"
            fill="#8b7d5b"
            stroke="#524934"
            strokeWidth="1.5"
          />
          {/* Utility Webbing Band Around Crown */}
          <rect x="239" y="112" width="82" height="10" rx="3" fill="#4d5d3b" />
          <line x1="255" y1="112" x2="255" y2="122" stroke="#2c3521" strokeWidth="2" />
          <line x1="280" y1="112" x2="280" y2="122" stroke="#2c3521" strokeWidth="2" />
          <line x1="305" y1="112" x2="305" y2="122" stroke="#2c3521" strokeWidth="2" />
          {/* Wide Floppy Front Jungle Hat Brim */}
          <path
            d="M202 128 Q280 144 358 128 Q340 116 280 118 Q220 116 202 128 Z"
            fill="#a2926b"
            stroke="#63583f"
            strokeWidth="1.5"
          />
        </g>

        {/* Hands Gripping Carrier Straps & Holding Compass */}
        <rect x="210" y="322" width="24" height="24" rx="9" fill="#e4b087" />
        <rect x="326" y="322" width="24" height="24" rx="9" fill="#e4b087" />

        {/* Trail Map / Compass Card in Front Waist */}
        <g transform="translate(254, 322)">
          <circle cx="26" cy="22" r="20" fill="#182016" stroke="#f59e0b" strokeWidth="2" />
          <polygon points="26,8 31,22 26,36 21,22" fill="#f59e0b" />
          <polygon points="26,22 31,22 26,36 21,22" fill="#cbd5e1" />
        </g>

        {/* Bottom Ambient Label */}
        <text
          x="280"
          y="388"
          textAnchor="middle"
          fill="#fde68a"
          fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="1.5"
        >
          WEEKEND · GUIDE · CARRIER · OVERLAND
        </text>
      </svg>
    );
  }

  if (mode === 'media') {
    return (
      <svg
        viewBox="0 0 560 400"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mediaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#170d20" />
            <stop offset="58%" stopColor="#531b3d" />
            <stop offset="100%" stopColor="#c24135" />
          </linearGradient>
          <radialGradient id="sunsetAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="45%" stopColor="#fb7185" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vestGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#272028" />
            <stop offset="100%" stopColor="#130f14" />
          </linearGradient>
        </defs>

        {/* Cinematic Sunset Backdrop */}
        <rect width="560" height="400" fill="url(#mediaSky)" />
        <circle cx="430" cy="145" r="120" fill="url(#sunsetAura)" />
        <circle cx="430" cy="145" r="28" fill="#fef3c7" fillOpacity="0.9" />

        {/* Layered Ridge Silhouette */}
        <path
          d="M0 305 L110 218 L235 274 L385 185 L560 255 L560 400 L0 400 Z"
          fill="#231222"
        />
        <path
          d="M0 345 L180 288 L370 335 L560 280 L560 400 L0 400 Z"
          fill="#130914"
        />

        {/* Subtle Camera Viewfinder Guides & Corner Brackets */}
        <g stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1">
          <line x1="186" y1="0" x2="186" y2="400" />
          <line x1="374" y1="0" x2="374" y2="400" />
          <line x1="0" y1="133" x2="560" y2="133" />
          <line x1="0" y1="266" x2="560" y2="266" />
        </g>
        <g stroke="#fda4af" strokeOpacity="0.65" strokeWidth="2" fill="none">
          <path d="M22 66 V50 H38 M538 66 V50 H522 M22 346 V362 H38 M538 346 V362 H522" />
        </g>

        {/* Hovering Camera Drone in Upper Right Sky */}
        <g transform="translate(428, 92)">
          {/* Spinning Rotor Motion Blurs */}
          <ellipse cx="-26" cy="-8" rx="16" ry="3" fill="#fda4af" fillOpacity="0.55" />
          <ellipse cx="26" cy="-8" rx="16" ry="3" fill="#fda4af" fillOpacity="0.55" />
          {/* Drone Arms & Body */}
          <path d="M-26 -4 L26 -4" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
          <rect
            x="-13"
            y="-7"
            width="26"
            height="12"
            rx="5"
            fill="#1e293b"
            stroke="#fb7185"
            strokeWidth="1.2"
          />
          {/* Gimbal Camera Under Drone */}
          <circle cx="0" cy="8" r="4.5" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2" />
          <circle cx="-22" cy="-3" r="2" fill="#34d399" />
          <circle cx="22" cy="-3" r="2" fill="#fb7185" />
        </g>

        {/* REC Telemetry Pill (Upper Left) */}
        <g transform="translate(28, 76)">
          <rect
            width="114"
            height="32"
            rx="9"
            fill="#09070a"
            fillOpacity="0.75"
            stroke="#fb7185"
            strokeOpacity="0.45"
          />
          <circle cx="16" cy="16" r="4" fill="#fb7185" />
          <text
            x="27"
            y="19"
            fill="#fecdd3"
            fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
            fontSize="9"
          >
            REC · 4K 60
          </text>
        </g>

        {/* CHARACTER: Exact Shared Silhouette Center X=280 */}
        {/* Obsidian Media Utility Vest */}
        <path
          d="M180 400 C184 290, 206 232, 250 222 L310 222 C354 232, 376 290, 380 400 Z"
          fill="url(#vestGrad)"
          stroke="#fb7185"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {/* Inner Dark Tee & Vest Pockets */}
        <path d="M248 222 L280 264 L312 222 Z" fill="#0f0b12" />
        <rect
          x="208"
          y="274"
          width="28"
          height="24"
          rx="5"
          fill="#1a141d"
          stroke="#fb7185"
          strokeOpacity="0.35"
        />
        <rect
          x="324"
          y="274"
          width="28"
          height="24"
          rx="5"
          fill="#1a141d"
          stroke="#fb7185"
          strokeOpacity="0.35"
        />

        {/* Camera Neck Strap */}
        <path
          d="M254 218 L244 294 M306 218 L316 294"
          stroke="#fb7185"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Neck */}
        <rect x="264" y="192" width="32" height="34" rx="12" fill="#d9a074" />
        <path
          d="M264 202 Q280 212 296 202 L296 212 Q280 220 264 212 Z"
          fill="#b97f54"
          fillOpacity="0.45"
        />

        {/* Ears */}
        <circle cx="242" cy="158" r="9" fill="#d9a074" />
        <circle cx="318" cy="158" r="9" fill="#d9a074" />

        {/* Head */}
        <rect x="244" y="112" width="72" height="86" rx="34" fill="#e4b087" />

        {/* Low-Profile Media Cap (Reversed Brim Vibe) */}
        <g>
          <path
            d="M241 136 C241 102, 258 94, 280 94 C302 94, 319 102, 319 136 Z"
            fill="#18151d"
            stroke="#fb7185"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          {/* Cap Front Trim */}
          <path d="M242 134 Q280 124 318 134" fill="none" stroke="#fb7185" strokeWidth="3" />
          {/* Side Back-Brim Tab */}
          <path d="M316 124 L338 128 C340 134, 336 139, 318 136 Z" fill="#0f0d13" />
        </g>

        {/* Face Features (Same Alignment!) */}
        <path
          d="M258 144 Q266 140 273 144"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M287 144 Q294 140 302 144"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="266" cy="154" r="3.2" fill="#0f172a" />
        <circle cx="294" cy="154" r="3.2" fill="#0f172a" />
        <path
          d="M270 175 Q280 182 290 175"
          fill="none"
          stroke="#7c4a2d"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Arms Raising Camera */}
        <path
          d="M196 292 C188 324, 198 346, 224 342"
          fill="none"
          stroke="#1f1822"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M364 292 C372 324, 362 346, 336 342"
          fill="none"
          stroke="#1f1822"
          strokeWidth="26"
          strokeLinecap="round"
        />

        {/* Mirrorless Cinema Camera Held in Center Chest Zone */}
        <g transform="translate(216, 282)">
          {/* Hotshoe Shotgun Mic */}
          <rect x="46" y="-14" width="36" height="10" rx="5" fill="#334155" />
          <rect x="61" y="-4" width="6" height="8" fill="#64748b" />
          {/* Camera Body */}
          <rect
            x="0"
            y="6"
            width="128"
            height="74"
            rx="12"
            fill="#0f172a"
            stroke="#fb7185"
            strokeOpacity="0.6"
            strokeWidth="1.6"
          />
          {/* Top Shutter Dial & Red Rec Button */}
          <rect x="14" y="0" width="22" height="7" rx="3" fill="#475569" />
          <circle cx="106" cy="19" r="4" fill="#fb7185" />
          {/* Multi-Element Cinema Lens Barrel */}
          <circle cx="64" cy="44" r="28" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
          <circle
            cx="64"
            cy="44"
            r="20"
            fill="#090d16"
            stroke="#fb7185"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <circle cx="64" cy="44" r="11" fill="#1e1b4b" />
          {/* Lens Glass Glint */}
          <circle cx="58" cy="38" r="4" fill="#fef08a" fillOpacity="0.85" />
          <circle cx="71" cy="50" r="2" fill="#fb7185" fillOpacity="0.8" />
        </g>

        {/* Hands Gripping Camera Body & Lens Ring */}
        <rect x="204" y="314" width="22" height="26" rx="9" fill="#e4b087" />
        <rect x="334" y="314" width="22" height="26" rx="9" fill="#e4b087" />

        {/* Bottom Color Timeline Label */}
        <text
          x="280"
          y="388"
          textAnchor="middle"
          fill="#fda4af"
          fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="1.5"
        >
          ON-TRAIL · DRONE · PHOTO · COLOR GRADE
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 400"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sweBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#07101f" />
          <stop offset="100%" stopColor="#0e1b33" />
        </linearGradient>
        <radialGradient id="laptopGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hoodieGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Backdrop & Technical Grid */}
      <rect width="560" height="400" fill="url(#sweBg)" />
      <g stroke="#38bdf8" strokeOpacity="0.08" strokeWidth="1">
        <path d="M0 60 H560 M0 120 H560 M0 180 H560 M0 240 H560 M0 300 H560 M0 360 H560" />
        <path d="M70 0 V400 M140 0 V400 M210 0 V400 M280 0 V400 M350 0 V400 M420 0 V400 M490 0 V400" />
      </g>

      {/* Floating Code Window (Left) */}
      <g transform="translate(26, 78)">
        <rect
          width="146"
          height="88"
          rx="12"
          fill="#0f172a"
          fillOpacity="0.9"
          stroke="#38bdf8"
          strokeOpacity="0.35"
        />
        <circle cx="16" cy="14" r="3" fill="#38bdf8" />
        <circle cx="27" cy="14" r="3" fill="#818cf8" />
        <circle cx="38" cy="14" r="3" fill="#34d399" />
        <rect x="14" y="28" width="84" height="6" rx="3" fill="#38bdf8" fillOpacity="0.7" />
        <rect x="24" y="42" width="102" height="6" rx="3" fill="#94a3b8" fillOpacity="0.5" />
        <rect x="24" y="56" width="76" height="6" rx="3" fill="#818cf8" fillOpacity="0.7" />
        <rect x="14" y="70" width="54" height="6" rx="3" fill="#34d399" fillOpacity="0.65" />
      </g>

      {/* Floating Metrics Card (Right) */}
      <g transform="translate(396, 94)">
        <rect
          width="136"
          height="72"
          rx="12"
          fill="#0f172a"
          fillOpacity="0.9"
          stroke="#818cf8"
          strokeOpacity="0.35"
        />
        <text
          x="14"
          y="24"
          fill="#7dd3fc"
          fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
          fontSize="9"
        >
          BUILD · PASS
        </text>
        <path
          d="M14 54 L42 44 L68 48 L96 34 L122 30"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="122" cy="30" r="3.5" fill="#34d399" />
      </g>

      {/* Subtle Screen Light Aura */}
      <circle cx="280" cy="240" r="140" fill="url(#laptopGlow)" />

      {/* CHARACTER: Exact Shared Silhouette Center X=280 */}
      {/* Torso / Tech Hoodie */}
      <path
        d="M180 400 C184 290, 206 232, 250 222 L310 222 C354 232, 376 290, 380 400 Z"
        fill="url(#hoodieGrad)"
        stroke="#38bdf8"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      {/* Hoodie Collar & Drawstrings */}
      <path
        d="M244 222 Q280 250 316 222"
        fill="none"
        stroke="#334155"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M262 238 L260 278 M298 238 L300 278"
        stroke="#7dd3fc"
        strokeOpacity="0.7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Neck */}
      <rect x="264" y="192" width="32" height="34" rx="12" fill="#d9a074" />
      <path
        d="M264 202 Q280 212 296 202 L296 212 Q280 220 264 212 Z"
        fill="#b97f54"
        fillOpacity="0.45"
      />

      {/* Ears */}
      <circle cx="242" cy="158" r="9" fill="#d9a074" />
      <circle cx="318" cy="158" r="9" fill="#d9a074" />

      {/* Head */}
      <rect x="244" y="112" width="72" height="86" rx="34" fill="#e4b087" />

      {/* Neat Dark Hair (SWE) */}
      <path
        d="M241 148 C240 108, 260 98, 284 100 C312 102, 322 118, 319 148 C314 130, 304 123, 286 122 C264 121, 251 130, 241 148 Z"
        fill="#181c24"
      />
      <path
        d="M254 114 Q280 104 306 116"
        fill="none"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Face Features */}
      <path
        d="M258 144 Q266 140 273 144"
        fill="none"
        stroke="#1e293b"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M287 144 Q294 140 302 144"
        fill="none"
        stroke="#1e293b"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="266" cy="154" r="3.2" fill="#0f172a" />
      <circle cx="294" cy="154" r="3.2" fill="#0f172a" />
      {/* Confident Smile */}
      <path
        d="M270 175 Q280 182 290 175"
        fill="none"
        stroke="#7c4a2d"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Sleek Eyeglasses with Cyan Reflection */}
      <g stroke="#38bdf8" strokeWidth="2.2" fill="#38bdf8" fillOpacity="0.12">
        <rect x="252" y="146" width="24" height="16" rx="5" />
        <rect x="284" y="146" width="24" height="16" rx="5" />
        <line x1="276" y1="153" x2="284" y2="153" />
      </g>

      {/* Arms & Hands Holding Laptop */}
      <path
        d="M196 290 C186 322, 194 352, 222 356"
        fill="none"
        stroke="#1e293b"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M364 290 C374 322, 366 352, 338 356"
        fill="none"
        stroke="#1e293b"
        strokeWidth="26"
        strokeLinecap="round"
      />

      {/* Sleek Silver Laptop Held in Front */}
      <g transform="translate(204, 268)">
        {/* Laptop Lid */}
        <rect
          x="0"
          y="0"
          width="152"
          height="96"
          rx="10"
          fill="#cbd5e1"
          stroke="#38bdf8"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <rect x="6" y="6" width="140" height="84" rx="7" fill="#e2e8f0" />
        {/* Minimalist Tech Emblem on Lid */}
        <polygon points="76,34 88,48 76,62 64,48" fill="#0f172a" fillOpacity="0.85" />
        <circle cx="76" cy="48" r="3.5" fill="#38bdf8" />
        {/* Laptop Base Edge */}
        <rect x="-8" y="94" width="168" height="10" rx="5" fill="#94a3b8" />
      </g>

      {/* Hands Gripping Sides of Laptop */}
      <rect x="196" y="330" width="22" height="24" rx="9" fill="#e4b087" />
      <rect x="342" y="330" width="22" height="24" rx="9" fill="#e4b087" />

      {/* Steaming Coffee Mug Floating Corner Detail */}
      <g transform="translate(422, 304)">
        <rect
          x="0"
          y="16"
          width="32"
          height="34"
          rx="6"
          fill="#1e293b"
          stroke="#38bdf8"
          strokeOpacity="0.45"
        />
        <path
          d="M32 23 C42 23, 42 40, 32 40"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.55"
          strokeWidth="2.5"
        />
        <path
          d="M10 10 Q14 4 10 -2 M21 10 Q25 4 21 -2"
          fill="none"
          stroke="#7dd3fc"
          strokeOpacity="0.6"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Bottom Ambient Label */}
      <text
        x="280"
        y="388"
        textAnchor="middle"
        fill="#7dd3fc"
        fontFamily="var(--font-jetbrains-mono), JetBrains Mono, monospace"
        fontSize="10"
        letterSpacing="1.5"
      >
        MON–FRI · REACT NATIVE · FULLSTACK · GIS
      </text>
    </svg>
  );
}
