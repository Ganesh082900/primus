const layers = [
  { y: 155, fill: "var(--primary-light)", edge: "var(--primary-strong)", label: "Planning", index: "03" },
  { y: 104, fill: "var(--primary-soft)", edge: "var(--primary-light)", label: "Store floor", index: "02" },
  { y: 53, fill: "var(--accent)", edge: "var(--accent-strong)", label: "Storefront", index: "01" },
];

export default function OrderDiagram() {
  return (
    <svg viewBox="0 0 420 248" role="img" aria-label="One order connects three layers: storefront, store floor and planning." className="w-full">
      <defs>
        <pattern id="field-grid" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="var(--on-inverse)" opacity=".22" /></pattern>
      </defs>
      <rect width="420" height="248" fill="url(#field-grid)" />
      {layers.map(({ y, fill, edge, label, index }) => (
        <g key={label} transform={`translate(0 ${y})`}>
          <path d="m42 23 98-42 104 42v10l-98 44L42 33z" fill={edge} />
          <path d="m42 23 98-42 104 42-98 43z" fill={fill} />
          <path d="m64 23 76-32 81 32-75 32z" fill="none" stroke={edge} />
          <path d="M244 24h27l10-10h14" fill="none" stroke="var(--on-inverse-muted)" />
          <circle cx="295" cy="14" r="2" fill={fill} />
          <text x="304" y="9" fill={fill} fontSize="10" fontFamily="monospace">{index}</text>
          <text x="304" y="27" fill="var(--on-inverse)" fontSize="15">{label}</text>
        </g>
      ))}
      <path d="m125 70 18-8 16 6-18 8z m-5 7 21 8 26-12" fill="none" stroke="var(--surface-inverse)" strokeWidth="2" />
    </svg>
  );
}
