import React, { useState, useEffect, useRef } from "react";
import {
  Mountain, Coffee, Leaf, Train, MapPin, Check, X, ChevronLeft,
  QrCode, Gift, Clock, Navigation, Sparkles, ArrowRight,
  Milk, Landmark, Waves, Wrench, Sun, Ticket, Moon, CalendarPlus,
  Sprout, HeartHandshake, Calendar,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Design tokens — glacial alpine palette                             */
/* ------------------------------------------------------------------ */
const C = {
  bg: "#EFF4F2",
  surface: "#FFFFFF",
  ink: "#0E2A26",
  inkSoft: "#3C5A55",
  mist: "#7B948F",
  line: "#E1EAE7",
  glacier: "#0F9B8E",
  glacierDeep: "#0A6E66",
  glacierLite: "#7ED8CC",
  glacierWash: "#E2F3F0",
  glow: "#F0A860",
  glowDeep: "#DE8A3A",
  glowWash: "#FBEEDD",
};

const DISPLAY = "'Fraunces', Georgia, serif";
const BODY = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif";

/* ------------------------------------------------------------------ */
/*  Content — real Jungfrau-region discoveries                         */
/* ------------------------------------------------------------------ */
const DISCOVERIES = [
  {
    id: "saxettal", area: "Saxettal", title: "Das stille Tal",
    cat: "Wandern", Icon: Mountain, scene: "valley", mood: "day",
    dist: "20 Min. Postauto ab Wilderswil", duration: "2–3 Std.",
    story:
      "Ein Seitental, an dem fast alle vorbeifahren. Kein Souvenirstand, nur das Rauschen des Saxetbachs, ein paar Alphütten und Kühe, die dich kritisch mustern. Der Weg endet dort, wo das Postauto umkehrt – und die Ruhe anfängt.",
    reward: "Kaffee & Nussgipfel im Berghaus", RewardIcon: Coffee,
    partner: "Berghaus Saxeten",
  },
  {
    id: "habkern", area: "Habkern", title: "Käse, der noch riecht wie früher",
    cat: "Genuss", Icon: Milk, scene: "alp", mood: "morning",
    dist: "Bus 105 ab Interlaken Ost", duration: "1 Std.",
    story:
      "In der kleinen Alpkäserei wird noch im Kupferkessi gerührt. Du darfst zusehen, kosten und im Hofladen mitnehmen, was du willst – bezahlt wird in die Kasse des Vertrauens.",
    reward: "Ein Stück Bergkäse zum Mitnehmen", RewardIcon: Gift,
    partner: "Alpkäserei Habkern",
  },
  {
    id: "schynige", area: "Schynige Platte", title: "600 Alpenblumen, ein Zug von 1893",
    cat: "Natur", Icon: Leaf, scene: "garden", mood: "day",
    dist: "Nostalgiebahn ab Wilderswil", duration: "Halber Tag",
    story:
      "Oben wartet nicht der Jungfraujoch-Trubel, sondern ein Alpengarten mit über 600 Pflanzenarten und Eiger, Mönch und Jungfrau als Kulisse. Die historische Bahn ruckelt gemächlich – genau das ist der Punkt.",
    reward: "Regionales Produkt im Bergladen", RewardIcon: Gift,
    partner: "Alpengarten Schynige Platte",
  },
  {
    id: "iseltwald", area: "Iseltwald", title: "Türkis, wie unretuschiert",
    cat: "See & ÖV", Icon: Waves, scene: "lake", mood: "day",
    dist: "Kursschiff über den Brienzersee", duration: "Halber Tag",
    story:
      "Komm mit dem Schiff, nicht mit dem Auto – dann gehört dir der Steg für einen Moment fast allein. Das Wasser ist wirklich so türkis. Kein Filter nötig.",
    reward: "Hausgemachte Glace am Hafen", RewardIcon: Sun,
    partner: "Seehaus Iseltwald",
  },
  {
    id: "ballenberg", area: "Brienz", title: "Die Schweiz, bevor es Beton gab",
    cat: "Kultur", Icon: Landmark, scene: "village", mood: "morning",
    dist: "Bus ab Brienz", duration: "Ganzer Tag",
    story:
      "Über 100 originale Bauernhäuser aus allen Landesteilen, Handwerker bei der Arbeit, Tiere, Duft von Holzfeuer. Ein ganzer Tag vergeht hier, ohne dass du auf die Uhr schaust.",
    reward: "Kostenlose Handwerks-Führung", RewardIcon: Ticket,
    partner: "Freilichtmuseum Ballenberg",
  },
  {
    id: "lauterbrunnen", area: "Lauterbrunnen", title: "72 Wasserfälle, ein Tal",
    cat: "Natur", Icon: Waves, scene: "gorge", mood: "day",
    dist: "Zug ab Interlaken Ost", duration: "Halber Tag",
    story:
      "Alle kennen den Staubbachfall. Kaum jemand geht die 20 Minuten weiter zu den Trümmelbachfällen im Berginnern. Bleib bis zum letzten Bus – dann leert sich das Tal und wird wieder still.",
    reward: "Dessert im Talrestaurant", RewardIcon: Coffee,
    partner: "Restaurant Staubbach",
  },
  {
    id: "seeputzete", area: "Bönigen", title: "Seeputzete am Brienzersee",
    cat: "Mitmachen", Icon: HeartHandshake, scene: "lake", mood: "morning", giving: true,
    dist: "Bus 103 ab Interlaken Ost", duration: "3 Std.", date: "Sa, 18. Juli · 9–12 Uhr",
    story:
      "Zwei Stunden Ufer säubern, Seite an Seite mit Leuten aus dem Dorf – danach gemeinsames Znüni direkt am Wasser. Du hinterlässt die Region schöner, als du sie vorgefunden hast, und hörst nebenbei die besten Geschichten über den See.",
    reward: "Znüni am See + goldener Ort", RewardIcon: Gift,
    partner: "Uferputzete Bönigen",
  },
  {
    id: "neophyten", area: "Wilderswil", title: "Dem Springkraut an den Kragen",
    cat: "Mitmachen", Icon: Sprout, scene: "valley", mood: "morning", giving: true,
    dist: "Zug bis Wilderswil", duration: "Halber Tag", date: "Mi, 22. Juli · 14–17 Uhr",
    story:
      "Das Drüsige Springkraut blüht hübsch – und verdrängt alles Heimische an den Bachufern. Unter Anleitung des Naturschutzvereins ziehst du es dort raus, wo es sich breitmacht. Ehrliche Arbeit mit direkter Wirkung, und du lernst die Pflanzenwelt der Region von einer Seite kennen, die kein Reiseführer zeigt.",
    reward: "Älpler-Znacht mit dem Verein", RewardIcon: Gift,
    partner: "Naturschutzverein Bödeli",
  },
  {
    id: "repair", area: "Interlaken", title: "Reparieren statt wegwerfen",
    cat: "Mitmachen", Icon: Wrench, scene: "village", mood: "evening", giving: true,
    dist: "Zu Fuss im Zentrum", duration: "1–2 Std.", date: "Sa, 1. Aug · 10–16 Uhr",
    story:
      "Jeden ersten Samstag flicken Freiwillige, was kaputt ist – deine Regenjacke, den Rucksack, das Velo. Bring etwas mit, bleib auf einen Tee und lern Leute kennen, die hier wohnen.",
    reward: "Kleines regionales Geschenk", RewardIcon: Gift,
    partner: "Repair Café Interlaken",
  },
  {
    id: "beatenberg", area: "Beatenberg", title: "Der Balkon über dem Thunersee",
    cat: "Ruhe", Icon: Sun, scene: "lake", mood: "evening",
    dist: "Standseilbahn ab Beatenbucht", duration: "Halber Tag",
    story:
      "Ein Sonnenterrassen-Dorf ohne Durchgangsverkehr. Auf dem Niederhorn siehst du bei Dämmerung Steinböcke – und den ganzen See in Gold.",
    reward: "Bergkaffee mit Aussicht", RewardIcon: Coffee,
    partner: "Bergrestaurant Niederhorn",
  },
  {
    id: "harder", area: "Harder Kulm", title: "Dein Hausberg",
    cat: "Aussicht", Icon: Mountain, scene: "valley", mood: "morning",
    dist: "Standseilbahn ab Interlaken", duration: "2 Std.",
    story:
      "Der Klassiker – und ein guter Startpunkt. Von der Aussichtsplattform siehst du beide Seen und weisst am Ende, wohin du als Nächstes willst.",
    reward: "Bereits entdeckt", RewardIcon: Check,
    partner: "Harder Kulm",
  },
];

const byId = (id) => DISCOVERIES.find((d) => d.id === id);

const POS = {
  beatenberg: { x: 22, y: 20 },
  habkern: { x: 55, y: 15 },
  harder: { x: 46, y: 38 },
  repair: { x: 40, y: 50 },
  schynige: { x: 70, y: 55 },
  saxettal: { x: 38, y: 72 },
  lauterbrunnen: { x: 52, y: 86 },
  iseltwald: { x: 78, y: 40 },
  ballenberg: { x: 88, y: 26 },
  seeputzete: { x: 62, y: 30 },
  neophyten: { x: 26, y: 60 },
};

/* ------------------------------------------------------------------ */
/*  Living alpine scenes — clouds drift, water shimmers, birds float   */
/* ------------------------------------------------------------------ */
const SKY = {
  morning: ["#DCEFEC", "#F3E4CE"],
  day: ["#CDEAE6", "#EAF6F3"],
  evening: ["#F4D9BE", "#E8B79A"],
};

function Cloud({ x, y, s = 1, dur = 26, delay = 0, o = 0.85 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g className="ll-drift" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
        <ellipse cx="0" cy="0" rx="26" ry="9" fill="#FFFFFF" />
        <ellipse cx="18" cy="-5" rx="16" ry="8" fill="#FFFFFF" />
        <ellipse cx="-16" cy="-3" rx="13" ry="7" fill="#FFFFFF" />
      </g>
    </g>
  );
}

function Birds({ x, y, s = 1, dur = 18, o = 0.75 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g className="ll-drift" style={{ animationDuration: `${dur}s` }}
        stroke="#2E4B46" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M0 0 q4 -4 8 0 q4 -4 8 0" />
        <path d="M22 6 q3 -3 6 0 q3 -3 6 0" />
      </g>
    </g>
  );
}

function AlpineScene({ variant = "valley", mood = "day", round = 0, still = false, flock = false }) {
  const [c1, c2] = SKY[mood] || SKY.day;
  const gid = `sky-${variant}-${mood}-${round}`;
  const wid = `wat-${variant}-${mood}-${round}`;
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <linearGradient id={wid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.glacierLite} />
          <stop offset="100%" stopColor={C.glacierDeep} />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${gid})`} />
      {mood === "evening" && (
        <circle className={still ? "" : "ll-breathe"} cx="310" cy="66" r="26" fill="#F6C68A" opacity="0.9" />
      )}
      {mood === "morning" && <circle cx="90" cy="56" r="20" fill="#FBEBC8" opacity="0.9" />}

      {!still && (
        <>
          <Cloud x={70} y={52} s={0.9} dur={30} o={0.75} />
          <Cloud x={250} y={34} s={1.15} dur={38} delay={-12} o={0.6} />
          <Birds x={150} y={62} />
          {flock && <Cloud x={178} y={80} s={0.65} dur={34} delay={-6} o={0.5} />}
          {flock && <Birds x={208} y={38} s={0.85} dur={25} o={0.65} />}
          {flock && <Birds x={162} y={102} s={0.6} dur={21} o={0.5} />}
        </>
      )}

      {/* far ridge */}
      <path d="M0 150 L60 96 L110 140 L170 84 L235 138 L300 92 L360 132 L400 108 L400 240 L0 240 Z"
        fill="#9FC3BD" opacity="0.55" />
      {/* mid ridge */}
      <path d="M0 176 L70 120 L130 164 L200 104 L270 158 L340 120 L400 158 L400 240 L0 240 Z"
        fill="#5E938C" opacity="0.8" />
      {/* snow caps */}
      <path d="M200 104 L214 116 L200 122 L186 116 Z" fill="#F4FAF9" opacity="0.9" />
      <path d="M70 120 L82 130 L70 135 L59 130 Z" fill="#F4FAF9" opacity="0.85" />

      {variant === "lake" && (
        <>
          <path d="M0 190 L400 190 L400 240 L0 240 Z" fill={`url(#${wid})`} />
          {[0, 1, 2].map((i) => (
            <path key={i} className={still ? "" : "ll-shimmer"}
              style={{ animationDelay: `${i * 0.9}s` }}
              d={`M${30 + i * 120} ${204 + i * 10} q30 -6 60 0 t60 0`}
              stroke="#D8F2ED" strokeWidth="2" fill="none" />
          ))}
        </>
      )}
      {variant === "valley" && (
        <>
          <path d="M0 186 L400 186 L400 240 L0 240 Z" fill="#4E8B6E" />
          <path d="M0 200 Q200 180 400 200 L400 240 L0 240 Z" fill="#3C7659" />
        </>
      )}
      {variant === "alp" && (
        <>
          <path d="M0 182 L400 182 L400 240 L0 240 Z" fill="#6BA07E" />
          <g transform="translate(250 158)">
            <rect x="0" y="8" width="34" height="20" fill="#8A5A3B" />
            <path d="M-4 8 L17 -4 L38 8 Z" fill="#6E4429" />
            <rect x="12" y="16" width="9" height="12" fill="#3C2415" />
          </g>
          <circle cx="80" cy="205" r="3" fill="#E9F3EC" />
          <circle cx="120" cy="215" r="3" fill="#E9F3EC" />
        </>
      )}
      {variant === "garden" && (
        <>
          <path d="M0 184 L400 184 L400 240 L0 240 Z" fill="#5C9773" />
          {[40, 90, 150, 210, 260, 320, 360].map((x, i) => (
            <g key={i} transform={`translate(${x} ${205 + (i % 2) * 12})`}>
              <line x1="0" y1="0" x2="0" y2="10" stroke="#3C7659" strokeWidth="2" />
              <circle className={still ? "" : "ll-sway"} style={{ animationDelay: `${i * 0.35}s` }}
                cx="0" cy="-2" r="4" fill={i % 2 ? C.glow : "#E4739A"} />
            </g>
          ))}
        </>
      )}
      {variant === "village" && (
        <>
          <path d="M0 184 L400 184 L400 240 L0 240 Z" fill="#5E938C" />
          {[[60, 168], [120, 176], [300, 172]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x="0" y="6" width="28" height="16" fill="#B98A5E" />
              <path d="M-3 6 L14 -3 L31 6 Z" fill="#8A5A3B" />
            </g>
          ))}
        </>
      )}
      {variant === "gorge" && (
        <>
          <path d="M0 90 L120 90 L150 240 L0 240 Z" fill="#4B6E68" />
          <path d="M400 90 L280 90 L250 240 L400 240 Z" fill="#3F5F5A" />
          <path d="M180 120 Q200 118 220 120 L214 240 L186 240 Z" fill={`url(#${wid})`} opacity="0.92" />
          <path className={still ? "" : "ll-shimmer"} d="M186 150 L214 150" stroke="#D8F2ED" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Topographic island — with draw-on animation for fresh discoveries  */
/* ------------------------------------------------------------------ */
const BLOB =
  "M50 6 C71 5 93 19 95 43 C97 67 84 93 56 96 C29 99 8 83 6 55 C4 29 27 7 50 6 Z";

function ContourIsland({ x, y, size = 74, discovered, justFound, giving, label }) {
  const rings = [1, 0.72, 0.46];
  const main = giving ? C.glowDeep : C.glacier;
  const wash = giving ? C.glowWash : C.glacierWash;
  return (
    <g transform={`translate(${x} ${y})`}>
      {justFound && (
        <circle className="ll-ring" cx={size / 2} cy={size / 2} r={size * 0.6}
          fill="none" stroke={main} strokeWidth="2" />
      )}
      {rings.map((s, i) => (
        <g key={i}
          transform={`translate(${(size * (1 - s)) / 2} ${(size * (1 - s)) / 2}) scale(${(size / 100) * s})`}>
          <path
            d={BLOB}
            pathLength="1"
            className={justFound ? "ll-drawpath" : ""}
            style={justFound ? { animationDelay: `${i * 0.18}s` } : undefined}
            fill={discovered ? (i === 0 ? wash : "none") : "none"}
            stroke={discovered ? main : "#C4D6D1"}
            strokeWidth={discovered ? 2.4 : 1.6}
            opacity={discovered ? (i === 0 ? 1 : 0.55) : 0.7}
          />
        </g>
      ))}
      {discovered && (
        <g transform={`translate(${size / 2 - 9} ${size / 2 - 9})`}>
          <g className={justFound ? "ll-pop-late" : ""}>
            <circle cx="9" cy="9" r="11" fill={main} />
            <path d="M4.5 9.5 L7.5 12.5 L13.5 6" stroke="#fff" strokeWidth="2.2"
              fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}
      <text x={size / 2} y={size + 13} textAnchor="middle"
        style={{ fontSize: 10, fontWeight: 600, fill: discovered ? C.ink : C.mist }}>
        {label}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Atoms                                                              */
/* ------------------------------------------------------------------ */
const Chip = ({ Icon, children, tone = "glacier" }) => {
  const map = {
    glacier: { bg: C.glacierWash, fg: C.glacierDeep },
    glow: { bg: C.glowWash, fg: C.glowDeep },
    ghost: { bg: "rgba(255,255,255,0.88)", fg: C.ink },
  };
  const t = map[tone];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: t.bg, color: t.fg, padding: "5px 10px",
      borderRadius: 999, fontSize: 12, fontWeight: 600,
      backdropFilter: "blur(6px)",
    }}>
      {Icon && <Icon size={13} strokeWidth={2.4} />}
      {children}
    </span>
  );
};

function useCountUp(target, dur = 750) {
  const [v, setV] = useState(0);
  const prev = useRef(0);
  useEffect(() => {
    const from = prev.current;
    prev.current = target;
    if (from === target) { setV(target); return; }
    const t0 = performance.now();
    let raf;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(from + (target - from) * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, dur]);
  return v;
}

/* ------------------------------------------------------------------ */
/*  Welcome — staged entrance                                          */
/* ------------------------------------------------------------------ */
function Welcome({ onStart }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <AlpineScene variant="lake" mood="evening" round={9} flock />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(14,42,38,0) 26%, rgba(14,42,38,0.78) 100%)",
        }} />
      </div>
      <div style={{ position: "relative", marginTop: "auto", padding: "0 26px 42px" }}>
        <div className="ll-rise" style={{ animationDelay: "0.06s", marginBottom: 6 }}>
          <span style={{ fontFamily: DISPLAY, fontStyle: "italic", fontWeight: 600, fontSize: 22, color: "#fff", letterSpacing: -0.2 }}>
            Linger Longer
          </span>
        </div>
        <div className="ll-rise" style={{
          animationDelay: "0.14s",
          display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14,
          color: "#fff", opacity: 0.85, fontSize: 11, fontWeight: 700, letterSpacing: 1.2,
        }}>
          <MapPin size={12} /> JUNGFRAU REGION · PILOT
        </div>
        <h1 style={{ margin: 0, color: "#fff" }}>
          <span className="ll-rise" style={{ animationDelay: "0.22s", display: "block", fontFamily: DISPLAY, fontWeight: 600, fontSize: 44, lineHeight: 1.04, letterSpacing: -1 }}>Bleib.</span>
          <span className="ll-rise" style={{ animationDelay: "0.34s", display: "block", fontFamily: DISPLAY, fontWeight: 600, fontSize: 44, lineHeight: 1.04, letterSpacing: -1 }}>Entdecke</span>
          <span className="ll-rise" style={{ animationDelay: "0.46s", display: "block", fontFamily: DISPLAY, fontStyle: "italic", fontWeight: 600, fontSize: 44, lineHeight: 1.04, letterSpacing: -1, color: C.glacierLite }}>das Verborgene.</span>
        </h1>
        <p className="ll-rise" style={{ animationDelay: "0.6s", color: "rgba(255,255,255,0.88)", fontSize: 15.5, lineHeight: 1.55, margin: "16px 0 26px", maxWidth: 300 }}>
          Die stille Seite der Region – die 95 % der Tagesgäste nie sehen. Ein Ort nach dem anderen.
        </p>
        <button onClick={onStart} className="ll-rise ll-press" style={{
          animationDelay: "0.74s",
          width: "100%", background: "#fff", color: C.ink, border: "none",
          borderRadius: 16, padding: "16px", fontSize: 16, fontWeight: 700, fontFamily: BODY,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          cursor: "pointer", boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
        }}>
          Los geht’s <ArrowRight size={18} strokeWidth={2.6} />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Home                                                               */
/* ------------------------------------------------------------------ */
function greeting() {
  const h = new Date().getHours();
  if (h < 11) return { text: "Guten Morgen", Icon: Sun, wx: "14° · klar" };
  if (h < 18) return { text: "Schönen Tag", Icon: Sun, wx: "18° · sonnig" };
  return { text: "Guten Abend", Icon: Moon, wx: "12° · klare Nacht" };
}

function DiscoveryCard({ d, big, onOpen, delay = 0 }) {
  return (
    <button onClick={onOpen} className="ll-card ll-rise" style={{
      animationDelay: `${delay}s`,
      display: "block", width: "100%", textAlign: "left", padding: 0,
      border: "none", background: C.surface, borderRadius: 22, overflow: "hidden",
      boxShadow: "0 8px 24px rgba(14,42,38,0.08)", cursor: "pointer", fontFamily: BODY,
    }}>
      <div style={{ position: "relative", height: big ? 190 : 116 }}>
        <AlpineScene variant={d.scene} mood={d.mood} round={d.id.length} flock={big} />
        <div style={{ position: "absolute", top: 12, left: 12 }}>
          <Chip Icon={d.Icon} tone="ghost">{d.cat}</Chip>
        </div>
      </div>
      <div style={{ padding: big ? "16px 16px 18px" : "12px 14px 14px" }}>
        <h3 style={{ margin: 0, fontSize: big ? 21 : 15.5, fontWeight: big ? 600 : 700, color: C.ink, letterSpacing: -0.4, lineHeight: 1.15, fontFamily: big ? DISPLAY : BODY }}>
          {d.title}
        </h3>
        {big && (
          <p style={{ margin: "7px 0 0", fontSize: 14, color: C.inkSoft, lineHeight: 1.45 }}>
            {d.story.split(". ")[0]}.
          </p>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: big ? 14 : 9, flexWrap: "wrap" }}>
          <Chip Icon={d.RewardIcon} tone="glow">{d.reward}</Chip>
        </div>
      </div>
    </button>
  );
}

function SmallCard({ d, onOpen, delay = 0 }) {
  return (
    <button onClick={() => onOpen(d.id)} className="ll-card ll-rise" style={{
      animationDelay: `${delay}s`,
      display: "flex", gap: 12, alignItems: "center", width: "100%", textAlign: "left",
      border: "none", background: C.surface, borderRadius: 18, padding: 10,
      boxShadow: "0 4px 14px rgba(14,42,38,0.06)", cursor: "pointer", fontFamily: BODY,
    }}>
      <div style={{ width: 78, height: 68, borderRadius: 13, overflow: "hidden", flexShrink: 0 }}>
        <AlpineScene variant={d.scene} mood={d.mood} round={d.id.length + 1} still />
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 11.5, color: d.giving ? C.glowDeep : C.glacierDeep, fontWeight: 700 }}>{d.cat}</div>
        <div style={{ fontSize: 14.5, fontWeight: 700, color: C.ink, lineHeight: 1.2, marginTop: 2 }}>{d.title}</div>
        <div style={{ fontSize: 12, color: d.date ? C.glowDeep : C.mist, marginTop: 3, display: "flex", alignItems: "center", gap: 4, fontWeight: d.date ? 700 : 400 }}>
          {d.date ? <Calendar size={11} /> : <Navigation size={11} />} {d.date || d.area}
        </div>
      </div>
      <ArrowRight size={17} color={C.mist} style={{ flexShrink: 0 }} />
    </button>
  );
}

function Home({ onOpen }) {
  const hero = byId("saxettal");
  const nearby = ["habkern", "iseltwald", "lauterbrunnen"].map(byId);
  const mitmachen = ["seeputzete", "neophyten"].map(byId);
  const g = greeting();
  return (
    <div style={{ padding: "8px 18px 24px" }}>
      <div className="ll-rise" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", margin: "8px 0 20px" }}>
        <div>
          <div style={{ fontSize: 13, color: C.mist, fontWeight: 600 }}>{g.text} 👋</div>
          <div style={{ fontSize: 23, fontWeight: 600, color: C.ink, letterSpacing: -0.4, marginTop: 2, fontFamily: DISPLAY }}>
            Interlaken
          </div>
          <div style={{ fontSize: 12, color: C.glacierDeep, fontWeight: 700, marginTop: 3 }}>
            Tag 2 von 4 deiner Reise
          </div>
        </div>
        <Chip Icon={g.Icon} tone="ghost">{g.wx}</Chip>
      </div>

      <div className="ll-rise" style={{ animationDelay: "0.08s", display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: C.ink, letterSpacing: -0.3 }}>
          Dein Abenteuer heute
        </h2>
        <span style={{ fontSize: 12, color: C.glacierDeep, fontWeight: 600 }}>auf dich zugeschnitten</span>
      </div>
      <DiscoveryCard d={hero} big onOpen={() => onOpen(hero.id)} delay={0.14} />

      <h2 className="ll-rise" style={{ animationDelay: "0.22s", margin: "26px 0 12px", fontSize: 17, fontWeight: 700, color: C.ink, letterSpacing: -0.3 }}>
        Auch in der Nähe
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {nearby.map((d, i) => (
          <SmallCard key={d.id} d={d} onOpen={onOpen} delay={0.28 + i * 0.07} />
        ))}
      </div>

      <div className="ll-rise" style={{ animationDelay: "0.44s", display: "flex", alignItems: "center", gap: 7, margin: "26px 0 4px" }}>
        <HeartHandshake size={17} color={C.glowDeep} strokeWidth={2.4} />
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: C.ink, letterSpacing: -0.3 }}>
          Gib etwas zurück
        </h2>
      </div>
      <p className="ll-rise" style={{ animationDelay: "0.46s", margin: "0 0 12px", fontSize: 12.5, color: C.mist }}>
        Mitmach-Momente mit Leuten von hier – diese Orte färben sich gold auf deiner Karte.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {mitmachen.map((d, i) => (
          <SmallCard key={d.id} d={d} onOpen={onOpen} delay={0.5 + i * 0.07} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Map — pins drop in                                                 */
/* ------------------------------------------------------------------ */
function MapScreen({ discovered, onOpen }) {
  return (
    <div style={{ padding: "8px 0 0" }}>
      <div className="ll-rise" style={{ padding: "8px 18px 12px" }}>
        <div style={{ fontSize: 23, fontWeight: 600, color: C.ink, letterSpacing: -0.4, fontFamily: DISPLAY }}>Entdecken</div>
        <div style={{ display: "flex", gap: 8, marginTop: 12, overflowX: "auto" }}>
          {["Alle", "Zu Fuss", "Mit ÖV", "Heute offen"].map((f, i) => (
            <span key={f} className="ll-press" style={{
              whiteSpace: "nowrap", padding: "7px 13px", borderRadius: 999, fontSize: 12.5, fontWeight: 600,
              background: i === 0 ? C.ink : "#fff", color: i === 0 ? "#fff" : C.inkSoft,
              border: `1px solid ${i === 0 ? C.ink : C.line}`, cursor: "pointer",
            }}>{f}</span>
          ))}
        </div>
      </div>

      <div className="ll-rise" style={{ animationDelay: "0.08s", position: "relative", margin: "6px 14px", borderRadius: 22, overflow: "hidden", height: 430, background: "#E8F0EE", border: `1px solid ${C.line}` }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i}
              d={`M0 ${20 + i * 16} Q 30 ${8 + i * 16} 55 ${22 + i * 16} T 100 ${16 + i * 16}`}
              fill="none" stroke="#C9DED8" strokeWidth="0.6" opacity="0.8" />
          ))}
          <path d="M0 70 Q40 60 100 74 L100 100 L0 100 Z" fill="#DCEBE7" opacity="0.7" />
        </svg>

        {DISCOVERIES.filter((d) => POS[d.id]).map((d, i) => {
          const p = POS[d.id];
          const done = discovered.has(d.id);
          const main = d.giving ? C.glowDeep : C.glacierDeep;
          const fillDone = d.giving ? C.glowDeep : C.glacier;
          return (
            <button key={d.id} onClick={() => onOpen(d.id)} style={{
              position: "absolute", left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-100%)",
              border: "none", background: "transparent", cursor: "pointer", padding: 0,
            }}>
              <div className="ll-drop" style={{ animationDelay: `${0.15 + i * 0.06}s` }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50% 50% 50% 2px",
                  transform: "rotate(45deg)",
                  background: done ? fillDone : "#fff",
                  border: `2px solid ${done ? fillDone : main}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 10px rgba(14,42,38,0.18)",
                }}>
                  <div style={{ transform: "rotate(-45deg)", display: "flex" }}>
                    <d.Icon size={15} strokeWidth={2.4} color={done ? "#fff" : main} />
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        <div style={{ position: "absolute", left: "42%", top: "46%", transform: "translate(-50%,-50%)" }}>
          <div className="ll-pulse" style={{ width: 16, height: 16, borderRadius: "50%", background: C.glow, border: "3px solid #fff" }} />
        </div>
      </div>
      <p className="ll-rise" style={{ animationDelay: "0.5s", textAlign: "center", fontSize: 12, color: C.mist, margin: "10px 20px 20px" }}>
        Tippe auf einen Ort, um ihn zu entdecken.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Passport — count-up, animated map, linger nudge                    */
/* ------------------------------------------------------------------ */
function Passport({ discovered, lastFound, onRedeem, onExplore }) {
  const total = Object.keys(POS).length;
  const done = [...discovered].filter((id) => POS[id]).length;
  const shown = useCountUp(done);
  const pct = Math.round((done / total) * 100);
  const doneList = DISCOVERIES.filter((d) => discovered.has(d.id));
  const remaining = total - done;

  return (
    <div style={{ padding: "8px 18px 24px" }}>
      <div className="ll-rise" style={{ margin: "8px 0 4px", fontSize: 23, fontWeight: 600, color: C.ink, letterSpacing: -0.4, fontFamily: DISPLAY }}>
        Deine Reise
      </div>
      <p className="ll-rise" style={{ margin: "0 0 16px", fontSize: 13.5, color: C.inkSoft }}>
        Jeder Ort, den du erlebst, färbt ein Stück Region ein.
      </p>

      <div className="ll-rise" style={{ animationDelay: "0.07s", display: "flex", gap: 12, marginBottom: 14 }}>
        <div style={{ flex: 1, background: C.ink, borderRadius: 18, padding: "16px 16px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -20, top: -20, width: 90, height: 90, borderRadius: "50%", border: `1.5px solid rgba(126,216,204,0.25)` }} />
          <div style={{ position: "absolute", right: -6, top: -6, width: 60, height: 60, borderRadius: "50%", border: `1.5px solid rgba(126,216,204,0.2)` }} />
          <div style={{ color: C.glacierLite, fontSize: 12, fontWeight: 600 }}>Entdeckt</div>
          <div style={{ color: "#fff", fontSize: 30, fontWeight: 600, marginTop: 2, fontFamily: DISPLAY }}>
            {shown}<span style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", fontFamily: BODY, fontWeight: 500 }}> / {total} Orte</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.15)", borderRadius: 99, marginTop: 12, overflow: "hidden" }}>
            <div style={{ width: `${pct}%`, height: "100%", background: C.glacierLite, borderRadius: 99, transition: "width .8s cubic-bezier(.2,.8,.2,1)" }} />
          </div>
        </div>
        <div style={{ width: 108, background: C.glowWash, borderRadius: 18, padding: "16px 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Train size={18} color={C.glowDeep} strokeWidth={2.4} />
          <div style={{ color: C.glowDeep, fontSize: 12.5, fontWeight: 700, marginTop: 8, lineHeight: 1.25 }}>
            Mit dem Zug angereist
          </div>
        </div>
      </div>

      {/* signature contour map */}
      <div className="ll-rise" style={{ animationDelay: "0.14s", background: C.surface, borderRadius: 22, padding: "18px 8px 8px", boxShadow: "0 6px 20px rgba(14,42,38,0.06)", marginBottom: 14 }}>
        <svg viewBox="0 0 320 300" style={{ width: "100%", height: "auto", display: "block" }}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M10 ${60 + i * 70} Q 160 ${30 + i * 70} 310 ${70 + i * 70}`}
              fill="none" stroke={C.line} strokeWidth="1.4" />
          ))}
          {Object.entries(POS).map(([id, p]) => (
            <ContourIsland key={id}
              x={(p.x / 100) * 250 + 10}
              y={(p.y / 100) * 250 + 6}
              size={62}
              discovered={discovered.has(id)}
              justFound={id === lastFound}
              giving={!!byId(id).giving}
              label={byId(id).area}
            />
          ))}
        </svg>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", padding: "4px 0 10px", fontSize: 11, color: C.mist, fontWeight: 600 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: C.glacier }} />entdeckt
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: C.glowDeep }} />etwas zurückgegeben
          </span>
        </div>
      </div>

      {/* linger nudge — the mission, made visible */}
      <div className="ll-rise" style={{
        animationDelay: "0.2s",
        background: `linear-gradient(135deg, ${C.glacierDeep}, ${C.glacier})`,
        borderRadius: 20, padding: "18px 18px", marginBottom: 20,
        boxShadow: "0 10px 26px rgba(10,110,102,0.28)",
      }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 40, height: 40, borderRadius: 13, background: "rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <CalendarPlus size={20} color="#fff" strokeWidth={2.2} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#fff", fontSize: 16.5, fontWeight: 600, fontFamily: DISPLAY, letterSpacing: -0.2 }}>
              Einen Tag länger?
            </div>
            <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, lineHeight: 1.45, marginTop: 4 }}>
              Dir bleiben 2 Tage – aber noch {remaining} unentdeckte Orte. Das Lauterbrunnental wartet.
            </div>
          </div>
        </div>
        <button onClick={onExplore} className="ll-press" style={{
          marginTop: 14, width: "100%", background: "rgba(255,255,255,0.95)", color: C.glacierDeep,
          border: "none", borderRadius: 13, padding: "11px", fontSize: 13.5, fontWeight: 700,
          cursor: "pointer", fontFamily: BODY,
        }}>
          Zeig mir, was ich verpasse
        </button>
      </div>

      <h3 className="ll-rise" style={{ animationDelay: "0.26s", margin: "4px 0 12px", fontSize: 16, fontWeight: 700, color: C.ink }}>
        Belohnungen zum Einlösen
      </h3>
      {doneList.filter((d) => d.id !== "harder").length === 0 && (
        <p style={{ fontSize: 13, color: C.mist }}>Noch nichts freigeschaltet – entdecke deinen ersten Ort.</p>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {doneList.filter((d) => d.id !== "harder").map((d, i) => (
          <button key={d.id} onClick={() => onRedeem(d.id)} className="ll-press ll-rise" style={{
            animationDelay: `${0.3 + i * 0.06}s`,
            display: "flex", alignItems: "center", gap: 12, width: "100%", textAlign: "left",
            border: `1px solid ${C.glowWash}`, background: C.glowWash, borderRadius: 16, padding: 12,
            cursor: "pointer", fontFamily: BODY,
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <d.RewardIcon size={19} color={C.glowDeep} strokeWidth={2.2} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.ink }}>{d.reward}</div>
              <div style={{ fontSize: 12, color: C.glowDeep, marginTop: 1 }}>{d.partner}</div>
            </div>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: C.glowDeep, whiteSpace: "nowrap" }}>Einlösen →</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Detail sheet — parallax header                                     */
/* ------------------------------------------------------------------ */
function DetailSheet({ d, discovered, onClose, onCheckin }) {
  const done = discovered.has(d.id);
  const [sy, setSy] = useState(0);
  return (
    <div className="ll-sheet" style={{ position: "absolute", inset: 0, background: C.bg, zIndex: 40 }}>
      <div onScroll={(e) => setSy(e.currentTarget.scrollTop)}
        style={{ position: "absolute", inset: 0, overflowY: "auto" }}>
        <div style={{ position: "relative", height: 280, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${Math.min(sy * 0.42, 110)}px) scale(${1 + Math.min(sy, 60) * 0.001})` }}>
            <AlpineScene variant={d.scene} mood={d.mood} round={d.id.length} />
          </div>
        </div>
        <div style={{ padding: "20px 20px 130px", marginTop: -24, background: C.bg, borderRadius: "24px 24px 0 0", position: "relative", minHeight: 480 }}>
          <div style={{ width: 40, height: 5, borderRadius: 99, background: C.line, margin: "-6px auto 14px" }} />
          <Chip Icon={d.Icon}>{d.cat}</Chip>
          <h1 style={{ margin: "12px 0 0", fontSize: 28, fontWeight: 600, color: C.ink, letterSpacing: -0.6, lineHeight: 1.12, fontFamily: DISPLAY }}>
            {d.title}
          </h1>
          <div style={{ display: "flex", gap: 10, margin: "14px 0 18px", flexWrap: "wrap", alignItems: "center" }}>
            {d.date && <Chip Icon={Calendar} tone="glow">{d.date}</Chip>}
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: C.inkSoft }}>
              <Train size={15} color={C.glacier} /> {d.dist}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: C.inkSoft }}>
              <Clock size={15} color={C.glacier} /> {d.duration}
            </span>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: C.inkSoft, margin: 0 }}>{d.story}</p>

          <div style={{ marginTop: 22, background: C.glowWash, borderRadius: 18, padding: 16, display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <d.RewardIcon size={21} color={C.glowDeep} strokeWidth={2.2} />
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.glowDeep, fontWeight: 700 }}>Das wartet auf dich</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginTop: 1 }}>{d.reward}</div>
            </div>
          </div>
        </div>
      </div>

      <button onClick={onClose} className="ll-press" style={{
        position: "absolute", top: "max(env(safe-area-inset-top), 18px)", left: 16, width: 38, height: 38, borderRadius: 999,
        border: "none", background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center",
        justifyContent: "center", cursor: "pointer", backdropFilter: "blur(6px)", zIndex: 3,
        boxShadow: "0 4px 12px rgba(14,42,38,0.12)",
      }}>
        <ChevronLeft size={22} color={C.ink} />
      </button>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 20px 24px", background: "linear-gradient(180deg, rgba(239,244,242,0) 0%, rgba(239,244,242,0.96) 34%)", zIndex: 2 }}>
        {done ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: C.glacierWash, color: C.glacierDeep, borderRadius: 16, padding: 16, fontSize: 15.5, fontWeight: 700 }}>
            <Check size={19} strokeWidth={3} /> Bereits entdeckt
          </div>
        ) : (
          <button onClick={() => onCheckin(d.id)} className="ll-press ll-glowbtn" style={{
            width: "100%", background: C.glacier, color: "#fff", border: "none", borderRadius: 16,
            padding: 17, fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center",
            justifyContent: "center", gap: 9, cursor: "pointer", fontFamily: BODY,
          }}>
            <QrCode size={19} /> Ich bin da — einchecken
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Check-in — the dopamine moment, fully staged                       */
/* ------------------------------------------------------------------ */
function CheckinFlow({ d, onDone, onClose }) {
  const [phase, setPhase] = useState("scan");
  useEffect(() => {
    const t = setTimeout(() => setPhase("success"), 2100);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 60, background: phase === "success" ? C.bg : "#0B1F1C", display: "flex", flexDirection: "column", transition: "background .45s" }}>
      {phase === "scan" && (
        <>
          <button onClick={onClose} className="ll-press" style={{ position: "absolute", top: "max(env(safe-area-inset-top), 18px)", right: 16, width: 38, height: 38, borderRadius: 999, border: "none", background: "rgba(255,255,255,0.14)", color: "#fff", cursor: "pointer", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={20} />
          </button>
          <div style={{ margin: "auto", textAlign: "center", padding: 24 }}>
            <div style={{ position: "relative", width: 220, height: 220, margin: "0 auto", borderRadius: 28, border: "2px solid rgba(255,255,255,0.25)", overflow: "hidden" }}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
                <div key={i} style={{
                  position: "absolute", width: 34, height: 34,
                  [cx ? "right" : "left"]: 10, [cy ? "bottom" : "top"]: 10,
                  border: `3px solid ${C.glacierLite}`,
                  borderRadius: 6,
                  borderTop: cy ? "none" : undefined, borderBottom: cy ? undefined : "none",
                  borderLeft: cx ? "none" : undefined, borderRight: cx ? undefined : "none",
                }} />
              ))}
              <div className="ll-scan" style={{ position: "absolute", left: 12, right: 12, height: 2, background: C.glacierLite, boxShadow: `0 0 14px ${C.glacierLite}` }} />
              <QrCode size={90} color="rgba(255,255,255,0.28)" style={{ position: "absolute", inset: 0, margin: "auto" }} />
            </div>
            <div style={{ color: "#fff", fontSize: 18, fontWeight: 600, marginTop: 28, fontFamily: DISPLAY }}>Code beim Partner scannen</div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13.5, marginTop: 6 }}>
              Halte die Kamera auf den Linger-Longer-Code vor Ort.
            </div>
          </div>
        </>
      )}
      {phase === "success" && (() => {
        const main = d.giving ? C.glowDeep : C.glacier;
        const wash = d.giving ? C.glowWash : C.glacierWash;
        return (
        <div style={{ margin: "auto", textAlign: "center", padding: 26, position: "relative", width: "100%" }}>
          {/* radial particle burst */}
          <div style={{ position: "absolute", top: 96, left: "50%", width: 0, height: 0 }}>
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const r = 84 + (i % 3) * 26;
              return (
                <span key={i} className="ll-burst" style={{
                  position: "absolute",
                  width: i % 3 === 0 ? 10 : 7, height: i % 3 === 0 ? 10 : 7,
                  borderRadius: i % 2 ? "50%" : 2,
                  background: i % 2 ? C.glow : main,
                  "--dx": `${Math.cos(a) * r}px`,
                  "--dy": `${Math.sin(a) * r}px`,
                  animationDelay: `${0.12 + i * 0.015}s`,
                }} />
              );
            })}
            <span className="ll-ringburst" style={{ position: "absolute", left: -70, top: -70, width: 140, height: 140, borderRadius: "50%", border: `2px solid ${main}` }} />
            <span className="ll-ringburst" style={{ position: "absolute", left: -70, top: -70, width: 140, height: 140, borderRadius: "50%", border: `2px solid ${C.glow}`, animationDelay: "0.16s" }} />
          </div>

          {/* the island draws itself */}
          <svg viewBox="0 0 100 100" width="150" height="150" style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
            {[1, 0.72, 0.46].map((s, i) => (
              <g key={i} transform={`translate(${(100 * (1 - s)) / 2} ${(100 * (1 - s)) / 2}) scale(${s})`}>
                <path d={BLOB} pathLength="1" className="ll-drawpath"
                  style={{ animationDelay: `${0.1 + i * 0.22}s` }}
                  fill={i === 0 ? wash : "none"}
                  stroke={main} strokeWidth={i === 0 ? 2.6 : 2}
                  opacity={i === 0 ? 1 : 0.55} />
              </g>
            ))}
            <g transform="translate(38 38)">
              <g className="ll-pop-late">
                <circle cx="12" cy="12" r="14" fill={main} />
                <path d="M6 12.5 L10 16.5 L18 8" stroke="#fff" strokeWidth="2.6"
                  fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </svg>

          <div className="ll-rise" style={{ animationDelay: "0.55s", fontSize: 12.5, fontWeight: 700, color: d.giving ? C.glowDeep : C.glacierDeep, marginTop: 14, letterSpacing: 1.6 }}>
            {d.giving ? "MITGEMACHT · DANKE" : "ENTDECKT"}
          </div>
          <h1 className="ll-rise" style={{ animationDelay: "0.65s", fontSize: 30, fontWeight: 600, color: C.ink, letterSpacing: -0.6, margin: "6px 0 0", fontFamily: DISPLAY }}>{d.title}</h1>
          <p className="ll-rise" style={{ animationDelay: "0.75s", fontSize: 14, color: C.inkSoft, margin: "8px 0 0" }}>
            {d.giving ? `${d.area} färbt sich gold auf deiner Karte.` : `${d.area} ist jetzt Teil deiner Karte.`}
          </p>

          <div className="ll-rise" style={{ animationDelay: "0.88s", margin: "24px auto 0", maxWidth: 320, background: C.glowWash, borderRadius: 18, padding: 16, display: "flex", gap: 12, alignItems: "center", textAlign: "left" }}>
            <Sparkles size={22} color={C.glowDeep} />
            <div>
              <div style={{ fontSize: 12, color: C.glowDeep, fontWeight: 700 }}>Belohnung freigeschaltet</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>{d.reward}</div>
            </div>
          </div>

          <button onClick={onDone} className="ll-rise ll-press" style={{
            animationDelay: "1s",
            marginTop: 24, width: "100%", maxWidth: 320, background: C.ink, color: "#fff", border: "none",
            borderRadius: 16, padding: 16, fontSize: 15.5, fontWeight: 700, cursor: "pointer", fontFamily: BODY,
          }}>
            Weiter zu deiner Reise
          </button>
        </div>
        );
      })()}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Reward sheet                                                       */
/* ------------------------------------------------------------------ */
function RewardSheet({ d, onClose }) {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "rgba(11,31,28,0.4)", display: "flex", alignItems: "flex-end", backdropFilter: "blur(3px)" }} onClick={onClose}>
      <div className="ll-sheet" onClick={(e) => e.stopPropagation()} style={{ width: "100%", background: C.surface, borderRadius: "26px 26px 0 0", padding: "12px 22px 30px" }}>
        <div style={{ width: 40, height: 5, borderRadius: 99, background: C.line, margin: "0 auto 18px" }} />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 12.5, color: C.glowDeep, fontWeight: 700 }}>{d.partner}</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: C.ink, marginTop: 3, letterSpacing: -0.3, fontFamily: DISPLAY }}>{d.reward}</div>
        </div>
        <div style={{ margin: "22px auto", width: 168, height: 168, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 22px rgba(14,42,38,0.08)" }}>
          <QrCode size={128} color={C.ink} />
        </div>
        <div style={{ textAlign: "center", fontSize: 13.5, color: C.inkSoft, lineHeight: 1.5 }}>
          Zeig diesen Code beim Partner vor.<br />
          <span style={{ color: C.mist, fontSize: 12.5 }}>Gültig bis heute Abend · 1×</span>
        </div>
        <button onClick={onClose} className="ll-press" style={{ marginTop: 22, width: "100%", background: C.glacier, color: "#fff", border: "none", borderRadius: 16, padding: 16, fontSize: 15.5, fontWeight: 700, cursor: "pointer", fontFamily: BODY }}>
          Fertig
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Bottom navigation — springy active state                           */
/* ------------------------------------------------------------------ */
function Nav({ tab, setTab, count }) {
  const items = [
    { id: "home", label: "Heute", Icon: Sun },
    { id: "map", label: "Karte", Icon: MapPin },
    { id: "passport", label: "Reise", Icon: Mountain },
  ];
  return (
    <div style={{ flexShrink: 0, background: "rgba(255,255,255,0.94)", borderTop: `1px solid ${C.line}`, backdropFilter: "blur(12px)", display: "flex", padding: "8px 14px 22px" }}>
      {items.map((it) => {
        const on = tab === it.id;
        return (
          <button key={it.id} onClick={() => setTab(it.id)} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            color: on ? C.glacier : C.mist, position: "relative", fontFamily: BODY,
          }}>
            <span className={on ? "ll-spring" : ""} style={{ display: "flex" }}>
              <it.Icon size={22} strokeWidth={on ? 2.6 : 2} />
            </span>
            <span style={{ fontSize: 11, fontWeight: on ? 700 : 500 }}>{it.label}</span>
            {it.id === "passport" && count > 0 && (
              <span style={{ position: "absolute", top: -3, right: "50%", marginRight: -20, background: C.glow, color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 99, padding: "1px 6px" }}>{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App shell + phone frame                                            */
/* ------------------------------------------------------------------ */
export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState("home");
  const [detail, setDetail] = useState(null);
  const [checkin, setCheckin] = useState(null);
  const [reward, setReward] = useState(null);
  const [lastFound, setLastFound] = useState(null);
  const [discovered, setDiscovered] = useState(new Set(["harder"]));
  const scrollRef = useRef(null);

  // Auf echten Handys: kein gezeichneter Geräterahmen, App füllt den Bildschirm
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 520px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [tab, detail]);

  const finishCheckin = (id) => {
    setDiscovered((prev) => new Set(prev).add(id));
    setLastFound(id);
    setCheckin(null);
    setDetail(null);
    setTab("passport");
  };

  const rewardCount = [...discovered].filter((id) => id !== "harder").length;

  return (
    <div style={{ minHeight: "100%", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: isMobile ? 0 : 20, background: "radial-gradient(circle at 50% 0%, #E7F0EE, #D8E5E1)", fontFamily: BODY, boxSizing: "border-box" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,600&display=swap');

        .ll-frame *{ -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
        .ll-frame ::-webkit-scrollbar{ width:0; height:0; }
        .ll-frame button:focus-visible{ outline: 2px solid ${C.glacier}; outline-offset: 2px; }

        .ll-card{ transition: transform .16s ease, box-shadow .16s ease; }
        .ll-card:active{ transform: scale(0.974); }
        .ll-press{ transition: transform .14s ease; }
        .ll-press:active{ transform: scale(0.96); }

        @keyframes llRise{ from{ opacity:0; transform:translateY(14px) } to{ opacity:1; transform:translateY(0) } }
        .ll-rise{ animation: llRise .55s cubic-bezier(.2,.8,.2,1) both; }

        @keyframes llDrop{ 0%{ opacity:0; transform:translateY(-26px) scale(.7) } 60%{ opacity:1; transform:translateY(3px) scale(1.04) } 100%{ opacity:1; transform:translateY(0) scale(1) } }
        .ll-drop{ animation: llDrop .5s cubic-bezier(.2,.9,.3,1.2) both; }

        @keyframes llDrift{ 0%{ transform:translateX(0) } 50%{ transform:translateX(26px) } 100%{ transform:translateX(0) } }
        .ll-drift{ animation: llDrift 30s ease-in-out infinite; }

        @keyframes llShimmer{ 0%,100%{ opacity:.25 } 50%{ opacity:.75 } }
        .ll-shimmer{ animation: llShimmer 3.2s ease-in-out infinite; }

        @keyframes llSway{ 0%,100%{ transform:translateX(0) } 50%{ transform:translateX(2px) } }
        .ll-sway{ animation: llSway 3s ease-in-out infinite; }

        @keyframes llBreathe{ 0%,100%{ opacity:.85 } 50%{ opacity:1 } }
        .ll-breathe{ animation: llBreathe 5s ease-in-out infinite; }

        @keyframes llScan{ 0%{ top:14px } 50%{ top:196px } 100%{ top:14px } }
        .ll-scan{ animation: llScan 1.6s ease-in-out infinite; }

        @keyframes llPulse{ 0%{ box-shadow:0 0 0 4px rgba(240,168,96,0.35) } 70%{ box-shadow:0 0 0 16px rgba(240,168,96,0) } 100%{ box-shadow:0 0 0 4px rgba(240,168,96,0) } }
        .ll-pulse{ animation: llPulse 2s ease-out infinite; }

        @keyframes llDraw{ from{ stroke-dashoffset:1; fill-opacity:0 } 70%{ fill-opacity:0 } to{ stroke-dashoffset:0; fill-opacity:1 } }
        .ll-drawpath{ stroke-dasharray:1; animation: llDraw 1s cubic-bezier(.4,0,.2,1) both; }

        @keyframes llPopLate{ 0%,55%{ transform:scale(0); opacity:0 } 80%{ transform:scale(1.18); opacity:1 } 100%{ transform:scale(1); opacity:1 } }
        .ll-pop-late{ animation: llPopLate 1.15s cubic-bezier(.2,1.2,.4,1) both; transform-origin:center; transform-box:fill-box; }

        @keyframes llBurst{ 0%{ transform:translate(0,0) scale(1); opacity:1 } 100%{ transform:translate(var(--dx),var(--dy)) scale(.25); opacity:0 } }
        .ll-burst{ animation: llBurst .85s cubic-bezier(.1,.6,.3,1) both; }

        @keyframes llRingBurst{ 0%{ transform:scale(.35); opacity:.8 } 100%{ transform:scale(1.5); opacity:0 } }
        .ll-ringburst{ animation: llRingBurst .9s ease-out both; }

        @keyframes llRing{ 0%{ transform:scale(.5); opacity:.8 } 100%{ transform:scale(1.5); opacity:0 } }
        .ll-ring{ animation: llRing 1.4s ease-out .9s 2 both; transform-origin:center; transform-box:fill-box; }

        @keyframes llSpring{ 0%{ transform:scale(1) } 40%{ transform:scale(1.25) } 70%{ transform:scale(.95) } 100%{ transform:scale(1) } }
        .ll-spring{ animation: llSpring .4s cubic-bezier(.2,.8,.3,1) both; }

        @keyframes llSheet{ from{ transform:translateY(26px); opacity:0 } to{ transform:translateY(0); opacity:1 } }
        .ll-sheet{ animation: llSheet .34s cubic-bezier(.2,.8,.2,1) both; }

        @keyframes llTab{ from{ opacity:0; transform:translateY(8px) } to{ opacity:1; transform:translateY(0) } }
        .ll-tabin{ animation: llTab .3s ease both; }

        @keyframes llGlow{ 0%,100%{ box-shadow:0 8px 20px rgba(15,155,142,0.3) } 50%{ box-shadow:0 8px 30px rgba(15,155,142,0.5) } }
        .ll-glowbtn{ animation: llGlow 2.4s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce){
          .ll-rise,.ll-drop,.ll-drift,.ll-shimmer,.ll-sway,.ll-breathe,.ll-scan,.ll-pulse,
          .ll-drawpath,.ll-pop-late,.ll-burst,.ll-ringburst,.ll-ring,.ll-spring,.ll-sheet,
          .ll-tabin,.ll-glowbtn{ animation:none !important; }
        }
      `}</style>

      <div className="ll-frame" style={{
        width: isMobile ? "100%" : 390, maxWidth: "100%",
        height: isMobile ? "100dvh" : "min(844px, 92vh)",
        background: C.bg, borderRadius: isMobile ? 0 : 46, position: "relative", overflow: "hidden",
        boxShadow: isMobile ? "none" : "0 46px 100px rgba(14,42,38,0.3), 0 0 0 11px #10201D, 0 0 0 13px #2C4A44, 0 0 0 13.5px rgba(255,255,255,0.25)",
        display: "flex", flexDirection: "column",
      }}>
        {/* dynamic island (nur in der Desktop-Vorschau) */}
        {!isMobile && (
          <div style={{ position: "absolute", top: 11, left: "50%", transform: "translateX(-50%)", width: 108, height: 30, background: "#0B1512", borderRadius: 99, zIndex: 100 }} />
        )}
        {/* status bar (Desktop) bzw. Safe-Area-Abstand (Mobile) */}
        {isMobile ? (
          <div style={{ height: "max(env(safe-area-inset-top), 12px)", flexShrink: 0 }} />
        ) : (
          <div style={{ height: 50, flexShrink: 0, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 26px 6px", fontSize: 13, fontWeight: 600, color: started ? C.ink : "#fff", zIndex: 5, transition: "color .4s" }}>
            <span>9:41</span>
            <span style={{ display: "flex", gap: 5, alignItems: "center", fontSize: 11 }}>●●●&nbsp;&nbsp;▮▮▮▮</span>
          </div>
        )}

        {/* scroll area */}
        <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", overflowX: "hidden", position: "relative" }}>
          {!started ? (
            <Welcome onStart={() => setStarted(true)} />
          ) : (
            <div key={tab} className="ll-tabin">
              {tab === "home" && <Home onOpen={setDetail} />}
              {tab === "map" && <MapScreen discovered={discovered} onOpen={setDetail} />}
              {tab === "passport" && (
                <Passport discovered={discovered} lastFound={lastFound}
                  onRedeem={setReward} onExplore={() => setTab("map")} />
              )}
            </div>
          )}
        </div>

        {started && !detail && !checkin && (
          <Nav tab={tab} setTab={setTab} count={rewardCount} />
        )}

        {/* overlays */}
        {detail && !checkin && (
          <DetailSheet d={byId(detail)} discovered={discovered}
            onClose={() => setDetail(null)}
            onCheckin={(id) => setCheckin(id)} />
        )}
        {checkin && (
          <CheckinFlow d={byId(checkin)}
            onClose={() => setCheckin(null)}
            onDone={() => finishCheckin(checkin)} />
        )}
        {reward && (
          <RewardSheet d={byId(reward)} onClose={() => setReward(null)} />
        )}
      </div>
    </div>
  );
}
