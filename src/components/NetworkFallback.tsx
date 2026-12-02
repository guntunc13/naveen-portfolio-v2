/** Lightweight static network drawing used on phones and with reduced motion. */
export function NetworkFallback() {
  const layers = [4, 6, 7, 6, 3]
  const pts = layers.map((n, l) =>
    Array.from({ length: n }, (_, i) => ({ x: 80 + l * 210, y: 300 + (i - (n - 1) / 2) * 70 })),
  )
  const lines: [number, number, number, number][] = []
  pts.forEach((layer, l) => {
    if (l === pts.length - 1) return
    layer.forEach((a, i) => pts[l + 1].forEach((b, j) => (i + j) % 2 === 0 && lines.push([a.x, a.y, b.x, b.y])))
  })
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-40">
      <defs>
        <linearGradient id="nf" x1="0" x2="1">
          <stop offset="0" stopColor="#3b6cff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#nf)" strokeOpacity="0.35" strokeWidth="1" />
      ))}
      {pts.flat().map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#3fe0f0" fillOpacity="0.8" />
      ))}
    </svg>
  )
}
