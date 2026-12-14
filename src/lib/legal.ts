// Informations légales de l'éditeur (étape 8a), affichées dans les pages
// /mentions-legales, /cgv et /confidentialite, et utilisées pour la TVA.
// Les valeurs entre crochets sont À COMPLÉTER avant la mise en ligne
// (elles s'affichent surlignées en jaune sur le site tant qu'elles restent ainsi).
// Ces pages sont des modèles : une relecture par un professionnel est conseillée.

export const LEGAL = {
  siteName: "Threadify",
  editor: {
    name: "Mehdi Mahieddine EI",
    status: "entrepreneur individuel (micro-entreprise), nom commercial Threadify",
    siret: "904 015 146 00049",
    address: "38 allée Louis Breysse, 07700 Bourg-Saint-Andéol, France",
    email: "contact@threadify.fr",
    phone: "07 71 64 06 88",
    publicationDirector: "Mehdi Mahieddine",
    vatNumber: "[N° de TVA intracommunautaire, seulement si vous quittez la franchise de TVA]",
  },
  // Régime de TVA : "franchise" = TVA non applicable (art. 293 B du CGI),
  // "tva20" = prix TTC avec TVA à 20 %.
  vatRegime: "franchise" as "franchise" | "tva20", // micro-entreprise (2026-11-18)
  // Médiateur de la consommation (obligatoire pour vendre à des particuliers).
  mediator:
    "CM2C (Centre de la Médiation de la Consommation de Conciliateurs de Justice), 49 rue de Ponthieu, 75008 Paris — https://www.cm2c.net", // adhésion du 14/12/2026 au 14/12/2029,
  host: {
    name: "Netlify, Inc.",
    address: "101 2nd Street, San Francisco, CA 94105, États-Unis",
    website: "https://www.netlify.com",
  },
  lastUpdate: "14 décembre 2026",
};

/** Taux de TVA appliqué aux abonnements (0 en franchise en base). */
export function vatRate() {
  return LEGAL.vatRegime === "franchise" ? 0 : 0.2;
}

/** Mention à afficher à côté des prix. */
export function vatMention() {
  return LEGAL.vatRegime === "franchise" ? "TVA non applicable, art. 293 B du CGI" : "Prix TTC (TVA 20 % incluse)";
}

/** Une valeur est-elle encore à compléter ? */
export function isPlaceholder(value: string) {
  return value.startsWith("[") && value.endsWith("]");
}
