/**
 * Titres et descriptions pour Google (balises <title> et meta description).
 * Google coupe les titres au-delà d'environ 60 caractères et les descriptions
 * au-delà d'environ 155-160 : on génère des versions courtes, sans toucher
 * au titre affiché sur la page.
 */
import type { CollectionEntry } from 'astro:content';
import { useTranslations, type Lang } from '../i18n/utils';
import { formatPrecio } from './format';

type Bien = CollectionEntry<'biens'>['data'];

const DORM: Record<Lang, string> = { es: 'dorm.', fr: 'ch.', en: 'bed', pt: 'quartos' };
const DEPTO_CORTO: Record<Lang, string> = { es: 'Depto.', fr: 'Appart.', en: 'Apt.', pt: 'Apto.' };
const minuscula = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Ex. « Departamento 2 dorm. en alquiler, Recoleta – Gs. 5.500.000 /mes » */
export function tituloBien(b: Bien, lang: Lang): string {
  const t = useTranslations(lang);
  // Lots d'un projet : on cherche le nom du projet (« Lote en Areguá Forest en venta desde USD 25.133 »)
  if (b.tipo === 'terreno' && b.proyecto && b.precio > 0) {
    const p = b.proyecto, precio = formatPrecio(b, lang);
    return {
      es: `Lote en ${p} en venta desde ${precio}`,
      fr: `Lot à vendre à ${p}, dès ${precio}`,
      en: `Plot for sale at ${p} from ${precio}`,
      pt: `Lote à venda no ${p} desde ${precio}`,
    }[lang];
  }
  const partes = [t(`tipo.${b.tipo}`)];
  if (b.dormitorios) partes.push(`${b.dormitorios} ${DORM[lang]}`);
  if (b.tipo === 'terreno' && b.superficie_terreno) partes.push(`${b.superficie_terreno} m²`);
  if (b.operacion === 'venta' || b.operacion === 'alquiler') partes.push(minuscula(t(`op.${b.operacion}`)));
  const zona = b.barrio || b.ciudad;
  const armar = (p: string[], m2 = false) => {
    const q = [...p];
    // Surface (m²) ajoutée si elle tient : elle distingue les biens semblables d'un même immeuble
    if (m2 && b.tipo !== 'terreno' && b.superficie_construida)
      q.splice(b.dormitorios ? 2 : 1, 0, `${String(b.superficie_construida).replace('.', lang === 'en' ? '.' : ',')} m²`);
    let titulo = q.join(' ');
    if (zona) titulo += `, ${zona}`;
    if (b.precio > 0) titulo += ` – ${formatPrecio(b, lang)}`;
    return titulo;
  };
  const conM2 = armar(partes, true);
  if (conM2.length <= 60) return conM2;
  const simple = armar(partes);
  if (simple.length <= 60 || b.tipo !== 'departamento') return simple;
  // Trop long pour Google (~60 caractères) : « Departamento » en abrégé
  return armar([DEPTO_CORTO[lang], ...partes.slice(1)]);
}

/** Ex. « Alquiler temporal amoblado 1 dorm., Mburucuyá » */
export function tituloTemporal(d: { titulo?: string; dormitorios?: number; barrio?: string; ciudad: string }, lang: Lang): string {
  const base = { es: 'Alquiler temporal amoblado', fr: 'Location meublée temporaire', en: 'Furnished short-term rental', pt: 'Aluguel temporário mobiliado' }[lang];
  // Nom du logement (« Pirí – Depto… » → « Pirí ») en tête : chaque logement a ainsi un titre unique
  const nombre = d.titulo?.split(' – ')[0]?.trim();
  let titulo = nombre && nombre.length <= 20 && nombre !== d.titulo ? `${nombre} · ${base}` : base;
  if (d.dormitorios) titulo += ` ${d.dormitorios} ${DORM[lang]}`;
  const zona = d.barrio || d.ciudad;
  if (zona) titulo += `, ${zona}`;
  return titulo;
}

/**
 * Raccourcit un texte pour la meta description (max ~155 caractères).
 * Priorité : couper après une phrase complète (pas de « … » au milieu d'une phrase).
 * Sinon seulement : coupe sur une fin de mot, avec « … ». Retire le markdown simple.
 */
export function recortar(texto: string, max = 155): string {
  const limpio = texto.replace(/[*_#>`]/g, '').replace(/\s+/g, ' ').trim();
  if (limpio.length <= max) return limpio;
  const corte = limpio.slice(0, max);
  // Fin de phrase = « . ! ? » suivi d'un espace et d'une majuscule (ou de ¿ ¡ « "), ou fin du texte coupé.
  // Les abréviations (« Gs. 3.900.000 », « Av. Mariscal López », « esq. »…) ne comptent pas.
  const ABREV = /(?:^|[\s(])(?:Gs|Dpto|Depto|Av|Avda|Sr|Sra|Dr|Dra|Tte|Gral|Cnel|esq|aprox|Nº|N|Ing|Arq|G|Lic|Esc|Abg|Sto|Sta|ej|etc|vs|m)\.$/i;
  let finFrase = -1;
  for (const m of corte.matchAll(/[.!?](?= [A-ZÁÉÍÓÚÑÜ0-9¿¡«"“]|$)/g)) {
    const i = m.index ?? -1;
    if (m[0] === '.' && ABREV.test(corte.slice(0, i + 1))) continue;
    finFrase = i;
  }
  if (finFrase >= 70) return corte.slice(0, finFrase + 1);
  // Sinon : couper à la fin d'un membre de phrase (virgule, tiret, point-virgule, deux-points) et finir par un point
  const finMiembro = Math.max(corte.lastIndexOf(', '), corte.lastIndexOf(' – '), corte.lastIndexOf('; '), corte.lastIndexOf(': '));
  if (finMiembro >= 90) return corte.slice(0, finMiembro).replace(/[\s,;:.–-]+$/, '') + '.';
  const corteMot = limpio.slice(0, max - 1);
  const espacio = corteMot.lastIndexOf(' ');
  return (espacio > max * 0.6 ? corteMot.slice(0, espacio) : corteMot).replace(/[\s,;:.–-]+$/, '') + '…';
}
