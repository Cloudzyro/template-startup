// The hero picture, drawn in code: kelp growing on a farm line above, and the
// tray and mailer made from it on the packing table below.
export function KelpScene() {
  return (
    <svg viewBox="0 0 600 640" role="img" aria-labelledby="scene-title" className="h-auto w-full">
      <title id="scene-title">
        Sugar kelp growing from a farm line under the water, and below it a Tidewell tray of tomatoes and a kelp mailer on a packing table
      </title>
      <defs>
        <linearGradient id="sea" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1d5a63" />
          <stop offset="1" stopColor="#0e3a42" />
        </linearGradient>
        <linearGradient id="frond" x1="0" x2="1">
          <stop offset="0" stopColor="#6b5a22" />
          <stop offset=".5" stopColor="#8a7430" />
          <stop offset="1" stopColor="#5d4d1c" />
        </linearGradient>
        <linearGradient id="tray" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c9a65a" stopOpacity=".95" />
          <stop offset="1" stopColor="#9d7c36" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="table" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e4dccb" />
          <stop offset="1" stopColor="#d6ccb7" />
        </linearGradient>
        <clipPath id="scene-frame">
          <rect width="600" height="640" rx="16" />
        </clipPath>
      </defs>
      <g clipPath="url(#scene-frame)">
        <rect width="600" height="640" fill="url(#sea)" />
        {/* surface and the farm line with buoys */}
        <path d="M0 34 C60 28 120 40 180 34 S300 28 360 34 S480 40 600 32 V0 H0Z" fill="#2e7380" />
        <path d="M0 70 H600" stroke="#c9c2ad" strokeWidth="3" />
        <g fill="#d9673e">
          <circle cx="90" cy="46" r="13" />
          <circle cx="510" cy="46" r="13" />
        </g>
        <path d="M90 59 V70 M510 59 V70" stroke="#c9c2ad" strokeWidth="2" />
        {/* kelp fronds hanging from the line */}
        <g fill="url(#frond)" opacity=".95">
          <path d="M150 70 C130 130 172 170 150 230 C132 280 168 320 156 380 L170 382 C182 322 148 280 166 230 C188 170 146 130 162 70Z" />
          <path d="M230 70 C254 140 210 190 236 260 C256 312 222 352 240 404 L254 400 C238 350 272 310 250 258 C226 190 270 140 244 70Z" />
          <path d="M318 70 C300 120 336 168 318 220 C304 262 334 296 324 344 L338 344 C346 296 318 262 332 220 C350 168 314 120 332 70Z" />
          <path d="M400 70 C424 128 384 176 408 236 C428 286 396 330 412 386 L426 382 C412 328 442 286 422 234 C400 176 438 128 414 70Z" />
          <path d="M470 70 C456 110 482 150 470 196 C460 232 480 262 474 300 L486 300 C492 262 474 232 484 196 C496 150 470 110 482 70Z" />
        </g>
        <g fill="#a8913f" opacity=".5">
          <path d="M155 120 C150 140 160 160 156 180 L160 180 C164 160 154 140 159 120Z" />
          <path d="M239 150 C230 170 246 200 238 220 L242 220 C250 200 234 170 243 150Z" />
          <path d="M408 140 C400 160 414 190 406 210 L410 210 C418 190 404 160 412 140Z" />
        </g>
        {/* small particles in the water */}
        <g fill="#9cc3c4" opacity=".35">
          <circle cx="60" cy="180" r="2" />
          <circle cx="110" cy="300" r="1.6" />
          <circle cx="540" cy="220" r="2" />
          <circle cx="360" cy="400" r="1.5" />
          <circle cx="520" cy="360" r="1.4" />
        </g>

        {/* packing table */}
        <rect y="430" width="600" height="210" fill="url(#table)" />
        <rect y="430" width="600" height="6" fill="#c5b99f" />

        {/* kelp mailer, leaning at the back */}
        <g transform="translate(384 366) rotate(4)">
          <rect width="170" height="128" rx="6" fill="#b49a5e" />
          <path d="M0 18 H170" stroke="#9c834a" strokeWidth="2" />
          <path d="M14 0 V18 M156 0 V18" stroke="#9c834a" strokeWidth="1.5" />
          <rect x="22" y="44" width="70" height="8" rx="2" fill="#8d753f" opacity=".6" />
          <rect x="22" y="60" width="46" height="8" rx="2" fill="#8d753f" opacity=".6" />
        </g>

        {/* tray of tomatoes */}
        <ellipse cx="250" cy="560" rx="170" ry="16" fill="#3b3222" opacity=".18" />
        <g>
          <circle cx="170" cy="476" r="38" fill="#c8432b" />
          <circle cx="250" cy="468" r="42" fill="#d24f33" />
          <circle cx="332" cy="478" r="36" fill="#bf3d27" />
          <path d="M160 446 l10 -6 10 6 -10 -2z M240 434 l10 -7 10 7 -10 -3z M322 450 l10 -6 10 6 -10 -2z" fill="#4c6b2a" />
          <circle cx="158" cy="466" r="7" fill="#e88a6c" opacity=".55" />
          <circle cx="236" cy="452" r="8" fill="#ec9677" opacity=".55" />
          <circle cx="320" cy="466" r="6" fill="#e88a6c" opacity=".55" />
        </g>
        <path d="M90 470 H410 L388 552 C386 560 380 564 372 564 H128 C120 564 114 560 112 552 Z" fill="url(#tray)" />
        <path d="M90 470 H410" stroke="#e2c98a" strokeWidth="4" strokeLinecap="round" />
        <path d="M98 500 H402" stroke="#b18e45" strokeWidth="2" opacity=".6" />
        <path d="M106 528 H394" stroke="#b18e45" strokeWidth="2" opacity=".5" />
      </g>
    </svg>
  );
}
