import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    ...p,
});

export const IconSearch = (p: P) => (
    <svg {...base(p)}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
    </svg>
);
export const IconSun = (p: P) => (
    <svg {...base(p)}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
);
export const IconMoon = (p: P) => (
    <svg {...base(p)}>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
);
export const IconChevron = (p: P) => (
    <svg {...base(p)}>
        <path d="m9 18 6-6-6-6" />
    </svg>
);
export const IconCheck = (p: P) => (
    <svg {...base(p)}>
        <path d="M20 6 9 17l-5-5" />
    </svg>
);
export const IconBookmark = (p: P) => (
    <svg {...base(p)}>
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
);
export const IconCopy = (p: P) => (
    <svg {...base(p)}>
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
);
export const IconMenu = (p: P) => (
    <svg {...base(p)}>
        <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
);
export const IconX = (p: P) => (
    <svg {...base(p)}>
        <path d="M18 6 6 18M6 6l12 12" />
    </svg>
);
export const IconArrowLeft = (p: P) => (
    <svg {...base(p)}>
        <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
);
export const IconArrowRight = (p: P) => (
    <svg {...base(p)}>
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
);
export const IconTerminal = (p: P) => (
    <svg {...base(p)}>
        <path d="m4 17 6-6-6-6M12 19h8" />
    </svg>
);
export const IconExpand = (p: P) => (
    <svg {...base(p)}>
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
);
