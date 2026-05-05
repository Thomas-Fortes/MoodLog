import type { PlantSpecies, PlantStage, MoodLevel, WordEffect } from '../../types'

interface PlantSVGProps {
  species: PlantSpecies
  stage: PlantStage
  mood?: MoodLevel
  effect?: WordEffect
  isDormant?: boolean
  size?: number
}

const MOOD_TINT: Record<number, string> = {
  1: '#b0c8be',
  2: '#8abfaa',
  3: '#4CAF82',
  4: '#3ecf8e',
  5: '#2ed573',
}

export function PlantSVG({
  species,
  stage,
  mood = 3,
  effect = null,
  isDormant = false,
  size = 280,
}: PlantSVGProps) {
  const color = isDormant ? '#b0c0bc' : (MOOD_TINT[mood] ?? '#4CAF82')
  const darkColor = isDormant ? '#8aada8' : '#3a9669'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: isDormant ? 'saturate(0.3) brightness(0.85)' : undefined }}
    >
      {/* Pot */}
      <Pot />

      {/* Soil */}
      <Soil />

      {/* Plant body */}
      {species === 'monstera' && <Monstera stage={stage} color={color} darkColor={darkColor} />}
      {species === 'cactus' && <Cactus stage={stage} color={color} darkColor={darkColor} />}
      {species === 'lavande' && <Lavande stage={stage} color={color} />}
      {species === 'pothos' && <Pothos stage={stage} color={color} darkColor={darkColor} />}

      {/* Effects layer */}
      {!isDormant && effect === 'fatigue' && <DropEffect />}
      {!isDormant && effect === 'joie' && stage > 0 && <EphemeralFlower />}
      {!isDormant && effect === 'nature' && stage > 0 && <Butterfly />}
      {!isDormant && effect === 'tristesse' && <Droop />}
      {!isDormant && effect === 'social' && <Hearts />}

      {/* Dormancy mist */}
      {isDormant && <DormancyMist />}

      {/* Ancient aura */}
      {stage === 5 && !isDormant && <AncientAura />}
    </svg>
  )
}

/* ── Pot & Soil ─────────────────────────────── */

function Pot() {
  return (
    <>
      {/* pot body */}
      <path
        d="M68 185 L72 210 L128 210 L132 185 Z"
        fill="#D4A574"
        stroke="#C4906A"
        strokeWidth="1"
      />
      {/* pot rim */}
      <rect x="62" y="180" width="76" height="10" rx="5" fill="#E0B585" />
      {/* pot highlight */}
      <rect x="70" y="184" width="8" height="20" rx="3" fill="#E8C49A" opacity="0.5" />
    </>
  )
}

function Soil() {
  return (
    <ellipse cx="100" cy="183" rx="34" ry="7" fill="#8B5E3C" opacity="0.7" />
  )
}

/* ── Monstera ───────────────────────────────── */

function Monstera({ stage, color, darkColor }: { stage: PlantStage; color: string; darkColor: string }) {
  if (stage === 0) return <Seed />

  return (
    <g>
      {/* stem */}
      <rect x="98" y={stage >= 3 ? 80 : stage >= 2 ? 110 : 140} width="4" height={180 - (stage >= 3 ? 80 : stage >= 2 ? 110 : 140)} rx="2" fill={darkColor} />

      {/* stage 1: 2 small round leaves */}
      {stage >= 1 && (
        <>
          <ellipse cx="88" cy="148" rx="10" ry="7" transform="rotate(-20 88 148)" fill={color} />
          <ellipse cx="112" cy="145" rx="10" ry="7" transform="rotate(20 112 145)" fill={color} />
        </>
      )}

      {/* stage 2: taller + split leaves */}
      {stage >= 2 && (
        <>
          <MonsteraLeaf cx={82} cy={128} flip={false} color={color} size={14} splits={1} />
          <MonsteraLeaf cx={118} cy={124} flip={true} color={color} size={14} splits={1} />
        </>
      )}

      {/* stage 3: mature */}
      {stage >= 3 && (
        <>
          <MonsteraLeaf cx={74} cy={105} flip={false} color={color} size={20} splits={2} />
          <MonsteraLeaf cx={126} cy={100} flip={true} color={color} size={20} splits={2} />
          <MonsteraLeaf cx={88} cy={92} flip={false} color={color} size={16} splits={1} />
        </>
      )}

      {/* stage 4: lush */}
      {stage >= 4 && (
        <>
          <MonsteraLeaf cx={62} cy={88} flip={false} color={color} size={26} splits={3} />
          <MonsteraLeaf cx={138} cy={84} flip={true} color={color} size={26} splits={3} />
          <MonsteraLeaf cx={100} cy={72} flip={false} color={color} size={22} splits={2} />
        </>
      )}

      {/* stage 5: majestic */}
      {stage >= 5 && (
        <>
          <MonsteraLeaf cx={50} cy={72} flip={false} color={color} size={32} splits={4} />
          <MonsteraLeaf cx={150} cy={68} flip={true} color={color} size={32} splits={4} />
          <MonsteraLeaf cx={100} cy={55} flip={false} color={color} size={28} splits={3} />
          <MonsteraLeaf cx={78} cy={62} flip={false} color={color} size={18} splits={2} />
        </>
      )}
    </g>
  )
}

function MonsteraLeaf({
  cx, cy, flip, color, size, splits,
}: {
  cx: number; cy: number; flip: boolean; color: string; size: number; splits: number
}) {
  const sx = flip ? -1 : 1
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${sx}, 1)`}>
      {/* main leaf shape */}
      <ellipse rx={size} ry={size * 0.65} transform="rotate(-15)" fill={color} />
      {/* midrib */}
      <line x1="0" y1={-size * 0.6} x2="0" y2={size * 0.55} stroke="white" strokeWidth="1" opacity="0.4" />
      {/* splits / holes */}
      {splits >= 1 && (
        <ellipse cx={size * 0.35} cy={size * 0.1} rx={size * 0.18} ry={size * 0.28} transform="rotate(-15)" fill="rgba(251,248,244,0.6)" />
      )}
      {splits >= 2 && (
        <ellipse cx={size * 0.6} cy={-size * 0.15} rx={size * 0.14} ry={size * 0.22} transform="rotate(-15)" fill="rgba(251,248,244,0.6)" />
      )}
      {splits >= 3 && (
        <ellipse cx={-size * 0.3} cy={size * 0.2} rx={size * 0.12} ry={size * 0.2} transform="rotate(-15)" fill="rgba(251,248,244,0.5)" />
      )}
      {splits >= 4 && (
        <ellipse cx={size * 0.5} cy={size * 0.3} rx={size * 0.1} ry={size * 0.18} transform="rotate(-15)" fill="rgba(251,248,244,0.5)" />
      )}
    </g>
  )
}

/* ── Cactus ─────────────────────────────────── */

function Cactus({ stage, color, darkColor }: { stage: PlantStage; color: string; darkColor: string }) {
  if (stage === 0) return <Seed />

  const bodyH = [0, 30, 50, 70, 90, 110][stage]
  const bodyW = [0, 14, 18, 22, 26, 30][stage]

  return (
    <g>
      {/* main column */}
      <rect
        x={100 - bodyW / 2}
        y={183 - bodyH}
        width={bodyW}
        height={bodyH}
        rx={bodyW / 2}
        fill={color}
      />

      {/* spines */}
      {stage >= 1 && <CactusSpines cx={100} y1={183 - bodyH + 8} y2={183 - 8} spacing={10} />}

      {/* arms */}
      {stage >= 3 && (
        <>
          {/* left arm */}
          <rect x={100 - bodyW / 2 - 20} y={183 - bodyH * 0.6 - 20} width={20} height={30} rx={10} fill={color} />
          <rect x={100 - bodyW / 2 - 20} y={183 - bodyH * 0.6 - 20} width={14} height={30} rx={7} fill={darkColor} opacity={0.15} />
          {/* right arm */}
          <rect x={100 + bodyW / 2} y={183 - bodyH * 0.5 - 15} width={20} height={28} rx={10} fill={color} />
        </>
      )}

      {/* stage 4+ extra arms */}
      {stage >= 4 && (
        <>
          <rect x={100 - bodyW / 2 - 28} y={183 - bodyH * 0.7 - 10} width={16} height={24} rx={8} fill={color} />
          <rect x={100 + bodyW / 2 + 12} y={183 - bodyH * 0.6 - 5} width={16} height={22} rx={8} fill={color} />
        </>
      )}

      {/* flowers on milestone / stage 5 */}
      {stage >= 5 && (
        <>
          <CactusFlower cx={100} cy={183 - bodyH - 2} />
          <CactusFlower cx={100 - bodyW / 2 - 12} cy={183 - bodyH * 0.6 - 24} />
        </>
      )}

      {/* dark stripe down center */}
      <rect
        x={100 - 3}
        y={183 - bodyH}
        width={6}
        height={bodyH}
        rx={3}
        fill={darkColor}
        opacity={0.2}
      />
    </g>
  )
}

function CactusSpines({ cx, y1, y2, spacing }: { cx: number; y1: number; y2: number; spacing: number }) {
  const lines = []
  for (let y = y1; y < y2; y += spacing) {
    lines.push(
      <g key={y}>
        <line x1={cx - 12} y1={y} x2={cx - 16} y2={y - 4} stroke="white" strokeWidth="1" opacity="0.6" />
        <line x1={cx + 12} y1={y} x2={cx + 16} y2={y - 4} stroke="white" strokeWidth="1" opacity="0.6" />
      </g>,
    )
  }
  return <>{lines}</>
}

function CactusFlower({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx={0}
          cy={-6}
          rx={3}
          ry={6}
          transform={`rotate(${a})`}
          fill="#FF7B6B"
        />
      ))}
      <circle r="4" fill="#FBBF24" />
    </g>
  )
}

/* ── Lavande ─────────────────────────────────── */

function Lavande({ stage, color }: { stage: PlantStage; color: string }) {
  if (stage === 0) return <Seed />

  const stemCount = [0, 2, 4, 6, 9, 12][stage]
  const stemH = [0, 35, 50, 65, 80, 95][stage]

  const stems = Array.from({ length: stemCount }, (_, i) => {
    const spread = (stemCount - 1) * 8
    const x = 100 - spread / 2 + i * (spread / Math.max(stemCount - 1, 1))
    const angle = ((i - (stemCount - 1) / 2) / Math.max(stemCount - 1, 1)) * 20
    return { x, h: stemH, angle }
  })

  return (
    <g>
      {stems.map((s, i) => (
        <g key={i} transform={`translate(${s.x}, 183) rotate(${s.angle})`}>
          {/* stem */}
          <rect x={-1} y={-s.h} width={2} height={s.h} rx={1} fill="#6B8F4A" />
          {/* flower spike */}
          {stage >= 2 && (
            <g transform={`translate(0, ${-s.h})`}>
              {Array.from({ length: Math.min(stage + 1, 6) }, (_, j) => (
                <ellipse
                  key={j}
                  cx={0}
                  cy={-j * 4}
                  rx={3}
                  ry={2.5}
                  fill={color}
                  opacity={0.85}
                />
              ))}
            </g>
          )}
        </g>
      ))}
    </g>
  )
}

/* ── Pothos ──────────────────────────────────── */

function Pothos({ stage, color, darkColor }: { stage: PlantStage; color: string; darkColor: string }) {
  if (stage === 0) return <Seed />

  const vineCount = [0, 1, 2, 3, 5, 7][stage]
  const maxLen = [0, 40, 60, 80, 100, 120][stage]

  return (
    <g>
      {Array.from({ length: vineCount }, (_, i) => {
        const angle = -40 + i * (80 / Math.max(vineCount - 1, 1))
        const len = maxLen * (0.7 + Math.random() * 0.3)
        return (
          <PothosVine key={i} angle={angle} length={len} color={color} darkColor={darkColor} stage={stage} />
        )
      })}
    </g>
  )
}

function PothosVine({
  angle, length, color, darkColor, stage,
}: {
  angle: number; length: number; color: string; darkColor: string; stage: PlantStage
}) {
  const rad = (angle * Math.PI) / 180
  const endX = 100 + Math.sin(rad) * length
  const endY = 183 - Math.cos(rad) * length
  const cx = 100 + Math.sin(rad) * length * 0.5 + Math.cos(rad) * 20
  const cy = 183 - Math.cos(rad) * length * 0.5 + Math.sin(rad) * 10

  const leafCount = Math.floor(length / 20)

  return (
    <g>
      <path
        d={`M 100 183 Q ${cx} ${cy} ${endX} ${endY}`}
        stroke={darkColor}
        strokeWidth="2"
        fill="none"
      />
      {Array.from({ length: leafCount }, (_, i) => {
        const t = (i + 1) / (leafCount + 1)
        const lx = 100 + (endX - 100) * t + (cx - 100) * t * (1 - t) * 2
        const ly = 183 + (endY - 183) * t + (cy - 183) * t * (1 - t) * 2
        const leafAngle = angle + 90 + (i % 2 === 0 ? 30 : -30)
        const leafSize = 8 + (stage - 1) * 2
        return (
          <g key={i} transform={`translate(${lx}, ${ly}) rotate(${leafAngle})`}>
            <ellipse rx={leafSize} ry={leafSize * 0.7} fill={color} opacity="0.9" />
            <line x1="0" y1={-leafSize * 0.65} x2="0" y2={leafSize * 0.65} stroke="white" strokeWidth="0.8" opacity="0.4" />
          </g>
        )
      })}
    </g>
  )
}

/* ── Shared atoms ────────────────────────────── */

function Seed() {
  return (
    <g>
      <ellipse cx="100" cy="178" rx="8" ry="5" fill="#A0785A" />
      <ellipse cx="100" cy="176" rx="4" ry="3" fill="#C4906A" />
    </g>
  )
}

/* ── Effects ─────────────────────────────────── */

function DropEffect() {
  return (
    <g opacity="0.75">
      {[{ cx: 85, cy: 145 }, { cx: 108, cy: 130 }, { cx: 95, cy: 160 }].map((d, i) => (
        <g key={i}>
          <path d={`M${d.cx} ${d.cy - 8} Q${d.cx - 3} ${d.cy - 3} ${d.cx} ${d.cy} Q${d.cx + 3} ${d.cy - 3} ${d.cx} ${d.cy - 8}`} fill="#93C5FD" />
        </g>
      ))}
    </g>
  )
}

function EphemeralFlower() {
  return (
    <g transform="translate(80, 110)">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx={0} cy={-8} rx={3.5} ry={7} transform={`rotate(${a})`} fill="#FF7B6B" opacity="0.9" />
      ))}
      <circle r="4" fill="#FBBF24" />
    </g>
  )
}

function Butterfly() {
  return (
    <g transform="translate(125, 120) rotate(-10)">
      <ellipse cx={-8} cy={0} rx={10} ry={7} fill="#FF7B6B" opacity="0.8" transform="rotate(-20)" />
      <ellipse cx={8} cy={0} rx={10} ry={7} fill="#FF7B6B" opacity="0.8" transform="rotate(20)" />
      <ellipse cx={-5} cy={4} rx={6} ry={4} fill="#FBBF24" opacity="0.7" transform="rotate(-20)" />
      <ellipse cx={5} cy={4} rx={6} ry={4} fill="#FBBF24" opacity="0.7" transform="rotate(20)" />
      <rect x={-1} y={-8} width={2} height={16} rx={1} fill="#6B4F3A" />
    </g>
  )
}

function Droop() {
  return null
}

function Hearts() {
  return (
    <g>
      {[{ cx: 80, cy: 175 }, { cx: 120, cy: 172 }, { cx: 100, cy: 168 }].map((h, i) => (
        <g key={i} transform={`translate(${h.cx}, ${h.cy})`}>
          <path d="M0,-4 C0,-7 -5,-7 -5,-4 C-5,-1 0,3 0,3 C0,3 5,-1 5,-4 C5,-7 0,-7 0,-4Z" fill="#FF7B6B" opacity="0.7" />
        </g>
      ))}
    </g>
  )
}

function DormancyMist() {
  return (
    <g opacity="0.5">
      <ellipse cx="100" cy="140" rx="50" ry="60" fill="url(#mistGrad)" />
      <defs>
        <radialGradient id="mistGrad">
          <stop offset="0%" stopColor="#B0C8C0" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#E8F5EE" stopOpacity="0" />
        </radialGradient>
      </defs>
    </g>
  )
}

function AncientAura() {
  return (
    <g opacity="0.35">
      <circle cx="100" cy="120" r="80" fill="url(#auraGrad)" />
      <defs>
        <radialGradient id="auraGrad">
          <stop offset="0%" stopColor="#4CAF82" stopOpacity="0.3" />
          <stop offset="70%" stopColor="#FBBF24" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
    </g>
  )
}
