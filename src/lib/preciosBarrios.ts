/**
 * Prix et loyers par quartier : chiffres de l'article « ¿Qué barrio elegir para invertir en Asunción? »
 * (1.489 annonces InfoCasas du 27/11/2026). Affichés sur les pages de quartier.
 * À mettre à jour en même temps que l'article. Quartier absent de l'étude = pas de bloc.
 *  venta = prix de vente médian demandé (USD/m²)
 *  renta = rendement brut affiché, en % [loyers en guaraníes, toutes les annonces]
 *  a1 / a2 = loyer médian demandé, en millions de guaraníes, toutes les annonces (studio ou 1 chambre / 2 chambres)
 */
export const ESTUDIO = { fecha: '2026-11-27', avisos: 1489, articulo: '/blog/que-barrio-elegir-para-invertir-en-asuncion' } as const;

export const PRECIOS_BARRIO: Record<string, { venta: number; renta: [number, number]; a1: number; a2: number }> = {
  'las-lomas': { venta: 2371, renta: [7.6, 8.0], a1: 5.4, a2: 7.7 },
  manora: { venta: 2296, renta: [8.2, 8.5], a1: 5.3, a2: 7.7 },
  mburucuya: { venta: 2185, renta: [6.2, 6.3], a1: 4.8, a2: 6.5 },
  'las-carmelitas': { venta: 2147, renta: [6.9, 7.4], a1: 5.0, a2: 7.0 },
  'ycua-sati': { venta: 2102, renta: [6.7, 8.5], a1: 5.0, a2: 7.7 },
  recoleta: { venta: 2058, renta: [8.5, 9.5], a1: 4.5, a2: 5.6 },
  'villa-morra': { venta: 2005, renta: [6.9, 7.8], a1: 4.9, a2: 6.8 },
  trinidad: { venta: 1820, renta: [7.8, 8.7], a1: 5.4, a2: 6.2 },
  'las-mercedes': { venta: 1804, renta: [8.9, 8.9], a1: 4.0, a2: 6.8 },
  herrera: { venta: 1757, renta: [7.4, 8.2], a1: 4.2, a2: 6.5 },
  jara: { venta: 1612, renta: [8.0, 8.2], a1: 3.7, a2: 6.4 },
  centro: { venta: 1200, renta: [7.4, 7.5], a1: 3.5, a2: 4.4 },
};
