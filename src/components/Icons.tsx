import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (p: P): P => ({
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...p,
});

export const SearchIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.8-3.8" />
  </svg>
);
export const CartIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.1" />
    <circle cx="9.5" cy="19.5" r="1.2" />
    <circle cx="17" cy="19.5" r="1.2" />
  </svg>
);
export const UserIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20.5c.8-3.6 4-5.5 8-5.5s7.2 1.9 8 5.5" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);
export const ArrowRight = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowUpRight = (p: P) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowDown = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);
export const ChevronDown = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const PlayIcon = (p: P) => (
  <svg {...base({ width: 16, height: 16, fill: "currentColor", stroke: "none", ...p })}>
    <path d="M7 4.5v15a.8.8 0 0 0 1.2.7l12-7.5a.8.8 0 0 0 0-1.4l-12-7.5A.8.8 0 0 0 7 4.5Z" />
  </svg>
);
export const PauseIcon = (p: P) => (
  <svg {...base({ width: 16, height: 16, fill: "currentColor", stroke: "none", ...p })}>
    <rect x="6" y="4" width="4.2" height="16" rx="1" />
    <rect x="13.8" y="4" width="4.2" height="16" rx="1" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V8.8c0-.2.1-.3.3-.3Z" />
  </svg>
);
export const XIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 4.5 19.5 19.5M19.5 4.5l-15 15" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17" cy="7" r=".6" fill="currentColor" />
  </svg>
);
export const YoutubeIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10 9.5 5 2.5-5 2.5Z" fill="currentColor" />
  </svg>
);

export const StarIcon = (p: P) => (
  <svg {...base({ fill: "currentColor", stroke: "none", ...p })}>
    <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" />
  </svg>
);
export const HeartIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 20.3s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.9c0 4.8-7.5 9.4-7.5 9.4Z" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 12.5l5 5 10-10" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MinusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);
export const TruckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 6.5h10v10h-10zM12.5 10h4l3 3v3.5h-7z" />
    <circle cx="6.5" cy="18" r="1.8" />
    <circle cx="16.5" cy="18" r="1.8" />
  </svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3l7 3v5.5c0 4.3-3 7.6-7 9.5-4-1.9-7-5.2-7-9.5V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
export const ReturnIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 9a9 9 0 1 1 1.6 7" />
    <path d="M3 4v5h5" />
  </svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
export const SlidersIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 6h16M4 12h16M4 18h16" />
    <circle cx="9" cy="6" r="2" fill="#fff" />
    <circle cx="15" cy="12" r="2" fill="#fff" />
    <circle cx="7" cy="18" r="2" fill="#fff" />
  </svg>
);
export const SparkleIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    <path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z" />
  </svg>
);
export const TrashIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);
export const HobIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <circle cx="8" cy="9.5" r="2" />
    <circle cx="16" cy="9.5" r="2.2" />
    <circle cx="8" cy="15.5" r="1.5" />
    <circle cx="16" cy="15.5" r="1.5" />
  </svg>
);
export const OvenIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M4 8h16M8 5.5h.01M12 5.5h.01M16 5.5h.01" />
    <rect x="7" y="11" width="10" height="7" rx="1" />
  </svg>
);
export const HoodIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M9 3h6v4l5 6v3H4v-3l5-6V3z" />
    <path d="M7 19h10" />
  </svg>
);
export const SinkIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M12 10V5.5a2 2 0 1 1 4 0" />
    <rect x="3" y="10" width="18" height="9" rx="2" />
    <path d="M7 14.5h4" />
  </svg>
);
export const InfoIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 16v-4M12 8h.01" />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
