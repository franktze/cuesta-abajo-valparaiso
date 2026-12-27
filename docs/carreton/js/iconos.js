// Dibujos chicos de los menús: vehículos, dificultad y hora
const s = (w, h, x) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${x}</svg>`, ru = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4ead6"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="#1a1512"/><circle cx="${x}" cy="${y}" r="${r * .28}" fill="#f4ead6"/>`, ll = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#f4ead6" stroke-width="3.4"/><circle cx="${x}" cy="${y}" r="2.6" fill="#f4ead6"/><path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}" stroke="#f4ead6" stroke-width=".9" opacity=".55"/>`;
const li = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ce = (d, c) => `<path d="${d}" fill="${c}"/>`;
export const ICONO = {
  carreton: s(88, 50, ce('M8 27h72v7H8z', '#c98a4b') + ce('M8 31.500h72V34H8z', '#8a5a2c') + ce('M58 12h7l5 15H53z', '#e2452b') + li('M24 27l-5-13M14 12l10 3', '#efb02e', 3.4) + li('M22 34v4M68 34v4', '#9aa0a4', 5) + ru(22, 41, 7) + ru(68, 41, 7)),
  bici: s(88, 50, ll(20, 35, 12.5) + ll(68, 35, 12.5) + li('M20 35l13-19h22L42 36H20M33 16l9 20M55 16l3-7M55 16l13 19', '#efb02e', 3.6) + li('M53 9h10M28 13h10', '#f4ead6', 3.6) + `<circle cx="42" cy="36" r="4" fill="#e2452b"/>`),
  rollers: s(88, 50, ce('M31 4h18l1 13 20 7q5 2 5 9H29q-3-14 2-29z', '#2f86d6') + ce('M31 9h18.500v4H30zM30 17h20v3.600H29.600z', '#f4ead6') + ce('M27 33h49l-5 5H32z', '#9aa0a4') + [34, 45.5, 57, 68.5].map(x => ru(x, 42, 5.6)).join('')),
  patineta: s(88, 50, li('M7 19q6 0 10 5h54q4-5 10-5', '#3fa860', 5.6) + li('M17 21.200h54', '#1a1512', 1.6) + ce('M24 27h10l-2 6h-6zM54 27h10l-2 6h-6z', '#9aa0a4') + ru(29, 38, 6.4) + ru(59, 38, 6.4)),
  suave: s(60, 34, ce('M4 30V22L56 30z', '#3fa860') + li('M4 20l50 7.700', '#f4ead6', 2.6)),
  brava: s(60, 34, ce('M4 30V12L56 30z', '#efb02e') + li('M4 9.500l52 18', '#f4ead6', 2.6)),
  extrema: s(60, 34, ce('M8 31V5l9 0 3 9 9 1 3 8 12 2 8 6z', '#e2452b') + li('M8 2.500h11l3 9 9 1.200 3 8 11 1.800', '#f4ead6', 2.6)),
  tarde: s(60, 34, `<circle cx="30" cy="17" r="8" fill="#f7cf4d"/>` + li('M30 3v2.500M30 28.500V31M16 17h2.500M41.500 17H44M20 7l1.800 1.800M38.200 25.200L40 27M20 27l1.800-1.800M38.200 8.800L40 7', '#f7cf4d', 2.6)),
  dorada: s(60, 34, ce('M18 24a12 12 0 0 1 24 0z', '#f2a02e') + li('M8 24h44M15 29.500h30M30 5v3M14 11l2.300 2.300M46 11l-2.300 2.300', '#f2a02e', 2.6)),
  ocaso: s(60, 34, ce('M36 5a12.500 12.500 0 1 0 6 19A11 11 0 0 1 36 5z', '#a9b8f0') + ce('M44 8l1.500 3 3 1.500-3 1.500L44 17l-1.500-3-3-1.500 3-1.500z', '#f4ead6')),
  niebla: s(60, 34, ce('M17 18a7 7 0 0 1 7-9 9 9 0 0 1 16 2 6 6 0 0 1 4 9H19z', '#cfd6da') + li('M12 25h32M18 30.500h30', '#cfd6da', 2.6)) };
