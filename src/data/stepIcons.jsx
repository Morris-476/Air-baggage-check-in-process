// 12 custom SVG illustrations — each centered at (0,0)
// Visual bounds: x ∈ [-35, 35]  y ∈ [-52, 32]

export const STEP_ZONE_COLOR = [
  null,
  '#FFA000', '#E64A19', '#546E7A',   // 1-3  Check-in
  '#00838F', '#006064',               // 4-5  Security
  '#2E7D32', '#1B5E20',               // 6-7  Sorting
  '#455A64', '#37474F',               // 8-9  Build-up
  '#BF360C', '#0D47A1', '#1B5E20',   // 10-12 Apron
]

export const STEP_ICONS = {
  /* ── 1: Weighing scale + suitcase ── */
  1: (<>
    <rect x="-28" y="12" width="56" height="10" rx="5" fill="#4FC3F7"/>
    <rect x="-4"  y="2"  width="8"  height="12" fill="#4FC3F7"/>
    <rect x="-20" y="-20" width="40" height="24" rx="5" fill="#0277BD"/>
    <text x="0" y="-4" textAnchor="middle" fill="#E0F7FA" fontSize="9" fontWeight="bold" fontFamily="Share Tech Mono,monospace">23 KG</text>
    <path d="M-8,-32 L-8,-39 Q-8,-44 0,-44 Q8,-44 8,-39 L8,-32" fill="none" stroke="#E65100" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x="-17" y="-32" width="34" height="25" rx="4" fill="#FFA000"/>
    <rect x="-17" y="-25" width="34" height="5"  fill="#E65100" opacity="0.5"/>
    <rect x="-5"  y="-30" width="10" height="7"  rx="1.5" fill="#E65100"/>
    <circle cx="-12" cy="-10" r="4" fill="#FF8F00" opacity="0.4"/>
    <circle cx="12"  cy="-10" r="4" fill="#FF8F00" opacity="0.4"/>
  </>),

  /* ── 2: Baggage tag with barcode ── */
  2: (<>
    <line x1="0" y1="-52" x2="0" y2="-40" stroke="#BDBDBD" strokeWidth="3" strokeLinecap="round"/>
    <path d="M-21,-40 L21,-40 L21,10 L0,28 L-21,10 Z" fill="#E64A19"/>
    <path d="M-21,-40 L21,-40 L21,10 L0,28 L-21,10 Z" fill="none" stroke="#BF360C" strokeWidth="1.5"/>
    <circle cx="0" cy="-34" r="5.5" fill="white"/>
    <circle cx="0" cy="-34" r="3"   fill="#E64A19"/>
    <rect x="-13" y="-20" width="3" height="24" fill="rgba(255,255,255,0.9)"/>
    <rect x="-8"  y="-20" width="2" height="24" fill="rgba(255,255,255,0.9)"/>
    <rect x="-4"  y="-20" width="4" height="24" fill="rgba(255,255,255,0.9)"/>
    <rect x="2"   y="-20" width="2" height="24" fill="rgba(255,255,255,0.9)"/>
    <rect x="6"   y="-20" width="3" height="24" fill="rgba(255,255,255,0.9)"/>
    <rect x="11"  y="-20" width="2" height="24" fill="rgba(255,255,255,0.9)"/>
  </>),

  /* ── 3: Conveyor belt ── */
  3: (<>
    <circle cx="-28" cy="14" r="13" fill="#37474F"/>
    <circle cx="-28" cy="14" r="7"  fill="#263238"/>
    <circle cx="28"  cy="14" r="13" fill="#37474F"/>
    <circle cx="28"  cy="14" r="7"  fill="#263238"/>
    <rect x="-28" y="0" width="56" height="14" fill="#546E7A"/>
    <line x1="-18" y1="0" x2="-18" y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
    <line x1="-8"  y1="0" x2="-8"  y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
    <line x1="2"   y1="0" x2="2"   y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
    <line x1="12"  y1="0" x2="12"  y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
    <line x1="22"  y1="0" x2="22"  y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
    <path d="M-8,-26 L-8,-33 Q-8,-38 0,-38 Q8,-38 8,-33 L8,-26" fill="none" stroke="#E65100" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x="-18" y="-26" width="36" height="28" rx="4" fill="#FFA000"/>
    <rect x="-18" y="-18" width="36" height="5"  fill="#E65100" opacity="0.5"/>
    <rect x="-5"  y="-23" width="10" height="7"  rx="1.5" fill="#E65100"/>
    <rect x="-34" y="0"   width="8"  height="14" rx="0" fill="#455A64"/>
    <rect x="26"  y="0"   width="8"  height="14" rx="0" fill="#455A64"/>
  </>),

  /* ── 4: Laser barcode scanner ── */
  4: (<>
    <rect x="-28" y="-14" width="56" height="34" rx="6" fill="#37474F"/>
    <rect x="-20" y="-10" width="40" height="22" rx="3" fill="#0D1B2A"/>
    <rect x="-14" y="-7"  width="3" height="16" fill="#69FF47" opacity="0.8"/>
    <rect x="-9"  y="-7"  width="2" height="16" fill="#69FF47" opacity="0.8"/>
    <rect x="-5"  y="-7"  width="4" height="16" fill="#69FF47" opacity="0.8"/>
    <rect x="1"   y="-7"  width="2" height="16" fill="#69FF47" opacity="0.8"/>
    <rect x="5"   y="-7"  width="3" height="16" fill="#69FF47" opacity="0.8"/>
    <rect x="10"  y="-7"  width="2" height="16" fill="#69FF47" opacity="0.8"/>
    <rect x="14"  y="-7"  width="4" height="16" fill="#69FF47" opacity="0.8"/>
    <line x1="-28" y1="3" x2="-44" y2="-2" stroke="#FF1744" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 2"/>
    <line x1="28"  y1="3" x2="44"  y2="-2" stroke="#FF1744" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 2"/>
    <path d="M-40,-24 L-40,-31 Q-40,-36 -35,-36 Q-30,-36 -30,-31 L-30,-24" fill="none" stroke="#BF360C" strokeWidth="1.8"/>
    <rect x="-46" y="-24" width="16" height="26" rx="3" fill="#FFA000"/>
    <rect x="-46" y="-16" width="16" height="4" fill="#E65100" opacity="0.5"/>
  </>),

  /* ── 5: EDS CT Scanner ── */
  5: (<>
    <rect x="-36" y="4" width="72" height="10" rx="5" fill="#00838F"/>
    <path d="M-26,4 L-26,-24 Q-26,-44 -12,-44 L12,-44 Q26,-44 26,-24 L26,4"
      fill="rgba(0,188,212,0.07)" stroke="#00E5FF" strokeWidth="3" strokeLinejoin="round"/>
    <rect x="-36" y="2"  width="14" height="16" rx="3" fill="#006064"/>
    <rect x="22"  y="2"  width="14" height="16" rx="3" fill="#006064"/>
    <line x1="-18" y1="-8"  x2="18" y2="-8"  stroke="rgba(0,229,255,0.5)" strokeWidth="1"/>
    <line x1="-18" y1="1"   x2="18" y2="1"   stroke="rgba(0,229,255,0.5)" strokeWidth="1"/>
    <line x1="-18" y1="-18" x2="18" y2="-18" stroke="rgba(0,229,255,0.5)" strokeWidth="1"/>
    <line x1="-18" y1="-28" x2="18" y2="-28" stroke="rgba(0,229,255,0.3)" strokeWidth="1"/>
    <path d="M-7,-16 L-7,-23 Q-7,-28 0,-28 Q7,-28 7,-23 L7,-16" fill="none" stroke="#E65100" strokeWidth="1.8"/>
    <rect x="-15" y="-16" width="30" height="22" rx="3" fill="#FFA000" opacity="0.85"/>
    <rect x="-15" y="-9"  width="30" height="4" fill="#E65100" opacity="0.5"/>
  </>),

  /* ── 6: Security inspector ── */
  6: (<>
    <circle cx="2"  cy="-36" r="12" fill="#5C6BC0"/>
    <rect x="-12" y="-24" width="26" height="30" rx="5" fill="#3949AB"/>
    <rect x="-4"  y="-22" width="10" height="7"  rx="1.5" fill="#9FA8DA"/>
    <line x1="-12" y1="-18" x2="-22" y2="-7" stroke="#3949AB" strokeWidth="6" strokeLinecap="round"/>
    <line x1="14"  y1="-18" x2="24"  y2="-9" stroke="#3949AB" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="26" cy="-7" r="10" fill="none" stroke="#FFD600" strokeWidth="3"/>
    <circle cx="26" cy="-7" r="7"  fill="rgba(0,200,255,0.18)"/>
    <line x1="33" y1="0" x2="38" y2="6" stroke="#FFD600" strokeWidth="3.5" strokeLinecap="round"/>
    <rect x="-4" y="6"  width="8"  height="28" rx="2" fill="#283593"/>
    <rect x="-8" y="34" width="10" height="10" rx="3" fill="#1A237E"/>
    <rect x="4"  y="34" width="10" height="10" rx="3" fill="#1A237E"/>
  </>),

  /* ── 7: BHS sorting diverter ── */
  7: (<>
    <rect x="-8"  y="-50" width="16" height="32" rx="8" fill="#388E3C"/>
    <circle cx="0" cy="-18" r="10" fill="#FFD600"/>
    <circle cx="0" cy="-18" r="6"  fill="#F57F17"/>
    <polygon points="0,-14 -4,-20 4,-20" fill="white" opacity="0.6"/>
    <rect x="-34" y="-8"  width="28" height="14" rx="7" fill="#2E7D32"/>
    <rect x="6"   y="-8"  width="28" height="14" rx="7" fill="#2E7D32"/>
    <circle cx="-20" cy="6" r="9" fill="#1B5E20"/>
    <circle cx="-20" cy="6" r="5" fill="#263238"/>
    <circle cx="20"  cy="6" r="9" fill="#1B5E20"/>
    <circle cx="20"  cy="6" r="5" fill="#263238"/>
    <rect x="-32" y="-24" width="14" height="14" rx="2" fill="#4FC3F7" opacity="0.9"/>
    <rect x="18"  y="-24" width="14" height="14" rx="2" fill="#EF5350" opacity="0.9"/>
    <rect x="-8"  y="-48" width="16" height="12" rx="2" fill="#FFA000"/>
  </>),

  /* ── 8: Make-up area — bags organised ── */
  8: (<>
    <rect x="-34" y="22" width="68" height="7" rx="3" fill="#4E342E"/>
    <rect x="-30" y="-6"  width="18" height="28" rx="3" fill="#FFA000"/>
    <rect x="-30" y="-6"  width="18" height="5"  fill="#E65100" opacity="0.55"/>
    <path d="M-24,-6 L-24,-12 Q-24,-16 -21,-16 Q-18,-16 -18,-12 L-18,-6" fill="none" stroke="#E65100" strokeWidth="1.8"/>
    <rect x="-28" y="-26" width="14" height="20" rx="3" fill="#4FC3F7"/>
    <rect x="-28" y="-26" width="14" height="4"  fill="#0288D1" opacity="0.6"/>
    <rect x="-8"  y="-6"  width="18" height="28" rx="3" fill="#EF5350"/>
    <rect x="-8"  y="-6"  width="18" height="5"  fill="#B71C1C" opacity="0.55"/>
    <path d="M-2,-6 L-2,-12 Q-2,-16 1,-16 Q4,-16 4,-12 L4,-6" fill="none" stroke="#B71C1C" strokeWidth="1.8"/>
    <rect x="-6"  y="-26" width="14" height="20" rx="3" fill="#9CCC65"/>
    <rect x="-6"  y="-26" width="14" height="4"  fill="#558B2F" opacity="0.6"/>
    <rect x="14"  y="-6"  width="18" height="28" rx="3" fill="#AB47BC"/>
    <rect x="14"  y="-6"  width="18" height="5"  fill="#6A1B9A" opacity="0.55"/>
    <rect x="16"  y="-26" width="14" height="20" rx="3" fill="#FF8A65"/>
    <rect x="16"  y="-26" width="14" height="4"  fill="#BF360C" opacity="0.6"/>
  </>),

  /* ── 9: ULD cargo container ── */
  9: (<>
    <rect x="-32" y="-46" width="64" height="66" rx="5" fill="#4A6572"/>
    <rect x="-29" y="-43" width="58" height="60" rx="4" fill="#37474F"/>
    <line x1="-29" y1="-12" x2="29" y2="-12" stroke="#546E7A" strokeWidth="2"/>
    <line x1="-29" y1="14"  x2="29" y2="14"  stroke="#546E7A" strokeWidth="2"/>
    <line x1="0"   y1="-43" x2="0"  y2="22"  stroke="#546E7A" strokeWidth="2"/>
    <rect x="-26" y="-40" width="23" height="26" rx="2" fill="#FFA000" opacity="0.8"/>
    <rect x="3"   y="-40" width="23" height="26" rx="2" fill="#4FC3F7" opacity="0.8"/>
    <rect x="-26" y="-10" width="23" height="28" rx="2" fill="#EF5350" opacity="0.8"/>
    <rect x="3"   y="-10" width="23" height="28" rx="2" fill="#9CCC65" opacity="0.8"/>
    <text x="0" y="34" textAnchor="middle" fill="#90A4AE" fontSize="7.5" fontFamily="Share Tech Mono,monospace">LD-3</text>
  </>),

  /* ── 10: Tow tractor ── */
  10: (<>
    <rect x="-32" y="-14" width="46" height="24" rx="5" fill="#EF6C00"/>
    <rect x="-28" y="-28" width="22" height="18" rx="4" fill="#FFA000"/>
    <rect x="-25" y="-26" width="16" height="12" rx="2" fill="#80DEEA" opacity="0.55"/>
    <line x1="14" y1="4"  x2="36" y2="4"  stroke="#5D4037" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="36" cy="4"  r="5" fill="#795548"/>
    <circle cx="-20" cy="18" r="13" fill="#212121"/>
    <circle cx="-20" cy="18" r="7"  fill="#424242"/>
    <circle cx="-20" cy="18" r="3"  fill="#616161"/>
    <circle cx="14"  cy="18" r="13" fill="#212121"/>
    <circle cx="14"  cy="18" r="7"  fill="#424242"/>
    <circle cx="14"  cy="18" r="3"  fill="#616161"/>
    <rect x="14" y="-10" width="18" height="16" rx="3" fill="#FFF9C4" opacity="0.9"/>
  </>),

  /* ── 11: Airplane + belt loader ── */
  11: (<>
    <ellipse cx="-2" cy="-22" rx="35" ry="10" fill="#1565C0"/>
    <ellipse cx="33" cy="-20" rx="7"  ry="8"  fill="#1976D2"/>
    <path d="M-26,-28 L-16,-44 L-6,-32" fill="#1976D2"/>
    <path d="M-26,-16 L-16,0  L-6,-12" fill="#1976D2"/>
    <path d="M-34,-24 L-44,-40 L-36,-26" fill="#1565C0"/>
    <circle cx="20"  cy="-21" r="3" fill="#64B5F6"/>
    <circle cx="8"   cy="-21" r="3" fill="#64B5F6"/>
    <circle cx="-4"  cy="-21" r="3" fill="#64B5F6"/>
    <circle cx="-16" cy="-21" r="3" fill="#64B5F6"/>
    <rect x="-38" y="0"  width="52" height="8"  rx="4" fill="#FF6F00"/>
    <rect x="-38" y="8"  width="5"  height="20" rx="2" fill="#FF6F00"/>
    <rect x="-22" y="8"  width="5"  height="16" rx="2" fill="#FF6F00"/>
    <rect x="-42" y="28" width="30" height="5"  rx="2" fill="#E65100" opacity="0.7"/>
  </>),

  /* ── 12: Load Sheet clipboard ── */
  12: (<>
    <rect x="-24" y="-48" width="48" height="70" rx="5" fill="#1B5E20"/>
    <rect x="-14" y="-52" width="28" height="10" rx="4" fill="#2E7D32"/>
    <rect x="-6"  y="-54" width="12" height="8"  rx="3" fill="#388E3C"/>
    <rect x="-21" y="-40" width="42" height="58" rx="3" fill="#F1F8E9"/>
    <text x="0" y="-24" textAnchor="middle" fill="#1B5E20" fontSize="6.5" fontWeight="bold" fontFamily="Share Tech Mono,monospace">LOAD SHEET</text>
    <line x1="-17" y1="-20" x2="17" y2="-20" stroke="#C8E6C9" strokeWidth="1.5"/>
    <rect x="-4" y="-14" width="18" height="6" rx="1.5" fill="#C8E6C9"/>
    <path d="M-16,-11 L-12,-7 L-7,-16" fill="none" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="-4" y="-4"  width="18" height="6" rx="1.5" fill="#C8E6C9"/>
    <path d="M-16,-1  L-12,3  L-7,-6"  fill="none" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="-4" y="6"   width="18" height="6" rx="1.5" fill="#C8E6C9"/>
    <path d="M-16,9   L-12,13 L-7,4"   fill="none" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="-17" y1="18" x2="17" y2="18" stroke="#A5D6A7" strokeWidth="1.5"/>
    <text x="0" y="27" textAnchor="middle" fill="#388E3C" fontSize="5.5" fontFamily="Share Tech Mono,monospace">CAPTAIN SIGN</text>
  </>),
}
