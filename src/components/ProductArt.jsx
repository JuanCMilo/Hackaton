const gold = '#D9B98A'

const Scene = ({ id, from = '#F7E7E3', to = '#F0D6D3', tone = '#FBEFF0', children }) => (
  <svg
    viewBox="0 0 400 500"
    className="h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
      <linearGradient id={`${id}-wine`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#925666" />
        <stop offset="0.6" stopColor="#824756" />
        <stop offset="1" stopColor="#66323F" />
      </linearGradient>
      <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFDF7" />
        <stop offset="1" stopColor="#F6EDE0" />
      </linearGradient>
      <linearGradient id={`${id}-page`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#F0E3D2" />
        <stop offset="0.25" stopColor="#FFFAF0" />
        <stop offset="0.8" stopColor="#FFFAF0" />
        <stop offset="1" stopColor="#EFE1D0" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="13" />
      </filter>
      <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>

    <rect width="400" height="500" fill={`url(#${id}-bg)`} />
    <circle cx="336" cy="86" r="132" fill={tone} opacity="0.55" />
    <circle cx="52" cy="438" r="118" fill={tone} opacity="0.4" />
    {children}
  </svg>
)

/** Dried botanical sprig */
const Sprig = ({ x = 60, y = 350, scale = 1, rotate = -18, color = '#A9B5A0' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M0 0 C 6 -34, 2 -66, 14 -98" stroke="#9FAE97" strokeWidth="1.6" fill="none" />
    <path d="M7 -30 C 22 -34, 28 -44, 30 -55 C 20 -53, 10 -45, 7 -30 Z" fill={color} opacity="0.9" />
    <path d="M5 -48 C -9 -52, -14 -62, -16 -73 C -6 -71, 2 -63, 5 -48 Z" fill={color} opacity="0.75" />
    <path d="M9 -66 C 24 -70, 29 -80, 31 -91 C 21 -88, 12 -80, 9 -66 Z" fill={color} opacity="0.85" />
    <circle cx="14" cy="-100" r="5" fill="#D9A6A8" />
    <circle cx="10" cy="-95" r="4" fill="#E4B9B7" />
    <circle cx="19" cy="-94" r="3.5" fill="#C99299" />
  </g>
)

const AgendaArt = () => (
  <Scene id="ag">
    <ellipse cx="200" cy="418" rx="122" ry="22" fill="#B97783" opacity="0.28" filter="url(#ag-soft)" />

    <g transform="rotate(-4 200 250)">
      <rect x="113" y="84" width="176" height="316" rx="9" fill="#5D2D3A" opacity="0.5" filter="url(#ag-blur)" />
      <rect x="108" y="78" width="176" height="316" rx="9" fill="url(#ag-wine)" />
      <rect x="108" y="78" width="18" height="316" rx="7" fill="#5A2B37" />
      <rect x="108" y="78" width="4" height="316" fill="#4C2230" opacity="0.6" />
      <rect x="142" y="102" width="126" height="268" rx="5" fill="none" stroke={gold} strokeWidth="1.1" opacity="0.9" />
      <rect x="148" y="108" width="114" height="256" rx="3" fill="none" stroke={gold} strokeWidth="0.5" opacity="0.55" />

      <circle cx="205" cy="206" r="35" fill="none" stroke={gold} strokeWidth="1.1" opacity="0.95" />
      <circle cx="205" cy="206" r="30" fill="none" stroke={gold} strokeWidth="0.5" opacity="0.6" />
      <text
        x="205"
        y="215"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="25"
        fill="#E8CFA4"
        letterSpacing="1"
      >
        CH
      </text>
      <text
        x="205"
        y="266"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="5.5"
        fill="#E0C49B"
        letterSpacing="3.4"
      >
        CREATIVE HOUSE
      </text>
      <text
        x="205"
        y="316"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="16"
        fill="#E8CFA4"
        letterSpacing="2"
        opacity="0.95"
      >
        2026
      </text>
      <path d="M196 324 h18" stroke={gold} strokeWidth="0.8" opacity="0.7" />

      <path d="M235 386 v84 l-11 -11 -11 11 v-84 Z" fill="#F3B3C3" />
      <path d="M226 462 l9 9 9 -9 v18 l-9 9 -9 -9 Z" fill="#F3B3C3" opacity="0.85" />
    </g>

    <Sprig x={316} y={352} scale={1.15} rotate={16} color="#AEBBA4" />
    <Sprig x={318} y={360} scale={0.9} rotate={28} color="#C2CDB8" />

    <circle cx="78" cy="128" r="3" fill="#D9A6A8" opacity="0.5" />
    <circle cx="330" cy="210" r="2.4" fill="#D9A6A8" opacity="0.5" />
    <circle cx="90" cy="196" r="1.8" fill="#B97783" opacity="0.4" />
  </Scene>
)

const PosterArt = () => (
  <Scene id="po" from="#EEF1E8" to="#E4E9DC" tone="#F8F3E8">
    <rect x="0" y="392" width="400" height="108" fill="#E9DCCB" />
    <rect x="0" y="392" width="400" height="3" fill="#DCCDB9" opacity="0.8" />
    <ellipse cx="200" cy="400" rx="150" ry="16" fill="#9AA389" opacity="0.25" filter="url(#po-soft)" />

    <g transform="rotate(1.5 200 250)">
      <rect x="118" y="52" width="170" height="248" rx="3" fill="#8E7B60" opacity="0.28" filter="url(#po-blur)" />
      <rect x="110" y="46" width="170" height="250" rx="3" fill="#D7BE9C" />
      <rect x="110" y="46" width="170" height="250" rx="3" fill="none" stroke="#C3A681" strokeWidth="1.5" />
      <rect x="122" y="58" width="146" height="226" rx="1.5" fill="#FBF6EA" />
      <rect x="128" y="64" width="134" height="214" fill="#F4EFE2" />
      <rect x="128" y="64" width="134" height="214" fill="none" stroke="#E2D8C4" strokeWidth="0.8" />

      <circle cx="196" cy="132" r="31" fill="#EAC9C0" opacity="0.75" />
      <circle cx="196" cy="132" r="23" fill="#F1D9D1" opacity="0.8" />

      <path d="M196 236 C 192 206, 200 186, 196 156" stroke="#8D9C81" strokeWidth="1.8" fill="none" />
      <path d="M196 210 C 210 204, 218 194, 221 181 C 209 183, 199 193, 196 210 Z" fill="#A5B49A" />
      <path d="M195 194 C 181 188, 174 178, 171 165 C 183 167, 192 178, 195 194 Z" fill="#B3BFA6" />
      <path d="M196 180 C 209 174, 216 165, 218 153 C 207 155, 198 165, 196 180 Z" fill="#9DAF93" />
      <path d="M196 164 C 184 159, 178 150, 176 139 C 186 141, 193 150, 196 164 Z" fill="#ACBAA0" />
      <circle cx="196" cy="151" r="8" fill="#D8A7A3" />
      <circle cx="190" cy="148" r="5" fill="#E4BCB5" />
      <circle cx="202" cy="146" r="4.5" fill="#C99395" />

      <path d="M150 252 h64" stroke="#C9BCA6" strokeWidth="0.8" />
      <path d="M150 258 h44" stroke="#D6CBB8" strokeWidth="0.8" />
      <text
        x="196"
        y="272"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="5"
        letterSpacing="2.6"
        fill="#9C8F7A"
      >
        BOTANICAL STUDY N° 04
      </text>
    </g>

    <g>
      <rect x="284" y="330" width="78" height="64" rx="10" fill="#E3B9AF" />
      <rect x="284" y="330" width="78" height="16" rx="8" fill="#EDAC9F" opacity="0.7" />
      <Sprig x={322} y={334} scale={0.95} rotate={4} color="#B4C0A8" />
    </g>

    <Sprig x={74} y={398} scale={1.05} rotate={-12} color="#A9B69D" />
    <circle cx="316" cy="106" r="2.5" fill="#C9A7A0" opacity="0.6" />
    <circle cx="78" cy="200" r="2" fill="#C9A7A0" opacity="0.5" />
  </Scene>
)

const EventosArt = () => (
  <Scene id="ev" from="#F9E9E3" to="#F3D7D6" tone="#FDF3EE">
    <ellipse cx="200" cy="420" rx="145" ry="26" fill="#B97783" opacity="0.2" filter="url(#ev-soft)" />

    <g transform="rotate(-4 200 320)">
      <rect x="74" y="296" width="252" height="140" rx="6" fill="#FDF8EE" />
      <path d="M74 296 L200 374 L326 296" fill="none" stroke="#E7D8C4" strokeWidth="1.4" />
      <path d="M74 436 L172 358 M326 436 L228 358" stroke="#EFE4D4" strokeWidth="1" />
      <circle cx="200" cy="398" r="21" fill="#B96E7C" />
      <circle cx="200" cy="398" r="16" fill="#C67E8B" />
      <text
        x="200"
        y="402"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="10"
        fill="#F6DFCE"
      >
        CH
      </text>
    </g>

    <g transform="rotate(-8 165 200)">
      <rect x="95" y="106" width="142" height="188" rx="3" fill="#8C6B60" opacity="0.18" filter="url(#ev-blur)" />
      <rect x="91" y="100" width="142" height="188" rx="3" fill="url(#ev-paper)" />
      <rect x="101" y="112" width="122" height="164" fill="none" stroke="#DCCDBB" strokeWidth="0.9" />
      <text
        x="162"
        y="150"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="13"
        fill="#824756"
        letterSpacing="2"
      >
        A &amp; L
      </text>
      <path d="M138 160 h48" stroke="#D4BCAF" strokeWidth="0.8" />
      <text
        x="162"
        y="182"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="5"
        letterSpacing="2.2"
        fill="#9D8279"
      >
        NOS CASAMOS
      </text>
      <text
        x="162"
        y="200"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="9"
        fill="#5E4740"
        letterSpacing="1.4"
      >
        12 · 09 · 2026
      </text>
      <circle cx="162" cy="228" r="10" fill="none" stroke="#C9A491" strokeWidth="0.7" />
      <path d="M157 228 l4 4 6 -8" stroke="#B98C86" strokeWidth="1" fill="none" />
      <path d="M126 250 h72 M134 258 h56" stroke="#DCCDBB" strokeWidth="0.7" />
    </g>

    <g transform="rotate(7 240 212)">
      <rect x="190" y="128" width="118" height="164" rx="3" fill="#8C6B60" opacity="0.16" filter="url(#ev-blur)" />
      <rect x="186" y="122" width="118" height="164" rx="3" fill="#F7E7E2" />
      <rect x="195" y="131" width="100" height="146" fill="none" stroke="#E2C7BE" strokeWidth="0.8" />
      <text
        x="245"
        y="160"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="5.5"
        letterSpacing="2"
        fill="#9D6C74"
      >
        MENÚ
      </text>
      <text
        x="245"
        y="185"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="12"
        fill="#5E4740"
        letterSpacing="1"
      >
        Cena
      </text>
      <path d="M226 200 h38 M230 207 h30 M228 220 h34 M232 227 h26 M230 240 h30" stroke="#D8BDB5" strokeWidth="0.8" />
      <path d="M228 258 h34" stroke="#C9A491" strokeWidth="0.6" />
    </g>

    <g transform="rotate(-3 250 340)">
      <rect x="214" y="322" width="94" height="52" rx="2" fill="#FDF8EE" />
      <rect x="222" y="330" width="78" height="36" fill="none" stroke="#E6D7C2" strokeWidth="0.7" />
      <text
        x="240"
        y="350"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="7.5"
        fill="#6B524A"
      >
        Mesa 04
      </text>
      <circle cx="290" cy="352" r="6" fill="#CDECE0" />
    </g>

    <path d="M300 60 C 320 96, 318 128, 296 158" stroke="#D3B7AE" strokeWidth="0.9" fill="none" />
    <Sprig x={318} y={286} scale={0.9} rotate={26} color="#B4C0A8" />

    <circle cx="76" cy="200" r="2.6" fill="#C99299" opacity="0.55" />
    <circle cx="340" cy="250" r="2" fill="#C99299" opacity="0.5" />
    <circle cx="120" cy="70" r="1.8" fill="#C99299" opacity="0.45" />
  </Scene>
)

const PlannerArt = () => (
  <Scene id="pl" from="#F7EBE6" to="#F0DDD7" tone="#FCF2ED">
    <ellipse cx="200" cy="404" rx="140" ry="24" fill="#AD7E7E" opacity="0.22" filter="url(#pl-soft)" />

    <g transform="rotate(-2 200 250)">
      <rect x="102" y="88" width="196" height="300" rx="12" fill="#E2C8C0" />
      <rect x="102" y="88" width="196" height="300" rx="12" fill="none" stroke="#D5B8AF" strokeWidth="1" />
      <rect x="112" y="80" width="176" height="30" rx="8" fill="#C9AAA4" />
      <rect x="112" y="80" width="176" height="30" rx="8" fill="none" stroke="#B99A94" strokeWidth="0.8" />
      <rect x="160" y="72" width="80" height="16" rx="8" fill="#B2928C" />
      <circle cx="124" cy="95" r="4.5" fill="#9F837E" />
      <circle cx="276" cy="95" r="4.5" fill="#9F837E" />

      <rect x="115" y="110" width="170" height="262" rx="4" fill="url(#pl-paper)" />
      <rect x="115" y="110" width="170" height="46" rx="4" fill="#824756" />
      <rect x="115" y="146" width="170" height="10" fill="#824756" />
      <text
        x="200"
        y="132"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="14"
        fill="#F9EBE4"
        letterSpacing="2.6"
      >
        SEMANA
      </text>
      <text
        x="200"
        y="145"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="4"
        fill="#F3CDD4"
        letterSpacing="2.4"
      >
        PLANNER 04
      </text>

      {['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'].map((day, i) => (
        <g key={day}>
          <rect x="124" y={172 + i * 26} width="24" height="7" rx="3.5" fill="#F0DAD4" />
          <text
            x="136"
            y={178.5 + i * 26}
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="4"
            fontWeight="700"
            fill="#A6797F"
            letterSpacing="0.6"
          >
            {day}
          </text>
          <path
            d={`M156 ${179 + i * 26} h86`}
            stroke="#EDE0DA"
            strokeWidth="0.8"
            strokeDasharray="1.5 2.5"
          />
          <rect
            x="250"
            y={171.5 + i * 26}
            width="10"
            height="10"
            rx="3"
            fill={i < 3 ? '#CDECE0' : '#FFFDF8'}
            stroke="#BFD8CB"
            strokeWidth="0.7"
          />
          {i < 3 && (
            <path
              d={`M252.5 ${176.5 + i * 26} l2 2.4 3.2 -4`}
              stroke="#276B53"
              strokeWidth="0.9"
              fill="none"
            />
          )}
          <path
            d={`M266 ${179 + i * 26} h12`}
            stroke="#EBDBD3"
            strokeWidth="0.8"
          />
        </g>
      ))}

      <path d="M124 356 h150" stroke="#EBDCD4" strokeWidth="0.7" />
      <path d="M124 366 h118" stroke="#EBDCD4" strokeWidth="0.7" />
    </g>

    <g transform="rotate(32 300 300)">
      <rect x="272" y="240" width="13" height="118" rx="6" fill="#3B282C" />
      <rect x="272" y="240" width="13" height="22" rx="6" fill="#5B4148" />
      <rect x="272" y="338" width="13" height="14" rx="2" fill="#D9B98A" />
      <path d="M272 352 h13 l-6.5 12 Z" fill="#E8D6B8" />
      <path d="M277 360 l1.5 4 1.5 -4 Z" fill="#3B282C" />
      <rect x="269" y="256" width="3" height="26" rx="1.5" fill="#D9B98A" opacity="0.85" />
    </g>

    <g transform="rotate(7 322 168)">
      <rect x="292" y="140" width="66" height="58" rx="2" fill="#CDECE0" />
      <rect x="292" y="140" width="66" height="10" fill="#BFE3D3" />
      <path d="M302 162 h44 M302 171 h34 M302 180 h40" stroke="#8FBFA9" strokeWidth="1" />
    </g>

    <Sprig x={68} y={382} scale={0.9} rotate={-20} color="#AEBBA4" />
    <circle cx="84" cy="122" r="2.4" fill="#C9A7A0" opacity="0.55" />
    <circle cx="336" cy="92" r="2" fill="#C9A7A0" opacity="0.45" />
  </Scene>
)

const CuadernoArt = () => (
  <Scene id="cu" from="#F5E8E2" to="#EDD8D3" tone="#FCEFEA">
    <ellipse cx="200" cy="416" rx="150" ry="24" fill="#A97A7A" opacity="0.22" filter="url(#cu-soft)" />

    <g transform="rotate(-3 200 300)">
      <rect x="44" y="178" width="312" height="232" rx="10" fill="#DCC7B7" opacity="0.55" filter="url(#cu-blur)" />

      <path
        d="M56 186 C 56 178, 62 174, 72 174 L 192 174 C 196 174, 198 176, 200 180 L 200 402 C 196 398, 192 396, 186 396 L 72 396 C 62 396, 56 390, 56 382 Z"
        fill="url(#cu-page)"
      />
      <path
        d="M344 186 C 344 178, 338 174, 328 174 L 208 174 C 204 174, 202 176, 200 180 L 200 402 C 204 398, 208 396, 214 396 L 328 396 C 338 396, 344 390, 344 382 Z"
        fill="url(#cu-page)"
      />

      <path d="M56 382 L 56 186 C 56 178, 62 174, 72 174 L 192 174 C 196 174, 198 176, 200 180" fill="none" stroke="#E4D2BE" strokeWidth="1.2" />
      <path d="M344 382 L 344 186 C 344 178, 338 174, 328 174 L 208 174 C 204 174, 202 176, 200 180" fill="none" stroke="#E4D2BE" strokeWidth="1.2" />
      <path d="M56 382 C 56 390, 62 396, 72 396 L 186 396 C 192 396, 196 398, 200 402" fill="none" stroke="#E0CDB8" strokeWidth="1" />
      <path d="M344 382 C 344 390, 338 396, 328 396 L 214 396 C 208 396, 204 398, 200 402" fill="none" stroke="#E0CDB8" strokeWidth="1" />

      <path d="M200 180 C 196 210, 196 372, 200 402" stroke="#CDB49D" strokeWidth="1.4" fill="none" />
      <path d="M194 178 C 190 212, 190 370, 194 400" stroke="#EADCCB" strokeWidth="1" fill="none" />

      {[196, 228, 260, 292, 324, 356].map((y) => (
        <g key={y}>
          <path d={`M196 ${y} l-7 -5`} stroke="#B98C7A" strokeWidth="1.1" />
          <path d={`M196 ${y} l-7 5`} stroke="#B98C7A" strokeWidth="1.1" />
          <path d={`M200 ${y} l7 -5`} stroke="#B98C7A" strokeWidth="1.1" />
          <path d={`M200 ${y} l7 5`} stroke="#B98C7A" strokeWidth="1.1" />
        </g>
      ))}

      <g opacity="0.55">
        <path d="M96 330 C 100 306, 118 286, 142 278" stroke="#BBA79B" strokeWidth="1" fill="none" />
        <path d="M112 300 C 130 296, 142 286, 148 274 C 132 274, 118 284, 112 300 Z" fill="none" stroke="#BCA89C" strokeWidth="0.9" />
        <path d="M104 316 C 86 312, 76 302, 72 290 C 88 292, 100 302, 104 316 Z" fill="none" stroke="#BCA89C" strokeWidth="0.9" />
        <path d="M96 344 h64 M102 352 h46" stroke="#C6B3A6" strokeWidth="0.7" />
      </g>

      <g transform="translate(232 218)">
        <circle cx="62" cy="40" r="45" fill="#F0C9C9" opacity="0.35" />
        <circle cx="70" cy="52" r="32" fill="#CDECE0" opacity="0.4" />
        <path d="M62 118 C 58 94, 66 74, 62 54" stroke="#B4A28F" strokeWidth="1" fill="none" opacity="0.7" />
        <path d="M62 92 C 48 88, 40 78, 38 66 C 50 68, 59 78, 62 92 Z" fill="#C9B49B" opacity="0.55" />
        <path d="M62 76 C 76 72, 83 62, 85 51 C 73 53, 64 63, 62 76 Z" fill="#C9B49B" opacity="0.5" />
        <circle cx="62" cy="46" r="10" fill="#D9A6A8" opacity="0.6" />
        <circle cx="57" cy="43" r="6" fill="#E5BCB6" opacity="0.7" />
      </g>
    </g>

    <g transform="rotate(-18 300 350)">
      <rect x="238" y="346" width="150" height="13" rx="6.5" fill="#D2AE86" />
      <rect x="238" y="346" width="150" height="5" rx="2.5" fill="#E0C3A2" opacity="0.7" />
      <path d="M238 346 h-16 l-8 6.5 8 6.5 h16 Z" fill="#E8D6B8" />
      <path d="M214 352.5 l4 3 4 -3 -4 -3 Z" fill="#3B282C" />
      <rect x="372" y="346" width="16" height="13" rx="2" fill="#C9A86A" />
      <rect x="388" y="346" width="10" height="13" rx="5" fill="#F3B3C3" />
      <rect x="256" y="345" width="2.5" height="15" rx="1.2" fill="#B98F62" opacity="0.6" />
    </g>

    <Sprig x={74} y={152} scale={0.8} rotate={-40} color="#AEBBA4" />
    <circle cx="334" cy="140" r="2.4" fill="#C9A7A0" opacity="0.5" />
    <circle cx="96" cy="98" r="1.8" fill="#C9A7A0" opacity="0.45" />
  </Scene>
)

const artMap = {
  agenda: AgendaArt,
  poster: PosterArt,
  eventos: EventosArt,
  planner: PlannerArt,
  cuaderno: CuadernoArt,
}

export default function ProductArt({ type }) {
  const Art = artMap[type] ?? AgendaArt
  return <Art />
}
