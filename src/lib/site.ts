/**
 * Configuration centrale de Calista.
 * ───────────────────────────────────────────────────────────
 * Louis : c'est LE fichier à personnaliser. Tout le site lit ici.
 */

export const site = {
  nombre: 'Calista Inmobiliaria',
  // Slogan court affiché sous le logo / dans le hero
  lema: 'Acompañamiento inmobiliario en Asunción, con criterio y honestidad.',

  // ⚠️ Numéro WhatsApp au format international SANS "+", ni espaces, ni "0".
  // Paraguay = 595. Ex. pour 0981 123 456 → "595981123456"
  whatsapp: '595994385487',
  // Numéro d'Hélène : propriétaires (Administración, Vender/Tasar, Tasaciones),
  // Alquiler temporal et Historia — voir numeroPorRuta() dans src/lib/whatsapp.ts
  whatsappTemporal: '595984333003',
  // Chaîne WhatsApp « CALISTA Inmobiliaria · Blog » : bouton « Suivre » sur le blog (vide = bouton masqué)
  // Podcast YouTube (page /podcast). Pour ajouter un épisode : voir src/components/pages/PodcastBody.astro
  podcastCanal: 'https://www.youtube.com/@metriapodcast',
  podcastPresentacion: 'fVFwvaMXGpw',
  podcastPresentacionFecha: '2026-12-04', // date de publication sur YouTube
  // Épisodes, du plus récent au plus ancien. Pour en ajouter un : copier un bloc en haut de la liste.
  // id = code de la vidéo YouTube (après youtu.be/), fecha = date de publication, duracion = durée ISO (PT41M18S = 41 min 18 s)
  podcastEpisodios: [
    { numero: 1, id: 'XUqMDQiVGGQ', fecha: '2026-12-14', duracion: 'PT41M18S', invitado: 'Carlos Espínola', invitadoWeb: 'https://espinolabogarinasociados.com.py' },
  ],
  whatsappCanal: 'https://whatsapp.com/channel/0029Vapib3QG3R3jBiau240L',

  email: 'contacto@calista.com.py',
  telefono: '+595 994 385487',
  direccion: 'Auditores de la Guerra del Chaco esq. Tte. 2do Rufino Cañete, Barrio Mburucuyá, Asunción',
  // Position exacte de l'agence = celle de la fiche Google (lien googleResenas), relevée le 21/11/2026.
  // Sert aux données structurées (RealEstateAgent → geo). À changer si l'agence déménage.
  geo: { lat: -25.2627085, lng: -57.5649317 },
  // Horaires d'ouverture (données structurées) : lundi au vendredi 8 h – 18 h, fermé samedi et dimanche.
  // Référence = la fiche Google (fermeture à 18 h, confirmée le 22/12/2026). À garder identique à la fiche.
  horarios: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '08:00', cierra: '18:00' },
  ],
  // Société qui exploite la marque CALISTA (depuis nov. 2026 ; avant : CALISTA Inmobiliaria EIRL, RUC 80109137-3)
  razonSocial: 'GRUPO METRIA E.A.S.',
  ruc: '80181219-4',
  // Carte professionnelle de l'agence en France (CALISTA IMMOBILIER SARL, Martinique).
  // ⚠️ Valable jusqu'au 16/12/2027 : mettre à jour au renouvellement.
  cpiFrancia: 'CPI 9721 2018 000 024 298',

  // Cloudinary : nom du "cloud" (visible dans ton dashboard Cloudinary).
  // Sert à optimiser les images à la volée.
  cloudinaryCloudName: 'dbsnme7pt',

  // Avis Google (laisse vide pour masquer le bouton correspondant)
  // googleResenas : lien de la fiche Google (Google Maps → Partager → Copier le lien)
  // googleEscribir : lien « Demander des avis » de Google Business Profile
  googleResenas: 'https://maps.app.goo.gl/PYZGG6qqeB1Kstwt5',
  googleEscribir: 'https://g.page/r/CaA9unLyN1e6EBM/review',
  // Note Google affichée en haut de l'accueil (écrite dans la page pour Google et les IA).
  // ⚠️ À METTRE À JOUR à la main quand la note ou le nombre d'avis change. Vide = masqué.
  googleNota: '5,0',
  googleCantidad: 26,

  // Avis d'acheteur affiché sous les biens à vendre de l'accueil = nom du fichier dans src/content/resenas (vide = masqué)
  resenaCompradorInicio: 'sara-and-yann-202607',
  // Bloc Areguá Forest sur l'accueil : false = masqué, true = affiché.
  areguaEnInicio: false as boolean,

  // Réseaux (servent uniquement aux données structurées sameAs ; laisse vide pour retirer)
  instagram: 'https://www.instagram.com/calistainmobiliaria/',
  facebook: 'https://www.facebook.com/p/Calista-Inmobiliaria-61563139323511/',
  // Autres profils officiels de l'agence (données structurées sameAs uniquement, rien d'affiché).
  // Aident Google et les IA à reconnaître la même agence sur les portails.
  perfiles: [
    'https://www.infocasas.com.py/inmobiliarias/perfil/173611404',
  ],

  // Centre de carte par défaut (Asunción) si un bien n'a pas de pin.
  mapaCentro: { lat: -25.2967, lng: -57.6359 },
} as const;

/**
 * Villes / barrios proposés dans les filtres et l'admin.
 * Couvre Asunción, tout le Gran Asunción (département Central)
 * et les zones de quintas/week-end (lacs, Cordillera).
 * Pour en ajouter une : ici ET dans public/admin/config.yml (options de "ciudad").
 */
export const ciudades = [
  // Gran Asunción (departamento Central)
  'Asunción',
  'Lambaré',
  'Fernando de la Mora',
  'San Lorenzo',
  'Luque',
  'Mariano Roque Alonso',
  'Ñemby',
  'Villa Elisa',
  'San Antonio',
  'Limpio',
  'Capiatá',
  'Itauguá',
  'Itá',
  'Areguá',
  'Ypané',
  'Guarambaré',
  'J. Augusto Saldívar',
  'Villeta',
  'Nueva Italia',
  'Ypacaraí',
  // Cordillera / zonas de quintas
  'San Bernardino',
  'Altos',
  'Atyrá',
  'Tobatí',
  'Caacupé',
  'Piribebuy',
  'Paraguarí',
  // Alto Paraná
  'Ciudad del Este',
  'Presidente Franco',
  'Hernandarias',
  'Minga Guazú',
  // Itapúá
  'Encarnación',
  // Otras ciudades importantes del interior
  'Coronel Oviedo',
  'Caaguazú',
  'Villarrica',
  'Pedro Juan Caballero',
  'Concepción',
  'Pilar',
  'San Juan Bautista',
  'San Ignacio',
  'Salto del Guairá',
] as const;

/**
 * Liste maîtresse des barrios, par ville. Sert à remplir le filtre "barrio"
 * (indépendamment des annonces existantes). Asunción est couverte au complet ;
 * pour les autres villes, le filtre complète avec les barrios réellement publiés.
 * Pour en ajouter : ajoute simplement le nom dans la bonne ville.
 */
export const barriosPorCiudad: Record<string, readonly string[]> = {
  Asunción: [
    'Bella Vista',
    'Botánico',
    'Carmelitas',
    'Ciudad Nueva',
    'Dr. Gaspar Rodríguez de Francia',
    'General Díaz',
    'Herrera',
    'Hipódromo',
    'Ita Enramada',
    'Itá Pytã Punta',
    'Jara',
    'Jukyty',
    'La Catedral',
    'La Encarnación',
    'Las Lomas',
    'Las Mercedes',
    'Loma Pytã',
    'Los Laureles',
    'Madame Lynch',
    'Manorá',
    'Mariscal Estigarribia',
    'Mariscal López',
    'Mburicaó',
    'Mburucuyá',
    'Mbocayaty',
    'Nazareth',
    'Obrero',
    'Pettirossi',
    'Pinozá',
    'Recoleta',
    'Republicano',
    'Ricardo Brugada (La Chacarita)',
    'Roberto L. Pettit',
    'Sajonia',
    'Salamanca',
    'San Antonio',
    'San Blas',
    'San Cayetano',
    'San Jorge',
    'San Pablo',
    'San Roque',
    'San Vicente',
    'Santa Librada',
    'Santa María',
    'Santa Rosa',
    'Santísima Trinidad',
    'Tablada Nueva',
    'Tacumbú',
    'Tembetary',
    'Villa Morra',
    'Vista Alegre',
    'Ycuá Satí',
    'Ytay',
    'Zeballos Cué',
  ],
};
