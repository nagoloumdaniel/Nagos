/* Textes des pages légales : une seule source pour l'affichage (LegalPage) et le prérendu. */
const EMAIL = 'nagoloumtalladanielparfait@gmail.com';
const PHONE = '+33 6 25 83 90 07';

export const legalPages = {
  'mentions-legales': {
    path: '/mentions-legales',
    title: 'Mentions légales',
    metaTitle: 'Mentions légales - Daniel NAGOLOUM TALLA',
    description: "Éditeur, directeur de la publication, hébergeur et propriété intellectuelle du site nagoloum.dev.",
    updated: '3 décembre 2026',
    sections: [
      {
        title: 'Éditeur du site',
        paras: [
          'Le site nagoloum.dev est un portfolio personnel, sans activité commerciale.',
          'Éditeur et directeur de la publication : Daniel NAGOLOUM TALLA, personne physique.',
          `Contact : ${EMAIL} · ${PHONE}`,
          "L'éditeur est un particulier non professionnel. Comme la loi le permet (article 1-1 II de la loi n° 2004-575 du 21 juin 2004), il a communiqué son identité à l'hébergeur et ne publie pas son adresse personnelle.",
        ],
      },
      {
        title: 'Hébergeur',
        paras: [
          'Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.',
          'Site : vercel.com',
        ],
      },
      {
        title: 'Propriété intellectuelle',
        paras: [
          "Les textes, le code et les visuels de ce site sont l'oeuvre de Daniel NAGOLOUM TALLA, sauf mention contraire.",
          'Les noms, logos et marques des projets présentés appartiennent à leurs propriétaires respectifs.',
          "Toute reprise d'un contenu demande une autorisation écrite préalable. Une courte citation avec un lien vers la page source reste permise.",
        ],
      },
      {
        title: 'Liens et responsabilité',
        paras: [
          "Ce site contient des liens vers des sites tiers (GitHub, LinkedIn, démonstrations de projets). L'éditeur ne contrôle pas leur contenu.",
          'Les informations du site sont données de bonne foi et peuvent changer sans préavis.',
        ],
      },
      {
        title: 'Données personnelles',
        paras: ['Le traitement des données est décrit dans la page Politique de confidentialité.'],
      },
    ],
  },

  confidentialite: {
    path: '/confidentialite',
    title: 'Politique de confidentialité',
    metaTitle: 'Politique de confidentialité - Daniel NAGOLOUM TALLA',
    description: "Données collectées par nagoloum.dev : formulaire de contact, stockage local, services tiers et vos droits.",
    updated: '3 décembre 2026',
    sections: [
      {
        title: 'Responsable du traitement',
        paras: [`Daniel NAGOLOUM TALLA, éditeur du site. Contact : ${EMAIL}`],
      },
      {
        title: 'Formulaire de contact',
        paras: [
          "Si vous écrivez via le formulaire, le site traite votre nom, votre adresse e-mail, votre message et la date d'envoi.",
          'Finalité : répondre à votre demande. Base légale : votre démarche volontaire de contact.',
          "Le message passe par EmailJS, un service d'envoi d'e-mails, puis arrive dans la boîte de l'éditeur. Le site ne garde aucune copie dans une base de données.",
          'Les messages sont conservés le temps de traiter votre demande, puis supprimés.',
        ],
      },
      {
        title: 'Cookies et stockage local',
        paras: [
          "Le site n'utilise aucun cookie, aucune publicité et aucun outil de mesure d'audience.",
          'Votre navigateur garde seulement deux informations en local : votre choix de thème clair ou sombre, et un cache des données publiques GitHub pour éviter de les recharger. Elles restent sur votre appareil.',
          'Vous pouvez les effacer à tout moment dans les réglages de votre navigateur.',
        ],
      },
      {
        title: 'Services tiers',
        paras: [
          "Certains contenus viennent de services tiers. Votre navigateur leur envoie alors votre adresse IP, comme pour toute requête web.",
          'Google Fonts : chargement des polices du site.',
          'GitHub et github-contributions-api : affichage des statistiques publiques de dépôts.',
          'Vercel : hébergement du site. Vercel peut enregistrer des journaux techniques de connexion.',
          'Ces services peuvent traiter des données hors Union européenne. Consultez leur politique de confidentialité pour le détail.',
        ],
      },
      {
        title: 'Vos droits',
        paras: [
          "Vous pouvez demander l'accès à vos données, leur correction, leur effacement, la limitation du traitement ou vous y opposer.",
          `Pour exercer un droit, écrivez à ${EMAIL}.`,
          "Si votre demande n'aboutit pas, vous pouvez saisir la CNIL (cnil.fr).",
        ],
      },
      {
        title: 'Mises à jour',
        paras: ['Cette page change si le site collecte de nouvelles données. La date de dernière mise à jour figure en haut de page.'],
      },
    ],
  },
};

export const legalList = Object.entries(legalPages).map(([id, p]) => ({ id, ...p }));
