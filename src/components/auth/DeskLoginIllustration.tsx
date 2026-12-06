import React from 'react';
import { RoleId } from '../../types/school';

interface DeskLoginIllustrationProps {
  role: RoleId;
  mode?: 'signin' | 'signup';
}

const ROLE_BLAZER_COLORS: Record<RoleId, { jacket: string; shadow: string; tie: string }> = {
  student: { jacket: '#5B46F6', shadow: '#4338CA', tie: '#1E1B4B' },
  parent: { jacket: '#4F46E5', shadow: '#3730A3', tie: '#1E1B4B' },
  teacher: { jacket: '#3B28CC', shadow: '#2E1E9E', tie: '#A5B4FC' },
  admin: { jacket: '#1E1B4B', shadow: '#0F172A', tie: '#818CF8' },
  accountant: { jacket: '#6366F1', shadow: '#4338CA', tie: '#1E1B4B' },
  librarian: { jacket: '#4338CA', shadow: '#312E81', tie: '#C7D2FE' },
};

export const DeskLoginIllustration: React.FC<DeskLoginIllustrationProps> = ({
  role,
  mode = 'signin',
}) => {
  const palette = mode === 'signup' ? ROLE_BLAZER_COLORS.student : ROLE_BLAZER_COLORS[role];

  return (
    <svg
      viewBox="0 0 320 230"
      className="w-full max-w-[265px] h-auto mx-auto select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle floor shadow */}
      <ellipse cx="160" cy="212" rx="115" ry="6" fill="#E2E8F0" opacity="0.65" />

      {/* Ears */}
      <circle cx="131" cy="70" r="6" fill="#E9BE96" />
      <circle cx="189" cy="70" r="6" fill="#E9BE96" />

      {/* Neck & Collar */}
      <path d="M150 96H170V116H150V96Z" fill="#DFB086" />
      <path d="M142 108L160 120L178 108L174 134H146L142 108Z" fill="#FFFFFF" />
      {/* Tie */}
      <polygon points="157,114 163,114 165,138 160,144 155,138" fill={palette.tie} />

      {/* Torso / Blazer */}
      <path
        d="M114 134C114 117 127 109 144 109H176C193 109 206 117 206 134V186H114V134Z"
        fill={palette.jacket}
      />
      {/* Blazer lapel detail */}
      <path d="M144 109L154 140L138 128L144 109Z" fill={palette.shadow} opacity="0.35" />
      <path d="M176 109L166 140L182 128L176 109Z" fill={palette.shadow} opacity="0.35" />

      {/* Face */}
      <path
        d="M133 54C133 38 145 28 160 28C175 28 187 38 187 54V72C187 89 175 102 160 102C145 102 133 89 133 72V54Z"
        fill="#F4CAA4"
      />
      {/* Hair */}
      <path
        d="M131 59C130 34 144 21 161 21C177 21 190 33 189 58C186 46 181 38 172 38C159 38 146 39 138 45C135 48 133 53 131 59Z"
        fill="#1E2029"
      />
      <path
        d="M142 30C152 24 167 24 176 31"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Eyebrows */}
      <path d="M141 54C144 52 149 52 152 54" stroke="#1E2029" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M168 54C171 52 176 52 179 54" stroke="#1E2029" strokeWidth="2.2" strokeLinecap="round" />

      {/* Glasses */}
      <rect x="137" y="57" width="19" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.4" stroke="#1E2029" strokeWidth="2.4" />
      <rect x="164" y="57" width="19" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.4" stroke="#1E2029" strokeWidth="2.4" />
      <path d="M156 63H164" stroke="#1E2029" strokeWidth="2.4" />
      <path d="M133 62H137" stroke="#1E2029" strokeWidth="2" />
      <path d="M183 62H187" stroke="#1E2029" strokeWidth="2" />

      {/* Eyes */}
      <circle cx="146.5" cy="64" r="2.1" fill="#1E2029" />
      <circle cx="173.5" cy="64" r="2.1" fill="#1E2029" />

      {/* Nose & Calm Smile */}
      <path d="M160 66V76L157 77" stroke="#D19D73" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M152 85C156 88 164 88 168 85" stroke="#B67C54" strokeWidth="2" strokeLinecap="round" />

      {/* Left Stack of Books */}
      {/* Book 1 - Teal */}
      <rect x="44" y="146" width="13" height="52" rx="2" fill="#2AA9B8" />
      <rect x="46" y="153" width="9" height="3" rx="1" fill="#A5F3FC" />
      <rect x="46" y="186" width="9" height="5" rx="1" fill="#FFFFFF" opacity="0.6" />
      {/* Book 2 - Gold */}
      <rect x="59" y="154" width="12" height="44" rx="2" fill="#FBBF24" />
      <rect x="61" y="160" width="8" height="3" rx="1" fill="#FEF3C7" />
      {/* Book 3 - Tilted Crimson */}
      <g transform="rotate(-11 82 172)">
        <rect x="74" y="145" width="13" height="52" rx="2" fill="#D9465A" />
        <rect x="76" y="151" width="9" height="20" rx="1" fill="#FFFFFF" opacity="0.85" />
      </g>

      {/* Right Desk Rocket / Lamp Ornament */}
      <rect x="242" y="186" width="32" height="12" rx="2" fill="#E11D48" />
      <rect x="246" y="189" width="24" height="6" rx="1" fill="#FFFFFF" opacity="0.8" />
      {/* Decorative Desk Lamp / Trophy */}
      <path d="M254 186L252 176H264L262 186H254Z" fill="#334155" />
      <path
        d="M258 142C264 150 266 164 263 176H253C250 164 252 150 258 142Z"
        fill="#EF4444"
      />
      <circle cx="258" cy="161" r="4" fill="#FDE047" />
      <path d="M255 148C257 144 259 144 261 148" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

      {/* Open Laptop Centered */}
      <rect
        x="105"
        y="134"
        width="110"
        height="62"
        rx="6"
        fill="#F1F5F9"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      {/* Laptop Base Lip */}
      <rect x="100" y="194" width="120" height="4" rx="2" fill="#CBD5E1" />

      {/* VidyaDesk Shield Crest on Laptop Lid */}
      <g transform="translate(148, 152)">
        <rect width="24" height="24" rx="6" fill="#5B46F6" />
        <path
          d="M6.5 7.2C6.5 6.4 7.1 5.8 7.9 5.8H16.1C16.9 5.8 17.5 6.4 17.5 7.2V12.2C17.5 15.6 14.7 17.8 12 18.8C9.3 17.8 6.5 15.6 6.5 12.2V7.2Z"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 10.2L12 14.2L14.8 10.2"
          stroke="#FACC15"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Navy Study Desk Bar */}
      <rect x="28" y="198" width="264" height="12" rx="3" fill="#172554" />
      <rect x="34" y="198" width="252" height="3" rx="1.5" fill="#1E3A8A" />
    </svg>
  );
};
