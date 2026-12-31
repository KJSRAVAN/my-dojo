interface BrushBridgeProps {
  tone: 'gold' | 'ink' | 'crimson' | 'violet'
  align?: 'left' | 'center' | 'right'
  flip?: boolean
}

const COLORS: Record<BrushBridgeProps['tone'], string> = {
  gold: '#d4a017',
  ink: '#141316',
  crimson: '#b32034',
  violet: '#8f8a94',
}

export function BrushBridge({
  tone,
  align = 'center',
  flip = false,
}: BrushBridgeProps) {
  const fill = COLORS[tone]
  return (
    <div
      className={`brush-bridge brush-bridge--${align} ${flip ? 'brush-bridge--flip' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 190" fill="none">
        <path
          className="brush-draw"
          d="M18 10 C32 98, 118 158, 224 164 C272 167, 308 154, 338 134"
          stroke={fill}
          strokeWidth="11"
          strokeLinecap="round"
          strokeOpacity="0.86"
        />
        <path
          className="brush-draw"
          d="M36 16 C52 88, 126 142, 222 149 C258 152, 286 144, 312 132"
          stroke={fill}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        <circle cx="332" cy="148" r="3" fill={fill} fillOpacity="0.65" />
        <circle cx="348" cy="126" r="2" fill={fill} fillOpacity="0.5" />
      </svg>
    </div>
  )
}
