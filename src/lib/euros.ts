/** Équivalent en euros des prix en dollars (indicatif). À mettre à jour de temps en temps. */
const USD_POR_EUR = 1.0704; // Banque de France
export const fechaCambio = '18 décembre 2026';

const n = (v: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(v);

/** Ex. « 44 200 USD (environ 41 300 €) » */
export const precioEur = (usd: number) =>
  `${n(usd)} USD (environ ${n(Math.round(usd / USD_POR_EUR / 100) * 100)} €)`;
