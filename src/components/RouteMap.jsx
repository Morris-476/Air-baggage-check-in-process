import { useState, useEffect, useRef } from 'react'
import { STEPS } from '../data/steps'
import { STEP_ICONS } from '../data/stepIcons'
import './RouteMap.css'

const VW = 600
const VH = 2340

// Irregular node positions — no strict left/right alternation
export const NODE_POSITIONS = [
  { x: 152, y: 105  },
  { x: 492, y: 295  },
  { x: 105, y: 490  },
  { x: 452, y: 702  },
  { x: 168, y: 872  },
  { x: 480, y: 1068 },
  { x: 108, y: 1268 },
  { x: 462, y: 1458 },
  { x: 152, y: 1640 },
  { x: 494, y: 1828 },
  { x: 120, y: 2015 },
  { x: 468, y: 2212 },
]

// Variable bezier control-point x per segment — alternating lean for S-curve feel
const CP_X = [335, 268, 322, 278, 340, 265, 318, 285, 338, 260, 315]

const ZONES = [
  { name: '報到大廳區', sub: 'CHECK-IN HALL',  y1: 55,   y2: 552,  bg: 'rgba(245,166,35,0.05)',   lc: 'rgba(245,166,35,0.45)'   },
  { name: '行李安檢區', sub: 'SECURITY ZONE',   y1: 570,  y2: 942,  bg: 'rgba(0,212,255,0.04)',    lc: 'rgba(0,212,255,0.45)'    },
  { name: '智慧分揀區', sub: 'SORTING HUB',     y1: 960,  y2: 1322, bg: 'rgba(180,100,255,0.04)', lc: 'rgba(180,100,255,0.45)'  },
  { name: '組裝備載區', sub: 'BUILD-UP AREA',   y1: 1340, y2: 1702, bg: 'rgba(46,204,113,0.04)',  lc: 'rgba(46,204,113,0.45)'   },
  { name: '機坪貨艙區', sub: 'APRON & HOLD',    y1: 1720, y2: 2310, bg: 'rgba(255,120,50,0.04)',  lc: 'rgba(255,120,50,0.45)'   },
]

// Zone-accent colors for visited step labels
const STEP_LABEL_COLORS = [
  null,
  '#F5A623', '#F5A623', '#F5A623',
  '#00D4FF', '#00D4FF',
  '#C084FF', '#C084FF',
  '#2ECC71', '#2ECC71',
  '#FF8040', '#FF8040', '#FF8040',
]

// Technical annotation per step
const STEP_TAGS = [
  null,
  'SCALE · CHECK-IN',
  'IATA BARCODE TAG',
  'AUTO CONVEYOR',
  'ATR · LASER SCAN',
  'EDS · CT SCANNER',
  'ETD · MANUAL CHK',
  'BHS TILT SORTER',
  'MAKE-UP AREA',
  'ULD · LD-3 PKG',
  'TOW TRACTOR RUN',
  'BELT LOADER',
  'LOAD SHEET · CG',
]

const SEGMENTS = NODE_POSITIONS.slice(0, -1).map((s, i) => {
  const e = NODE_POSITIONS[i + 1]
  const cy = (s.y + e.y) / 2
  return `M ${s.x} ${s.y} Q ${CP_X[i]} ${cy} ${e.x} ${e.y}`
})

const FULL_PATH = NODE_POSITIONS.reduce((acc, p, i) => {
  if (i === 0) return `M ${p.x} ${p.y}`
  const prev = NODE_POSITIONS[i - 1]
  const cy = (prev.y + p.y) / 2
  return `${acc} Q ${CP_X[i - 1]} ${cy} ${p.x} ${p.y}`
}, '')

function dimHex(hex, alpha) {
  if (!hex) return `rgba(232,237,242,${alpha})`
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function useSmoothPos(targetX, targetY, duration = 1100) {
  const [pos, setPos] = useState({ x: targetX, y: targetY })
  const raf = useRef(null)
  const from = useRef({ x: targetX, y: targetY })
  const to = useRef({ x: targetX, y: targetY })
  const t0 = useRef(null)

  useEffect(() => {
    from.current = { ...pos }
    to.current = { x: targetX, y: targetY }
    t0.current = null
    if (raf.current) cancelAnimationFrame(raf.current)
    const tick = (ts) => {
      if (!t0.current) t0.current = ts
      const p = Math.min((ts - t0.current) / duration, 1)
      const e = easeInOutCubic(p)
      setPos({
        x: from.current.x + (to.current.x - from.current.x) * e,
        y: from.current.y + (to.current.y - from.current.y) * e,
      })
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [targetX, targetY])

  return pos
}

function useBounce() {
  const [dy, setDy] = useState(0)
  const raf = useRef(null)
  useEffect(() => {
    const tick = (ts) => {
      setDy(Math.sin(ts / 420) * 7)
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [])
  return dy
}

export default function RouteMap({ currentStep, GAME_STEP }) {
  const svgRef = useRef(null)
  const idx = Math.max(currentStep - 1, 0)
  const target = NODE_POSITIONS[idx]
  const pos = useSmoothPos(target.x, target.y)
  const dy = useBounce()

  const prevStepRef = useRef(0)

  useEffect(() => {
    const prev = prevStepRef.current
    prevStepRef.current = currentStep
    if (currentStep === 0 || !svgRef.current) return
    if (prev === 0) return
    setTimeout(() => {
      const svg = svgRef.current
      if (!svg) return
      const rect = svg.getBoundingClientRect()
      const scale = rect.height / VH
      const nodeY = NODE_POSITIONS[currentStep - 1].y
      const nodeDocY = window.scrollY + rect.top + nodeY * scale
      window.scrollTo({ top: Math.max(0, nodeDocY - window.innerHeight * 0.38), behavior: 'smooth' })
    }, 150)
  }, [currentStep])

  return (
    <div className="route-map">
      <svg ref={svgRef} viewBox={`0 0 ${VW} ${VH}`} width="100%" className="route-svg" aria-hidden="true">

        <defs>
          <pattern id="dotGrid" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="11" cy="11" r="0.85" fill="rgba(232,237,242,0.055)" />
          </pattern>
          <pattern id="crossHatch" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="40" y2="40" stroke="rgba(232,237,242,0.018)" strokeWidth="0.6" />
            <line x1="40" y1="0" x2="0" y2="40" stroke="rgba(232,237,242,0.018)" strokeWidth="0.6" />
          </pattern>
        </defs>

        {/* Background texture */}
        <rect x="0" y="0" width={VW} height={VH} fill="url(#dotGrid)" />
        <rect x="0" y="0" width={VW} height={VH} fill="url(#crossHatch)" />

        {/* Map frame */}
        <rect x="12" y="12" width={VW - 24} height={VH - 24} rx="6"
          fill="none" stroke="rgba(245,166,35,0.1)" strokeWidth="1.5" strokeDasharray="6 5" />

        {/* Corner brackets */}
        {[[18,18],[VW-18,18],[18,VH-18],[VW-18,VH-18]].map(([cx,cy], i) => (
          <g key={i}>
            <line x1={cx-(cx<VW/2?0:14)} y1={cy} x2={cx+(cx<VW/2?14:0)} y2={cy}
              stroke="rgba(245,166,35,0.35)" strokeWidth="2"/>
            <line x1={cx} y1={cy-(cy<VH/2?0:14)} x2={cx} y2={cy+(cy<VH/2?14:0)}
              stroke="rgba(245,166,35,0.35)" strokeWidth="2"/>
          </g>
        ))}

        {/* Zone backgrounds & margin labels */}
        {ZONES.map((zone, i) => (
          <g key={i}>
            <rect x="18" y={zone.y1} width={VW-36} height={zone.y2-zone.y1} rx="3" fill={zone.bg} />
            {i > 0 && (
              <line x1="22" y1={zone.y1} x2={VW-22} y2={zone.y1}
                stroke={zone.lc.replace('0.45','0.14')} strokeWidth="1" strokeDasharray="4 4" />
            )}
            <text transform={`translate(24,${(zone.y1+zone.y2)/2}) rotate(-90)`}
              textAnchor="middle" fill={zone.lc} fontSize="8"
              fontFamily="Share Tech Mono,monospace" letterSpacing="2.5">
              {zone.sub}
            </text>
            <text transform={`translate(${VW-24},${(zone.y1+zone.y2)/2}) rotate(90)`}
              textAnchor="middle" fill={zone.lc} fontSize="9.5"
              fontFamily="Noto Sans TC,sans-serif" fontWeight="500">
              {zone.name}
            </text>
          </g>
        ))}

        {/* Compass rose */}
        <g transform="translate(555,64)" opacity="0.65">
          <circle r="24" fill="none" stroke="rgba(245,166,35,0.12)" strokeWidth="0.8" />
          <circle r="15" fill="none" stroke="rgba(245,166,35,0.1)" strokeWidth="0.8" />
          <polygon points="0,-26 -5,-11 0,-17 5,-11" fill="#F5A623" />
          <polygon points="0,26 -5,11 0,17 5,11" fill="rgba(232,237,242,0.22)" />
          <polygon points="26,0 11,-5 17,0 11,5" fill="rgba(232,237,242,0.22)" />
          <polygon points="-26,0 -11,-5 -17,0 -11,5" fill="rgba(232,237,242,0.22)" />
          <circle r="4" fill="#0D1B2A" stroke="#F5A623" strokeWidth="1.2" />
          <text x="0" y="-30" textAnchor="middle" fill="#F5A623" fontSize="8"
            fontFamily="Share Tech Mono,monospace">N</text>
        </g>

        {/* ── Road layers (thicker for map feel) ── */}
        {/* Deep shadow */}
        <path d={FULL_PATH} fill="none" stroke="rgba(0,0,0,0.42)"
          strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
        {/* Road base */}
        <path d={FULL_PATH} fill="none" stroke="#152D40"
          strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        {/* Edge highlight (very slightly lighter than base) */}
        <path d={FULL_PATH} fill="none" stroke="rgba(255,255,255,0.03)"
          strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        {/* Visited amber overlay */}
        {SEGMENTS.map((seg, i) =>
          currentStep >= i + 2 ? (
            <path key={i} d={seg} fill="none" stroke="#B8700F"
              strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" opacity="0.88" />
          ) : null
        )}
        {/* Road center dashes */}
        <path d={FULL_PATH} fill="none" stroke="rgba(245,166,35,0.3)"
          strokeWidth="1.8" strokeDasharray="12 15" strokeLinecap="round" />

        {/* ── Step nodes ── */}
        {NODE_POSITIONS.map((p, i) => {
          const stepNum = i + 1
          const visited = currentStep >= stepNum
          const current = currentStep === stepNum
          // label side based on which half of map the node is on
          const isRight = p.x > VW / 2
          const labelX = isRight ? p.x - 60 : p.x + 60
          const anchor = isRight ? 'end' : 'start'
          const isGame = stepNum === GAME_STEP
          const labelColor = visited ? (STEP_LABEL_COLORS[stepNum] || '#E8EDF2') : 'rgba(232,237,242,0.2)'

          return (
            <g key={i}>
              {/* Illustration group */}
              <g transform={`translate(${p.x},${p.y-18})`}>
                {current && (
                  <circle r="50" fill="rgba(245,166,35,0.07)" className="node-pulse" />
                )}
                {/* Station platform */}
                <rect x="-40" y="24" width="80" height="13" rx="6.5"
                  fill={visited ? 'rgba(245,166,35,0.13)' : 'rgba(232,237,242,0.04)'}
                  stroke={visited ? 'rgba(245,166,35,0.22)' : 'rgba(232,237,242,0.06)'}
                  strokeWidth="1" />
                {/* Illustration */}
                <g transform="scale(0.82)" opacity={visited ? 1 : 0.22}>
                  {STEP_ICONS[stepNum]}
                </g>
                {/* Step number badge */}
                <circle cx="0" cy="-64" r="13"
                  fill={visited ? '#F5A623' : '#0F2236'}
                  stroke={visited ? '#C87820' : 'rgba(232,237,242,0.15)'}
                  strokeWidth="1.5" />
                <text x="0" y="-59.5" textAnchor="middle"
                  fill={visited ? '#0D1B2A' : 'rgba(232,237,242,0.3)'}
                  fontSize="9.5" fontWeight="bold" fontFamily="Share Tech Mono,monospace">
                  {String(stepNum).padStart(2, '0')}
                </text>
              </g>

              {/* ── Step name label ── */}
              <text x={labelX} y={p.y - 14}
                textAnchor={anchor} dominantBaseline="middle"
                fill={labelColor}
                fontSize="14.5" fontWeight={visited ? '700' : '400'}
                fontFamily="Noto Sans TC,sans-serif">
                {STEPS[i].shortName}
              </text>

              {/* Technical tag annotation */}
              <text x={labelX} y={p.y + 8}
                textAnchor={anchor} dominantBaseline="middle"
                fill={visited ? dimHex(STEP_LABEL_COLORS[stepNum], 0.55) : 'rgba(232,237,242,0.1)'}
                fontSize="8.5" fontFamily="Share Tech Mono,monospace" letterSpacing="0.8">
                {STEP_TAGS[stepNum]}
              </text>

              {/* GAME step extra badge */}
              {isGame && (
                <text x={labelX} y={p.y + 24} textAnchor={anchor}
                  dominantBaseline="middle" fill="rgba(0,212,255,0.7)"
                  fontSize="9" fontFamily="Share Tech Mono,monospace" letterSpacing="1.5">
                  ◆ INTERACTIVE
                </text>
              )}
            </g>
          )
        })}

        {/* ── Animated suitcase ── */}
        <g transform={`translate(${pos.x},${pos.y-78+dy})`}>
          <g transform="scale(0.78)">
            <path d="M -10 -16 L -10 -23 Q -10 -29 0 -29 Q 10 -29 10 -23 L 10 -16"
              fill="none" stroke="#C87820" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="-22" y="-16" width="44" height="38" rx="6" fill="#F5A623" />
            <rect x="-22" y="-16" width="44" height="38" rx="6"
              fill="none" stroke="#C87820" strokeWidth="1.5" />
            <rect x="-22" y="-3" width="44" height="5" fill="#E8963A" opacity="0.6" />
            <rect x="-5" y="-5" width="10" height="8" rx="2" fill="#C87820" />
            <rect x="-3" y="-3" width="6" height="4" rx="1" fill="#A06010" />
            <circle cx="-13" cy="23" r="5.5" fill="#1A3550" />
            <circle cx="13"  cy="23" r="5.5" fill="#1A3550" />
            <circle cx="-13" cy="23" r="2.5" fill="#2A4A6A" />
            <circle cx="13"  cy="23" r="2.5" fill="#2A4A6A" />
          </g>
        </g>

      </svg>
    </div>
  )
}
