import { mkdir, readFile, writeFile } from "node:fs/promises";

const outDir = new URL("../assets/", import.meta.url);
await mkdir(outDir, { recursive: true });

const icons = JSON.parse(
  await readFile(new URL("./icons.json", import.meta.url), "utf8"),
);

// Clean 24x24 vector icons for tools without a Simple Icon slug
icons.mediapipe =
  "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 3a2.25 2.25 0 1 1-2.25 2.25A2.25 2.25 0 0 1 12 5Zm-5 9.5a2 2 0 1 1 2 2 2 2 0 0 1-2-2Zm10 0a2 2 0 1 1-2 2 2 2 0 0 1 2-2Zm-5 3.5a2 2 0 1 1 2-2 2 2 0 0 1-2 2Z";
icons.agentskills =
  "M12 2 14.6 8.4 21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2Z";

const themes = {
  dark: {
    bg: "#0B0F14",
    cardBg: "#0D1219",
    subBg: "#111722",
    border: "#21262D",
    subBorder: "#1E2633",
    dot: "#FFFFFF",
    dotOpacity: "0.06",
    eyebrow: "#34D399",
    title: "#F0F6FC",
    subtitle: "#8B949E",
    body: "#9CA8B8",
    pillBg: "#121821",
    pillBorder: "#26303D",
    pillText: "#C9D1D9",
    chipBg: "#121923",
    chipBorder: "#232D3B",
    chipText: "#DCE4EE",
    mono: "#E6EDF3",
    arc: "#34D399",
    arcOpacity: "0.14",
    line: "#21262D",
    glowOpacity: "0.15",
  },
  light: {
    bg: "#F8FAFC",
    cardBg: "#FFFFFF",
    subBg: "#F8FAFC",
    border: "#E2E8F0",
    subBorder: "#E2E8F0",
    dot: "#0F172A",
    dotOpacity: "0.06",
    eyebrow: "#059669",
    title: "#0F172A",
    subtitle: "#475569",
    body: "#475569",
    pillBg: "#FFFFFF",
    pillBorder: "#CBD5E1",
    pillText: "#334155",
    chipBg: "#FFFFFF",
    chipBorder: "#E2E8F0",
    chipText: "#1E293B",
    mono: "#0F172A",
    arc: "#059669",
    arcOpacity: "0.14",
    line: "#E2E8F0",
    glowOpacity: "0.09",
  },
};

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function renderHero(mode) {
  const t = themes[mode];
  const pills = [
    { label: "ULEAM · Ing. en Software", w: 204 },
    { label: "VPS · AWS · GCP · Cloudflare", w: 232 },
    { label: "Play Store · App Store", w: 186 },
  ];

  let cursorX = 56;
  const pillMarkup = pills
    .map((pill) => {
      const x = cursorX;
      cursorX += pill.w + 12;
      return `
    <g transform="translate(${x} 232)">
      <rect width="${pill.w}" height="34" rx="17" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="${pill.w / 2}" y="21" text-anchor="middle" fill="${t.pillText}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12" font-weight="500">${esc(pill.label)}</text>
    </g>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="316" viewBox="0 0 1200 316" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Isaac Mateo González Reina — Software Engineering, Full-Stack, Applied AI &amp; DevOps">
  <style>
    @keyframes pulse {
      0%, 100% { opacity: 0.9; transform: scale(1); }
      50% { opacity: 0.25; transform: scale(1.8); }
    }
    .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: pulse 2.8s ease-in-out infinite;
    }
  </style>
  <defs>
    <radialGradient id="glowA-${mode}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1030 48) rotate(135) scale(460 320)">
      <stop stop-color="#10B981" stop-opacity="${t.glowOpacity}"/>
      <stop offset="1" stop-color="#10B981" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB-${mode}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(860 280) rotate(180) scale(360 220)">
      <stop stop-color="#06B6D4" stop-opacity="${mode === "dark" ? "0.10" : "0.06"}"/>
      <stop offset="1" stop-color="#06B6D4" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots-${mode}" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="${t.dot}" fill-opacity="${t.dotOpacity}"/>
    </pattern>
    <clipPath id="frame-${mode}">
      <rect x="0.5" y="0.5" width="1199" height="315" rx="20"/>
    </clipPath>
  </defs>

  <g clip-path="url(#frame-${mode})">
    <rect width="1200" height="316" rx="20" fill="${t.bg}"/>
    <rect width="1200" height="316" fill="url(#glowA-${mode})"/>
    <rect width="1200" height="316" fill="url(#glowB-${mode})"/>
    <rect x="760" y="0" width="440" height="316" fill="url(#dots-${mode})"/>

    <g stroke="${t.arc}" stroke-opacity="${t.arcOpacity}" fill="none">
      <circle cx="1068" cy="158" r="88" stroke-width="1"/>
      <circle cx="1068" cy="158" r="144" stroke-width="1" stroke-dasharray="4 8"/>
      <circle cx="1068" cy="158" r="204" stroke-width="1"/>
      <line x1="948" y1="158" x2="1188" y2="158" stroke-width="1"/>
      <line x1="1068" y1="38" x2="1068" y2="278" stroke-width="1"/>
    </g>
    <circle cx="1068" cy="158" r="4.5" fill="${t.eyebrow}"/>

    <circle class="pulse-ring" cx="62" cy="64" r="6" fill="${t.eyebrow}" fill-opacity="0.35"/>
    <circle cx="62" cy="64" r="4" fill="${t.eyebrow}"/>
    <text x="78" y="68" fill="${t.eyebrow}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" font-weight="600" letter-spacing="2.4">ELRASCUACHO  ·  ECUADOR</text>

    <text x="56" y="138" fill="${t.title}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="46" font-weight="700" letter-spacing="-1.2">Isaac Mateo González Reina</text>
    <text x="56" y="180" fill="${t.subtitle}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="20" font-weight="400">Software Engineering · Full-Stack · Applied AI · DevOps</text>

    <line x1="56" y1="208" x2="820" y2="208" stroke="${t.line}" stroke-width="1"/>
${pillMarkup}
  </g>

  <rect x="0.5" y="0.5" width="1199" height="315" rx="20" stroke="${t.border}" stroke-width="1"/>
</svg>
`;
}

const featuredProjects = [
  {
    id: "vericam",
    kicker: "EDGE AI · WEB3",
    title: "VeriCam-EC",
    line1: "Vigilancia CCTV con IA local en el navegador (MediaPipe),",
    line2: "custodia SHA-256 en Solana Devnet y Supabase Realtime.",
    tags: ["TypeScript", "React", "Supabase", "Solana"],
    accentDark: "#34D399",
    accentLight: "#059669",
    motif: (c) => `
      <circle cx="520" cy="54" r="30" stroke="${c}" stroke-opacity="0.22" stroke-width="1"/>
      <circle cx="520" cy="54" r="16" stroke="${c}" stroke-opacity="0.35" stroke-width="1"/>
      <circle cx="520" cy="54" r="3.5" fill="${c}" fill-opacity="0.8"/>
      <line x1="484" y1="54" x2="496" y2="54" stroke="${c}" stroke-opacity="0.35" stroke-width="1"/>
      <line x1="544" y1="54" x2="556" y2="54" stroke="${c}" stroke-opacity="0.35" stroke-width="1"/>
    `,
  },
  {
    id: "chroma",
    kicker: "FINTECH · APPLIED AI",
    title: "Chroma-Market",
    line1: "Señales explicables de mercado en acciones, crédito y cripto",
    line2: "a partir de noticias financieras con revisión humana.",
    tags: ["TypeScript", "Applied AI", "Human-in-the-Loop"],
    accentDark: "#22D3EE",
    accentLight: "#0891B2",
    motif: (c) => `
      <path d="M472 70 L492 56 L508 62 L528 38 L544 46 L560 28" stroke="${c}" stroke-opacity="0.45" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="528" cy="38" r="3" fill="${c}" fill-opacity="0.85"/>
      <circle cx="560" cy="28" r="3" fill="${c}" fill-opacity="0.85"/>
    `,
  },
  {
    id: "maptria",
    kicker: "SPATIAL AI · BUILD WEEK",
    title: "MapTrIA",
    line1: "Panel espacial QA y agente server-side de análisis",
    line2: "de inversión territorial y escenarios de intervención.",
    tags: ["TypeScript", "OpenAI", "Vercel"],
    accentDark: "#818CF8",
    accentLight: "#4F46E5",
    motif: (c) => `
      <rect x="488" y="30" width="64" height="48" rx="8" stroke="${c}" stroke-opacity="0.22" stroke-width="1"/>
      <line x1="488" y1="54" x2="552" y2="54" stroke="${c}" stroke-opacity="0.18" stroke-width="1"/>
      <line x1="520" y1="30" x2="520" y2="78" stroke="${c}" stroke-opacity="0.18" stroke-width="1"/>
      <circle cx="520" cy="54" r="4" fill="${c}" fill-opacity="0.85"/>
    `,
  },
  {
    id: "spookython",
    kicker: "AWS · CLOUDFRONT",
    title: "SpookythonAWS",
    line1: "Zero Day — juego web de estrategia de contención",
    line2: "e investigación desplegado en AWS con CloudFront.",
    tags: ["TypeScript", "AWS", "CloudFront", "Bun"],
    accentDark: "#FBBF24",
    accentLight: "#D97706",
    motif: (c) => `
      <path d="M490 66 A34 34 0 0 1 550 66" stroke="${c}" stroke-opacity="0.22" stroke-width="1" fill="none"/>
      <path d="M500 66 A22 22 0 0 1 540 66" stroke="${c}" stroke-opacity="0.34" stroke-width="1" fill="none"/>
      <line x1="520" y1="66" x2="538" y2="42" stroke="${c}" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="520" cy="66" r="3" fill="${c}" fill-opacity="0.85"/>
    `,
  },
];

function renderProjectCard(project, mode) {
  const t = themes[mode];
  const accent = mode === "dark" ? project.accentDark : project.accentLight;

  let tagX = 28;
  const tagMarkup = project.tags
    .map((tag) => {
      const w = Math.max(66, tag.length * 7.6 + 24);
      const x = tagX;
      tagX += w + 8;
      return `
    <g transform="translate(${x} 166)">
      <rect width="${w}" height="26" rx="13" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
      <text x="${w / 2}" y="17" text-anchor="middle" fill="${t.pillText}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" font-weight="500">${esc(tag)}</text>
    </g>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="588" height="218" viewBox="0 0 588 218" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(project.title)}">
  <defs>
    <radialGradient id="g-${project.id}-${mode}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(530 24) rotate(140) scale(260 180)">
      <stop stop-color="${accent}" stop-opacity="${mode === "dark" ? "0.14" : "0.08"}"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="c-${project.id}-${mode}">
      <rect x="0.5" y="0.5" width="587" height="217" rx="16"/>
    </clipPath>
  </defs>

  <g clip-path="url(#c-${project.id}-${mode})">
    <rect width="588" height="218" rx="16" fill="${t.cardBg}"/>
    <rect width="588" height="218" fill="url(#g-${project.id}-${mode})"/>
    ${project.motif(accent)}

    <circle cx="33" cy="36" r="3.5" fill="${accent}"/>
    <text x="45" y="40" fill="${accent}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.8">${esc(project.kicker)}</text>

    <text x="28" y="84" fill="${t.title}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="25" font-weight="700" letter-spacing="-0.5">${esc(project.title)}</text>

    <text x="28" y="114" fill="${t.body}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14">${esc(project.line1)}</text>
    <text x="28" y="135" fill="${t.body}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14">${esc(project.line2)}</text>

    ${tagMarkup}

    <text x="556" y="185" text-anchor="end" fill="${t.subtitle}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="16" font-weight="600">↗</text>
  </g>

  <rect x="0.5" y="0.5" width="587" height="217" rx="16" stroke="${t.border}" stroke-width="1"/>
</svg>
`;
}

function renderStack(mode) {
  const t = themes[mode];
  const mono = t.mono;

  const groups = [
    {
      title: "WEB & MOBILE",
      accent: mode === "dark" ? "#34D399" : "#059669",
      x: 24,
      y: 24,
      w: 564,
      h: 152,
      items: [
        { label: "TypeScript", icon: "typescript", color: "#3178C6" },
        { label: "React", icon: "react", color: "#61DAFB" },
        { label: "Vue", icon: "vuedotjs", color: "#4FC08D" },
        { label: "Next.js", icon: "nextdotjs", color: mono },
        { label: "Astro", icon: "astro", color: "#FF5D01" },
        { label: "Flutter", icon: "flutter", color: "#02569B" },
        { label: "Kotlin", icon: "kotlin", color: "#7F52FF" },
        { label: "Bun", icon: "bun", color: mode === "dark" ? "#FBF0DF" : "#1E293B" },
        { label: "Node.js", icon: "nodedotjs", color: "#5FA04E" },
        { label: "Tailwind", icon: "tailwindcss", color: "#06B6D4" },
      ],
    },
    {
      title: "DEVOPS & CLOUD",
      accent: mode === "dark" ? "#22D3EE" : "#0891B2",
      x: 612,
      y: 24,
      w: 564,
      h: 152,
      items: [
        { label: "Docker", icon: "docker", color: "#2496ED" },
        { label: "AWS", icon: "amazonwebservices", color: "#FF9900" },
        { label: "Google Cloud", icon: "googlecloud", color: "#4285F4" },
        { label: "Cloudflare", icon: "cloudflare", color: "#F38020" },
        { label: "Vercel", icon: "vercel", color: mono },
        { label: "VPS · Linux", icon: "linux", color: "#FCC624" },
        { label: "Play Console", icon: "googleplay", color: "#414141" },
        { label: "App Store", icon: "appstore", color: "#0D96F6" },
      ],
    },
    {
      title: "IA & AGENTES",
      accent: mode === "dark" ? "#818CF8" : "#4F46E5",
      x: 24,
      y: 196,
      w: 564,
      h: 112,
      items: [
        { label: "Python", icon: "python", color: "#3776AB" },
        { label: "OpenAI", icon: "openai", color: mono },
        { label: "MediaPipe", icon: "mediapipe", color: "#0097A7" },
        { label: "Agent Skills", icon: "agentskills", color: mode === "dark" ? "#A78BFA" : "#6D28D9" },
      ],
    },
    {
      title: "DATOS & WEB3",
      accent: mode === "dark" ? "#FBBF24" : "#D97706",
      x: 612,
      y: 196,
      w: 564,
      h: 112,
      items: [
        { label: "Supabase", icon: "supabase", color: "#3ECF8E" },
        { label: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
        { label: "Solana", icon: "solana", color: "#9945FF" },
        { label: "Git", icon: "git", color: "#F05032" },
      ],
    },
  ];

  // Adjust Play Console icon color in dark mode for visibility
  if (mode === "dark") {
    const devops = groups[1].items.find((i) => i.icon === "googleplay");
    if (devops) devops.color = "#34D399";
  }

  const groupMarkup = groups
    .map((g) => {
      const startX = g.x + 20;
      const maxX = g.x + g.w - 20;
      let cx = startX;
      let cy = g.y + 52;

      const chips = g.items
        .map((item) => {
          const chipW = Math.max(88, Math.round(item.label.length * 7.5 + 46));
          if (cx + chipW > maxX) {
            cx = startX;
            cy += 42;
          }
          const x = cx;
          const y = cy;
          cx += chipW + 10;
          const d = icons[item.icon] || "";

          return `
    <g transform="translate(${x} ${y})">
      <rect width="${chipW}" height="34" rx="9" fill="${t.chipBg}" stroke="${t.chipBorder}" stroke-width="1"/>
      <g transform="translate(11 9) scale(0.6667)">
        <path d="${d}" fill="${item.color}"/>
      </g>
      <text x="34" y="21" fill="${t.chipText}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="12.5" font-weight="500">${esc(item.label)}</text>
    </g>`;
        })
        .join("");

      return `
  <g>
    <rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="14" fill="${t.subBg}" stroke="${t.subBorder}" stroke-width="1"/>
    <circle cx="${g.x + 24}" cy="${g.y + 28}" r="3.5" fill="${g.accent}"/>
    <text x="${g.x + 36}" y="${g.y + 32}" fill="${t.subtitle}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" font-weight="600" letter-spacing="1.8">${esc(g.title)}</text>
    ${chips}
  </g>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="332" viewBox="0 0 1200 332" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stack técnico de Isaac Mateo González Reina">
  <rect x="0.5" y="0.5" width="1199" height="331" rx="20" fill="${t.bg}" stroke="${t.border}" stroke-width="1"/>
  ${groupMarkup}
</svg>
`;
}

await writeFile(new URL("hero-dark.svg", outDir), renderHero("dark"), "utf8");
await writeFile(new URL("hero-light.svg", outDir), renderHero("light"), "utf8");

for (const project of featuredProjects) {
  await writeFile(
    new URL(`card-${project.id}-dark.svg`, outDir),
    renderProjectCard(project, "dark"),
    "utf8",
  );
  await writeFile(
    new URL(`card-${project.id}-light.svg`, outDir),
    renderProjectCard(project, "light"),
    "utf8",
  );
}

await writeFile(new URL("stack-dark.svg", outDir), renderStack("dark"), "utf8");
await writeFile(new URL("stack-light.svg", outDir), renderStack("light"), "utf8");

console.log("Generated hero, featured project cards, and stack SVGs.");
