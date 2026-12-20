// Inline artwork for the feature mosaic. Everything is decorative: the text
// next to each icon carries the meaning, so every <svg> is hidden from
// screen readers.
const svg = { 'aria-hidden': true, focusable: 'false', xmlns: 'http://www.w3.org/2000/svg' };

// A four-point star centred on (cx, cy): tips `r` away, sides pulled in
// towards the centre by `pinch` (0 = straight diamond, 1 = cross).
function star(cx, cy, r, pinch = 0.82) {
  const k = +(r * (1 - pinch)).toFixed(2);
  const p = (x, y) => `${+(cx + x).toFixed(2)} ${+(cy + y).toFixed(2)}`;
  return `M${p(0, -r)}Q${p(k, -k)} ${p(r, 0)}Q${p(k, k)} ${p(0, r)}Q${p(-k, k)} ${p(-r, 0)}Q${p(-k, -k)} ${p(0, -r)}Z`;
}

export function ToastSparkle(props) {
  return (
    <svg {...svg} viewBox="0 0 24 24" {...props}>
      <defs>
        <mask id="fm-sparkle-cut">
          <rect width="24" height="24" fill="#fff" />
          <path d={star(12, 12, 7.9)} fill="#000" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="12" fill="#0d0d0d" mask="url(#fm-sparkle-cut)" />
      <path d={star(12, 12, 3.1, 0.78)} fill="#0d0d0d" />
    </svg>
  );
}

export function AiSparkles(props) {
  return (
    <svg {...svg} viewBox="0 0 24 24" fill="#eff4e6" stroke="#4f7433" strokeLinejoin="round" {...props}>
      <path d={star(18.6, 5.4, 3.5, 0.7)} strokeWidth="2.2" />
      <path d={star(9.9, 13.9, 8.1, 0.78)} strokeWidth="2.25" />
    </svg>
  );
}

export function Tick(props) {
  return (
    <svg {...svg} viewBox="0 0 20 20" fill="none" stroke="#161616" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5.7 10.4l3 2.9 5.7-6.1" />
    </svg>
  );
}

export function Pointer(props) {
  return (
    <svg {...svg} viewBox="0 0 24 28" {...props}>
      <path
        d="M4 2.3v20.4l5.5-5 3.5 8.3 3.3-1.4-3.4-8.2H20z"
        fill="#fff"
        stroke="#2b2b2b"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchGlyph(props) {
  return (
    <svg {...svg} viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.2" strokeLinecap="round" {...props}>
      <circle cx="10.6" cy="10.6" r="7.1" />
      <path d="M16 16l4.7 4.7" />
    </svg>
  );
}

export function MicGlyph(props) {
  return (
    <svg {...svg} viewBox="0 0 16 20" fill="none" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" {...props}>
      <rect x="5" y="0.9" width="6" height="11" rx="3" fill="#141414" stroke="none" />
      <path d="M2.3 9.1a5.7 5.7 0 0 0 11.4 0M8 14.9v3.3M5 18.8h6" />
    </svg>
  );
}

// --- Tool marks -------------------------------------------------------------

export function TeamsMark(props) {
  return (
    <svg {...svg} viewBox="0 0 2228.833 2073.333" {...props}>
      <defs>
        <linearGradient
          id="fm-teams-tile"
          gradientUnits="userSpaceOnUse"
          x1="198.099"
          y1="1683.073"
          x2="942.234"
          y2="394.261"
          gradientTransform="matrix(1 0 0 -1 0 2075.333)"
        >
          <stop offset="0" stopColor="#5a62c3" />
          <stop offset=".5" stopColor="#4d55bd" />
          <stop offset="1" stopColor="#3940ab" />
        </linearGradient>
      </defs>
      <path
        fill="#5059C9"
        d="M1554.637 777.5h575.713c54.391 0 98.483 44.092 98.483 98.483v524.398c0 199.901-162.051 361.952-361.952 361.952h-1.711c-199.901.028-361.975-162-362.004-361.901V828.971c.001-28.427 23.045-51.471 51.471-51.471z"
      />
      <circle fill="#5059C9" cx="1943.75" cy="440.583" r="233.25" />
      <circle fill="#7B83EB" cx="1218.083" cy="336.917" r="336.917" />
      <path
        fill="#7B83EB"
        d="M1667.323 777.5H717.01c-53.743 1.33-96.257 45.931-95.01 99.676v598.105c-7.505 322.519 247.657 590.16 570.167 598.053 322.51-7.893 577.671-275.534 570.167-598.053V877.176c1.245-53.745-41.268-98.346-95.011-99.676z"
      />
      <path
        opacity=".2"
        d="M1192.167 777.5v786.312c-.395 52.223-42.632 94.46-94.855 94.855h-447.84c-18.144-59.476-27.402-121.307-27.472-183.49V877.02c-1.246-53.659 41.198-98.19 94.855-99.52h475.312zM1192.167 561.355v111.442c-17.496-1.161-34.848-3.937-51.833-8.293-104.963-24.857-191.679-98.469-233.25-198.003h190.228c52.304.198 94.656 42.55 94.855 94.854z"
      />
      <path
        fill="url(#fm-teams-tile)"
        d="M95.01 466.5h950.312c52.473 0 95.01 42.538 95.01 95.01v950.312c0 52.473-42.538 95.01-95.01 95.01H95.01c-52.473 0-95.01-42.538-95.01-95.01V561.51c0-52.472 42.538-95.01 95.01-95.01z"
      />
      <path fill="#FFF" d="M820.211 828.193H630.241v517.297H509.211V828.193H320.123V727.844h500.088v100.349z" />
    </svg>
  );
}

export function NotionMark(props) {
  return (
    <svg {...svg} viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.7" y="2.7" width="18.6" height="18.6" rx="4.2" fill="#fff" strokeWidth="1.7" />
      <path d="M8.5 16.7V7.5l7 9V7.3" strokeWidth="1.9" />
    </svg>
  );
}

export function GitHubMark(props) {
  return (
    <svg {...svg} viewBox="0 0 24 24" fill="#0d0d0d" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function DriveMark(props) {
  return (
    <svg {...svg} viewBox="0 0 87.3 78" {...props}>
      <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
      <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47" />
      <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335" />
      <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d" />
      <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc" />
      <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00" />
    </svg>
  );
}

export function FigmaMark(props) {
  return (
    <svg {...svg} viewBox="0 0 38 57" {...props}>
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0acf83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff" />
    </svg>
  );
}

export function SlackMark(props) {
  return (
    <svg {...svg} viewBox="0 0 122.8 122.8" {...props}>
      <path
        d="M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z"
        fill="#E01E5A"
      />
      <path
        d="M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z"
        fill="#36C5F0"
      />
      <path
        d="M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z"
        fill="#2EB67D"
      />
      <path
        d="M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z"
        fill="#ECB22E"
      />
    </svg>
  );
}
