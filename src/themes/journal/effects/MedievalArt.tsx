import type { SVGProps } from 'react'

/* ---------- shared helpers ---------- */

/** Bold stroke so the woodcut lines don't disappear at small display sizes. */
const STROKE = 2

/**
 * Knight — crusader bust with plume, closed visor, pauldrons, chainmail
 * neck guard and a cross emblazoned on the tunic. Interior cutouts use the
 * inherited background (`var(--jl-paper)` under the journal theme).
 */
export function Knight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 280"
      aria-hidden
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* pedestal */}
      <rect x="36" y="262" width="148" height="10" />
      <rect x="48" y="252" width="124" height="10" />
      <line x1="56" y1="256" x2="164" y2="256" stroke="var(--jl-paper)" strokeWidth={1.5} />

      {/* pauldrons */}
      <path d="M22 250 Q22 208 70 198 L82 212 L82 250 Z" />
      <path d="M198 250 Q198 208 150 198 L138 212 L138 250 Z" />
      {/* pauldron hatching */}
      <g stroke="var(--jl-paper)" strokeWidth="1" fill="none">
        <path d="M30 230 L64 218" />
        <path d="M34 240 L68 228" />
        <path d="M190 230 L156 218" />
        <path d="M186 240 L152 228" />
      </g>

      {/* tunic / breastplate */}
      <path d="M72 198 Q110 210 148 198 L148 252 L72 252 Z" />
      {/* cross cutout */}
      <rect x="100" y="208" width="20" height="40" fill="var(--jl-paper)" />
      <rect x="84" y="220" width="52" height="12" fill="var(--jl-paper)" />
      {/* shadow line down center of tunic */}
      <line x1="110" y1="248" x2="110" y2="252" stroke="var(--jl-paper)" strokeWidth={2} />

      {/* chainmail gorget (neck) */}
      <rect x="86" y="178" width="48" height="22" />
      <g stroke="var(--jl-paper)" strokeWidth="1" fill="none">
        <circle cx="94" cy="186" r="2" />
        <circle cx="102" cy="186" r="2" />
        <circle cx="110" cy="186" r="2" />
        <circle cx="118" cy="186" r="2" />
        <circle cx="126" cy="186" r="2" />
        <circle cx="90" cy="194" r="2" />
        <circle cx="98" cy="194" r="2" />
        <circle cx="106" cy="194" r="2" />
        <circle cx="114" cy="194" r="2" />
        <circle cx="122" cy="194" r="2" />
        <circle cx="130" cy="194" r="2" />
      </g>

      {/* helm dome */}
      <path d="M68 100 Q68 54 110 46 Q152 54 152 100 L152 178 L68 178 Z" />
      {/* helm bevel ridge */}
      <path d="M68 120 Q110 112 152 120" stroke="var(--jl-paper)" strokeWidth={STROKE} fill="none" />

      {/* visor horizontal slit */}
      <rect x="78" y="118" width="64" height="5" fill="var(--jl-paper)" />
      {/* visor cross slits (sight) */}
      <rect x="92" y="130" width="4" height="22" fill="var(--jl-paper)" />
      <rect x="106" y="130" width="4" height="22" fill="var(--jl-paper)" />
      <rect x="120" y="130" width="4" height="22" fill="var(--jl-paper)" />
      {/* lower vents */}
      <rect x="82" y="160" width="6" height="2" fill="var(--jl-paper)" />
      <rect x="92" y="160" width="6" height="2" fill="var(--jl-paper)" />
      <rect x="102" y="160" width="6" height="2" fill="var(--jl-paper)" />
      <rect x="112" y="160" width="6" height="2" fill="var(--jl-paper)" />
      <rect x="122" y="160" width="6" height="2" fill="var(--jl-paper)" />
      <rect x="132" y="160" width="6" height="2" fill="var(--jl-paper)" />

      {/* rivets */}
      <circle cx="74" cy="92" r="2.5" fill="var(--jl-paper)" />
      <circle cx="146" cy="92" r="2.5" fill="var(--jl-paper)" />
      <circle cx="74" cy="170" r="2.5" fill="var(--jl-paper)" />
      <circle cx="146" cy="170" r="2.5" fill="var(--jl-paper)" />

      {/* plume mount */}
      <rect x="102" y="38" width="16" height="10" />
      {/* plume feathers */}
      <path d="M110 40 Q140 22 134 0 Q118 12 110 36 Z" />
      <path d="M110 40 Q140 8 150 2 Q132 24 118 42 Z" />
      <path d="M110 40 Q82 20 88 0 Q102 14 110 38 Z" />
      {/* plume vein lines */}
      <g stroke="var(--jl-paper)" strokeWidth={1} fill="none">
        <path d="M118 36 Q128 20 134 8" />
        <path d="M102 36 Q94 20 90 8" />
      </g>
    </svg>
  )
}

/**
 * Dragon — rampant, wings spread, coiled tail. Heraldic silhouette with
 * scale rows, teeth and flame breath.
 */
export function Dragon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 260 220"
      aria-hidden
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* body */}
      <path d="M40 150 Q50 110 90 100 Q120 90 140 110 Q150 125 150 140 L150 165 Q140 180 115 182 Q85 184 60 176 Q42 170 40 150 Z" />
      {/* belly scales */}
      <g stroke="var(--jl-paper)" strokeWidth={1} fill="none">
        <path d="M60 170 Q80 160 100 170" />
        <path d="M70 174 Q90 164 110 174" />
        <path d="M80 178 Q100 168 120 178" />
      </g>

      {/* wing back */}
      <path d="M90 100 Q120 50 170 54 Q190 52 198 70 L170 75 L180 85 L155 85 L164 95 Q130 95 100 105 Z" />
      {/* wing membrane lines */}
      <g stroke="var(--jl-paper)" strokeWidth={1.2} fill="none">
        <path d="M105 90 Q130 70 150 68" />
        <path d="M115 95 Q140 78 162 74" />
      </g>

      {/* second wing */}
      <path d="M100 108 Q120 130 110 165 Q98 162 92 150 Q90 130 100 108 Z" opacity="0.85" />

      {/* neck + head */}
      <path d="M140 110 Q165 95 180 85 Q188 82 196 86 L208 70 L212 82 L224 72 L220 90 L230 86 L220 98 L226 108 Q216 110 206 108 Q196 118 184 118 Q170 120 158 130 Q146 128 140 118 Z" />

      {/* eye */}
      <circle cx="196" cy="94" r="3" fill="var(--jl-paper)" />
      <circle cx="196" cy="94" r="1.3" fill="currentColor" />

      {/* teeth / mouth */}
      <g fill="var(--jl-paper)">
        <polygon points="212,102 214,108 216,102" />
        <polygon points="217,103 219,110 221,103" />
        <polygon points="222,102 224,108 226,102" />
      </g>

      {/* flame breath */}
      <path d="M232 94 Q250 88 258 96 Q248 100 254 108 Q244 104 240 110 Q236 100 232 94 Z" />

      {/* horns */}
      <path d="M186 74 L182 60 L190 72 Z" />
      <path d="M198 68 L196 54 L204 68 Z" />

      {/* tail coil */}
      <path d="M42 160 Q10 160 6 130 Q6 110 26 108 Q46 110 46 124 Q44 136 30 132 Q22 130 24 122" fill="none" stroke="currentColor" strokeWidth={10} strokeLinecap="round" />

      {/* front claw */}
      <path d="M100 180 L96 195 L104 195 L102 182 Z" />
      <path d="M112 182 L108 198 L116 198 L114 184 Z" />

      {/* back claw */}
      <path d="M130 170 L138 190 L130 196 L124 180 Z" />
    </svg>
  )
}

/**
 * Castle — triple-tower keep with battlements, banners, gothic arch gate,
 * portcullis, and hill base. Wall stone pattern is drawn with hatching so
 * it reads even at small sizes.
 */
export function Castle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 280 220"
      aria-hidden
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="miter"
      {...props}
    >
      {/* side towers */}
      <rect x="22" y="70" width="40" height="130" />
      <rect x="218" y="70" width="40" height="130" />

      {/* middle keep */}
      <rect x="86" y="90" width="108" height="110" />

      {/* central tall tower */}
      <rect x="120" y="40" width="40" height="80" />

      {/* battlements — side towers */}
      <g>
        <rect x="22" y="62" width="8" height="10" />
        <rect x="34" y="62" width="8" height="10" />
        <rect x="46" y="62" width="8" height="10" />
        <rect x="56" y="62" width="6" height="10" />
        <rect x="218" y="62" width="8" height="10" />
        <rect x="230" y="62" width="8" height="10" />
        <rect x="242" y="62" width="8" height="10" />
        <rect x="252" y="62" width="6" height="10" />
      </g>
      {/* battlements — keep */}
      <g>
        <rect x="86" y="82" width="8" height="10" />
        <rect x="98" y="82" width="8" height="10" />
        <rect x="110" y="82" width="8" height="10" />
        <rect x="162" y="82" width="8" height="10" />
        <rect x="174" y="82" width="8" height="10" />
        <rect x="186" y="82" width="8" height="10" />
      </g>
      {/* battlements — central tower */}
      <g>
        <rect x="120" y="32" width="8" height="10" />
        <rect x="132" y="32" width="8" height="10" />
        <rect x="144" y="32" width="8" height="10" />
        <rect x="152" y="32" width="8" height="10" />
      </g>

      {/* central roof — pointed */}
      <polygon points="118,40 140,10 162,40" />
      {/* side tower roofs — conical */}
      <polygon points="22,70 42,40 62,70" />
      <polygon points="218,70 238,40 258,70" />

      {/* banners */}
      <rect x="40" y="26" width="4" height="22" />
      <polygon points="44,38 56,42 44,46" />
      <rect x="236" y="26" width="4" height="22" />
      <polygon points="240,38 252,42 240,46" />
      <rect x="138" y="2" width="4" height="22" />
      <polygon points="142,14 156,18 142,22" />

      {/* gate (arch) */}
      <path d="M118 200 L118 160 Q140 140 162 160 L162 200 Z" fill="var(--jl-paper)" />
      <path d="M118 200 L118 160 Q140 140 162 160 L162 200" fill="none" stroke="currentColor" strokeWidth={STROKE} />
      {/* portcullis */}
      <g stroke="currentColor" strokeWidth={1.5}>
        <line x1="124" y1="170" x2="124" y2="200" />
        <line x1="132" y1="166" x2="132" y2="200" />
        <line x1="140" y1="164" x2="140" y2="200" />
        <line x1="148" y1="166" x2="148" y2="200" />
        <line x1="156" y1="170" x2="156" y2="200" />
        <line x1="118" y1="176" x2="162" y2="176" />
        <line x1="118" y1="186" x2="162" y2="186" />
      </g>

      {/* side tower windows */}
      <rect x="34" y="100" width="16" height="22" fill="var(--jl-paper)" />
      <path d="M34 100 L34 92 Q42 86 50 92 L50 100 Z" />
      <rect x="230" y="100" width="16" height="22" fill="var(--jl-paper)" />
      <path d="M230 100 L230 92 Q238 86 246 92 L246 100 Z" />

      {/* keep windows */}
      <rect x="94" y="110" width="12" height="18" fill="var(--jl-paper)" />
      <rect x="174" y="110" width="12" height="18" fill="var(--jl-paper)" />

      {/* central tower window */}
      <rect x="134" y="80" width="12" height="18" fill="var(--jl-paper)" />

      {/* stone hatching */}
      <g stroke="var(--jl-paper)" strokeWidth={1} fill="none">
        {/* side towers */}
        <line x1="22" y1="90" x2="62" y2="90" />
        <line x1="22" y1="130" x2="62" y2="130" />
        <line x1="22" y1="160" x2="62" y2="160" />
        <line x1="218" y1="90" x2="258" y2="90" />
        <line x1="218" y1="130" x2="258" y2="130" />
        <line x1="218" y1="160" x2="258" y2="160" />
        {/* keep */}
        <line x1="86" y1="110" x2="194" y2="110" />
        <line x1="86" y1="140" x2="194" y2="140" />
        <line x1="86" y1="170" x2="194" y2="170" />
      </g>

      {/* ground / hills */}
      <path d="M0 200 Q50 190 100 196 Q140 200 180 194 Q220 192 280 200 L280 220 L0 220 Z" />
    </svg>
  )
}

/**
 * Crossed broadswords with ornate hilts and banner.
 */
export function CrossedSwords(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="miter"
      {...props}
    >
      {/* banner ribbon behind */}
      <path d="M20 118 Q100 102 180 118 L176 136 Q100 122 24 136 Z" />
      <polygon points="20,118 24,136 10,128" />
      <polygon points="180,118 176,136 190,128" />
      {/* banner highlight */}
      <line x1="30" y1="124" x2="170" y2="124" stroke="var(--jl-paper)" strokeWidth={1} />

      {/* left sword */}
      <g transform="rotate(-45 100 100)">
        {/* blade */}
        <polygon points="96,16 104,16 104,110 96,110" />
        {/* fuller (central groove) */}
        <line x1="100" y1="18" x2="100" y2="108" stroke="var(--jl-paper)" strokeWidth={1.2} />
        {/* blade tip */}
        <polygon points="96,16 104,16 100,6" />
        {/* crossguard */}
        <rect x="76" y="110" width="48" height="8" />
        {/* crossguard tips */}
        <polygon points="76,110 68,114 76,118" />
        <polygon points="124,110 132,114 124,118" />
        {/* grip */}
        <rect x="96" y="118" width="8" height="30" />
        {/* grip wrap */}
        <g stroke="var(--jl-paper)" strokeWidth={1}>
          <line x1="96" y1="123" x2="104" y2="123" />
          <line x1="96" y1="128" x2="104" y2="128" />
          <line x1="96" y1="133" x2="104" y2="133" />
          <line x1="96" y1="138" x2="104" y2="138" />
          <line x1="96" y1="143" x2="104" y2="143" />
        </g>
        {/* pommel */}
        <circle cx="100" cy="152" r="7" />
        <circle cx="100" cy="152" r="2" fill="var(--jl-paper)" />
      </g>

      {/* right sword */}
      <g transform="rotate(45 100 100)">
        <polygon points="96,16 104,16 104,110 96,110" />
        <line x1="100" y1="18" x2="100" y2="108" stroke="var(--jl-paper)" strokeWidth={1.2} />
        <polygon points="96,16 104,16 100,6" />
        <rect x="76" y="110" width="48" height="8" />
        <polygon points="76,110 68,114 76,118" />
        <polygon points="124,110 132,114 124,118" />
        <rect x="96" y="118" width="8" height="30" />
        <g stroke="var(--jl-paper)" strokeWidth={1}>
          <line x1="96" y1="123" x2="104" y2="123" />
          <line x1="96" y1="128" x2="104" y2="128" />
          <line x1="96" y1="133" x2="104" y2="133" />
          <line x1="96" y1="138" x2="104" y2="138" />
          <line x1="96" y1="143" x2="104" y2="143" />
        </g>
        <circle cx="100" cy="152" r="7" />
        <circle cx="100" cy="152" r="2" fill="var(--jl-paper)" />
      </g>

      {/* center boss (where blades cross) */}
      <circle cx="100" cy="100" r="9" />
      <circle cx="100" cy="100" r="3" fill="var(--jl-paper)" />
    </svg>
  )
}

/**
 * Viking battle axe with wrapped shaft, runic etching and horn detail.
 */
export function Axe(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 160 240"
      aria-hidden
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="miter"
      {...props}
    >
      {/* shaft */}
      <rect x="72" y="60" width="12" height="170" />
      {/* wrap bands */}
      <g>
        <rect x="68" y="100" width="20" height="4" />
        <rect x="68" y="130" width="20" height="4" />
        <rect x="68" y="160" width="20" height="4" />
        <rect x="68" y="190" width="20" height="4" />
      </g>
      {/* wrap hatching */}
      <g stroke="var(--jl-paper)" strokeWidth={1}>
        <line x1="70" y1="102" x2="86" y2="102" />
        <line x1="70" y1="132" x2="86" y2="132" />
        <line x1="70" y1="162" x2="86" y2="162" />
        <line x1="70" y1="192" x2="86" y2="192" />
      </g>

      {/* pommel cap */}
      <rect x="66" y="228" width="24" height="10" />
      <rect x="62" y="238" width="32" height="4" />

      {/* top spike */}
      <polygon points="76,8 80,8 84,44 72,44" />

      {/* left blade */}
      <path d="M72 46 L72 96 L18 84 Q24 60 32 46 Q50 36 72 42 Z" />
      {/* right blade */}
      <path d="M84 46 L84 96 L140 84 Q134 60 126 46 Q108 36 84 42 Z" />

      {/* blade edge highlight */}
      <g stroke="var(--jl-paper)" strokeWidth={1.2} fill="none">
        <path d="M24 78 Q50 68 72 78" />
        <path d="M134 78 Q108 68 84 78" />
      </g>

      {/* runic marks on blade */}
      <g stroke="var(--jl-paper)" strokeWidth={1.5} fill="none">
        <path d="M40 60 L48 60 M44 58 L44 66 M44 66 L50 70" />
        <path d="M116 60 L108 60 M112 58 L112 66 M112 66 L106 70" />
      </g>

      {/* rivets */}
      <circle cx="78" cy="48" r="2.5" fill="var(--jl-paper)" />
      <circle cx="78" cy="88" r="2.5" fill="var(--jl-paper)" />
    </svg>
  )
}

/**
 * Fleur-de-lys — heraldic ornament for footer / dividers.
 */
export function Fleur(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 140"
      aria-hidden
      fill="currentColor"
      stroke="currentColor"
      strokeLinejoin="miter"
      {...props}
    >
      {/* left petal */}
      <path d="M60 60 Q48 24 22 44 Q22 62 40 68 Q36 78 60 72 Z" />
      {/* right petal */}
      <path d="M60 60 Q72 24 98 44 Q98 62 80 68 Q84 78 60 72 Z" />
      {/* center petal */}
      <path d="M60 10 Q42 36 60 68 Q78 36 60 10 Z" />
      {/* center petal highlight */}
      <path d="M60 18 L60 66" stroke="var(--jl-paper)" strokeWidth={1.3} fill="none" />
      {/* band */}
      <rect x="20" y="72" width="80" height="10" />
      <rect x="14" y="80" width="92" height="4" />
      {/* lower stem */}
      <path d="M60 84 Q58 100 46 108 Q60 108 60 128 Q60 108 74 108 Q62 100 60 84 Z" />
      {/* ground dots */}
      <circle cx="30" cy="134" r="2" />
      <circle cx="60" cy="136" r="2" />
      <circle cx="90" cy="134" r="2" />
    </svg>
  )
}
