/* ═══════════════════════════════════════════════════════
   WHICH OF WHICH? — script.js   v3
   Card structure:
     eyebrow  = media type label  e.g. "PRINT MEDIA"
     title    = media name        e.g. "NEWSPAPER"
     subhead  = the headline      e.g. "VP Sara: I'm running..."
     matter   = roleplay content  (as if it's the actual text)
     explain  = what JT/NJT means (shown on back as a tile)
═══════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────
   PARTICLE BACKGROUND
────────────────────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, dots;

  const COLORS = ['rgba(167,139,250,', 'rgba(196,181,253,', 'rgba(232,121,249,', 'rgba(139,92,246,'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function mkDot() {
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      a:  Math.random(),
      da: (Math.random() - 0.5) * 0.005,
      c:  COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function init() { resize(); dots = Array.from({length: 120}, mkDot); }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    dots.forEach(d => {
      d.x  += d.vx; d.y  += d.vy;
      d.a  += d.da;
      if (d.a <= 0 || d.a >= 1) d.da *= -1;
      if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.c + d.a + ')';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init(); draw();
})();

/* ──────────────────────────────────────────────────────
   SVG ILLUSTRATIONS
────────────────────────────────────────────────────── */
const SVG_TV_NEWS = `
<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="illus">
  <defs>
    <linearGradient id="tvbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0a1628"/>
      <stop offset="100%" stop-color="#0f0a28"/>
    </linearGradient>
    <linearGradient id="tvsk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f5c99a"/>
      <stop offset="100%" stop-color="#e8a87a"/>
    </linearGradient>
    <linearGradient id="tvdesk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e2d5a"/>
      <stop offset="100%" stop-color="#0f1830"/>
    </linearGradient>
  </defs>
  <rect width="400" height="320" fill="url(#tvbg)"/>
  <!-- studio glow floor -->
  <ellipse cx="200" cy="305" rx="200" ry="30" fill="rgba(109,40,217,0.18)"/>
  <!-- SCREEN -->
  <rect x="30" y="22" width="340" height="190" rx="10" fill="#071220" stroke="rgba(96,165,250,0.35)" stroke-width="1.5"/>
  <!-- world map blobs -->
  <g fill="rgba(96,165,250,0.18)">
    <path d="M60,80 Q90,60 130,75 Q160,55 195,70 Q230,55 260,72 Q295,58 320,78 Q340,90 330,120 Q310,140 280,130 Q250,145 220,128 Q190,145 155,130 Q120,145 90,128 Q60,115 60,80Z"/>
    <path d="M140,135 Q170,120 200,135 Q230,120 255,138 Q260,155 235,165 Q205,175 175,162 Q148,152 140,135Z"/>
    <path d="M295,125 Q315,118 335,130 Q340,145 320,152 Q298,148 295,125Z"/>
  </g>
  <!-- grid overlay on screen -->
  <g stroke="rgba(96,165,250,0.06)" stroke-width="0.8">
    <line x1="30" y1="60"  x2="370" y2="60"/>
    <line x1="30" y1="100" x2="370" y2="100"/>
    <line x1="30" y1="140" x2="370" y2="140"/>
    <line x1="30" y1="180" x2="370" y2="180"/>
    <line x1="100" y1="22" x2="100" y2="212"/>
    <line x1="200" y1="22" x2="200" y2="212"/>
    <line x1="300" y1="22" x2="300" y2="212"/>
  </g>
  <!-- BREAKING NEWS bar -->
  <rect x="30" y="186" width="340" height="26" fill="#b91c1c"/>
  <rect x="30" y="186" width="120" height="26" fill="#7f1d1d"/>
  <text x="90"  y="203" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="10" font-weight="900" fill="white" letter-spacing="1">BREAKING</text>
  <text x="245" y="203" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" fill="white">WHO INVESTIGATES NEW VIRUS WORLDWIDE</text>
  <!-- NEWS badge -->
  <rect x="36" y="28" width="52" height="20" rx="3" fill="#dc2626"/>
  <text x="62" y="42" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="11" font-weight="900" fill="white">NEWS</text>
  <!-- LIVE badge -->
  <rect x="320" y="28" width="44" height="20" rx="3" fill="rgba(0,0,0,0.6)" stroke="rgba(248,113,113,0.5)" stroke-width="1"/>
  <circle cx="329" cy="38" r="4" fill="#f87171">
    <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite"/>
  </circle>
  <text x="348" y="42" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="10" font-weight="900" fill="#fca5a5">LIVE</text>
  <!-- Anchor desk -->
  <rect x="55" y="240" width="290" height="52" rx="8" fill="url(#tvdesk)"/>
  <rect x="55" y="240" width="290" height="5" rx="3" fill="rgba(139,92,246,0.6)"/>
  <!-- Anchor figure -->
  <rect x="166" y="208" width="68" height="65" rx="6" fill="#1e3a6a"/>
  <rect x="180" y="208" width="40" height="30" rx="4" fill="#1e3a6a"/>
  <!-- blazer lapels -->
  <polygon points="188,220 200,245 185,220" fill="#162d52"/>
  <polygon points="212,220 200,245 215,220" fill="#162d52"/>
  <!-- shirt & tie -->
  <polygon points="198,218 200,238 202,218" fill="white" opacity="0.8"/>
  <polygon points="199,222 200,240 201,222" fill="#dc2626"/>
  <!-- head -->
  <circle cx="200" cy="198" r="20" fill="url(#tvsk)"/>
  <!-- hair -->
  <path d="M180,188 Q200,174 220,188 Q222,178 210,172 Q200,170 190,172 Q178,178 180,188Z" fill="#2c1206"/>
  <!-- eyes -->
  <ellipse cx="193" cy="197" rx="2.8" ry="2.2" fill="#2c1206"/>
  <ellipse cx="207" cy="197" rx="2.8" ry="2.2" fill="#2c1206"/>
  <rect x="191" y="193" width="4" height="2" rx="1" fill="#7c4b2a" opacity="0.5"/>
  <rect x="205" y="193" width="4" height="2" rx="1" fill="#7c4b2a" opacity="0.5"/>
  <!-- nose & mouth -->
  <ellipse cx="200" cy="202" rx="2" ry="1.5" fill="rgba(180,100,60,0.4)"/>
  <path d="M195,208 Q200,212 205,208" stroke="#c06040" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <!-- microphone on desk -->
  <rect x="218" y="228" width="3" height="18" rx="1.5" fill="#888"/>
  <ellipse cx="219.5" cy="227" rx="6" ry="4.5" fill="#555"/>
  <!-- papers on desk -->
  <rect x="158" y="253" width="32" height="20" rx="2" fill="white" opacity="0.85" transform="rotate(-3,174,263)"/>
  <line x1="161" y1="258" x2="185" y2="257" stroke="#bbb" stroke-width="0.8"/>
  <line x1="161" y1="262" x2="185" y2="261" stroke="#bbb" stroke-width="0.8"/>
  <line x1="161" y1="266" x2="180" y2="265" stroke="#bbb" stroke-width="0.8"/>
  <!-- ticker -->
  <rect x="0" y="298" width="400" height="22" fill="rgba(10,20,55,0.95)"/>
  <rect x="0" y="298" width="82" height="22" fill="#1d4ed8"/>
  <text x="41" y="313" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="8.5" font-weight="900" fill="white">WORLD HEALTH</text>
  <text x="245" y="313" font-family="Arial,sans-serif" font-size="8.5" fill="rgba(148,214,255,0.9)">NEW VIRUS STRAIN DETECTED  •  WHO DEPLOYS RESPONSE TEAM  •  GLOBAL ALERT</text>
</svg>`;

const SVG_PRESS_CONF = `
<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="illus">
  <defs>
    <linearGradient id="pcbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#100520"/>
      <stop offset="100%" stop-color="#06020f"/>
    </linearGradient>
    <linearGradient id="pcpod" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2a1260"/>
      <stop offset="100%" stop-color="#140930"/>
    </linearGradient>
    <linearGradient id="pcsk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3c08a"/>
      <stop offset="100%" stop-color="#d89060"/>
    </linearGradient>
    <linearGradient id="pcsuite" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0a1840"/>
      <stop offset="100%" stop-color="#06100e"/>
    </linearGradient>
  </defs>
  <rect width="400" height="320" fill="url(#pcbg)"/>
  <!-- stage glow -->
  <ellipse cx="200" cy="295" rx="200" ry="30" fill="rgba(109,40,217,0.22)"/>
  <ellipse cx="200" cy="170" rx="120" ry="80" fill="rgba(109,40,217,0.08)"/>
  <!-- back wall / curtain -->
  <rect x="0" y="0" width="400" height="220" fill="rgba(20,8,50,0.7)"/>
  <!-- curtain verticals -->
  <g fill="none" stroke="rgba(70,30,120,0.35)" stroke-width="1.5">
    <path d="M20,0  C30,80 10,140 20,220"/>
    <path d="M55,0  C65,80 45,140 55,220"/>
    <path d="M90,0  C100,80 80,140 90,220"/>
    <path d="M125,0 C135,80 115,140 125,220"/>
    <path d="M160,0 C170,80 150,140 160,220"/>
    <path d="M195,0 C205,80 185,140 195,220"/>
    <path d="M230,0 C240,80 220,140 230,220"/>
    <path d="M265,0 C275,80 255,140 265,220"/>
    <path d="M300,0 C310,80 290,140 300,220"/>
    <path d="M335,0 C345,80 325,140 335,220"/>
    <path d="M370,0 C380,80 360,140 370,220"/>
  </g>
  <!-- presidential seal on backdrop -->
  <circle cx="200" cy="100" r="48" fill="rgba(10,30,80,0.7)" stroke="rgba(96,165,250,0.25)" stroke-width="1"/>
  <circle cx="200" cy="100" r="38" fill="none" stroke="rgba(96,165,250,0.15)" stroke-width="1"/>
  <text x="200" y="94"  text-anchor="middle" font-family="Arial,sans-serif" font-size="8" fill="rgba(148,200,255,0.5)" letter-spacing="1">REPUBLIC OF THE</text>
  <text x="200" y="106" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="9" font-weight="900" fill="rgba(148,200,255,0.6)" letter-spacing="2">PHILIPPINES</text>
  <text x="200" y="118" text-anchor="middle" font-family="Arial,sans-serif" font-size="7.5" fill="rgba(148,200,255,0.4)">★ ★ ★</text>
  <!-- Flags -->
  <rect x="44" y="38" width="3" height="120" rx="1" fill="rgba(100,70,160,0.6)"/>
  <rect x="47" y="38" width="24" height="16" fill="#0038a8"/>
  <rect x="47" y="54" width="24" height="16" fill="#ce1126"/>
  <circle cx="53" cy="50" r="5" fill="#fcd116"/>
  <rect x="353" y="38" width="3" height="120" rx="1" fill="rgba(100,70,160,0.6)"/>
  <rect x="353" y="38" width="24" height="16" fill="#0038a8"/>
  <rect x="353" y="54" width="24" height="16" fill="#ce1126"/>
  <circle cx="359" cy="50" r="5" fill="#fcd116"/>
  <!-- Podium -->
  <polygon points="158,164 242,164 256,280 144,280" fill="url(#pcpod)"/>
  <polygon points="158,164 242,164 238,178 162,178" fill="rgba(139,92,246,0.35)"/>
  <rect x="158" y="162" width="84" height="4" rx="2" fill="rgba(196,181,253,0.55)"/>
  <!-- podium seal -->
  <circle cx="200" cy="215" r="22" fill="rgba(109,40,217,0.3)" stroke="rgba(139,92,246,0.4)" stroke-width="1.2"/>
  <text x="200" y="211" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="7" font-weight="900" fill="rgba(196,181,253,0.7)" letter-spacing="1">PHL</text>
  <text x="200" y="221" text-anchor="middle" font-family="Arial,sans-serif" font-size="6" fill="rgba(196,181,253,0.5)">OFFICE</text>
  <!-- mics -->
  <g fill="#777">
    <rect x="185" y="136" width="3" height="30" rx="1.5"/>
    <ellipse cx="186.5" cy="134" rx="5.5" ry="7" fill="#4a4a4a"/>
    <rect x="198" y="140" width="3" height="26" rx="1.5"/>
    <ellipse cx="199.5" cy="138" rx="4.5" ry="6" fill="#3a3a3a"/>
    <rect x="210" y="138" width="3" height="28" rx="1.5"/>
    <ellipse cx="211.5" cy="136" rx="5" ry="6.5" fill="#555"/>
  </g>
  <!-- mic flags -->
  <rect x="180" y="150" width="20" height="9" rx="1.5" fill="#dc2626"/>
  <text x="190" y="157" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="5.5" fill="white">ABC</text>
  <rect x="203" y="150" width="18" height="9" rx="1.5" fill="#1d4ed8"/>
  <text x="212" y="157" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="5.5" fill="white">TV</text>
  <!-- Speaker body -->
  <rect x="175" y="100" width="50" height="70" rx="6" fill="#1e3660"/>
  <!-- blazer -->
  <polygon points="192,112 200,138 184,112" fill="#162d52"/>
  <polygon points="208,112 200,138 216,112" fill="#162d52"/>
  <polygon points="199,110 200,135 201,110" fill="white" opacity="0.7"/>
  <polygon points="199,115 200,136 201,115" fill="#dc2626"/>
  <!-- head -->
  <circle cx="200" cy="88" r="21" fill="url(#pcsk)"/>
  <!-- hair -->
  <path d="M179,78 Q200,62 221,78 Q224,66 212,60 Q200,57 188,60 Q176,66 179,78Z" fill="#1c0e04"/>
  <!-- eyes -->
  <ellipse cx="193" cy="88" rx="2.5" ry="2" fill="#1c0e04"/>
  <ellipse cx="207" cy="88" rx="2.5" ry="2" fill="#1c0e04"/>
  <!-- mouth -->
  <path d="M196,96 Q200,100 204,96" stroke="#b05030" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <!-- Hands on podium -->
  <ellipse cx="168" cy="168" rx="11" ry="7" fill="url(#pcsk)"/>
  <ellipse cx="232" cy="168" rx="11" ry="7" fill="url(#pcsk)"/>
  <!-- press crowd silhouettes -->
  <g fill="rgba(30,10,60,0.9)">
    <ellipse cx="55"  cy="275" rx="20" ry="25"/>
    <ellipse cx="55"  cy="244" rx="13" ry="15"/>
    <ellipse cx="100" cy="278" rx="20" ry="25"/>
    <ellipse cx="100" cy="247" rx="13" ry="15"/>
    <ellipse cx="300" cy="276" rx="20" ry="25"/>
    <ellipse cx="300" cy="245" rx="13" ry="15"/>
    <ellipse cx="348" cy="278" rx="20" ry="25"/>
    <ellipse cx="348" cy="247" rx="13" ry="15"/>
  </g>
  <!-- cameras -->
  <rect x="40" y="234" width="22" height="14" rx="3" fill="#222"/>
  <rect x="60" y="237" width="8" height="8" rx="1" fill="#333"/>
  <circle cx="51" cy="241" r="4.5" fill="#111" stroke="#555" stroke-width="1"/>
  <rect x="88" y="236" width="22" height="14" rx="3" fill="#222"/>
  <circle cx="99" cy="243" r="4.5" fill="#111" stroke="#555" stroke-width="1"/>
  <!-- camera flashes -->
  <circle cx="51" cy="241" r="3" fill="white" opacity="0">
    <animate attributeName="opacity" values="0;0.9;0" dur="2.2s" begin="0s"   repeatCount="indefinite"/>
  </circle>
  <circle cx="99" cy="243" r="3" fill="white" opacity="0">
    <animate attributeName="opacity" values="0;0.9;0" dur="2.2s" begin="1.1s" repeatCount="indefinite"/>
  </circle>
  <circle cx="345" cy="243" r="3" fill="white" opacity="0">
    <animate attributeName="opacity" values="0;0.9;0" dur="2.2s" begin="0.5s" repeatCount="indefinite"/>
  </circle>
  <!-- LIVE badge -->
  <rect x="8" y="8" width="66" height="24" rx="4" fill="rgba(180,0,0,0.9)"/>
  <circle cx="20" cy="20" r="4.5" fill="white">
    <animate attributeName="opacity" values="1;0.15;1" dur="1s" repeatCount="indefinite"/>
  </circle>
  <text x="44" y="24" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="12" font-weight="900" fill="white">LIVE</text>
</svg>`;

/* ──────────────────────────────────────────────────────
   CARD DATA
   Structure per card:
     eyebrow = media type category label
     title   = name of the media type (big heading)
     subhead = the actual content headline / first line
     matter  = roleplay body text of that media
     explain = description shown on back tile (what JT/NJT means)
────────────────────────────────────────────────────── */
const CARDS = [
  {
    eyebrow:  "PRINT MEDIA",
    title:    "NEWSPAPER",
    photoType:"img",
    photo:    "photos/newspaper.jpg",
    subhead:  "VP Sara: I'm Running for President in 2028",
    matter:   `Vice President Sara Duterte formally declared her presidential bid yesterday at a press conference in Mandaue City. "I cannot kneel before each and every Filipino to beg for forgiveness. Instead, I offer my life, my strength, and my future in the service of our nation," Duterte said. Her announcement comes after months of speculation and amid the ongoing impeachment complaints filed against her office. The Office of the Vice President (OVP) was officially removed from the 2025 national budget following the decision.`,
    answer:   "Journalistic Text",
    type:     "journalistic",
    explain:  "📰  A newspaper is a classic form of Journalistic Text. It reports real, verified events using the 5 W's (Who, What, When, Where, Why), cites named sources, and follows strict editorial standards of accuracy, balance, and accountability to the public.",
    explainIcon: "📰"
  },
  {
    eyebrow:  "BROADCAST MEDIA",
    title:    "TV NEWS REPORT",
    photoType:"svg",
    svg:      null,
    subhead:  "WHO is Currently Investigating a New Virus Spreading Worldwide",
    matter:   `Good evening. I'm Anchor Maria Santos, reporting live from the WHO Global Health Briefing. The World Health Organization has confirmed tonight that a new respiratory virus strain — tentatively designated HV-9 — has been detected in at least 14 countries. WHO Director-General Dr. Adhanom addressed reporters, stating: "We are activating our Level 2 emergency response protocol. Member states are urged to increase surveillance at all major ports of entry." Health officials are urging the public to remain calm while monitoring further developments.`,
    answer:   "Journalistic Text",
    type:     "journalistic",
    explain:  "📺  A TV News Report is Journalistic Text delivered through broadcast media. News anchors present only verified, fact-checked information in real time, following journalistic ethics of truth, fairness, and public accountability. Every claim is sourced and confirmed before airing.",
    explainIcon: "📺"
  },
  {
    eyebrow:  "PRESS COVERAGE",
    title:    "NEWS PRESS CONFERENCE",
    photoType:"svg",
    svg:      null,
    subhead:  "ABC Network is Currently Live — Interview with the President of the Philippines",
    matter:   `[ABC ANCHOR]: Good afternoon, Mr. President. The public is asking — what concrete steps is the government taking on the rice shortage crisis?\n\n[PRESIDENT]: Thank you for that question. As of today, we have released 2 million sacks of NFA rice to local governments. Our target is to bring prices below ₱29 per kilo before the month ends. We are also in talks with Vietnam for an emergency importation agreement.\n\n[ABC ANCHOR]: Critics say the response has been too slow. Your reaction, sir?\n\n[PRESIDENT]: I understand the frustration. But I assure the Filipino people — we are working 24 hours a day to resolve this.`,
    answer:   "Journalistic Text",
    type:     "journalistic",
    explain:  "🎙️  A press conference is a primary source of Journalistic Text. Journalists attend to gather first-hand, credible statements from public officials. The questions asked and answers given become the basis of verified news reports, following strict standards of journalistic inquiry and public interest.",
    explainIcon: "🎙️"
  },
  {
    eyebrow:  "ENTERTAINMENT MEDIA",
    title:    "TV SERIES / NOVEL",
    photoType:"img",
    photo:    "photos/tv-series.jpg",
    subhead:  "What will happen when you fall in love with your best friend?",
    matter:   `Arkin never meant to fall in love with Via. She had been his person since the third grade — the one who showed up with chips during bad days, who knew every version of him. But one ordinary Tuesday, standing under the glow of the convenience store lights, he looked at her laughing and felt something shift inside his chest — something warm and terrifying and completely irreversible. He pressed his lips together and said nothing. Some things, he thought, are safer kept in the quiet.`,
    answer:   "Non-Journalistic Text",
    type:     "non-journalistic",
    explain:  "🎬  A TV series or novel is Non-Journalistic Text. It is a work of fiction or creative storytelling built to entertain, move emotions, or explore imagined worlds. It is not bound by facts, real events, or the obligation to inform the public — and does not follow journalistic standards of accuracy or verification.",
    explainIcon: "🎬"
  },
  {
    eyebrow:  "PERSONAL WRITING",
    title:    "DIARY / JOURNAL",
    photoType:"img",
    photo:    "photos/diary.jpg",
    subhead:  "Dear Diary, today is a good day.",
    matter:   `After two long years, we finally had a family reunion today and I can barely put into words how full my heart feels right now. Tita Cely flew in from Cebu. Kuya Renz brought his baby for the very first time. We laughed so hard during the photo booth session that my cheeks still hurt. There was lechon, endless sinigang, and Mom's puto that I've been craving since forever. For a few hours, time just… stopped. I want to hold onto this feeling for as long as I can. — Sxirey 🐇`,
    answer:   "Non-Journalistic Text",
    type:     "non-journalistic",
    explain:  "📔  A diary or personal journal is Non-Journalistic Text. It is private, reflective writing where a person records their own thoughts, feelings, and experiences — written for themselves, not the public. It carries no obligation to be objective, verifiable, or factually accountable.",
    explainIcon: "📔"
  }
];

// Assign SVGs
CARDS[1].svg = SVG_TV_NEWS;
CARDS[2].svg = SVG_PRESS_CONF;

/* ──────────────────────────────────────────────────────
   STATE
────────────────────────────────────────────────────── */
let deck       = [];
let currentIdx = 0;
let isFlipped  = false;

/* ──────────────────────────────────────────────────────
   SCREEN TRANSITIONS
────────────────────────────────────────────────────── */
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* ──────────────────────────────────────────────────────
   GAME
────────────────────────────────────────────────────── */
function startGame() {
  deck       = shuffle(CARDS);
  currentIdx = 0;
  isFlipped  = false;
  buildDots();
  loadCard(0);
  goTo('screen-game');
}
function restartGame() { startGame(); }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDots() {
  const row = document.getElementById('dot-row');
  row.innerHTML = '';
  deck.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'topbar-dot';
    d.id = `dot-${i}`;
    row.appendChild(d);
  });
}

function updateDots(idx) {
  deck.forEach((_, i) => {
    const d = document.getElementById(`dot-${i}`);
    if (!d) return;
    d.className = 'topbar-dot';
    if (i < idx)  d.classList.add('done');
    if (i === idx) d.classList.add('current');
  });
}

/* ──────────────────────────────────────────────────────
   LOAD CARD
────────────────────────────────────────────────────── */
function loadCard(idx) {
  const card = deck[idx];
  isFlipped  = false;

  // reset flip with small delay for re-entry animation
  const fc = document.getElementById('flashcard');
  fc.style.transition = 'none';
  fc.classList.remove('flipped');
  setTimeout(() => {
    fc.style.transition = '';
  }, 50);

  // reset typed text
  const typed = document.getElementById('typed-answer');
  typed.classList.remove('animate');
  typed.textContent = card.answer;

  // PHOTO AREA
  const photoArea = document.getElementById('card-photo-area');
  photoArea.innerHTML = '';
  if (card.photoType === 'svg') {
    photoArea.innerHTML = card.svg;
  } else {
    const img = document.createElement('img');
    img.alt = card.title;
    img.src = card.photo;
    photoArea.appendChild(img);
  }

  // FRONT TEXT
  document.getElementById('card-eyebrow').textContent = card.eyebrow;
  document.getElementById('card-title').textContent   = card.title;
  document.getElementById('card-subhead').textContent = card.subhead;
  document.getElementById('card-matter').textContent  = card.matter;

  // BACK
  const badge = document.getElementById('back-badge');
  badge.className = `back-badge ${card.type}`;
  document.getElementById('back-badge-text').textContent =
    card.type === 'journalistic' ? '✦ Journalistic Text' : '✦ Non-Journalistic Text';
  document.getElementById('back-explain-text').textContent = card.explain;
  document.getElementById('back-explain-icon').textContent = card.explainIcon;

  // PROGRESS
  document.getElementById('card-counter').textContent   = `${idx + 1} / ${deck.length}`;
  document.getElementById('progress-fill').style.width  = `${((idx + 1) / deck.length) * 100}%`;
  updateDots(idx);
}

/* ──────────────────────────────────────────────────────
   FLIP
────────────────────────────────────────────────────── */
function flipCard() {
  const fc = document.getElementById('flashcard');
  if (!isFlipped) {
    fc.classList.add('flipped');
    isFlipped = true;
    setTimeout(() => {
      document.getElementById('typed-answer').classList.add('animate');
    }, 500);
  } else {
    fc.classList.remove('flipped');
    isFlipped = false;
    const t = document.getElementById('typed-answer');
    t.classList.remove('animate');
  }
}

/* ──────────────────────────────────────────────────────
   NEXT
────────────────────────────────────────────────────── */
function nextCard() {
  if (currentIdx < deck.length - 1) {
    currentIdx++;
    loadCard(currentIdx);
  } else {
    goTo('screen-end');
  }
}

/* ──────────────────────────────────────────────────────
   CLICK CARD TO FLIP
────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('flashcard').addEventListener('click', flipCard);
});
