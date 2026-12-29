// The three plates share the same isometric projection. Layered edge highlights
// keep the silhouette crisp at small sizes, including on dark backgrounds.
const top = 'M-173 -13 L-25 -95 Q0 -109 25 -95 L173 -13 Q196 0 173 13 L25 95 Q0 109 -25 95 L-173 13 Q-196 0 -173 -13Z'
const front = 'M-184.5 0 Q-184.5 6.5 -173 13 L-25 95 Q0 109 25 95 L173 13 Q184.5 6.5 184.5 0'
const edge = front + ' V31 Q184.5 37.5 173 44 L25 126 Q0 140 -25 126 L-173 44 Q-184.5 37.5 -184.5 31Z'

function Plate({ y, glass = false }: { y: number, glass?: boolean }) {
  return <g transform={`translate(320 ${y})`}>
    <path d={top} transform="translate(0 42) scale(.96 1)" fill="#1247ed" opacity=".34" filter="url(#soft)" />
    <path d={edge} fill={glass ? 'url(#glassEdge)' : 'url(#blueEdge)'} stroke={glass ? '#7dbaff' : '#135dfb'} strokeWidth=".7" />
    <path d={front} transform="translate(0 30)" stroke="url(#shine)" strokeWidth="1.5" fill="none" />
    <path d={front} transform="translate(0 27)" stroke="white" opacity=".2" fill="none"/>
    <path d={top} fill={glass ? 'url(#glass)' : 'url(#blue)'}/>
    <path d={top} fill="url(#gloss)" opacity={glass ? .44 : .64}/>
    <path d={top} fill="none" stroke="url(#rim)" strokeWidth="2.25"/>
    <path d={top} transform="scale(.95 .94)" fill="none" stroke="white" opacity={glass ? .72 : .24} strokeWidth="1.1"/>
    <path d={front} transform="translate(0 3)" stroke="#c3f7ff" opacity=".36" fill="none"/>
    <g transform="matrix(1 -.554 0 1 118 59.5)">
      {[0, 12, 24].map(x => <g key={x}>
        <circle cx={x} r="4.1" fill="#81faff" filter="url(#glow)"/>
        <circle cx={x} r="2.6" fill="white"/>
      </g>)}
    </g>
  </g>
}

function Cube({ x, y, size, clear = false }: { x: number, y: number, size: number, clear?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${size / 50})`}>
    <g className="cube" opacity={clear ? .7 : 1}>
      <path d="M-25 22 0 9 25 22 0 36Z" fill="#0f61f9" opacity=".48" filter="url(#soft)" />
      <g strokeLinejoin="round" strokeWidth="1" stroke="#ddf8ff" strokeOpacity=".65">
        <path d="M0 -28 25 -14 0 0 -25 -14Z" fill={clear ? '#e1f2ff' : 'url(#cubeTop)'}/>
        <path d="M-25 -14 0 0 V28 L-25 14Z" fill={clear ? 'url(#glass)' : 'url(#cubeFace)'}/>
        <path d="M0 0 25 -14 V14 L0 28Z" fill={clear ? '#86bdff' : 'url(#cubeSide)'}/>
      </g>
    </g>
  </g>
}

export function StackArt() {
  return <div className="illustration" aria-hidden="true">
    <svg viewBox="0 0 640 540" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="blue" x1="0" x2=".85" y1="0" y2="1">
          <stop stopColor="#91edff"/><stop offset=".28" stopColor="#469aff"/>
          <stop offset=".68" stopColor="#2665ff"/><stop offset="1" stopColor="#103ae9"/>
        </linearGradient>
        <linearGradient id="blueEdge">
          <stop stopColor="#1465ff"/><stop offset=".018" stopColor="#4b9fff"/>
          <stop offset=".07" stopColor="#398aff"/><stop offset=".46" stopColor="#114cf1"/>
          <stop offset=".5" stopColor="#3472ff"/><stop offset=".54" stopColor="#0c41ed"/>
          <stop offset=".85" stopColor="#0827cb"/><stop offset=".98" stopColor="#1244f3"/>
          <stop offset="1" stopColor="#467fff"/>
        </linearGradient>
        <linearGradient id="glass" x1=".2" y1=".15" x2=".75" y2="1">
          <stop stopColor="#84bbff"/><stop offset=".47" stopColor="#bddfff" stopOpacity=".9"/>
          <stop offset="1" stopColor="#eefcff"/>
        </linearGradient>
        <linearGradient id="glassEdge">
          <stop stopColor="#72baff"/><stop offset=".025" stopColor="#f5ffff"/>
          <stop offset=".12" stopColor="#c6dcff"/><stop offset=".4" stopColor="#80bcff"/>
          <stop offset=".5" stopColor="#c4f6ff"/><stop offset=".55" stopColor="#7ab2ff"/>
          <stop offset=".88" stopColor="#3377ff"/><stop offset=".98" stopColor="#88bfff"/>
          <stop offset="1" stopColor="#c6f5ff"/>
        </linearGradient>
        <linearGradient id="gloss" x1=".1" y1="0" x2=".8" y2="1">
          <stop stopColor="white" stopOpacity=".75"/><stop offset=".48" stopColor="#9ef9ff" stopOpacity="0"/>
          <stop offset=".89" stopColor="#1b80fb" stopOpacity="0"/><stop offset="1" stopColor="#73d8ff" stopOpacity=".65"/>
        </linearGradient>
        <linearGradient id="rim" x2=".94" y2="1">
          <stop stopColor="#d3fcff"/><stop offset=".5" stopColor="#9bddff"/><stop offset="1" stopColor="#f2feff"/>
        </linearGradient>
        <linearGradient id="shine">
          <stop stopColor="#e4ffff"/><stop offset=".2" stopColor="#9fdfff" stopOpacity=".12"/>
          <stop offset=".5" stopColor="#bcecff"/><stop offset=".8" stopColor="#669aff" stopOpacity=".12"/>
          <stop offset="1" stopColor="#bdffff"/>
        </linearGradient>
        <linearGradient id="cubeTop" x2=".8" y2="1"><stop stopColor="#98e1ff"/><stop offset="1" stopColor="#387cff"/></linearGradient>
        <linearGradient id="cubeFace" x2="1" y2="1"><stop stopColor="#65b1ff"/><stop offset="1" stopColor="#1264ff"/></linearGradient>
        <linearGradient id="cubeSide" x2="0" y2="1"><stop stopColor="#2e77ff"/><stop offset="1" stopColor="#072acb"/></linearGradient>
        <linearGradient id="beam" x2="0" y2="1"><stop stopColor="#44afff" stopOpacity=".2"/><stop offset=".42" stopColor="#67a8ff" stopOpacity=".55"/><stop offset="1" stopColor="#85ceff" stopOpacity="0"/></linearGradient>
        <filter id="blur" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="25"/></filter>
        <filter id="soft" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
        <path id="code-mark" d="M-49 -23 -86 0 -49 23 M18 -37 -18 37 M49 -23 86 0 49 23" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <g id="node"><circle r="6" fill="#598dff" opacity=".22"/><circle r="3.5" fill="#3579ff" stroke="#d7f4ff"/></g>
        <path id="plus" d="M-6 0H6M0 -6V6" stroke="#639bff" strokeLinecap="round" strokeWidth="1.8"/>
      </defs>

      <g stroke="currentColor">
        <path d="M320 20 614 183 320 346 26 183Z M320 158 614 321 320 484 26 321Z" opacity=".22" />
        <path d="m58 158 504 279M79 437 581 159M320 20v481M26 183v138M614 183v138" strokeDasharray="4 6" opacity=".38"/>
        <path d="m77 354 243 134 242-134V218L320 84 77 218Z" opacity=".25"/>
        <path d="M77 218v-65l129-73M562 354v50l-132 73M77 354v45l130 72M562 218v-97L438 52" strokeDasharray="4 5" opacity=".67"/>
      </g>
      <use href="#node" x="77" y="218"/><use href="#node" x="77" y="354"/>
      <use href="#node" x="562" y="354"/><use href="#node" x="562" y="218"/>
      <use href="#node" x="320" y="488"/><use href="#node" x="438" y="52"/>
      <use href="#node" x="206" y="80"/><use href="#node" x="430" y="477"/>
      <use href="#plus" x="40" y="267"/><use href="#plus" x="438" y="424"/>
      <use href="#plus" x="138" y="92"/><use href="#plus" x="602" y="277"/>
      <ellipse cx="319" cy="417" rx="142" ry="43" filter="url(#blur)" fill="#1251ff" opacity=".27"/>
      <g className="plates">
        <Plate y={337}/>
        <path d="M146 242V334L320 431 494 334V242Z" fill="url(#beam)"/>
        <Plate y={255} glass/>
        <path d="M146 160V252L320 349 494 252V160Z" fill="url(#beam)"/>
        <Plate y={173}/>
        <g transform="translate(320 172) skewX(-10)">
          <use href="#code-mark" y="7" stroke="#173ecf" opacity=".58" filter="url(#glow)"/>
          <use href="#code-mark" y="4" stroke="#afd6ff"/>
          <use href="#code-mark" stroke="white"/>
        </g>
      </g>
      <Cube x={77} y={146} size={45}/>
      <Cube x={562} y={112} size={58}/>
      <Cube x={555} y={391} size={39} clear/>
      <Cube x={111} y={410} size={57} clear/>
      <Cube x={492} y={66} size={19} clear/>
    </svg>
  </div>
}
