import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Le CMS (Sveltia) écrit `null` ou `''` quand un champ optionnel est laissé
 * vide. Ces helpers convertissent ces valeurs en `undefined` pour que le
 * schéma les accepte sans casser le build.
 */
const vacio = (v: unknown) => (v === '' || v === null ? undefined : v);
const numOpc = () =>
  z.preprocess(vacio, z.coerce.number().nonnegative().optional());
const entOpc = () =>
  z.preprocess(vacio, z.coerce.number().int().nonnegative().optional());
const strOpc = () => z.preprocess(vacio, z.string().optional());
const boolOpc = () => z.preprocess(vacio, z.coerce.boolean().optional());

/** Champs propres à l'alquiler temporal (partagés par « biens » et l'ancienne collection) */
const fechaTemp = () =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date());
const tarifasSchema = z
  .preprocess(
    (v) => (v == null ? [] : v),
    z.array(
      z.object({
        duracion: z.enum(['s1', 's2', 's3', 'm1', 'm2', 'm3', 'm6']),
        precio: z.coerce.number().nonnegative(),
        unidad: z.enum(['total', 'semana', 'mes']).default('total'),
      })
    )
  )
  .default([]);
// Périodes occupées : « hasta » = jour de départ (libre ce jour-là)
const reservasSchema = z
  .preprocess((v) => (v == null ? [] : v), z.array(z.object({ desde: fechaTemp(), hasta: fechaTemp() })))
  .default([]);
const listaOpc = () => z.preprocess((v) => (v == null || (Array.isArray(v) && v.length === 0) ? undefined : v), z.array(z.string()).optional());
const tradSchema = z.preprocess((v) => (v == null ? undefined : v), z.object({ titulo: strOpc(), titulo_seo: strOpc(), descripcion: strOpc(), descripcion_seo: strOpc(), slug: strOpc(), cuerpo: strOpc(), esencial: listaOpc() }).optional());
const listaTxt = z.preprocess((v) => (v == null ? [] : v), z.array(z.string())).default([]);

/**
 * Collection UNIQUE pour tous les biens.
 *
 * Principe clé : ta mère saisit chaque bien UNE seule fois ici.
 * Les pages (Comprar, Alquilar, Exclusivos, Desarrollos, Terrenos) ne sont
 * que des vues filtrées de cette même collection. Pas de double saisie.
 *
 *  - operacion   → Comprar (venta) / Alquilar (alquiler)
 *  - tipo=terreno → page Terrenos
 *  - exclusivo=true → page Exclusivos (un bien peut être en venta ET exclusif)
 *  - desarrollo=true → page Nuevos Desarrollos (pozo)
 *  - destacado=true → mis en avant sur la page d'accueil
 */
const biens = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/biens' }),
  schema: z.object({
    titulo: z.string(),
    // Hors ligne : le bien reste dans l'admin mais disparaît du site
    en_linea: z.boolean().default(true),

    // --- Classement (ce qui détermine sur quelles pages le bien apparaît) ---
    operacion: z.enum(['venta', 'alquiler', 'temporal']), // temporal = alquiler temporal amoblado
    tipo: z.enum([
      'casa',
      'departamento',
      'duplex',
      'terreno',
      'oficina',
      'local',
      'deposito',
      'quinta',
    ]),
    exclusivo: z.boolean().default(false),
    desarrollo: z.boolean().default(false),
    destacado: z.boolean().default(false),
    // Affiché dans le panneau latéral « Destacados » des pages de listes
    lateral: boolOpc(),
    // ⭐ Une seule annonce cochée "portada" = la grande image de l'accueil
    portada: boolOpc(),

    // --- État de disponibilité (permet d'archiver sans supprimer) ---
    estado: z
      .enum(['disponible', 'reservado', 'vendido', 'alquilado'])
      .default('disponible'),

    // --- Prix ---
    precio: z.preprocess((v) => (v === '' || v == null ? 0 : v), z.coerce.number().nonnegative()), // inutile en temporal (voir tarifas)
    moneda: z.enum(['USD', 'PYG']).default('USD'),
    // Pour les locations : période. Ignoré pour une vente.
    periodo: z.enum(['mes', 'dia', 'total']).default('total'),

    // --- Localisation ---
    ciudad: z.string(),
    barrio: strOpc(),
    // Pin approximatif déposé sur la carte dans l'admin.
    // Format souple (GeoJSON, "lat,lng" ou objet) — voir src/lib/geo.ts
    ubicacion: strOpc(),

    // --- Caractéristiques (toutes optionnelles : un terrain n'a pas de chambres) ---
    dormitorios: entOpc(),
    banos: entOpc(),
    cocheras: entOpc(),
    superficie_terreno: numOpc(),
    superficie_construida: numOpc(),

    // --- Spécifique aux développements / pozo ---
    entrega: strOpc(), // ex. "Diciembre 2026"
    financiacion: boolOpc(),
    // Pozo : coché = prix d'UNE unité précise (revente…) → pas de « Desde » devant le prix
    precio_unico: boolOpc(),
    // Si renseigné, la vignette envoie vers ce site externe (ex. kalypso.com.py)
    link_externo: strOpc(),
    // Promotor del desarrollo : vide = Kalypso (El Solar SRL, notre propre programme).
    // Rempli (ex. « Grupo X ») = programme d'un autre promoteur, commercialisé par CALISTA.
    promotor: strOpc(),
    // Nom du projet / de l'immeuble (ex. « Torre Aurora ») — sert à regrouper les unités.
    proyecto: strOpc(),

    // --- Alquiler temporal (operacion = temporal) ---
    gama: z.enum(['kalypso', 'otros']).default('otros'),
    residencia: strOpc(),
    huespedes: entOpc(),
    incluye: listaTxt,
    tarifas: tarifasSchema,
    reservas: reservasSchema,

    // --- Traductions (pages FR / EN) : vide = texte espagnol ---
    fr: tradSchema,
    en: tradSchema,
    pt: tradSchema,

    // --- Médias (URLs Cloudinary — JAMAIS dans Git) ---
    // Photo de couverture explicite ; sinon la 1ère de la liste
    portada_foto: strOpc(),
    imagenes: z.array(z.string()).default([]),
    // Fiche commerciale PDF (stockée dans public/uploads/fichas) — optionnelle
    ficha_pdf: strOpc(),

    // --- Texte ---
    descripcion: z.string(), // résumé court : cartes + aperçu de partage
    // Tolère un champ vide/null venant du CMS → date du jour par défaut.
    fecha: z
      .preprocess(
        (v) => (v === '' || v === null ? undefined : v),
        z.coerce.date()
      )
      .default(() => new Date()),
  }),
});

/**
 * Avis clients (reseñas). Gérés depuis l'admin par ta mère.
 * Affichés sur l'accueil (les "destacada") et sur la page /resenas.
 */
const resenas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resenas' }),
  schema: z.object({
    nombre: z.string(),
    contexto: strOpc(), // ex. "Compró una casa en Luque"
    estrellas: z.number().int().min(1).max(5).default(5),
    destacada: z.boolean().default(false), // mise en avant sur l'accueil
    texto: z.string(),
    fecha: z
      .preprocess(
        (v) => (v === '' || v === null ? undefined : v),
        z.coerce.date()
      )
      .default(() => new Date()),
  }),
});

/**
 * Alquiler temporal (location meublée de 7 jours à 6 mois).
 * Collection À PART des biens : ces logements restent toujours en ligne ;
 * seul leur état change (Disponible / Alquilado), calculé dans le navigateur
 * à partir des réservations saisies dans l'admin.
 * ⚠️ Le dépôt GitHub est public : ne jamais saisir de nom de locataire,
 * seulement les dates.
 */
const fecha = () =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date());

const temporales = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/temporales' }),
  schema: z.object({
    titulo: z.string(),
    // Gamme : résidences de la marque Kalypso (Yrupé…) ou logements gérés pour d'autres propriétaires
    gama: z.enum(['kalypso', 'otros']).default('otros'),
    residencia: strOpc(), // nom de la résidence Kalypso, ex. « Yrupé »
    activo: z.boolean().default(true), // décocher pour retirer du site sans supprimer
    destacado: z.boolean().default(false), // affiché dans le panneau latéral « Destacados »
    orden: entOpc(), // ordre d'affichage (1 = en premier)
    ciudad: z.string(),
    barrio: strOpc(),
    ubicacion: strOpc(),
    dormitorios: entOpc(),
    banos: entOpc(),
    huespedes: entOpc(),
    superficie: numOpc(),
    moneda: z.enum(['USD', 'PYG']).default('USD'),
    precio_semana: numOpc(), // ancien format (gardé pour compatibilité)
    precio_mes: numOpc(),
    // Grille de prix par durée de séjour
    tarifas: z
      .preprocess(
        (v) => (v == null ? [] : v),
        z.array(
          z.object({
            duracion: z.enum(['s1', 's2', 's3', 'm1', 'm2', 'm3', 'm6']),
            precio: z.coerce.number().nonnegative(),
            unidad: z.enum(['total', 'semana', 'mes']).default('total'),
          })
        )
      )
      .default([]),
    incluye: z.preprocess((v) => (v == null ? [] : v), z.array(z.string())).default([]),
    portada_foto: strOpc(),
    imagenes: z.preprocess((v) => (v == null ? [] : v), z.array(z.string())).default([]),
    descripcion: z.string(),
    // Périodes occupées : « hasta » = jour de départ (libre ce jour-là)
    reservas: z
      .preprocess(
        (v) => (v == null ? [] : v),
        z.array(z.object({ desde: fecha(), hasta: fecha() }))
      )
      .default([]),
  }),
});

/**
 * Barrios / ciudades : une page par zone (calista.com.py/barrios/villa-morra)
 * avec un court texte et toutes les annonces de la zone, mises à jour seules.
 * Une annonce appartient à la zone si sa « Ciudad » correspond et si son
 * « Barrio » correspond au nom ou à une « Otra forma de escribirlo »
 * (ou si « Toda la ciudad » est coché, ex. Luque). La page existe s'il y a au moins
 * une annonce en ligne, ou un texte de présentation (pages quartier pour le référencement).
 */
const textoTrad = z.preprocess((v) => (v == null ? undefined : v), z.object({ intro: strOpc(), texto: strOpc() }).optional());
const barrios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/barrios' }),
  schema: z.object({
    nombre: z.string(),
    ciudad: z.string(),
    toda_la_ciudad: z.boolean().default(false),
    alias: listaTxt,
    intro: strOpc(),
    // Texte de présentation du quartier (markdown), affiché sous les annonces
    texto: strOpc(),
    fr: textoTrad,
    en: textoTrad,
    pt: textoTrad,
  }),
});

/**
 * Blog : guides (conseils pratiques et juridiques) et actualité immobilière.
 * « borrador » coché = non publié (visible seulement dans l'admin).
 */
const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    titulo: z.string(),
    // Titre court pour Google (onglet + résultats de recherche, ~60 caractères max).
    // Vide = le titre de l'article.
    titulo_seo: strOpc(),
    descripcion: z.string(),
    // Description courte pour Google (~155 caractères). Vide = le résumé.
    descripcion_seo: strOpc(),
    borrador: z.boolean().default(true),
    // guia = conseils pratiques et juridiques ; actualidad = nouvelles du marché, lois récentes… ;
    // opinion = « La mirada de CALISTA » : analyses et opinions professionnelles signées
    categoria: z.preprocess((v) => (v === '' || v == null ? undefined : v), z.enum(['guia', 'actualidad', 'opinion']).default('guia')),
    // Article de référence : mis en avant en tête du blog, quelle que soit sa date
    referencia: boolOpc(),
    // « Lo esencial » : 3 à 5 points clés affichés en encadré en haut de l'article (articles longs)
    esencial: listaOpc(),
    // Thème (page /blog/tema/…) : voir TEMAS dans src/lib/guias.ts
    tema: z.preprocess(vacio, z.enum(['comprar', 'alquilar', 'invertir', 'propietarios', 'vivir', 'mercado']).optional()),
    portada_foto: strOpc(),
    // Photo de couverture générée par IA : affiche une petite mention sous la photo
    portada_ia: boolOpc(),
    fecha: z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date()).default(() => new Date()),
    // Date de mise à jour (facultative) : à remplir quand le contenu de l'article change vraiment
    // (chiffres, loi, sources). Affichée sous la date de publication + dateModified pour Google.
    actualizado: z.preprocess((v) => (v === '' || v == null ? undefined : v), z.coerce.date().optional()),
    fr: tradSchema,
    en: tradSchema,
    pt: tradSchema,
  }),
});

export const collections = { biens, resenas, temporales, barrios, guias };
