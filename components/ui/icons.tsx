import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type Icon = SVGProps<SVGSVGElement>;

export const PhoneIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const MessengerIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M12 2.5C6.5 2.5 2.3 6.5 2.3 11.8c0 2.9 1.2 5.3 3.2 7v3l2.9-1.6c1.1.3 2.3.5 3.6.5 5.5 0 9.7-4 9.7-9.2S17.5 2.5 12 2.5z" />
    <path d="m6.8 14 3.5-3.7 3.2 2.3 3.7-3.1" />
  </svg>
);

export const HouseIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9v11.5h14V9" />
    <path d="M10 20.5v-6h4v6" />
  </svg>
);

export const RenewIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M20 11a8 8 0 0 0-14.6-4.5L3.5 9" />
    <path d="M3.5 4v5h5" />
    <path d="M4 13a8 8 0 0 0 14.6 4.5l1.9-2.5" />
    <path d="M20.5 20v-5h-5" />
  </svg>
);

export const MenuIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ChevronLeft = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);

export const ChevronRight = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export const PlayIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
  </svg>
);

export const PauseIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M9 6v12M15 6v12" strokeWidth={2.6} />
  </svg>
);

export const ExpandIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </svg>
);

export const FacebookIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12.5 21v-9.5c0-1.7.8-2.5 2.5-2.5h.8M9.5 13.2h5.8" />
  </svg>
);

export const CheckIcon = (p: Icon) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" strokeWidth={2.4} />
  </svg>
);
