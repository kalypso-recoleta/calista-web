/**
 * Langue d'un avis laissé dans sa langue d'origine (es, fr, en, pt), d'après
 * ses mots les plus courants. Sert à l'attribut lang : bonne coupure des mots
 * et bonne prononciation par les lecteurs d'écran.
 */
const MARCAS: Record<string, string[]> = {
  es: ['el', 'los', 'las', 'con', 'una', 'muy', 'para', 'su', 'y', 'del', 'por'],
  fr: ['le', 'les', 'des', 'et', 'est', 'une', 'pour', 'avec', 'nous', 'je', 'du', 'dans'],
  en: ['the', 'and', 'of', 'to', 'we', 'with', 'is', 'for', 'our', 'i', 'my'],
  pt: ['o', 'os', 'com', 'uma', 'muito', 'não', 'em', 'um', 'do', 'da', 'você'],
};
export function idiomaDe(texto: string): string {
  const palabras = texto.toLowerCase().match(/\p{L}+/gu) ?? [];
  let mejor = 'es';
  let max = 0;
  for (const [idioma, marcas] of Object.entries(MARCAS)) {
    const n = palabras.filter((p) => marcas.includes(p)).length;
    if (n > max) [mejor, max] = [idioma, n];
  }
  return mejor;
}
