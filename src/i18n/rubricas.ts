/**
 * Textes des pages « rubriques » (Comprar, Departamentos en venta, Alquilar, Terrenos)
 * et du bloc « trois entrées » de l'accueil, en 4 langues.
 *
 * Sources des chiffres et des engagements : pages déjà en ligne (Preguntas frecuentes,
 * Comprar en pozo, Administración) et l'article « ¿Cuánto cuesta vivir en Asunción con un hijo? »
 * (dépôt et honoraires du locataire). Les prix « {…} » sont calculés depuis les fiches.
 * ⚠️ Ne mettre ici que des informations vérifiées par Hélène.
 */
import type { Lang } from './utils';

export type RubricaGuia = 'comprar' | 'departamentos' | 'alquilar' | 'terrenos';
type Guia = 'distancia' | 'terminado' | 'pasos' | 'vivir';
type QA = { q: string; a: string; guia?: Guia; link?: { href: string; label: string } };
type Atajo = { href: string; t: string; d: string };

/** Articles du blog cités (slug espagnol) */
export const ARTICULOS_RUBRICA: Record<Guia, string> = {
  distancia: 'comprar-un-departamento-en-paraguay-a-distancia',
  terminado: 'comprar-en-pozo-o-un-departamento-terminado-en-asuncion-que-opcion-es-para-vos',
  pasos: 'comprar-un-inmueble-en-paraguay-paso-a-paso',
  vivir: 'cuanto-cuesta-vivir-en-asuncion-con-un-hijo',
};

export interface TextoRubrica {
  eyebrow: string;
  titulo: string;
  seoTitulo: string;
  seoDesc: string;
  intro: string;
  atajosH: string;
  atajos: Atajo[];
  costos?: { h: string; intro: string; items: [string, string][]; ejemplo: string; nota: string };
  comparar?: { h: string; cols: [string, string, string]; filas: [string, string, string][] };
  pasosH: string;
  pasos: [string, string][];
  resenasH: string;
  resenas: string[]; // identifiants des avis (affichés dans leur langue d'origine)
  faqH: string;
  faq: QA[];
  ctaH: string;
  cta: string;
  ctaBtn: string;
  wa: string;
}

const RES_COMPRA = ['sara-and-yann-202607', 'yves-benassy-202611'];
const RES_TERRENO = ['francoise-urbain-202610'];
const RES_ALQUILER = ['jose-maria-ferreira-202609'];

export const RUBRICAS: Record<Lang, Record<RubricaGuia, TextoRubrica>> = {
  es: {
    comprar: {
      eyebrow: 'En venta',
      titulo: 'Casas y departamentos en venta en Asunción',
      seoTitulo: 'Casas y departamentos en venta en Asunción',
      seoDesc: 'Casas, departamentos y oficinas en venta en Asunción, Luque y Lambaré, con el precio publicado. Te acompañamos en la visita, el contrato y la escritura.',
      intro: 'Casas, departamentos y oficinas en Asunción, Luque y Lambaré, con el precio en cada ficha. Te acompañamos en la visita, el contrato y la escritura.',
      atajosH: '¿Qué querés comprar?',
      atajos: [
        { href: '/departamentos-en-venta', t: 'Departamentos en venta', d: 'Terminados y en pozo, en una sola página.' },
        { href: '/desarrollos', t: 'Departamentos en pozo', d: 'Desde {pozo}, con pago durante la obra según el proyecto.' },
        { href: '/terrenos', t: 'Terrenos', d: 'Lotes en barrio cerrado en Areguá, desde {terreno}.' },
      ],
      pasosH: 'Cómo comprás con CALISTA',
      pasos: [
        ['Nos contás qué buscás', 'Tu presupuesto, la zona y para qué comprás: vivir, alquilar o revender.'],
        ['Visitás', 'En persona, o por video si estás lejos de Asunción.'],
        ['Revisamos los papeles', 'El escribano controla la situación del inmueble, y leemos con vos el boleto de compraventa antes de firmar.'],
        ['Firmás la escritura', 'Ante el escribano, en persona o por medio de alguien de confianza con un poder especial.'],
      ],
      resenasH: 'Lo que dicen quienes compraron con nosotros',
      resenas: RES_COMPRA,
      faqH: 'Lo que nos preguntan los compradores',
      faq: [
        { q: '¿El comprador le paga una comisión a CALISTA?', a: 'No. La comisión la paga el vendedor.' },
        { q: '¿Un extranjero puede comprar un departamento en Asunción?', a: 'Sí. Existe un límite para los inmuebles rurales cercanos a la frontera y los compradores de países vecinos. No afecta a un departamento en la ciudad de Asunción.' },
        { q: '¿Se puede comprar sin estar en Paraguay?', a: 'Sí. Visitás por video y una persona de confianza firma la escritura con un poder especial.', guia: 'distancia' },
        { q: '¿Cuáles son los pasos hasta la escritura?', a: 'Primero se firma el boleto de compraventa, que fija el precio y las condiciones. Después, la escritura ante el escribano te hace propietario.', guia: 'pasos' },
        { q: 'Si compro para alquilar, ¿pueden administrar la propiedad?', a: 'Sí. Buscamos al inquilino y administramos el alquiler por el 5,5 % de lo cobrado, IVA incluido. La búsqueda del primer inquilino es gratis si compraste con nosotros.', link: { href: '/administracion', label: 'Administración de alquileres' } },
      ],
      ctaH: '¿No encontraste lo que buscás?',
      cta: 'Contanos la zona, el presupuesto y el tipo de propiedad. Te decimos qué tenemos hoy.',
      ctaBtn: 'Contar qué busco',
      wa: 'Hola CALISTA, quiero comprar una propiedad. Busco: ',
    },
    departamentos: {
      eyebrow: 'En venta',
      titulo: 'Departamentos en venta en Asunción',
      seoTitulo: 'Departamentos en venta en Asunción: terminados y en pozo',
      seoDesc: 'Departamentos en venta en Asunción y Luque: terminados, para visitar ya, y en pozo, con pago durante la obra según el proyecto. Con precio publicado.',
      intro: 'Departamentos terminados, que podés visitar ahora, y departamentos en pozo, que se pagan en parte durante la obra según el proyecto. El precio está en cada ficha.',
      atajosH: 'También te puede servir',
      atajos: [
        { href: '/desarrollos', t: 'Todo sobre comprar en pozo', d: 'Precios por proyecto, pasos y riesgos, con Kalypso Recoleta incluido.' },
        { href: '/comprar', t: 'Casas y oficinas en venta', d: 'Todas las propiedades terminadas, con filtros.' },
        { href: '/barrios', t: 'Buscar por barrio', d: 'Recoleta, Jara, Herrera, Las Mercedes y más.' },
      ],
      comparar: {
        h: '¿Terminado o en pozo?',
        cols: ['', 'Terminado', 'En pozo'],
        filas: [
          ['Visita', 'Ves el departamento real', 'Ves planos e imágenes, a veces un modelo'],
          ['Pago', 'Se acuerda con el vendedor', 'Muchas veces en cuotas durante la obra'],
          ['Alquilarlo', 'Podés empezar antes', 'Después de la entrega'],
          ['Riesgo principal', 'El estado y los papeles del departamento', 'El atraso y la solidez del desarrollador'],
        ],
      },
      pasosH: 'Cómo comprás con CALISTA',
      pasos: [
        ['Nos contás qué buscás', 'Tu presupuesto, el barrio, tu fecha y para qué comprás.'],
        ['Comparás', 'Te mostramos departamentos terminados y proyectos en pozo de varios desarrolladores.'],
        ['Revisamos los papeles', 'El escribano controla la situación del inmueble, y leemos con vos el contrato antes de firmar.'],
        ['Recibís las llaves', 'Y si querés alquilarlo, buscamos a tu inquilino.'],
      ],
      resenasH: 'Lo que dicen quienes compraron con nosotros',
      resenas: RES_COMPRA,
      faqH: 'Preguntas frecuentes',
      faq: [
        { q: '¿Cuánto cuesta un departamento en Asunción con CALISTA?', a: 'Hoy, los departamentos en pozo que vendemos empiezan en {pozo}. Entre los terminados con precio en dólares, el más económico está en {terminado}. Sumá los gastos de escritura.' },
        { q: '¿Conviene más comprar en pozo o terminado?', a: 'En pozo, muchas veces pagás en cuotas, pero tenés que esperar. Terminado, visitás el departamento real y podés alquilarlo antes.', guia: 'terminado' },
        { q: '¿Un extranjero puede comprar un departamento en Asunción?', a: 'Sí. Existe un límite para los inmuebles rurales cercanos a la frontera y los compradores de países vecinos. No afecta a un departamento en la ciudad de Asunción.' },
        { q: '¿Se puede comprar sin estar en Paraguay?', a: 'Sí. Visitás por video y una persona de confianza firma la escritura con un poder especial.', guia: 'distancia' },
        { q: '¿El comprador le paga una comisión a CALISTA?', a: 'No. La comisión la paga el vendedor.' },
      ],
      ctaH: '¿Buscás un departamento en particular?',
      cta: 'Contanos el barrio, los dormitorios y tu presupuesto. Te enviamos lo que tenemos hoy.',
      ctaBtn: 'Pedir una selección',
      wa: 'Hola CALISTA, busco un departamento para comprar. Barrio, dormitorios y presupuesto: ',
    },
    alquilar: {
      eyebrow: 'En alquiler',
      titulo: 'Departamentos en alquiler en Asunción',
      seoTitulo: 'Departamentos en alquiler en Asunción',
      seoDesc: 'Departamentos en alquiler en Asunción con el precio mensual en cada ficha. Qué se paga al entrar, cómo visitar y opciones amobladas por mes.',
      intro: 'Monoambientes y departamentos con el precio mensual en cada ficha. Coordinamos la visita, preparamos el contrato y hacemos el inventario de entrada.',
      atajosH: '¿Qué estás buscando?',
      atajos: [
        { href: '/alquiler-temporal', t: 'Amoblado, por semanas o meses', d: 'Departamentos listos para entrar, de 7 días a 6 meses, con wifi incluido.' },
        { href: '/barrios', t: 'Buscar por barrio', d: 'Todas las propiedades, barrio por barrio.' },
        { href: '/administracion', t: '¿Tenés un departamento para alquilar?', d: 'Buscamos al inquilino y administramos tu alquiler por el 5,5 % de lo cobrado, IVA incluido.' },
      ],
      costos: {
        h: '¿Cuánto se paga al entrar?',
        intro: 'Tres montos, que te confirmamos por escrito antes de firmar:',
        items: [
          ['El primer mes de alquiler.', 'El precio que ves en la ficha.'],
          ['El depósito de garantía.', 'Puede ser, por ejemplo, de un mes de alquiler. Varía de un inmueble a otro.'],
          ['Los honorarios de CALISTA.', 'Medio mes de alquiler. La otra mitad la paga el propietario.'],
        ],
        ejemplo: 'Ejemplo: para un alquiler de Gs. 3.600.000 con un depósito de un mes, son Gs. 9.000.000 al entrar (3.600.000 + 3.600.000 + 1.800.000).',
        nota: 'Preguntanos qué incluye el precio: expensas, agua, cochera y ANDE cambian de un departamento a otro.',
      },
      pasosH: 'Cómo alquilás con CALISTA',
      pasos: [
        ['Elegís y nos escribís', 'Por WhatsApp, desde la ficha del departamento.'],
        ['Visitás', 'Coordinamos el día y la hora con vos.'],
        ['Verificamos las garantías', 'Revisamos tu perfil y pedimos el visto bueno del propietario.'],
        ['Firmás y recibís las llaves', 'Con un contrato y un inventario de entrada con fotos.'],
      ],
      resenasH: 'Lo que dice un inquilino',
      resenas: RES_ALQUILER,
      faqH: 'Lo que nos preguntan los inquilinos',
      faq: [
        { q: '¿Alquilan departamentos amoblados por mes?', a: 'Sí, de 7 días a 6 meses, en directo. El wifi está incluido; los demás servicios dependen de la duración de la estadía.', link: { href: '/alquiler-temporal', label: 'Ver los amoblados' } },
        { q: '¿Con quién hablo durante el alquiler?', a: 'Si administramos la propiedad, con nosotros: respondemos tus consultas y coordinamos los arreglos.' },
        { q: '¿Atienden a extranjeros que llegan a Paraguay?', a: 'Sí, en español, francés, inglés y portugués. Nuestra guía explica cuánto prever para instalarte.', guia: 'vivir' },
        { q: '¿Qué pasa con los departamentos marcados «Alquilado»?', a: 'Ya no están disponibles. Los dejamos un tiempo para mostrarte los precios. Escribinos y te avisamos si se libera algo parecido.' },
      ],
      ctaH: '¿No encontraste el tuyo?',
      cta: 'Contanos el barrio, los dormitorios, tu presupuesto y tu fecha de entrada. Te avisamos cuando tengamos algo que te sirva.',
      ctaBtn: 'Contar qué busco',
      wa: 'Hola CALISTA, busco un departamento en alquiler. Barrio, dormitorios, presupuesto y fecha: ',
    },
    terrenos: {
      eyebrow: 'Lotes en venta',
      titulo: 'Terrenos en venta en Areguá',
      seoTitulo: 'Terrenos en venta en Areguá: lotes en barrio cerrado',
      seoDesc: 'Lotes en Areguá Forest, barrio cerrado a 32 km de Asunción. Desde {terreno} al contado, o 20 % de entrega y 36 cuotas sin intereses.',
      intro: 'Hoy vendemos lotes en Areguá Forest, un barrio cerrado en desarrollo a 32 km de Asunción. El precio, las cuotas y la entrega dependen de la etapa que elijas.',
      atajosH: 'También te puede servir',
      atajos: [
        { href: '/terrenos/aregua-forest', t: 'Precios por etapa y simulador', d: 'Elegí la etapa y la superficie, y mirá el total y las cuotas.' },
        { href: '/comprar', t: 'Casas en venta', d: 'Si preferís una casa ya construida.' },
        { href: '/barrios/aregua', t: 'Vivir en Areguá', d: 'La zona y las propiedades publicadas.' },
      ],
      costos: {
        h: 'Terrenos en Areguá a cuotas: cómo se paga',
        intro: 'Podés pagar tu lote en Areguá Forest de dos maneras:',
        items: [
          ['Al contado.', 'Es el precio por m² más bajo: desde {terreno} por un lote central de 369,6 m² en la etapa 5.'],
          ['A cuotas.', '20 % de entrega y 36 cuotas sin intereses, directamente con el desarrollador.'],
        ],
        ejemplo: 'Ejemplo: por el lote central de 369,6 m² de la etapa 5, 7.392 USD de entrega y 36 cuotas de 821 USD.',
        nota: 'El precio financiado por m² es más alto que el precio al contado. Compará los dos totales en el simulador antes de elegir.',
      },
      pasosH: 'Cómo comprás tu lote con CALISTA',
      pasos: [
        ['Elegís la etapa', 'Comparamos con vos precio, entrega y ubicación.'],
        ['Visitás el predio', 'Coordinamos la visita con vos.'],
        ['Revisamos el contrato', 'Precio, cuotas, plazos de entrega y reserva de dominio, antes de firmar.'],
        ['Te seguimos hasta la escritura', 'Pagos, entrega de la etapa y firma a tu nombre.'],
      ],
      resenasH: 'Lo que dice una clienta que visitó terrenos con nosotros',
      resenas: RES_TERRENO,
      faqH: 'Preguntas frecuentes',
      faq: [
        { q: '¿Cuánto cuesta un lote?', a: 'Desde {terreno} al contado, por un lote central de 369,6 m² en la etapa 5. El precio cambia según la etapa, la ubicación y la superficie.' },
        { q: '¿Se puede pagar en cuotas?', a: 'Sí: 20 % de entrega y 36 cuotas sin intereses, directamente con el desarrollador. El precio financiado por m² es más alto que el precio al contado.' },
        { q: '¿Cuándo puedo construir?', a: 'Cuando la etapa de tu lote tiene la infraestructura entregada. Según el desarrollador, las etapas 1 y 2 ya están entregadas.' },
        { q: '¿Tienen terrenos en otras zonas?', a: 'Hoy publicamos solo Areguá Forest. Escribinos la zona y el presupuesto, y te decimos si podemos ayudarte.' },
      ],
      ctaH: '¿Querés visitar Areguá Forest?',
      cta: 'Decinos qué día te queda bien. También te enviamos la lista de lotes disponibles.',
      ctaBtn: 'Coordinar una visita',
      wa: 'Hola CALISTA, quiero visitar Areguá Forest. ¿Qué día tienen disponible?',
    },
  },
  fr: {
    comprar: {
      eyebrow: 'À vendre',
      titulo: 'Maisons et appartements à vendre à Asunción',
      seoTitulo: 'Maisons et appartements à vendre à Asunción',
      seoDesc: 'Maisons, appartements et bureaux à vendre à Asunción, Luque et Lambaré, avec le prix affiché. Nous vous accompagnons de la visite à l’acte, en français.',
      intro: 'Maisons, appartements et bureaux à Asunción, Luque et Lambaré, avec le prix sur chaque fiche. Nous vous accompagnons pour la visite, le contrat et l’acte (escritura).',
      atajosH: 'Que voulez-vous acheter ?',
      atajos: [
        { href: '/departamentos-en-venta', t: 'Appartements à vendre', d: 'Terminés et sur plan, sur une seule page.' },
        { href: '/desarrollos', t: 'Appartements sur plan', d: 'À partir de {pozo}, avec paiement pendant les travaux selon le programme.' },
        { href: '/terrenos', t: 'Terrains', d: 'Lots en résidence fermée à Areguá, à partir de {terreno}.' },
      ],
      pasosH: 'Comment vous achetez avec CALISTA',
      pasos: [
        ['Vous nous dites ce que vous cherchez', 'Votre budget, le quartier et votre objectif : habiter, louer ou revendre.'],
        ['Vous visitez', 'Sur place, ou en vidéo si vous êtes loin d’Asunción.'],
        ['Nous vérifions les documents', 'Le notaire (escribano) contrôle la situation du bien, et nous relisons le contrat avec vous avant la signature.'],
        ['Vous signez l’acte', 'Devant le notaire, en personne ou par une personne de confiance munie d’un pouvoir spécial.'],
      ],
      resenasH: 'Ce que disent ceux qui ont acheté avec nous',
      resenas: ['yves-benassy-202611', 'sara-and-yann-202607'],
      faqH: 'Les questions des acheteurs',
      faq: [
        { q: 'L’acheteur paie-t-il une commission à CALISTA ?', a: 'Non. C’est le vendeur qui paie la commission.' },
        { q: 'Un étranger peut-il acheter un appartement à Asunción ?', a: 'Oui. Il existe une limite pour les biens ruraux proches des frontières et les acheteurs des pays voisins. Elle ne concerne pas un appartement dans la ville d’Asunción.' },
        { q: 'Peut-on acheter sans être au Paraguay ?', a: 'Oui. Vous visitez en vidéo et une personne de confiance signe l’acte avec un pouvoir spécial.', guia: 'distancia' },
        { q: 'Quelles sont les étapes jusqu’à l’acte ?', a: 'On signe d’abord le compromis (boleto), qui fixe le prix et les conditions. Ensuite, l’acte signé devant le notaire vous rend propriétaire.', guia: 'pasos' },
        { q: 'Si j’achète pour louer, pouvez-vous gérer le bien ?', a: 'Oui. Nous trouvons le locataire et gérons la location pour 5,5 % des loyers encaissés, TVA comprise. La recherche du premier locataire est offerte si vous avez acheté avec nous.', link: { href: '/administracion', label: 'Gestion locative' } },
      ],
      ctaH: 'Vous n’avez pas trouvé ?',
      cta: 'Dites-nous le quartier, le budget et le type de bien. Nous vous répondons avec ce que nous avons aujourd’hui.',
      ctaBtn: 'Dire ce que je cherche',
      wa: 'Bonjour CALISTA, je veux acheter un bien. Je cherche : ',
    },
    departamentos: {
      eyebrow: 'À vendre',
      titulo: 'Appartements à vendre à Asunción',
      seoTitulo: 'Appartements à vendre à Asunción : terminés et sur plan',
      seoDesc: 'Appartements à vendre à Asunción et Luque : terminés, à visiter dès maintenant, et sur plan, avec paiement pendant les travaux selon le programme.',
      intro: 'Des appartements terminés, à visiter dès maintenant, et des appartements sur plan, payés en partie pendant les travaux selon le programme. Le prix figure sur chaque fiche.',
      atajosH: 'À voir aussi',
      atajos: [
        { href: '/desarrollos', t: 'Tout sur l’achat sur plan', d: 'Prix par programme, étapes et risques, Kalypso Recoleta compris.' },
        { href: '/comprar', t: 'Maisons et bureaux à vendre', d: 'Tous les biens terminés, avec des filtres.' },
        { href: '/barrios', t: 'Chercher par quartier', d: 'Recoleta, Jara, Herrera, Las Mercedes et d’autres.' },
      ],
      comparar: {
        h: 'Terminé ou sur plan ?',
        cols: ['', 'Terminé', 'Sur plan'],
        filas: [
          ['Visite', 'Vous voyez le vrai appartement', 'Vous voyez des plans et des images, parfois un modèle'],
          ['Paiement', 'À convenir avec le vendeur', 'Souvent échelonné pendant les travaux'],
          ['Mise en location', 'Possible plus tôt', 'Après la livraison'],
          ['Risque principal', 'L’état et les documents de l’appartement', 'Le retard et la solidité du promoteur'],
        ],
      },
      pasosH: 'Comment vous achetez avec CALISTA',
      pasos: [
        ['Vous nous dites ce que vous cherchez', 'Votre budget, le quartier, votre date et votre objectif.'],
        ['Vous comparez', 'Nous vous montrons des appartements terminés et des programmes sur plan de plusieurs promoteurs.'],
        ['Nous vérifions les documents', 'Le notaire (escribano) contrôle la situation du bien, et nous relisons le contrat avec vous avant la signature.'],
        ['Vous recevez les clés', 'Et si vous voulez louer, nous cherchons votre locataire.'],
      ],
      resenasH: 'Ce que disent ceux qui ont acheté avec nous',
      resenas: ['yves-benassy-202611', 'sara-and-yann-202607'],
      faqH: 'Questions fréquentes',
      faq: [
        { q: 'Combien coûte un appartement à Asunción avec CALISTA ?', a: 'Aujourd’hui, les appartements sur plan que nous vendons commencent à {pozo}. Parmi les appartements terminés affichés en dollars, le moins cher est à {terminado}. Ajoutez les frais d’acte.' },
        { q: 'Vaut-il mieux acheter sur plan ou terminé ?', a: 'Sur plan, vous payez souvent en plusieurs fois, mais il faut attendre. Terminé, vous visitez le vrai appartement et pouvez le louer plus tôt.', guia: 'terminado' },
        { q: 'Un étranger peut-il acheter un appartement à Asunción ?', a: 'Oui. Il existe une limite pour les biens ruraux proches des frontières et les acheteurs des pays voisins. Elle ne concerne pas un appartement dans la ville d’Asunción.' },
        { q: 'Peut-on acheter sans être au Paraguay ?', a: 'Oui. Vous visitez en vidéo et une personne de confiance signe l’acte avec un pouvoir spécial.', guia: 'distancia' },
        { q: 'L’acheteur paie-t-il une commission à CALISTA ?', a: 'Non. C’est le vendeur qui paie la commission.' },
      ],
      ctaH: 'Vous cherchez un appartement précis ?',
      cta: 'Dites-nous le quartier, le nombre de chambres et votre budget. Nous vous envoyons ce que nous avons aujourd’hui.',
      ctaBtn: 'Demander une sélection',
      wa: 'Bonjour CALISTA, je cherche un appartement à acheter. Quartier, chambres et budget : ',
    },
    alquilar: {
      eyebrow: 'À louer',
      titulo: 'Appartements à louer à Asunción',
      seoTitulo: 'Appartements à louer à Asunción',
      seoDesc: 'Appartements à louer à Asunción avec le loyer mensuel sur chaque fiche. Ce que l’on paie à l’entrée, comment visiter, et des meublés au mois.',
      intro: 'Studios et appartements avec le loyer mensuel sur chaque fiche. Nous organisons la visite, préparons le bail et faisons l’état des lieux d’entrée.',
      atajosH: 'Que cherchez-vous ?',
      atajos: [
        { href: '/alquiler-temporal', t: 'Meublé, à la semaine ou au mois', d: 'Des appartements prêts à vivre, de 7 jours à 6 mois, wifi compris.' },
        { href: '/barrios', t: 'Chercher par quartier', d: 'Tous nos biens, quartier par quartier.' },
        { href: '/administracion', t: 'Vous avez un appartement à louer ?', d: 'Nous trouvons le locataire et gérons votre location pour 5,5 % des loyers encaissés, TVA comprise.' },
      ],
      costos: {
        h: 'Combien paie-t-on à l’entrée ?',
        intro: 'Trois montants, que nous vous confirmons par écrit avant la signature :',
        items: [
          ['Le premier mois de loyer.', 'Le prix affiché sur la fiche.'],
          ['Le dépôt de garantie.', 'Il peut être, par exemple, d’un mois de loyer. Il varie d’un bien à l’autre.'],
          ['Les honoraires de CALISTA.', 'Un demi-mois de loyer. L’autre moitié est payée par le propriétaire.'],
        ],
        ejemplo: 'Exemple : pour un loyer de 3 600 000 Gs avec un dépôt d’un mois, il faut 9 000 000 Gs à l’entrée (3 600 000 + 3 600 000 + 1 800 000).',
        nota: 'Demandez-nous ce que comprend le prix : charges (expensas), eau, parking et électricité (ANDE) changent d’un appartement à l’autre.',
      },
      pasosH: 'Comment vous louez avec CALISTA',
      pasos: [
        ['Vous choisissez et nous écrivez', 'Par WhatsApp, depuis la fiche de l’appartement.'],
        ['Vous visitez', 'Nous fixons le jour et l’heure avec vous.'],
        ['Nous vérifions les garanties', 'Nous étudions votre dossier et demandons l’accord du propriétaire.'],
        ['Vous signez et recevez les clés', 'Avec un bail et un état des lieux d’entrée en photos.'],
      ],
      resenasH: 'Ce que dit un locataire',
      resenas: RES_ALQUILER,
      faqH: 'Les questions des locataires',
      faq: [
        { q: 'Louez-vous des appartements meublés au mois ?', a: 'Oui, de 7 jours à 6 mois, en direct. Le wifi est compris ; les autres services dépendent de la durée du séjour.', link: { href: '/alquiler-temporal', label: 'Voir les meublés' } },
        { q: 'À qui m’adresser pendant la location ?', a: 'Si nous gérons le bien, à nous : nous répondons à vos questions et coordonnons les réparations.' },
        { q: 'Accompagnez-vous les étrangers qui arrivent au Paraguay ?', a: 'Oui, en français, espagnol, anglais et portugais. Notre guide explique quel budget prévoir pour s’installer.', guia: 'vivir' },
        { q: 'Que veut dire « Loué » sur certaines fiches ?', a: 'L’appartement n’est plus disponible. Nous le laissons un temps pour vous montrer les prix. Écrivez-nous : nous vous prévenons si un bien semblable se libère.' },
      ],
      ctaH: 'Vous n’avez pas trouvé le vôtre ?',
      cta: 'Dites-nous le quartier, le nombre de chambres, votre budget et votre date d’entrée. Nous vous prévenons dès que nous avons un bien qui convient.',
      ctaBtn: 'Dire ce que je cherche',
      wa: 'Bonjour CALISTA, je cherche un appartement à louer. Quartier, chambres, budget et date : ',
    },
    terrenos: {
      eyebrow: 'Lots à vendre',
      titulo: 'Terrains à vendre à Areguá',
      seoTitulo: 'Terrains à vendre à Areguá : lots en résidence fermée',
      seoDesc: 'Lots à Areguá Forest, résidence fermée à 32 km d’Asunción. Dès {terreno} au comptant, ou 20 % d’apport et 36 mensualités sans intérêts.',
      intro: 'Nous vendons aujourd’hui des lots à Areguá Forest, une résidence fermée en développement à 32 km d’Asunción. Le prix, les mensualités et la livraison dépendent de l’étape choisie.',
      atajosH: 'À voir aussi',
      atajos: [
        { href: '/terrenos/aregua-forest', t: 'Prix par étape et simulateur', d: 'Choisissez l’étape et la surface pour voir le total et les mensualités.' },
        { href: '/comprar', t: 'Maisons à vendre', d: 'Si vous préférez une maison déjà construite.' },
        { href: '/barrios/aregua', t: 'Vivre à Areguá', d: 'Le secteur et les biens en ligne.' },
      ],
      costos: {
        h: 'Terrains à Areguá payables en plusieurs fois',
        intro: 'Vous pouvez payer votre lot à Areguá Forest de deux façons :',
        items: [
          ['Au comptant.', 'C’est le prix au m² le plus bas : dès {terreno} pour un lot central de 369,6 m² à l’étape 5.'],
          ['En plusieurs fois.', '20 % d’apport et 36 mensualités sans intérêts, directement avec le développeur.'],
        ],
        ejemplo: 'Exemple : pour le lot central de 369,6 m² de l’étape 5, 7 392 USD d’apport et 36 mensualités de 821 USD.',
        nota: 'Le prix financé au m² est plus élevé que le prix au comptant. Comparez les deux totaux dans le simulateur avant de choisir.',
      },
      pasosH: 'Comment vous achetez votre lot avec CALISTA',
      pasos: [
        ['Vous choisissez l’étape', 'Nous comparons avec vous le prix, la livraison et l’emplacement.'],
        ['Vous visitez le site', 'Nous organisons la visite avec vous.'],
        ['Nous relisons le contrat', 'Prix, mensualités, délais de livraison et réserve de propriété, avant la signature.'],
        ['Nous vous suivons jusqu’à l’acte', 'Paiements, livraison de l’étape et signature à votre nom.'],
      ],
      resenasH: 'Ce que dit une cliente qui a visité des terrains avec nous',
      resenas: RES_TERRENO,
      faqH: 'Questions fréquentes',
      faq: [
        { q: 'Combien coûte un lot ?', a: 'À partir de {terreno} au comptant, pour un lot central de 369,6 m² à l’étape 5. Le prix change selon l’étape, l’emplacement et la surface.' },
        { q: 'Peut-on payer en plusieurs fois ?', a: 'Oui : 20 % d’apport et 36 mensualités sans intérêts, directement avec le développeur. Le prix financé au m² est plus élevé que le prix au comptant.' },
        { q: 'Quand puis-je construire ?', a: 'Quand les infrastructures de l’étape de votre lot sont livrées. Selon le développeur, les étapes 1 et 2 sont déjà livrées.' },
        { q: 'Avez-vous des terrains ailleurs ?', a: 'Aujourd’hui, nous ne publions qu’Areguá Forest. Dites-nous le secteur et le budget, et nous vous dirons si nous pouvons vous aider.' },
      ],
      ctaH: 'Vous voulez visiter Areguá Forest ?',
      cta: 'Dites-nous quel jour vous convient. Nous vous envoyons aussi la liste des lots disponibles.',
      ctaBtn: 'Organiser une visite',
      wa: 'Bonjour CALISTA, je veux visiter Areguá Forest. Quel jour est possible ?',
    },
  },
  en: {
    comprar: {
      eyebrow: 'For sale',
      titulo: 'Houses and apartments for sale in Asunción',
      seoTitulo: 'Houses and apartments for sale in Asunción, Paraguay',
      seoDesc: 'Houses, apartments and offices for sale in Asunción, Luque and Lambaré, with published prices. We support you with the visit, the contract and the deed.',
      intro: 'Houses, apartments and offices in Asunción, Luque and Lambaré, with the price on every listing. We support you with the visit, the contract and the deed (escritura).',
      atajosH: 'What would you like to buy?',
      atajos: [
        { href: '/departamentos-en-venta', t: 'Apartments for sale', d: 'Completed and off-plan, on one page.' },
        { href: '/desarrollos', t: 'Off-plan apartments', d: 'From {pozo}, with payment during construction depending on the development.' },
        { href: '/terrenos', t: 'Land', d: 'Plots in a gated community in Areguá, from {terreno}.' },
      ],
      pasosH: 'How you buy with CALISTA',
      pasos: [
        ['You tell us what you want', 'Your budget, the area and your goal: live in it, rent it out or resell.'],
        ['You visit', 'In person, or by video if you are far from Asunción.'],
        ['We check the paperwork', 'The notary (escribano) checks the status of the property, and we read the contract with you before you sign.'],
        ['You sign the deed', 'Before the notary, in person or through someone you trust with a special power of attorney.'],
      ],
      resenasH: 'What people who bought with us say',
      resenas: RES_COMPRA,
      faqH: 'What buyers ask us',
      faq: [
        { q: 'Does the buyer pay CALISTA a commission?', a: 'No. The seller pays the commission.' },
        { q: 'Can a foreigner buy an apartment in Asunción?', a: 'Yes. A restriction exists for rural property near the borders and buyers from neighboring countries. It does not affect an apartment in the city of Asunción.' },
        { q: 'Can I buy without coming to Paraguay?', a: 'Yes. You visit by video, and someone you trust signs the deed with a special power of attorney.', guia: 'distancia' },
        { q: 'What are the steps up to the deed?', a: 'First you sign the preliminary contract (boleto), which sets the price and the terms. Then the deed, signed before the notary, makes you the owner.', guia: 'pasos' },
        { q: 'If I buy to let, can you manage the property?', a: 'Yes. We find the tenant and manage the rental for 5.5% of the rent collected, VAT included. Finding the first tenant is free if you bought with us.', link: { href: '/administracion', label: 'Rental management' } },
      ],
      ctaH: 'Didn’t find what you want?',
      cta: 'Tell us the area, the budget and the type of property. We reply with what we have today.',
      ctaBtn: 'Tell us what I want',
      wa: 'Hello CALISTA, I want to buy a property. I am looking for: ',
    },
    departamentos: {
      eyebrow: 'For sale',
      titulo: 'Apartments for sale in Asunción',
      seoTitulo: 'Apartments for sale in Asunción, Paraguay',
      seoDesc: 'Apartments for sale in Asunción and Luque: completed, ready to visit, and off-plan, with payment during construction depending on the development.',
      intro: 'Completed apartments you can visit now, and off-plan apartments paid partly during construction, depending on the development. The price is on every listing.',
      atajosH: 'You may also want',
      atajos: [
        { href: '/desarrollos', t: 'All about buying off-plan', d: 'Prices by development, steps and risks, including Kalypso Recoleta.' },
        { href: '/comprar', t: 'Houses and offices for sale', d: 'Every completed property, with filters.' },
        { href: '/barrios', t: 'Search by neighborhood', d: 'Recoleta, Jara, Herrera, Las Mercedes and more.' },
      ],
      comparar: {
        h: 'Completed or off-plan?',
        cols: ['', 'Completed', 'Off-plan'],
        filas: [
          ['Visit', 'You see the real apartment', 'You see plans and images, sometimes a show flat'],
          ['Payment', 'Agreed with the seller', 'Often in instalments during construction'],
          ['Renting it out', 'You can start sooner', 'After delivery'],
          ['Main risk', 'The condition and paperwork of the apartment', 'Delays and the strength of the developer'],
        ],
      },
      pasosH: 'How you buy with CALISTA',
      pasos: [
        ['You tell us what you want', 'Your budget, the neighborhood, your timing and your goal.'],
        ['You compare', 'We show you completed apartments and off-plan projects by several developers.'],
        ['We check the paperwork', 'The notary (escribano) checks the status of the property, and we read the contract with you before you sign.'],
        ['You get the keys', 'And if you want to rent it out, we look for your tenant.'],
      ],
      resenasH: 'What people who bought with us say',
      resenas: RES_COMPRA,
      faqH: 'Frequently asked questions',
      faq: [
        { q: 'How much does an apartment in Asunción cost with CALISTA?', a: 'Today, the off-plan apartments we sell start at {pozo}. Among completed apartments priced in dollars, the cheapest is {terminado}. Add the deed costs.' },
        { q: 'Is it better to buy off-plan or completed?', a: 'Off-plan, you can often spread the payments, but you have to wait. Completed, you visit the real apartment and can rent it out sooner.', guia: 'terminado' },
        { q: 'Can a foreigner buy an apartment in Asunción?', a: 'Yes. A restriction exists for rural property near the borders and buyers from neighboring countries. It does not affect an apartment in the city of Asunción.' },
        { q: 'Can I buy without coming to Paraguay?', a: 'Yes. You visit by video, and someone you trust signs the deed with a special power of attorney.', guia: 'distancia' },
        { q: 'Does the buyer pay CALISTA a commission?', a: 'No. The seller pays the commission.' },
      ],
      ctaH: 'Looking for a particular apartment?',
      cta: 'Tell us the neighborhood, the number of bedrooms and your budget. We send you what we have today.',
      ctaBtn: 'Ask for a selection',
      wa: 'Hello CALISTA, I am looking for an apartment to buy. Neighborhood, bedrooms and budget: ',
    },
    alquilar: {
      eyebrow: 'For rent',
      titulo: 'Apartments for rent in Asunción',
      seoTitulo: 'Apartments for rent in Asunción, Paraguay',
      seoDesc: 'Apartments for rent in Asunción with the monthly price on every listing. What you pay when you move in, how to visit, and furnished monthly options.',
      intro: 'Studios and apartments with the monthly price on every listing. We arrange the visit, prepare the lease and carry out the move-in inventory.',
      atajosH: 'What are you looking for?',
      atajos: [
        { href: '/alquiler-temporal', t: 'Furnished, by the week or month', d: 'Ready-to-live-in apartments, from 7 days to 6 months, wifi included.' },
        { href: '/barrios', t: 'Search by neighborhood', d: 'All our properties, area by area.' },
        { href: '/administracion', t: 'Do you have an apartment to rent out?', d: 'We find the tenant and manage your rental for 5.5% of the rent collected, VAT included.' },
      ],
      costos: {
        h: 'How much do you pay when you move in?',
        intro: 'Three amounts, which we confirm in writing before you sign:',
        items: [
          ['The first month’s rent.', 'The price shown on the listing.'],
          ['The security deposit.', 'It can be one month’s rent, for example. It varies from one property to another.'],
          ['CALISTA’s fee.', 'Half a month’s rent. The owner pays the other half.'],
        ],
        ejemplo: 'Example: for a rent of Gs. 3,600,000 with a one-month deposit, you pay Gs. 9,000,000 to move in (3,600,000 + 3,600,000 + 1,800,000).',
        nota: 'Ask us what the price includes: building charges (expensas), water, parking and electricity (ANDE) differ from one apartment to another.',
      },
      pasosH: 'How you rent with CALISTA',
      pasos: [
        ['You choose and write to us', 'On WhatsApp, from the apartment’s page.'],
        ['You visit', 'We agree the day and time with you.'],
        ['We check the guarantees', 'We review your profile and ask for the owner’s approval.'],
        ['You sign and get the keys', 'With a lease and a move-in inventory with photos.'],
      ],
      resenasH: 'What a tenant says',
      resenas: RES_ALQUILER,
      faqH: 'What tenants ask us',
      faq: [
        { q: 'Do you rent furnished apartments by the month?', a: 'Yes, from 7 days to 6 months, directly. Wifi is included; other services depend on the length of stay.', link: { href: '/alquiler-temporal', label: 'See furnished apartments' } },
        { q: 'Who do I talk to during the rental?', a: 'If we manage the property, to us: we answer your questions and coordinate repairs.' },
        { q: 'Do you help foreigners arriving in Paraguay?', a: 'Yes, in English, Spanish, French and Portuguese. Our guide explains how much to budget to settle in.', guia: 'vivir' },
        { q: 'What does “Rented” mean on some listings?', a: 'The apartment is no longer available. We leave it for a while to show you the prices. Write to us and we will let you know if something similar comes up.' },
      ],
      ctaH: 'Didn’t find yours?',
      cta: 'Tell us the neighborhood, the bedrooms, your budget and your move-in date. We will let you know when we have something suitable.',
      ctaBtn: 'Tell us what I want',
      wa: 'Hello CALISTA, I am looking for an apartment to rent. Neighborhood, bedrooms, budget and date: ',
    },
    terrenos: {
      eyebrow: 'Plots for sale',
      titulo: 'Land for sale in Areguá',
      seoTitulo: 'Land for sale in Areguá, Paraguay: gated community plots',
      seoDesc: 'Plots at Areguá Forest, a gated community 32 km from Asunción. From {terreno} in cash, or 20% down and 36 interest-free instalments.',
      intro: 'Today we sell plots at Areguá Forest, a gated community under development 32 km from Asunción. The price, instalments and delivery depend on the stage you choose.',
      atajosH: 'You may also want',
      atajos: [
        { href: '/terrenos/aregua-forest', t: 'Prices by stage and simulator', d: 'Choose the stage and the size to see the total and the instalments.' },
        { href: '/comprar', t: 'Houses for sale', d: 'If you prefer a house that is already built.' },
        { href: '/barrios/aregua', t: 'Living in Areguá', d: 'The area and our published properties.' },
      ],
      costos: {
        h: 'Land in Areguá in instalments: how it works',
        intro: 'You can pay for your plot at Areguá Forest in two ways:',
        items: [
          ['In cash.', 'This is the lowest price per m²: from {terreno} for a central plot of 369.6 m² in stage 5.'],
          ['In instalments.', '20% down and 36 interest-free instalments, directly with the developer.'],
        ],
        ejemplo: 'Example: for the central 369.6 m² plot in stage 5, USD 7,392 down and 36 instalments of USD 821.',
        nota: 'The financed price per m² is higher than the cash price. Compare both totals in the simulator before you choose.',
      },
      pasosH: 'How you buy your plot with CALISTA',
      pasos: [
        ['You choose the stage', 'We compare price, delivery and location with you.'],
        ['You visit the site', 'We arrange the visit with you.'],
        ['We read the contract', 'Price, instalments, delivery dates and retention of title, before you sign.'],
        ['We follow you to the deed', 'Payments, delivery of the stage and signing in your name.'],
      ],
      resenasH: 'What a client who visited plots with us says',
      resenas: RES_TERRENO,
      faqH: 'Frequently asked questions',
      faq: [
        { q: 'How much does a plot cost?', a: 'From {terreno} in cash, for a 369.6 m² central plot in stage 5. The price depends on the stage, the location and the size.' },
        { q: 'Can I pay in instalments?', a: 'Yes: 20% down and 36 interest-free instalments, directly with the developer. The financed price per m² is higher than the cash price.' },
        { q: 'When can I build?', a: 'When the infrastructure of your plot’s stage has been delivered. According to the developer, stages 1 and 2 are already delivered.' },
        { q: 'Do you have land in other areas?', a: 'Today we only publish Areguá Forest. Tell us the area and the budget, and we will tell you if we can help.' },
      ],
      ctaH: 'Would you like to visit Areguá Forest?',
      cta: 'Tell us which day suits you. We also send you the list of available plots.',
      ctaBtn: 'Arrange a visit',
      wa: 'Hello CALISTA, I would like to visit Areguá Forest. Which day is available?',
    },
  },
  pt: {
    comprar: {
      eyebrow: 'À venda',
      titulo: 'Casas e apartamentos à venda em Assunção',
      seoTitulo: 'Casas e apartamentos à venda em Assunção',
      seoDesc: 'Casas, apartamentos e escritórios à venda em Assunção, Luque e Lambaré, com o preço publicado. Acompanhamos você na visita, no contrato e na escritura.',
      intro: 'Casas, apartamentos e escritórios em Assunção, Luque e Lambaré, com o preço em cada anúncio. Acompanhamos você na visita, no contrato e na escritura.',
      atajosH: 'O que você quer comprar?',
      atajos: [
        { href: '/departamentos-en-venta', t: 'Apartamentos à venda', d: 'Prontos e na planta, em uma só página.' },
        { href: '/desarrollos', t: 'Apartamentos na planta', d: 'A partir de {pozo}, com pagamento durante a obra conforme o empreendimento.' },
        { href: '/terrenos', t: 'Terrenos', d: 'Lotes em condomínio fechado em Areguá, a partir de {terreno}.' },
      ],
      pasosH: 'Como você compra com a CALISTA',
      pasos: [
        ['Você nos conta o que procura', 'O seu orçamento, a região e o objetivo: morar, alugar ou revender.'],
        ['Você visita', 'Pessoalmente, ou por vídeo se estiver longe de Assunção.'],
        ['Verificamos os documentos', 'O tabelião (escribano) confere a situação do imóvel, e lemos o contrato com você antes da assinatura.'],
        ['Você assina a escritura', 'Com o tabelião, pessoalmente ou por meio de alguém de confiança com uma procuração especial.'],
      ],
      resenasH: 'O que dizem quem comprou conosco',
      resenas: RES_COMPRA,
      faqH: 'O que os compradores nos perguntam',
      faq: [
        { q: 'O comprador paga comissão à CALISTA?', a: 'Não. A comissão é paga pelo vendedor.' },
        { q: 'Um estrangeiro pode comprar um apartamento em Assunção?', a: 'Sim. Existe um limite para imóveis rurais perto da fronteira e compradores de países vizinhos, como o Brasil. Ele não afeta um apartamento na cidade de Assunção.' },
        { q: 'É possível comprar sem ir ao Paraguai?', a: 'Sim. Você visita por vídeo, e uma pessoa de confiança assina a escritura com uma procuração especial.', guia: 'distancia' },
        { q: 'Quais são as etapas até a escritura?', a: 'Primeiro se assina o compromisso (boleto), que fixa o preço e as condições. Depois, a escritura assinada com o tabelião torna você proprietário.', guia: 'pasos' },
        { q: 'Se eu comprar para alugar, vocês administram o imóvel?', a: 'Sim. Buscamos o inquilino e administramos o aluguel por 5,5% do valor recebido, IVA incluído. A busca do primeiro inquilino é gratuita se você comprou conosco.', link: { href: '/administracion', label: 'Administração de aluguéis' } },
      ],
      ctaH: 'Não encontrou o que procura?',
      cta: 'Conte-nos a região, o orçamento e o tipo de imóvel. Respondemos com o que temos hoje.',
      ctaBtn: 'Contar o que procuro',
      wa: 'Olá CALISTA, quero comprar um imóvel. Procuro: ',
    },
    departamentos: {
      eyebrow: 'À venda',
      titulo: 'Apartamentos à venda em Assunção',
      seoTitulo: 'Apartamentos à venda em Assunção: prontos e na planta',
      seoDesc: 'Apartamentos à venda em Assunção e Luque: prontos, para visitar já, e na planta, com pagamento durante a obra conforme o empreendimento.',
      intro: 'Apartamentos prontos, que você pode visitar agora, e apartamentos na planta, pagos em parte durante a obra conforme o empreendimento. O preço está em cada anúncio.',
      atajosH: 'Também pode ser útil',
      atajos: [
        { href: '/desarrollos', t: 'Tudo sobre comprar na planta', d: 'Preços por empreendimento, etapas e riscos, incluindo o Kalypso Recoleta.' },
        { href: '/comprar', t: 'Casas e escritórios à venda', d: 'Todos os imóveis prontos, com filtros.' },
        { href: '/barrios', t: 'Buscar por bairro', d: 'Recoleta, Jara, Herrera, Las Mercedes e outros.' },
      ],
      comparar: {
        h: 'Pronto ou na planta?',
        cols: ['', 'Pronto', 'Na planta'],
        filas: [
          ['Visita', 'Você vê o apartamento real', 'Você vê plantas e imagens, às vezes um decorado'],
          ['Pagamento', 'Combinado com o vendedor', 'Muitas vezes em parcelas durante a obra'],
          ['Alugar', 'Você pode começar antes', 'Depois da entrega'],
          ['Risco principal', 'O estado e os documentos do apartamento', 'O atraso e a solidez da incorporadora'],
        ],
      },
      pasosH: 'Como você compra com a CALISTA',
      pasos: [
        ['Você nos conta o que procura', 'O seu orçamento, o bairro, o prazo e o objetivo.'],
        ['Você compara', 'Mostramos apartamentos prontos e empreendimentos na planta de várias incorporadoras.'],
        ['Verificamos os documentos', 'O tabelião (escribano) confere a situação do imóvel, e lemos o contrato com você antes da assinatura.'],
        ['Você recebe as chaves', 'E, se quiser alugar, buscamos o seu inquilino.'],
      ],
      resenasH: 'O que dizem quem comprou conosco',
      resenas: RES_COMPRA,
      faqH: 'Perguntas frequentes',
      faq: [
        { q: 'Quanto custa um apartamento em Assunção com a CALISTA?', a: 'Hoje, os apartamentos na planta que vendemos começam em {pozo}. Entre os prontos com preço em dólares, o mais barato custa {terminado}. Some os custos de escritura.' },
        { q: 'É melhor comprar na planta ou pronto?', a: 'Na planta, muitas vezes você parcela o pagamento, mas precisa esperar. Pronto, você visita o apartamento real e pode alugá-lo antes.', guia: 'terminado' },
        { q: 'Um estrangeiro pode comprar um apartamento em Assunção?', a: 'Sim. Existe um limite para imóveis rurais perto da fronteira e compradores de países vizinhos, como o Brasil. Ele não afeta um apartamento na cidade de Assunção.' },
        { q: 'É possível comprar sem ir ao Paraguai?', a: 'Sim. Você visita por vídeo, e uma pessoa de confiança assina a escritura com uma procuração especial.', guia: 'distancia' },
        { q: 'O comprador paga comissão à CALISTA?', a: 'Não. A comissão é paga pelo vendedor.' },
      ],
      ctaH: 'Procura um apartamento específico?',
      cta: 'Conte-nos o bairro, os quartos e o seu orçamento. Enviamos o que temos hoje.',
      ctaBtn: 'Pedir uma seleção',
      wa: 'Olá CALISTA, procuro um apartamento para comprar. Bairro, quartos e orçamento: ',
    },
    alquilar: {
      eyebrow: 'Para alugar',
      titulo: 'Apartamentos para alugar em Assunção',
      seoTitulo: 'Apartamentos para alugar em Assunção',
      seoDesc: 'Apartamentos para alugar em Assunção com o preço mensal em cada anúncio. O que se paga na entrada, como visitar e opções mobiliadas por mês.',
      intro: 'Studios e apartamentos com o preço mensal em cada anúncio. Combinamos a visita, preparamos o contrato e fazemos a vistoria de entrada.',
      atajosH: 'O que você procura?',
      atajos: [
        { href: '/alquiler-temporal', t: 'Mobiliado, por semanas ou meses', d: 'Apartamentos prontos para morar, de 7 dias a 6 meses, com Wi-Fi incluído.' },
        { href: '/barrios', t: 'Buscar por bairro', d: 'Todos os imóveis, bairro por bairro.' },
        { href: '/administracion', t: 'Tem um apartamento para alugar?', d: 'Buscamos o inquilino e administramos o seu aluguel por 5,5% do valor recebido, IVA incluído.' },
      ],
      costos: {
        h: 'Quanto se paga na entrada?',
        intro: 'Três valores, que confirmamos por escrito antes da assinatura:',
        items: [
          ['O primeiro mês de aluguel.', 'O preço que aparece no anúncio.'],
          ['O depósito de garantia.', 'Pode ser, por exemplo, de um mês de aluguel. Varia de um imóvel para outro.'],
          ['Os honorários da CALISTA.', 'Meio mês de aluguel. A outra metade é paga pelo proprietário.'],
        ],
        ejemplo: 'Exemplo: para um aluguel de Gs. 3.600.000 com depósito de um mês, são Gs. 9.000.000 na entrada (3.600.000 + 3.600.000 + 1.800.000).',
        nota: 'Pergunte o que o preço inclui: condomínio (expensas), água, vaga e energia (ANDE) mudam de um apartamento para outro.',
      },
      pasosH: 'Como você aluga com a CALISTA',
      pasos: [
        ['Você escolhe e nos escreve', 'Pelo WhatsApp, a partir do anúncio do apartamento.'],
        ['Você visita', 'Combinamos o dia e a hora com você.'],
        ['Verificamos as garantias', 'Analisamos o seu perfil e pedimos a aprovação do proprietário.'],
        ['Você assina e recebe as chaves', 'Com um contrato e uma vistoria de entrada com fotos.'],
      ],
      resenasH: 'O que diz um inquilino',
      resenas: RES_ALQUILER,
      faqH: 'O que os inquilinos nos perguntam',
      faq: [
        { q: 'Vocês alugam apartamentos mobiliados por mês?', a: 'Sim, de 7 dias a 6 meses, diretamente. O Wi-Fi está incluído; os demais serviços dependem da duração da estadia.', link: { href: '/alquiler-temporal', label: 'Ver os mobiliados' } },
        { q: 'Com quem falo durante o aluguel?', a: 'Se administramos o imóvel, conosco: respondemos às suas dúvidas e coordenamos os consertos.' },
        { q: 'Vocês atendem estrangeiros que chegam ao Paraguai?', a: 'Sim, em português, espanhol, francês e inglês. O nosso guia explica quanto prever para se instalar.', guia: 'vivir' },
        { q: 'O que significa «Alugado» em alguns anúncios?', a: 'O apartamento não está mais disponível. Nós o deixamos por um tempo para mostrar os preços. Escreva para nós e avisamos se algo parecido ficar livre.' },
      ],
      ctaH: 'Não encontrou o seu?',
      cta: 'Conte-nos o bairro, os quartos, o seu orçamento e a data de entrada. Avisamos quando tivermos algo que sirva para você.',
      ctaBtn: 'Contar o que procuro',
      wa: 'Olá CALISTA, procuro um apartamento para alugar. Bairro, quartos, orçamento e data: ',
    },
    terrenos: {
      eyebrow: 'Lotes à venda',
      titulo: 'Terrenos à venda em Areguá',
      seoTitulo: 'Terrenos à venda em Areguá: lotes em condomínio',
      seoDesc: 'Lotes no Areguá Forest, condomínio fechado a 32 km de Assunção. A partir de {terreno} à vista, ou 20% de entrada e 36 parcelas sem juros.',
      intro: 'Hoje vendemos lotes no Areguá Forest, um condomínio fechado em desenvolvimento a 32 km de Assunção. O preço, as parcelas e a entrega dependem da etapa escolhida.',
      atajosH: 'Também pode ser útil',
      atajos: [
        { href: '/terrenos/aregua-forest', t: 'Preços por etapa e simulador', d: 'Escolha a etapa e a área para ver o total e as parcelas.' },
        { href: '/comprar', t: 'Casas à venda', d: 'Se você prefere uma casa já construída.' },
        { href: '/barrios/aregua', t: 'Morar em Areguá', d: 'A região e os imóveis publicados.' },
      ],
      costos: {
        h: 'Terrenos em Areguá parcelados: como se paga',
        intro: 'Você pode pagar o seu lote no Areguá Forest de duas maneiras:',
        items: [
          ['À vista.', 'É o preço por m² mais baixo: a partir de {terreno} por um lote central de 369,6 m² na etapa 5.'],
          ['Parcelado.', '20% de entrada e 36 parcelas sem juros, diretamente com o desenvolvedor.'],
        ],
        ejemplo: 'Exemplo: pelo lote central de 369,6 m² da etapa 5, 7.392 USD de entrada e 36 parcelas de 821 USD.',
        nota: 'O preço financiado por m² é mais alto que o preço à vista. Compare os dois totais no simulador antes de escolher.',
      },
      pasosH: 'Como você compra o seu lote com a CALISTA',
      pasos: [
        ['Você escolhe a etapa', 'Comparamos com você o preço, a entrega e a localização.'],
        ['Você visita o local', 'Combinamos a visita com você.'],
        ['Lemos o contrato', 'Preço, parcelas, prazos de entrega e reserva de domínio, antes da assinatura.'],
        ['Acompanhamos até a escritura', 'Pagamentos, entrega da etapa e assinatura em seu nome.'],
      ],
      resenasH: 'O que diz uma cliente que visitou terrenos conosco',
      resenas: RES_TERRENO,
      faqH: 'Perguntas frequentes',
      faq: [
        { q: 'Quanto custa um lote?', a: 'A partir de {terreno} à vista, por um lote central de 369,6 m² na etapa 5. O preço muda conforme a etapa, a localização e a área.' },
        { q: 'É possível parcelar?', a: 'Sim: 20% de entrada e 36 parcelas sem juros, diretamente com o desenvolvedor. O preço financiado por m² é mais alto que o preço à vista.' },
        { q: 'Quando posso construir?', a: 'Quando a infraestrutura da etapa do seu lote estiver entregue. Segundo o desenvolvedor, as etapas 1 e 2 já foram entregues.' },
        { q: 'Vocês têm terrenos em outras regiões?', a: 'Hoje publicamos só o Areguá Forest. Escreva a região e o orçamento, e dizemos se podemos ajudar.' },
      ],
      ctaH: 'Quer visitar o Areguá Forest?',
      cta: 'Diga qual dia é bom para você. Também enviamos a lista de lotes disponíveis.',
      ctaBtn: 'Combinar uma visita',
      wa: 'Olá CALISTA, quero visitar o Areguá Forest. Que dia vocês têm disponível?',
    },
  },
};

/** Accueil : les trois entrées (acheter, louer, faire gérer) et les titres des listes */
export const PUERTAS: Record<Lang, {
  h: string;
  puertas: { t: string; d: string; href: string; links: [string, string][] }[];
  venta_e: string; venta_h: string; venta_todas: string;
  alq_e: string; alq_h: string; alq_todas: string; alq_temporal: string;
  faqH: string; faq: [string, string][];
  /** Bloc « investir » sous les trois entrées (acheteurs étrangers). Absent = rien d'affiché. */
  invertir?: { h: string; d: string; links: [string, string][] };
}> = {
  es: {
    h: '¿Qué necesitás?',
    puertas: [
      { t: 'Comprar', d: 'Casas, departamentos, oficinas y lotes.', href: '/comprar', links: [['/departamentos-en-venta', 'Departamentos en venta'], ['/comprar', 'Casas y oficinas en venta'], ['/desarrollos', 'Departamentos en pozo'], ['/terrenos', 'Terrenos en Areguá']] },
      { t: 'Alquilar', d: 'Para vivir en Asunción, por años o por meses.', href: '/alquilar', links: [['/alquilar', 'Departamentos en alquiler'], ['/alquiler-temporal', 'Amoblados por semanas o meses'], ['/barrios', 'Buscar por barrio']] },
      { t: 'Administrar mi propiedad', d: 'Buscamos al inquilino, cobramos y te transferimos.', href: '/administracion', links: [['/administracion', 'Administración de alquileres'], ['#propietarios', 'Estimar mi alquiler gratis'], ['/propietarios', 'Vender mi propiedad'], ['/tasaciones', 'Tasar mi propiedad']] },
    ],
    venta_e: 'En venta', venta_h: 'Propiedades en venta', venta_todas: 'Ver todas',
    alq_e: 'En alquiler', alq_h: 'Departamentos en alquiler', alq_todas: 'Ver todos', alq_temporal: '¿Lo querés amoblado, por semanas o meses? Mirá los departamentos en alquiler temporal',
    faqH: 'Lo que nos preguntan compradores e inquilinos',
    faq: [
      ['¿Un extranjero puede comprar un departamento en Asunción?', 'Sí. Existe un límite para los inmuebles rurales cercanos a la frontera y los compradores de países vecinos. No afecta a un departamento en la ciudad de Asunción.'],
      ['¿Se puede comprar sin estar en Paraguay?', 'Sí. Visitás por video y una persona de confianza firma la escritura con un poder especial.'],
      ['¿El comprador le paga una comisión a CALISTA?', 'No. La comisión la paga el vendedor.'],
      ['¿Qué se paga al entrar en un alquiler?', 'El primer mes, el depósito de garantía, que varía según el inmueble, y los honorarios de CALISTA, que son de medio mes de alquiler.'],
    ],
  },
  fr: {
    h: 'De quoi avez-vous besoin ?',
    puertas: [
      { t: 'Acheter', d: 'Maisons, appartements, bureaux et terrains.', href: '/comprar', links: [['/departamentos-en-venta', 'Appartements à vendre'], ['/comprar', 'Maisons et bureaux à vendre'], ['/desarrollos', 'Appartements sur plan'], ['/terrenos', 'Terrains à Areguá']] },
      { t: 'Louer', d: 'Pour vivre à Asunción, à l’année ou au mois.', href: '/alquilar', links: [['/alquilar', 'Appartements à louer'], ['/alquiler-temporal', 'Meublés à la semaine ou au mois'], ['/barrios', 'Chercher par quartier']] },
      { t: 'Faire gérer mon bien', d: 'Nous trouvons le locataire, encaissons et vous virons le loyer.', href: '/administracion', links: [['/administracion', 'Gestion locative'], ['#propietarios', 'Estimer mon loyer gratuitement'], ['/propietarios', 'Vendre mon bien'], ['/tasaciones', 'Faire estimer mon bien']] },
    ],
    venta_e: 'À vendre', venta_h: 'Biens à vendre', venta_todas: 'Tout voir',
    alq_e: 'À louer', alq_h: 'Appartements à louer', alq_todas: 'Tout voir', alq_temporal: 'Vous le voulez meublé, à la semaine ou au mois ? Voir la location meublée temporaire',
    invertir: { h: 'Investir au Paraguay depuis l’étranger', d: 'Vous voulez acheter un appartement à Asunción, sur plan ou déjà livré, pour le louer ou pour y vivre ? Nous vous aidons à le choisir, nous relisons le contrat avec vous, puis nous pouvons le louer et le gérer.', links: [['/desarrollos', 'Acheter sur plan à Asunción'], ['/blog/invertir-en-inmuebles-en-paraguay-la-guia', 'Guide pour investir au Paraguay'], ['/blog/que-barrio-elegir-para-invertir-en-asuncion', 'Prix et rendement par quartier'], ['/blog/comprar-un-departamento-en-paraguay-a-distancia', 'Acheter sans être sur place']] },
    faqH: 'Les questions des acheteurs et des locataires',
    faq: [
      ['Un étranger peut-il acheter un appartement à Asunción ?', 'Oui. Il existe une limite pour les biens ruraux proches des frontières et les acheteurs des pays voisins. Elle ne concerne pas un appartement dans la ville d’Asunción.'],
      ['Vendez-vous des appartements sur plan ?', 'Oui, de plusieurs promoteurs à Asunción, à partir de {desdePozo}. Nous comparons les programmes avec vous, relisons le contrat, suivons la livraison, puis pouvons louer et gérer l’appartement.'],
      ['Peut-on acheter sans être au Paraguay ?', 'Oui. Vous visitez en vidéo et une personne de confiance signe l’acte avec un pouvoir spécial.'],
      ['L’acheteur paie-t-il une commission à CALISTA ?', 'Non. C’est le vendeur qui paie la commission.'],
      ['Que paie-t-on à l’entrée dans une location ?', 'Le premier mois, le dépôt de garantie, qui varie selon le bien, et les honoraires de CALISTA, d’un demi-mois de loyer.'],
    ],
  },
  en: {
    h: 'What do you need?',
    puertas: [
      { t: 'Buy', d: 'Houses, apartments, offices and plots.', href: '/comprar', links: [['/departamentos-en-venta', 'Apartments for sale'], ['/comprar', 'Houses and offices for sale'], ['/desarrollos', 'Off-plan apartments'], ['/terrenos', 'Land in Areguá']] },
      { t: 'Rent', d: 'To live in Asunción, long term or by the month.', href: '/alquilar', links: [['/alquilar', 'Apartments for rent'], ['/alquiler-temporal', 'Furnished, by the week or month'], ['/barrios', 'Search by neighborhood']] },
      { t: 'Have my property managed', d: 'We find the tenant, collect the rent and transfer it to you.', href: '/administracion', links: [['/administracion', 'Rental management'], ['#propietarios', 'Estimate my rent for free'], ['/propietarios', 'Sell my property'], ['/tasaciones', 'Value my property']] },
    ],
    venta_e: 'For sale', venta_h: 'Properties for sale', venta_todas: 'See all',
    alq_e: 'For rent', alq_h: 'Apartments for rent', alq_todas: 'See all', alq_temporal: 'Want it furnished, by the week or month? See our furnished short-term rentals',
    invertir: { h: 'Buying property in Asunción from abroad', d: 'Looking for an apartment in Asunción to rent out or to live in? We help you choose it, read the contract with you, and can then rent it out and manage it.', links: [['/blog/invertir-en-inmuebles-en-paraguay-la-guia', 'Guide to investing in Paraguay'], ['/departamentos-en-venta', 'Apartments for sale in Asunción'], ['/blog/que-barrio-elegir-para-invertir-en-asuncion', 'Prices and yields by neighborhood'], ['/blog/comprar-un-departamento-en-paraguay-a-distancia', 'Buying without being there']] },
    faqH: 'What buyers and tenants ask us',
    faq: [
      ['Can a foreigner buy an apartment in Asunción?', 'Yes. A restriction exists for rural property near the borders and buyers from neighboring countries. It does not affect an apartment in the city of Asunción.'],
      ['Can I buy without coming to Paraguay?', 'Yes. You visit by video, and someone you trust signs the deed with a special power of attorney.'],
      ['Does the buyer pay CALISTA a commission?', 'No. The seller pays the commission.'],
      ['What do I pay when I start a rental?', 'The first month, the security deposit, which varies by property, and CALISTA’s fee, which is half a month’s rent.'],
    ],
  },
  pt: {
    h: 'Do que você precisa?',
    puertas: [
      { t: 'Comprar', d: 'Casas, apartamentos, escritórios e lotes.', href: '/comprar', links: [['/departamentos-en-venta', 'Apartamentos à venda'], ['/comprar', 'Casas e escritórios à venda'], ['/desarrollos', 'Apartamentos na planta'], ['/terrenos', 'Terrenos em Areguá']] },
      { t: 'Alugar', d: 'Para morar em Assunção, por anos ou por meses.', href: '/alquilar', links: [['/alquilar', 'Apartamentos para alugar'], ['/alquiler-temporal', 'Mobiliados por semanas ou meses'], ['/barrios', 'Buscar por bairro']] },
      { t: 'Administrar o meu imóvel', d: 'Buscamos o inquilino, cobramos e transferimos para você.', href: '/administracion', links: [['/administracion', 'Administração de aluguéis'], ['#propietarios', 'Estimar o meu aluguel grátis'], ['/propietarios', 'Vender o meu imóvel'], ['/tasaciones', 'Avaliar o meu imóvel']] },
    ],
    venta_e: 'À venda', venta_h: 'Imóveis à venda', venta_todas: 'Ver todos',
    alq_e: 'Para alugar', alq_h: 'Apartamentos para alugar', alq_todas: 'Ver todos', alq_temporal: 'Quer mobiliado, por semanas ou meses? Veja o aluguel temporário',
    invertir: { h: 'Investir no Paraguai morando em outro país', d: 'Quer comprar um apartamento em Assunção para alugar ou para morar? Ajudamos você a escolher, lemos o contrato com você e depois podemos alugar e administrar o imóvel.', links: [['/blog/invertir-en-inmuebles-en-paraguay-la-guia', 'Guia para investir no Paraguai'], ['/departamentos-en-venta', 'Apartamentos à venda em Assunção'], ['/blog/que-barrio-elegir-para-invertir-en-asuncion', 'Preços e rentabilidade por bairro'], ['/blog/comprar-un-departamento-en-paraguay-a-distancia', 'Comprar sem estar no país']] },
    faqH: 'O que compradores e inquilinos nos perguntam',
    faq: [
      ['Um estrangeiro pode comprar um apartamento em Assunção?', 'Sim. Existe um limite para imóveis rurais perto da fronteira e compradores de países vizinhos, como o Brasil. Ele não afeta um apartamento na cidade de Assunção.'],
      ['É possível comprar sem ir ao Paraguai?', 'Sim. Você visita por vídeo, e uma pessoa de confiança assina a escritura com uma procuração especial.'],
      ['O comprador paga comissão à CALISTA?', 'Não. A comissão é paga pelo vendedor.'],
      ['O que se paga ao entrar em um aluguel?', 'O primeiro mês, o depósito de garantia, que varia conforme o imóvel, e os honorários da CALISTA, de meio mês de aluguel.'],
    ],
  },
};
