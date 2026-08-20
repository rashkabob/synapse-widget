// Inline SVG icons - stroke-based, matching the lucide/iconamoon style used in the source
const Icon = ({ d, size = 16, stroke = 1.75, fill = "none", style, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style} {...rest}>
    {d}
  </svg>
);

const IChat = (p) => <Icon {...p} d={<><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></>} />;
const IList = (p) => <Icon {...p} d={<><path d="M3 6h2"/><path d="M9 6h12"/><path d="M3 12h2"/><path d="M9 12h12"/><path d="M3 18h2"/><path d="M9 18h12"/></>} />;
const ICalendar = (p) => <Icon {...p} d={<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></>} />;
const IBell = (p) => <Icon {...p} d={<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>} />;
const ISend = (p) => <Icon {...p} d={<><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7z"/></>} />;
const IPlus = (p) => <Icon {...p} d={<><path d="M5 12h14"/><path d="M12 5v14"/></>} />;
const IMic = (p) => <Icon {...p} d={<><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/></>} />;
const IClose = (p) => <Icon {...p} d={<><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>} />;
const IChevronL = (p) => <Icon {...p} d={<><path d="m15 18-6-6 6-6"/></>} />;
const IChevronR = (p) => <Icon {...p} d={<><path d="m9 18 6-6-6-6"/></>} />;
const IChevronD = (p) => <Icon {...p} d={<><path d="m6 9 6 6 6-6"/></>} />;
const IArrowRight = (p) => <Icon {...p} d={<><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>} />;
const ICheck = (p) => <Icon {...p} d={<><path d="M20 6 9 17l-5-5"/></>} />;
const IExpand = (p) => <Icon {...p} d={<><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></>} />;
const ICollapse = (p) => <Icon {...p} d={<><path d="M9 3v2a2 2 0 0 1-2 2H5"/><path d="M15 3v2a2 2 0 0 0 2 2h2"/><path d="M15 21v-2a2 2 0 0 1 2-2h2"/><path d="M9 21v-2a2 2 0 0 0-2-2H5"/></>} />;
const IMore = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></>} />;
const IDot = (p) => <Icon {...p} fill="currentColor" stroke="none" d={<><circle cx="12" cy="12" r="4"/></>} />;
const ISparkle = (p) => <Icon {...p} d={<><path d="M9.94 14.06 12 22l2.06-7.94L22 12l-7.94-2.06L12 2 9.94 9.94 2 12z"/></>} />;
const ILink = (p) => <Icon {...p} d={<><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>} />;
const ISearch = (p) => <Icon {...p} d={<><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>} />;
const IClock = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>} />;
const IPin = (p) => <Icon {...p} d={<><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V5a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></>} />;
const IUsers = (p) => <Icon {...p} d={<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>} />;
const IAlert = (p) => <Icon {...p} d={<><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></>} />;
const INewChat = (p) => <Icon {...p} d={<><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></>} />;
const IInfo = (p) => <Icon {...p} d={<><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></>} />;
const IFilter = (p) => <Icon {...p} d={<><path d="M22 3H2l8 9.46V19l4 2v-8.54z"/></>} />;

// Source-app brand glyphs - simple, original interpretations
const BSlack = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="10" width="4" height="4" rx="2" fill="#36C5F0"/>
    <rect x="10" y="3" width="4" height="4" rx="2" fill="#2EB67D"/>
    <rect x="17" y="10" width="4" height="4" rx="2" fill="#ECB22E"/>
    <rect x="10" y="17" width="4" height="4" rx="2" fill="#E01E5A"/>
    <rect x="10" y="10" width="4" height="4" rx="1" fill="#1d1d1f"/>
  </svg>
);
const BTeams = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="6" width="13" height="12" rx="2" fill="#5059C9"/>
    <text x="8.5" y="15.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Manrope, sans-serif">T</text>
    <circle cx="19" cy="9" r="4" fill="#7B83EB"/>
  </svg>
);
const BGitHub = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1d1d1f">
    <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.69.92.69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2z"/>
  </svg>
);
const BNotion = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="3" fill="#fff" stroke="#1d1d1f" strokeWidth="1.5"/>
    <path d="M8 8v8M8 8l8 8M16 8v8" stroke="#1d1d1f" strokeWidth="1.6" strokeLinecap="round"/>
  </svg>
);
const BOutlook = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5" width="13" height="14" rx="2" fill="#0078D4"/>
    <circle cx="9.5" cy="12" r="3" fill="none" stroke="#fff" strokeWidth="1.6"/>
    <rect x="14" y="8" width="7" height="8" rx="1" fill="#50A1E0"/>
  </svg>
);
const BJira = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#2684FF">
    <path d="M12 2 5 9l3 3 4-4 4 4 3-3-7-7zM12 12l-3 3 7 7 7-7-3-3-4 4-4-4z"/>
  </svg>
);
const BFigma = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="9" cy="6" r="3" fill="#F24E1E"/>
    <circle cx="15" cy="6" r="3" fill="#FF7262"/>
    <circle cx="9" cy="12" r="3" fill="#A259FF"/>
    <circle cx="15" cy="12" r="3" fill="#1ABCFE"/>
    <circle cx="9" cy="18" r="3" fill="#0ACF83"/>
  </svg>
);

Object.assign(window, {
  IChat, IList, ICalendar, IBell, ISend, IPlus, IMic, IClose, IChevronL, IChevronR, IChevronD,
  IArrowRight, ICheck, IExpand, ICollapse, IMore, IDot, ISparkle, ILink, ISearch, IClock, IPin,
  IUsers, IAlert, IFilter, IInfo, INewChat,
  BSlack, BTeams, BGitHub, BNotion, BOutlook, BJira, BFigma
});
