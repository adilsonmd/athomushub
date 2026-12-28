// Ilustração do porto. A luz vem da direita, na mesma direção do sol.
const W = 132
const H = 56
const FLOOR = 640

const colors = {
  white: ['#f4f8ff', '#bfd0ec'],
  blue: ['#8fcdf5', '#5fa6d6'],
  coral: ['#ff6b4a', '#d94a2b'],
  dark: ['#0b1f4d', '#061433'],
}

function Container({ x, y, color }) {
  const [face, rib] = colors[color]
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={W} height={H} fill={face} />
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={9 + i * 10.6} y="8" width="4.5" height={H - 16} fill={rib} />
      ))}
      <rect y={H - 5} width={W} height="5" fill={rib} />
      <rect x={W - 4} width="4" height={H} fill="#fff" opacity=".35" />
    </g>
  )
}

// Cada pilha é listada de baixo para cima.
const stacks = [
  { x: 0, colors: ['coral', 'blue'] },
  { x: 138, colors: ['white', 'dark', 'coral'] },
  { x: 276, colors: ['blue', 'coral'] },
  { x: 520, colors: ['dark'] },
  { x: 742, colors: ['white', 'blue', 'dark'] },
  { x: 880, colors: ['coral', 'white'] },
]

function Crane({ children }) {
  return (
    <g>
      <path d="M600 62 96 190M600 62 850 190" stroke="currentColor" strokeWidth="5" />
      <path d="M548 190 600 56l52 134" fill="none" stroke="currentColor" strokeWidth="13" />
      <path d="M494 640V200M690 640V200" stroke="currentColor" strokeWidth="22" />
      <path d="M494 420h196M494 420 690 212" stroke="currentColor" strokeWidth="11" />
      <rect x="76" y="186" width="800" height="24" fill="currentColor" />
      <rect x="712" y="146" width="104" height="42" fill="currentColor" />
      {children}
    </g>
  )
}

export default function Harbor() {
  return (
    <svg className="harbor" viewBox="0 0 1012 640" aria-hidden="true">
      <circle cx="730" cy="270" r="205" fill="#4a7df0" />
      <g color="#0f3a9f" transform="translate(470 224) scale(.65)">
        <Crane />
      </g>
      <g color="#0b1f4d">
        <Crane>
          <path d="M504 640V212M700 640V212" stroke="#2a4c9a" strokeWidth="4" />
          <rect x="76" y="186" width="800" height="5" fill="#2a4c9a" />
          <rect x="184" y="210" width="84" height="16" fill="currentColor" />
          <path d="M272 210h46v34l-14 14h-32z" fill="currentColor" />
          <path d="M280 220h30v20l-8 8h-22z" fill="#8fcdf5" />
          <path d="M196 226v96M256 226v96" stroke="currentColor" strokeWidth="4" />
          <rect x="164" y="318" width="124" height="12" fill="currentColor" />
        </Crane>
      </g>
      <Container x={160} y={330} color="white" />
      {stacks.flatMap(({ x, colors: pile }) =>
        pile.map((color, i) => (
          <Container key={`${x}-${i}`} x={x} y={FLOOR - H * (i + 1)} color={color} />
        )),
      )}
    </svg>
  )
}
