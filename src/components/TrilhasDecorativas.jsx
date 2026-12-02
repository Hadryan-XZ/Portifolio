// Desenho de trilhas de circuito atrás da apresentação.
// É só decoração: aria-hidden esconde o desenho dos leitores de tela.
// Cada trilha é um caminho SVG (M = mover, H = linha horizontal,
// V = linha vertical, L = linha diagonal) que termina em um "via" (círculo).
const TRILHAS = [
  { d: 'M 900 210 H 760 L 700 270 H 430 L 370 330 H 90', fim: [90, 330], atraso: '0.1s' },
  { d: 'M 900 250 H 830 L 780 300 V 410 L 720 470 H 300', fim: [300, 470], atraso: '0.4s' },
  { d: 'M 900 290 H 860 L 820 330 V 380', fim: [820, 380], atraso: '0.7s' },
  { d: 'M 1010 200 V 70 L 1050 30 H 1200', fim: [1200, 30], atraso: '0.3s' },
  { d: 'M 1010 400 V 510 L 970 550 H 640', fim: [640, 550], atraso: '0.6s' },
  { d: 'M 1090 300 H 1150 L 1190 340 V 470', fim: [1190, 470], atraso: '0.9s' },
];

export default function TrilhasDecorativas() {
  return (
    <svg
      className="apresentacao__trilhas"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {TRILHAS.map((trilha) => (
        <g key={trilha.d} style={{ '--atraso': trilha.atraso }}>
          <path className="trilha" d={trilha.d} pathLength="1" />
          <circle className="via" cx={trilha.fim[0]} cy={trilha.fim[1]} r="8" />
        </g>
      ))}
    </svg>
  );
}
