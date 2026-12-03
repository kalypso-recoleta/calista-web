import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { slugify } from '../lib/slug';

/**
 * Liste technique des biens « hors ligne » (en_linea: false), lue par integrations/seo-postbuild.mjs
 * pour rediriger automatiquement leur ancienne adresse vers la rubrique (Comprar / Alquilar /
 * Alquiler temporal) au lieu d'une erreur 404. Le fichier est supprimé de dist après lecture.
 */
export const GET: APIRoute = async () => {
  const biens = await getCollection('biens', (b) => b.data.en_linea === false);
  const lista = biens.map((b) => ({ slug: slugify(b.id), operacion: b.data.operacion }));
  return new Response(JSON.stringify(lista), { headers: { 'Content-Type': 'application/json' } });
};
