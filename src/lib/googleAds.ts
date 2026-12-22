/**
 * Mesure des contacts venus de Google Ads.
 *
 * Tant que « id » est vide, le site ne charge rien de Google Ads et la politique
 * de confidentialité ne change pas.
 *
 * Pour activer : dans Google Ads, Objectifs > Conversions, créer deux actions
 * « Clic WhatsApp » et « Formulaire envoyé », puis recopier ici
 *   - l'identifiant du compte (AW-123456789) ;
 *   - le libellé de chaque conversion (la partie après la barre oblique de « send_to »).
 * Mettre aussi à jour la date dans src/components/pages/LegalBody.astro (ACTUALIZADO).
 */
export const googleAds = {
  id: '',
  conversiones: {
    whatsapp: '',
    formulario: '',
  },
};

/** Espace économique européen, Royaume-Uni et Suisse : pas de cookie sans accord du visiteur. */
export const regionesConConsentimiento = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT',
  'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH',
];
