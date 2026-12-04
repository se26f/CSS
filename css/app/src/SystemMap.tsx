import { useEffect, useRef } from 'react'

const leftNodes = [
  { y: 96, label: 'CCTV', sub: 'PUBLIC AREAS' },
  { y: 242, label: 'LPR', sub: 'VEHICLE ACCESS' },
  { y: 388, label: 'QR PATROL', sub: 'CHECKPOINTS' },
]

const rightNodes = [
  { y: 96, label: 'NVR', sub: 'FOOTAGE STORAGE' },
  { y: 242, label: 'MANAGEMENT', sub: 'VERIFY & ARCHIVE' },
  { y: 388, label: 'RESIDENTS', sub: 'REPORT & FEEDBACK' },
]

export default function SystemMap() {
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ticking = false
    const update = () => {
      const offset = Math.min(26, Math.max(0, window.scrollY * 0.04))
      frame.style.transform = `translate3d(0, ${offset}px, 0)`
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="system-map" aria-label="Logical CSS component and actor map">
      <div className="system-map__topline">
        <span>LOGICAL SYSTEM VIEW</span>
        <span>NOT TO SCALE</span>
      </div>
      <div className="system-map__inner" ref={frameRef}>
        <svg viewBox="0 0 640 540" role="img" aria-labelledby="system-map-title system-map-desc">
          <title id="system-map-title">Community Surveillance System logical map</title>
          <desc id="system-map-desc">CCTV, licence plate recognition and QR patrol checkpoints connect through CSS to NVR storage, management and residents.</desc>
          <defs>
            <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" className="map-grid-line" fill="none" />
            </pattern>
          </defs>
          <rect width="640" height="540" fill="url(#map-grid)" />
          <g className="map-connectors" fill="none">
            <path d="M190 125 C245 125 235 246 292 262" />
            <path d="M190 271 L292 271" />
            <path d="M190 417 C245 417 235 296 292 280" />
            <path d="M408 262 C455 246 445 125 450 125" />
            <path d="M408 271 L450 271" />
            <path d="M408 280 C455 296 445 417 450 417" />
          </g>
          <g className="map-junctions">
            <circle cx="241" cy="192" r="4" />
            <circle cx="241" cy="271" r="4" />
            <circle cx="241" cy="350" r="4" />
            <circle cx="432" cy="192" r="4" />
            <circle cx="432" cy="271" r="4" />
            <circle cx="432" cy="350" r="4" />
          </g>
          {leftNodes.map((node, index) => (
            <g className="map-node" key={node.label} transform={`translate(50 ${node.y})`}>
              <rect width="140" height="58" rx="4" />
              <text className="map-node__index" x="12" y="17">0{index + 1} / INPUT</text>
              <text className="map-node__label" x="12" y="41">{node.label}</text>
              <text className="map-node__sub" x="128" y="41" textAnchor="end">{node.sub}</text>
            </g>
          ))}
          {rightNodes.map((node, index) => (
            <g className="map-node" key={node.label} transform={`translate(450 ${node.y})`}>
              <rect width="140" height="58" rx="4" />
              <text className="map-node__index" x="12" y="17">0{index + 4} / OUTPUT</text>
              <text className="map-node__label" x="12" y="41">{node.label}</text>
            </g>
          ))}
          <g className="map-core" transform="translate(292 218)">
            <rect width="116" height="106" rx="58" />
            <text className="map-core__overline" x="58" y="34" textAnchor="middle">INTEGRATED</text>
            <text className="map-core__label" x="58" y="70" textAnchor="middle">CSS</text>
            <text className="map-core__sub" x="58" y="89" textAnchor="middle">CONTROLLED ACCESS</text>
          </g>
          <g className="map-caption">
            <text x="50" y="500">CAPTURE</text>
            <text x="292" y="500">COORDINATE</text>
            <text x="450" y="500">RESPOND</text>
            <path d="M125 495 L265 495 M385 495 L425 495" />
          </g>
        </svg>
      </div>
      <div className="system-map__footer">
        <span className="status-dot" aria-hidden="true" />
        <span>ROLE-BASED · AUDITED · POLICY-LED</span>
      </div>
    </div>
  )
}
