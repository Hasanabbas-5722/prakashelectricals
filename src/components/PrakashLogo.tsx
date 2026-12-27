import React from 'react';

interface PrakashLogoProps {
  /** 'light' for white/light backgrounds (green + gold + charcoal), 'dark' for dark green backgrounds (white + gold) */
  variant?: 'light' | 'dark';
  /** Show only the P-E lightning + plug monogram without wordmark */
  markOnly?: boolean;
  className?: string;
}

export default function PrakashLogo({
  variant = 'light',
  markOnly = false,
  className = 'h-10 w-auto',
}: PrakashLogoProps) {
  const primary = variant === 'dark' ? '#FFFFFF' : '#2C6040';
  const accent = variant === 'dark' ? '#F2CE47' : '#E9C43F';
  const tagline = variant === 'dark' ? '#D3E0D7' : '#4B504C';

  if (markOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 185 175"
        role="img"
        aria-label="Prakash Electrical & Industrial Supplies"
        className={className}
      >
        <g transform="translate(4, 8)">
          <path
            fill={primary}
            d="M52,6 L118,6 C154,6 176,27 173,58 C170,90 144,107 108,107 L98,107 L110,85 C130,84 144,74 146,56 C148,38 135,29 114,29 L76,29 L67,49 L88,49 L80,65 L59,65 L5,160 L1,160 L41,49 Z"
          />
          <path
            fill={accent}
            d="M128,31 L95,78 L112,78 L86,108 L100,108 L40,154 L76,103 L61,103 L86,72 L71,72 Z"
          />
          <g transform="translate(80, 117)" fill={primary}>
            <rect x="6" y="0" width="4.2" height="8.5" rx="1.6" />
            <rect x="17.8" y="0" width="4.2" height="8.5" rx="1.6" />
            <path d="M2.5,7.5 H25.5 V18 C25.5,24 21,28 16.2,28.6 V35.5 C16.2,36.9 15.2,38 14,38 C12.8,38 11.8,36.9 11.8,35.5 V28.6 C7,28 2.5,24 2.5,18 Z" />
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 690 175"
      role="img"
      aria-label="Prakash Electrical & Industrial Supplies"
      className={className}
    >
      {/* Stylized P-E Lightning Monogram */}
      <g transform="translate(8, 8)">
        <path
          fill={primary}
          d="M52,6 L118,6 C154,6 176,27 173,58 C170,90 144,107 108,107 L98,107 L110,85 C130,84 144,74 146,56 C148,38 135,29 114,29 L76,29 L67,49 L88,49 L80,65 L59,65 L5,160 L1,160 L41,49 Z"
        />
        <path
          fill={accent}
          d="M128,31 L95,78 L112,78 L86,108 L100,108 L40,154 L76,103 L61,103 L86,72 L71,72 Z"
        />
        <g transform="translate(80, 117)" fill={primary}>
          <rect x="6" y="0" width="4.2" height="8.5" rx="1.6" />
          <rect x="17.8" y="0" width="4.2" height="8.5" rx="1.6" />
          <path d="M2.5,7.5 H25.5 V18 C25.5,24 21,28 16.2,28.6 V35.5 C16.2,36.9 15.2,38 14,38 C12.8,38 11.8,36.9 11.8,35.5 V28.6 C7,28 2.5,24 2.5,18 Z" />
        </g>
      </g>

      {/* PRAKASH Wordmark */}
      <g transform="translate(194, 34)">
        <path
          fill={primary}
          d="M0,0 H34 C51,0 60,10 60,25 C60,40 50,49 34,49 H15.5 V76 H0 Z M15.5,14 V35 H32 C40,35 44,31 44,24.5 C44,18 40,14 32,14 Z"
        />
        <path
          fill={primary}
          d="M70,0 H104 C120,0 130,9 130,23 C130,34 124,42 114,45.5 L132,76 H113.5 L97,47.5 H85.5 V76 H70 Z M85.5,14 V34 H102 C110,34 114,30 114,24 C114,18 110,14 102,14 Z"
        />
        <path fill={primary} d="M161,0 H177 L209,76 H192 L169,20 L146,76 H129 Z" />
        <polygon fill={accent} points="169,46 155,76 183,76" />
        <path
          fill={primary}
          d="M216,0 H231.5 V33 L262,0 H282 L249.5,34 L283,76 H263 L238,44 L231.5,51 V76 H216 Z"
        />
        <path fill={primary} d="M312,0 H328 L360,76 H343 L320,20 L297,76 H280 Z" />
        <polygon fill={accent} points="320,46 306,76 334,76" />
        <path
          fill={primary}
          d="M408,16.5 C401,13 394,12 387,12 C378,12 374,15 374,20.5 C374,26.5 380,28.5 391.5,31 C408,34 416.5,41 416.5,53.5 C416.5,68 404.5,77.5 386,77.5 C375,77.5 364.5,74.5 356,69 L363.5,55.5 C370.5,60.5 379,63.5 387,63.5 C396.5,63.5 400.5,60 400.5,54.5 C400.5,49 396,46.5 383,43.5 C367,40.5 358.5,34 358.5,21.5 C358.5,8 370,-1.5 388.5,-1.5 C398.5,-1.5 407.5,0.5 415,5 Z"
        />
        <path
          fill={primary}
          d="M427,0 H442.5 V30.5 H472.5 V0 H488 V76 H472.5 V45 H442.5 V76 H427 Z"
        />
      </g>

      {/* ELECTRICAL & INDUSTRIAL SUPPLIES Tagline */}
      <text
        x="195"
        y="141"
        fill={tagline}
        fontFamily="var(--font-inter), 'Inter', 'Helvetica Neue', Arial, sans-serif"
        fontSize="22.6"
        fontWeight="700"
        letterSpacing="2.05"
      >
        ELECTRICAL &amp; INDUSTRIAL SUPPLIES
      </text>
    </svg>
  );
}
