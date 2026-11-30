import React from 'react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative mx-auto flex w-full max-w-[340px] items-center justify-center sm:max-w-[390px]">
      <svg
        viewBox="0 0 400 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        {/* Soft teal backdrop */}
        <circle cx="204" cy="182" r="142" fill="#ECF7F5" />
        <circle cx="204" cy="182" r="112" fill="#F5FBFA" />

        {/* Back orbital arc */}
        <path
          d="M52 154C70 94 142 64 224 74"
          stroke="#00A58F"
          strokeWidth="6"
          strokeLinecap="round"
          strokeOpacity="0.28"
        />

        {/* Crisp white PDF document sheet */}
        <g transform="rotate(5 204 182)">
          <rect
            x="118"
            y="64"
            width="174"
            height="226"
            rx="16"
            fill="#FFFFFF"
            stroke="#E7ECEA"
            strokeWidth="2"
          />
          <path d="M250 64L292 106H262C255.373 106 250 100.627 250 94V64Z" fill="#E7ECEA" />

          {/* PDF Label */}
          <rect x="132" y="102" width="84" height="38" rx="8" fill="#EF4444" />
          <text
            x="174"
            y="128"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="0.5"
          >
            PDF
          </text>

          {/* Clean document text lines */}
          <rect x="142" y="166" width="118" height="10" rx="5" fill="#DCE3E6" />
          <rect x="142" y="190" width="96" height="10" rx="5" fill="#E7ECEA" />
          <rect x="142" y="214" width="110" height="10" rx="5" fill="#E7ECEA" />
          <rect x="142" y="238" width="76" height="10" rx="5" fill="#EFF3F2" />
        </g>

        {/* Front brand orbital swoosh */}
        <path
          d="M66 206C98 282 228 310 318 242C354 214 366 170 352 134"
          stroke="#00A58F"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M342 126L354 134L348 148"
          stroke="#00A58F"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle motion lines */}
        <line x1="336" y1="62" x2="352" y2="44" stroke="#00A58F" strokeWidth="5" strokeLinecap="round" />
        <line x1="354" y1="84" x2="376" y2="78" stroke="#00A58F" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
};
