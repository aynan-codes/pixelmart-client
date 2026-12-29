type ProductImageInfo = {
  id: number;
  name: string;
  category: string;
};

const palettes = [
  ["#6D28D9", "#06B6D4", "#F5F3FF"],
  ["#2563EB", "#38BDF8", "#EFF6FF"],
  ["#DB2777", "#F97316", "#FFF1F2"],
  ["#059669", "#34D399", "#ECFDF5"],
  ["#7C3AED", "#F472B6", "#FAF5FF"],
  ["#EA580C", "#FBBF24", "#FFF7ED"],
];

const escapeXml = (value: string) =>
  value.replace(/[<>&"']/g, (char) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
      "'": "&apos;",
    };

    return entities[char];
  });

export function getProductImage(product: ProductImageInfo): string {
  const index = (product.id - 1) % palettes.length;
  const [primary, secondary, light] = palettes[index];

  const name = escapeXml(product.name);
  const category = escapeXml(product.category);

  const id = product.id;
  const isUI = product.category === "UI Kits";
  const isTemplate = product.category === "Templates";

  const gradient = `
    <defs>
      <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${light}"/>
        <stop offset="100%" stop-color="${secondary}" stop-opacity=".35"/>
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${primary}"/>
        <stop offset="100%" stop-color="${secondary}"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="12" stdDeviation="12" flood-opacity=".15"/>
      </filter>
    </defs>
  `;

  const browser = `
    <rect x="70" y="90" width="760" height="465" rx="22"
      fill="#FFFFFF" filter="url(#shadow)"/>
    <rect x="70" y="90" width="760" height="55" rx="22"
      fill="#F1F5F9"/>
    <circle cx="105" cy="117" r="7" fill="#FB7185"/>
    <circle cx="130" cy="117" r="7" fill="#FBBF24"/>
    <circle cx="155" cy="117" r="7" fill="#34D399"/>
    <rect x="270" y="105" width="330" height="24" rx="12"
      fill="#FFFFFF"/>
  `;

  const dashboard = `
    <rect x="90" y="165" width="155" height="355" rx="12"
      fill="#111827"/>
    <rect x="110" y="190" width="100" height="17" rx="8"
      fill="${secondary}"/>
    ${Array.from({ length: 6 }, (_, i) => `
      <rect x="110" y="${240 + i * 42}" width="${65 + (i % 2) * 25}"
        height="11" rx="5" fill="#94A3B8" opacity=".65"/>
    `).join("")}

    <text x="275" y="195" font-size="25" font-weight="bold"
      fill="#0F172A">${name.slice(0, 25)}</text>

    ${[0, 1, 2].map((i) => `
      <rect x="${275 + i * 175}" y="220" width="155" height="85"
        rx="12" fill="${light}" stroke="#E2E8F0"/>
      <rect x="${295 + i * 175}" y="240" width="65" height="9"
        rx="4" fill="#64748B"/>
      <text x="${295 + i * 175}" y="280" font-size="23"
        font-weight="bold" fill="${primary}">${(id * 17 + i * 23) % 900 + 100}</text>
    `).join("")}

    <rect x="275" y="330" width="500" height="170" rx="12"
      fill="#F8FAFC" stroke="#E2E8F0"/>

    ${Array.from({ length: 8 }, (_, i) => `
      <rect x="${315 + i * 53}" y="${455 - ((i * 37 + id * 13) % 100)}"
        width="25" height="${45 + ((i * 37 + id * 13) % 100)}"
        rx="6" fill="${i % 2 ? secondary : primary}" opacity=".85"/>
    `).join("")}
  `;

  const website = `
    <rect x="105" y="165" width="690" height="350" rx="12"
      fill="#FFFFFF"/>
    <rect x="130" y="185" width="135" height="20" rx="6"
      fill="${primary}"/>
    ${Array.from({ length: 4 }, (_, i) => `
      <rect x="${490 + i * 65}" y="190" width="48" height="8"
        rx="4" fill="#94A3B8"/>
    `).join("")}

    <text x="145" y="280" font-size="34" font-weight="bold"
      fill="#0F172A">${name.slice(0, 23)}</text>

    <rect x="145" y="305" width="290" height="12" rx="6"
      fill="#CBD5E1"/>
    <rect x="145" y="330" width="245" height="12" rx="6"
      fill="#CBD5E1"/>
    <rect x="145" y="365" width="130" height="38" rx="10"
      fill="url(#accent)"/>

    <rect x="510" y="235" width="225" height="180" rx="16"
      fill="url(#accent)"/>
    <circle cx="620" cy="320" r="65" fill="#FFFFFF" opacity=".22"/>
    <circle cx="620" cy="320" r="38" fill="#FFFFFF" opacity=".4"/>

    ${[0, 1, 2].map((i) => `
      <rect x="${145 + i * 205}" y="440" width="175" height="45"
        rx="10" fill="${light}" stroke="#E2E8F0"/>
    `).join("")}
  `;

  const graphics = `
    <circle cx="450" cy="330" r="190" fill="${secondary}" opacity=".25"/>
    <circle cx="450" cy="330" r="135" fill="${primary}" opacity=".16"/>

    ${Array.from({ length: 7 }, (_, i) => {
      const x = 180 + ((i * 127 + id * 31) % 540);
      const y = 185 + ((i * 79 + id * 17) % 280);
      const size = 30 + ((i * 13 + id * 7) % 38);

      return i % 3 === 0
        ? `<circle cx="${x}" cy="${y}" r="${size}" fill="${i % 2 ? primary : secondary}" opacity=".9"/>`
        : i % 3 === 1
          ? `<rect x="${x}" y="${y}" width="${size * 1.5}" height="${size * 1.5}" rx="12" transform="rotate(${i * 15} ${x} ${y})" fill="${i % 2 ? secondary : primary}"/>`
          : `<polygon points="${x},${y - size} ${x + size},${y + size} ${x - size},${y + size}" fill="${primary}"/>`;
    }).join("")}

    <rect x="280" y="270" width="340" height="120" rx="20"
      fill="#FFFFFF" opacity=".9" filter="url(#shadow)"/>

    <text x="450" y="335" text-anchor="middle"
      font-size="37" font-weight="bold" fill="${primary}">
      ${category}
    </text>
  `;

  const mobile = `
    ${[0, 1].map((i) => `
      <rect x="${285 + i * 205}" y="115" width="165" height="410"
        rx="28" fill="#111827" filter="url(#shadow)"/>
      <rect x="${295 + i * 205}" y="130" width="145" height="380"
        rx="20" fill="#FFFFFF"/>
      <rect x="${340 + i * 205}" y="140" width="55" height="8"
        rx="4" fill="#CBD5E1"/>
      <rect x="${310 + i * 205}" y="175" width="115" height="85"
        rx="12" fill="url(#accent)"/>
      ${Array.from({ length: 4 }, (_, j) => `
        <rect x="${310 + i * 205}" y="${280 + j * 45}" width="115"
          height="30" rx="8" fill="${light}" stroke="#E2E8F0"/>
      `).join("")}
    `).join("")}
  `;

  const content = isUI
    ? (id === 9 || id === 18 || id === 24 || id === 27
        ? mobile
        : dashboard)
    : isTemplate
      ? website
      : graphics;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="900" height="650" viewBox="0 0 900 650">
      ${gradient}
      <rect width="900" height="650" fill="url(#background)"/>
      <circle cx="820" cy="65" r="180" fill="${secondary}" opacity=".12"/>
      <circle cx="65" cy="590" r="170" fill="${primary}" opacity=".10"/>

      <rect x="45" y="35" width="810" height="580" rx="28"
        fill="#FFFFFF" opacity=".2"/>

      ${content}

      <rect x="70" y="565" width="760" height="1" fill="#FFFFFF" opacity=".5"/>
      <text x="85" y="595" font-size="17" font-weight="bold"
        fill="#334155">PIXELMART</text>
      <text x="815" y="595" text-anchor="end" font-size="15"
        fill="#475569">${category.toUpperCase()}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}