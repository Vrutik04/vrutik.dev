/**
 * Richly colored, realistic Sun and Moon SVG icons for high-end theme toggle.
 * Replaces simple monochromatic stroke icons with multi-layered, dimensional graphics.
 */

export function RealisticSunIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} filter drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]`}
    >
      <defs>
        <radialGradient
          id="sunCore"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(12 12) rotate(90) scale(6)"
        >
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
        <linearGradient id="sunRay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Sun Center Body */}
      <circle cx="12" cy="12" r="5.25" fill="url(#sunCore)" />

      {/* Sun Rays - 8 directional rays */}
      {/* 12 o'clock */}
      <rect x="11.15" y="1.5" width="1.7" height="3" rx="0.85" fill="url(#sunRay)" />
      {/* 6 o'clock */}
      <rect x="11.15" y="19.5" width="1.7" height="3" rx="0.85" fill="url(#sunRay)" />
      {/* 9 o'clock */}
      <rect x="1.5" y="11.15" width="3" height="1.7" rx="0.85" fill="url(#sunRay)" />
      {/* 3 o'clock */}
      <rect x="19.5" y="11.15" width="3" height="1.7" rx="0.85" fill="url(#sunRay)" />
      {/* 1:30 o'clock */}
      <rect
        x="16.5"
        y="4.5"
        width="1.7"
        height="3"
        rx="0.85"
        transform="rotate(45 17.35 6)"
        fill="url(#sunRay)"
      />
      {/* 7:30 o'clock */}
      <rect
        x="5.5"
        y="15.5"
        width="1.7"
        height="3"
        rx="0.85"
        transform="rotate(45 6.35 17)"
        fill="url(#sunRay)"
      />
      {/* 10:30 o'clock */}
      <rect
        x="5.5"
        y="4.5"
        width="1.7"
        height="3"
        rx="0.85"
        transform="rotate(-45 6.35 6)"
        fill="url(#sunRay)"
      />
      {/* 4:30 o'clock */}
      <rect
        x="16.5"
        y="15.5"
        width="1.7"
        height="3"
        rx="0.85"
        transform="rotate(-45 17.35 17)"
        fill="url(#sunRay)"
      />
    </svg>
  );
}

export function RealisticMoonIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} filter drop-shadow-[0_0_8px_rgba(165,180,252,0.45)]`}
    >
      <defs>
        <linearGradient id="moonGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0E7FF" />
          <stop offset="35%" stopColor="#C7D2FE" />
          <stop offset="70%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <radialGradient id="craterDark" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4338CA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3730A3" stopOpacity="0.8" />
        </radialGradient>
      </defs>

      {/* Realistic Crescent Moon body */}
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="url(#moonGrad)" />

      {/* Surface Craters */}
      <circle cx="10" cy="11.5" r="1.3" fill="url(#craterDark)" />
      <circle cx="13" cy="15.8" r="1.1" fill="url(#craterDark)" />
      <circle cx="15.5" cy="11.2" r="0.75" fill="url(#craterDark)" />

      {/* Distant celestial sparkles */}
      <path
        d="M19 4L19.5 5.5L21 6L19.5 6.5L19 8L18.5 6.5L17 6L18.5 5.5L19 4Z"
        fill="#FDE047"
        opacity="0.9"
      />
      <circle cx="14" cy="4" r="0.6" fill="#F8FAFC" opacity="0.8" />
    </svg>
  );
}
