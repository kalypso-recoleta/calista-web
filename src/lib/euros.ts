import type { Lang } from '../i18n/utils';

/** Équivalent en euros des prix en dollars (indicatif, version française). À mettre à jour de temps en temps. */
const USD_POR_EUR = 1.0704; // Banque de France
export const fechaCambio = '18 décembre 2026';

const LOCALE: Record<Lang, string> = { es: 'es-PY', fr: 'fr-FR', en: 'en-US', pt: 'pt-BR' };

/** Ex. « 44 200 USD (environ 41 300 €) » en français, « USD 44.200 » en espagnol */
export const precioUsd = (usd: number, lang: Lang) => {
  const n = (v: number) => new Intl.NumberFormat(LOCALE[lang], { maximumFractionDigits: 0 }).format(v);
  if (lang !== 'fr') return `USD ${n(usd)}`;
  return `${n(usd)} USD (environ ${n(Math.round(usd / USD_POR_EUR / 100) * 100)} €)`;
};
