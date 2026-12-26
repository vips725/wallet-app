// Glass coin-stack illustration in Moneta's green identity.
export default function Art() {
  const spark = 'M0-22C3-7 7-3 22 0 7 3 3 7 0 22-3 7-7 3-22 0-7-3-3-7 0-22Z';
  return (
    <svg className="art" viewBox="0 0 360 260" aria-hidden="true">
      <defs>
        <linearGradient id="coinTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecfccb" /><stop offset="55%" stopColor="#b9ff66" /><stop offset="100%" stopColor="#34d399" />
        </linearGradient>
        <linearGradient id="coinSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,.35)" /><stop offset="100%" stopColor="rgba(6,60,40,.55)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="rgba(185,255,102,.45)" strokeWidth="1.5" transform="rotate(-18 180 140)">
        <ellipse cx="180" cy="140" rx="168" ry="58" /><ellipse cx="180" cy="158" rx="150" ry="48" strokeOpacity=".5" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 24})`}>
          <path d="M112 190v18c0 14 30 25 68 25s68-11 68-25v-18" fill="url(#coinSide)" stroke="rgba(255,255,255,.35)" />
          <ellipse cx="180" cy="190" rx="68" ry="25" fill={i % 2 ? 'rgba(236,253,245,.85)' : 'url(#coinTop)'} stroke="rgba(255,255,255,.5)" />
        </g>
      ))}
      <text x="180" y="103" textAnchor="middle" fontSize="34" fontWeight="800" fill="#052e16">₹</text>
      <path d={spark} transform="translate(60 196)" fill="#b9ff66" />
      <path d={spark} transform="translate(300 52) scale(.8)" fill="#ecfccb" />
      <circle cx="62" cy="66" r="15" fill="rgba(185,255,102,.5)" />
      <circle cx="304" cy="182" r="11" fill="rgba(52,211,153,.6)" />
    </svg>
  );
}
