// Original line illustration: coins, orbit and sparkles.
export default function Art() {
  const spark = 'M0-22C3-7 7-3 22 0 7 3 3 7 0 22-3 7-7 3-22 0-7-3-3-7 0-22Z';
  return (
    <svg className="art" viewBox="0 0 360 260" aria-hidden="true" stroke="#191a23" strokeWidth="2">
      <g fill="none" transform="rotate(-18 180 140)"><ellipse cx="180" cy="140" rx="168" ry="58" /><ellipse cx="180" cy="158" rx="150" ry="48" /></g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 24})`}>
          <path d="M112 190v18c0 14 30 25 68 25s68-11 68-25v-18" fill="#191a23" />
          <ellipse cx="180" cy="190" rx="68" ry="25" fill={i % 2 ? '#fff' : '#b9ff66'} />
        </g>
      ))}
      <text x="180" y="103" textAnchor="middle" fontSize="34" fontWeight="700" fill="#191a23" stroke="none">₹</text>
      <path d={spark} transform="translate(60 196)" fill="#191a23" />
      <path d={spark} transform="translate(300 52) scale(.8)" fill="#b9ff66" />
      <circle cx="62" cy="66" r="15" fill="#b9ff66" />
      <circle cx="304" cy="182" r="11" fill="#191a23" />
    </svg>
  );
}
