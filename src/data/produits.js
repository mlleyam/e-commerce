// Liste détaillée des produits (déclaration unique)
export const produits = [
  {
    id: 1,
    nom: 'Perceuse-visseuse sans fil 18V',
    categorie: 'outillage',
    marque: 'Bosch',
    prix: 38000,
    stock: true,
    note: 4.6,
    avis: 128,
    description: "Perceuse-visseuse sans fil 18V avec mandrin auto-serrant 13mm, 20 positions de couple, éclairage LED intégré. Livrée avec 2 batteries lithium-ion et un chargeur rapide.",
    caracteristiques: [
      { label: 'Voltage', valeur: '18V' },
      { label: 'Batteries incluses', valeur: '2 x 2.0 Ah' },
      { label: 'Mandrin', valeur: '13mm auto-serrant' },
      { label: 'Poids', valeur: '1.5 kg' },
      { label: 'Garantie', valeur: '2 ans' }
    ],
    images: ['perceuse-1', 'perceuse-2', 'perceuse-3'],
    video: '/assets/videos/perceuse-demo.mp4',
    fiche_pdf: '/assets/pdf/perceuse-bosch-18v.pdf',
    avisListe: [
      { auteur: 'Kokou A.', note: 5, commentaire: "Très puissante, parfaite pour mes travaux de menuiserie.", date: '2026-05-12' },
      { auteur: 'Fadel D.', note: 4, commentaire: "Bonne autonomie mais un peu lourde à l'usage prolongé.", date: '2026-04-28' },
      { auteur: 'Rachida S.', note: 5, commentaire: "Livrée rapidement, correspond parfaitement à la fiche technique.", date: '2026-04-10' }
    ]
  },
  {
    id: 2,
    nom: 'Boîte de 100 vis à bois 4x40',
    categorie: 'visserie',
    marque: 'Generic',
    prix: 2500,
    stock: true,
    note: 4.2,
    avis: 45,
    description: "Boîte de 100 vis à bois tête fraisée, filetage total, acier zingué. Idéales pour l'assemblage de meubles et structures bois légères.",
    caracteristiques: [
      { label: 'Dimensions', valeur: '4 x 40 mm' },
      { label: 'Matériau', valeur: 'Acier zingué' },
      { label: 'Quantité', valeur: '100 unités' },
      { label: 'Tête', valeur: 'Fraisée cruciforme' }
    ],
    images: ['vis-1', 'vis-2'],
    video: null,
    fiche_pdf: '/assets/pdf/vis-bois-4x40.pdf',
    avisListe: [
      { auteur: 'Marius T.', note: 4, commentaire: "Bon rapport qualité prix pour du quotidien.", date: '2026-03-15' }
    ]
  },
  {
    id: 3,
    nom: 'Peinture acrylique blanche 10L',
    categorie: 'peinture',
    marque: 'Seigneurie',
    prix: 22000,
    stock: true,
    note: 4.8,
    avis: 67,
    description: "Peinture acrylique mate pour murs et plafonds intérieurs. Haut pouvoir couvrant, séchage rapide, faible odeur.",
    caracteristiques: [
      { label: 'Volume', valeur: '10 L' },
      { label: 'Finition', valeur: 'Mate' },
      { label: 'Rendement', valeur: '~12m²/L' },
      { label: 'Séchage', valeur: '2h au toucher' }
    ],
    images: ['peinture-1', 'peinture-2'],
    video: '/assets/videos/peinture-application.mp4',
    fiche_pdf: '/assets/pdf/peinture-seigneurie-10l.pdf',
    avisListe: [
      { auteur: 'Aline K.', note: 5, commentaire: "Excellent pouvoir couvrant, une seule couche a suffi.", date: '2026-06-02' },
      { auteur: 'Yao B.', note: 5, commentaire: "Odeur très légère comparée aux autres marques.", date: '2026-05-20' }
    ]
  },
  {
    id: 4,
    nom: 'Casque de chantier',
    categorie: 'securite',
    marque: '3M',
    prix: 4500,
    stock: false,
    note: 4.4,
    avis: 22,
    description: "Casque de protection pour chantier, coque en ABS résistant aux chocs, harnais réglable, ventilation intégrée.",
    caracteristiques: [
      { label: 'Norme', valeur: 'EN 397' },
      { label: 'Matériau', valeur: 'ABS' },
      { label: 'Poids', valeur: '380g' },
      { label: 'Tailles', valeur: 'Réglable 54-62cm' }
    ],
    images: ['casque-1'],
    video: null,
    fiche_pdf: '/assets/pdf/casque-3m.pdf',
    avisListe: [
      { auteur: 'Prosper G.', note: 4, commentaire: "Confortable, mais actuellement en rupture depuis 2 semaines.", date: '2026-05-05' }
    ]
  },
  {
    id: 5,
    nom: 'Sécateur de jardin',
    categorie: 'jardinage',
    marque: 'Fiskars',
    prix: 6500,
    stock: true,
    note: 4.5,
    avis: 39,
    description: "Sécateur ergonomique à lames en acier carbone, idéal pour la taille de branches jusqu'à 2.5cm de diamètre.",
    caracteristiques: [
      { label: 'Type de coupe', valeur: 'Bypass' },
      { label: 'Diamètre max', valeur: '25 mm' },
      { label: 'Lame', valeur: 'Acier carbone' },
      { label: 'Poignée', valeur: 'Ergonomique antidérapante' }
    ],
    images: ['secateur-1', 'secateur-2'],
    video: '/assets/videos/secateur-utilisation.mp4',
    fiche_pdf: '/assets/pdf/secateur-fiskars.pdf',
    avisListe: [
      { auteur: 'Chantal M.', note: 5, commentaire: "Coupe nette, parfait pour l'entretien des rosiers.", date: '2026-04-18' },
      { auteur: 'Innocent A.', note: 4, commentaire: "Bonne prise en main mais lames à huiler régulièrement.", date: '2026-03-30' }
    ]
  }
]