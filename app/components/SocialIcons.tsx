"use client";

import React from "react";

export function AtheriousLogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="al-blue-a" x1="8" y1="4" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="48%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="al-ring" x1="4" y1="36" x2="60" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <path
        d="M32 5L11 49H20.5L32 23.5L43.5 49H53L32 5Z"
        fill="url(#al-blue-a)"
        stroke="#7dd3fc"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <ellipse
        cx="32"
        cy="30"
        rx="26"
        ry="9.5"
        transform="rotate(-22 32 30)"
        stroke="url(#al-ring)"
        strokeWidth="2.6"
      />
      <circle cx="52" cy="18" r="3.4" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
    </svg>
  );
}

export function FacebookBrandIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        d="M15.36 12.92l.43-2.8h-2.69V8.3c0-.77.38-1.52 1.58-1.52H15.9V4.4s-1.11-.19-2.17-.19c-2.21 0-3.66 1.34-3.66 3.77v2.14H7.6v2.8h2.47v6.77a9.83 9.83 0 003.03 0v-6.77h2.26z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppBrandIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GlobeBrandIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function EmailBrandIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4.5" width="20" height="15" rx="2.5" fill="#FFFFFF" />
      <path d="M3.5 6.5L12 12.75L20.5 6.5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SunshotEmblem({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sun-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="40%" stopColor="#fbbf24" />
          <stop offset="85%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
        <linearGradient id="sun-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#sun-core)" opacity="0.22" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path
          key={deg}
          d="M50 12 C68 14, 78 30, 66 44 C58 34, 52 28, 46 28 C44 20, 46 13, 50 12 Z"
          fill="url(#sun-blade)"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="14" fill="#1a0b04" stroke="#fbbf24" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="6" fill="#fef08a" />
    </svg>
  );
}

export function LexGlobalSeal({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lex-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="#0b1526" stroke="url(#lex-gold)" strokeWidth="3.5" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="url(#lex-gold)" strokeWidth="1" opacity="0.65" />
      {/* Scales of justice */}
      <path d="M60 24V66M44 66H76M36 35H84" stroke="url(#lex-gold)" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M36 35L28 53H44L36 35Z" fill="none" stroke="url(#lex-gold)" strokeWidth="1.8" />
      <path d="M26 53C28 58 44 58 46 53Z" fill="url(#lex-gold)" />
      <path d="M84 35L76 53H92L84 35Z" fill="none" stroke="url(#lex-gold)" strokeWidth="1.8" />
      <path d="M74 53C76 58 92 58 94 53Z" fill="url(#lex-gold)" />
      <text x="60" y="84" textAnchor="middle" fill="#facc15" fontSize="12" fontWeight="700" fontFamily="serif">
        LexGlobal BD
      </text>
      <text x="60" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" letterSpacing="1.2">
        LEGAL INTELLIGENCE
      </text>
    </svg>
  );
}

export function BangladeshConstellation({ className = "" }: { className?: string }) {
  // Stylized glowing golden constellation outline & neural nodes of Bangladesh
  const nodes: [number, number][] = [
    [62, 18], [94, 28], [122, 42], [156, 62], [186, 74], [202, 92],
    [182, 118], [164, 146], [178, 178], [192, 214], [198, 250], [186, 266],
    [164, 232], [148, 198], [128, 192], [108, 212], [84, 216], [62, 198],
    [52, 168], [46, 134], [34, 102], [44, 68], [52, 42],
    // Interior hubs (Dhaka, Rajshahi, Sylhet, Khulna, Chattogram)
    [116, 118], [82, 96], [164, 88], [86, 166], [166, 186], [128, 152],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9],
    [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16],
    [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 0],
    // Neural mesh connections
    [23, 2], [23, 3], [23, 6], [23, 7], [23, 13], [23, 18], [23, 24], [23, 25], [23, 26], [23, 28],
    [24, 0], [24, 21], [24, 19], [24, 26],
    [25, 4], [25, 5], [25, 6],
    [26, 16], [26, 17], [26, 28],
    [27, 8], [27, 9], [27, 12], [27, 28],
  ];

  return (
    <svg viewBox="0 0 230 290" className={className} aria-hidden="true">
      <defs>
        <filter id="bd-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#bd-glow)">
        {edges.map(([a, b], idx) => (
          <line
            key={idx}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="#fbbf24"
            strokeWidth={idx < 23 ? "1.35" : "0.75"}
            strokeOpacity={idx < 23 ? "0.78" : "0.42"}
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 23 ? 4.2 : i > 22 ? 3 : 2}
            fill={i === 23 ? "#fef08a" : "#f59e0b"}
            className="bd-node-pulse"
            style={{ animationDelay: `${(i % 7) * 0.35}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
