import type { GuidesLocaleBundle } from '../../types/guide.types';

export const frGuides: GuidesLocaleBundle = {
  'how-to-compress-pdf': {
    id: 'how-to-compress-pdf',
    slug: 'comment-compresser-un-pdf',
    seoTitle: 'Comment compresser un PDF étape par étape | PIDEXO',
    seoDescription:
      'Apprenez à compresser un fichier PDF en ligne gratuitement sur mobile ou ordinateur sans envoyer vos documents sur un serveur.',
    title: 'Comment compresser un PDF simplement et en toute confidentialité',
    excerpt:
      'Comprenez quand utiliser la compaction structurelle ou l’optimisation des images afin de respecter les limites d’envoi par e-mail.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Pourquoi certains fichiers PDF sont-ils si lourds ?',
        paragraphs: [
          'Le texte brut pèse rarement lourd dans un PDF. La majorité des fichiers volumineux proviennent de photos prises au smartphone, de numérisations haute définition ou de flux d’objets redondants.',
          'Identifier cette origine aide à choisir la bonne méthode : un export bureautique gagne à être optimisé structurellement, tandis qu’un document scanné diminue surtout en allégeant les images.',
        ],
      },
      {
        heading: 'Compresser directement dans le navigateur',
        paragraphs: ['Avec PIDEXO, tout se déroule dans la mémoire de votre appareil sans installation ni envoi cloud :'],
        bullets: [
          'Ouvrez Compresser PDF sur votre smartphone Android ou ordinateur.',
          'Sélectionnez le PDF et patientez pendant la détection des pages.',
          'Choisissez le mode structurel (texte sélectionnable intact) ou l’optimisation équilibrée/maximale des images.',
          'Comparez la taille avant et après traitement puis téléchargez le résultat.',
        ],
      },
      {
        heading: 'Lorsque le fichier ne diminue pas davantage',
        paragraphs: [
          'Si votre PDF est déjà optimisé ou ne contient que quelques pages de texte simple, une nouvelle compression n’apportera pas de gain supplémentaire. PIDEXO vous en informe avec transparence et conserve l’original.',
        ],
      },
    ],
    keyTakeaway:
      'Commencez par le mode structurel pour préserver un texte net et réservez la réduction d’images aux documents numérisés volumineux.',
  },
  'how-to-merge-two-pdfs': {
    id: 'how-to-merge-two-pdfs',
    slug: 'comment-fusionner-deux-pdf',
    seoTitle: 'Comment fusionner deux PDF en un seul fichier | PIDEXO',
    seoDescription:
      'Assemblez deux ou plusieurs fichiers PDF dans l’ordre exact directement dans votre navigateur pour vos dossiers et factures.',
    title: 'Comment fusionner deux PDF en un seul document ordonné',
    excerpt:
      'Évitez d’envoyer plusieurs pièces jointes séparées. Réunissez deux PDF ou plus dans la bonne séquence sur mobile ou ordinateur.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['merge-pdf', 'organize-pdf', 'compress-pdf'],
    sections: [
      {
        heading: 'Pourquoi réunir ses fichiers PDF ?',
        paragraphs: [
          'Lors d’une candidature ou d’un envoi comptable, transmettre un document unique évite qu’une pièce ne soit oubliée ou ouverte dans le désordre par le destinataire.',
        ],
      },
      {
        heading: 'Fusionner deux PDF en quatre étapes',
        paragraphs: ['L’opération prend moins d’une minute sur Android comme sur ordinateur :'],
        bullets: [
          'Ouvrez Fusionner PDF et sélectionnez deux fichiers ou plus (jusqu’à 20 à la fois).',
          'Ajustez l’ordre avec les flèches monter et descendre.',
          'Cliquez sur Fusionner pour assembler les pages sans perte de netteté.',
          'Téléchargez le document unifié.',
        ],
      },
      {
        heading: 'Nettoyage rapide si besoin après fusion',
        paragraphs: [
          'Si une page blanche ou une couverture en double apparaît après l’assemblage, ouvrez le PDF produit dans Organiser PDF ou Supprimer pages pour le corriger.',
        ],
      },
    ],
    keyTakeaway:
      'Vérifiez l’ordre des fichiers avant de fusionner puis utilisez Organiser PDF pour affiner certaines pages.',
  },
  'how-to-split-pdf': {
    id: 'how-to-split-pdf',
    slug: 'comment-diviser-un-pdf',
    seoTitle: 'Comment diviser un PDF et extraire des pages | PIDEXO',
    seoDescription:
      'Extrayez des plages de pages précises ou séparez chaque page d’un PDF volumineux en fichiers individuels depuis votre navigateur.',
    title: 'Comment diviser un PDF et extraire les pages utiles',
    excerpt:
      'Besoin uniquement de la page signée d’un contrat ou d’un chapitre précis ? Séparez plages ou pages isolées en quelques secondes.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['split-pdf', 'remove-pages', 'merge-pdf'],
    sections: [
      {
        heading: 'Plages personnalisées ou séparation page par page',
        paragraphs: [
          'Selon votre besoin, vous pouvez extraire un passage continu (pages 4 à 8 d’un rapport) ou séparer chaque feuille dans un PDF autonome pour archiver vos justificatifs.',
        ],
      },
      {
        heading: 'Saisir des plages de pages efficacement',
        paragraphs: ['Dans Diviser PDF, combinez plusieurs sélections séparées par des virgules :'],
        bullets: [
          'Indiquez "1-3" pour créer un seul PDF avec les trois premières pages.',
          'Indiquez "1-3, 5, 8-10" pour générer trois fichiers distincts en une fois.',
          'Choisissez le mode pages individuelles pour obtenir un fichier PDF par page.',
          'Sur Android, téléchargez chaque PDF individuellement sans avoir à décompresser d’archive ZIP.',
        ],
      },
    ],
    keyTakeaway:
      'Utilisez les plages séparées par des virgules pour extraire un chapitre, et le mode individuel pour classer chaque feuille.',
  },
  'how-to-convert-image-to-pdf': {
    id: 'how-to-convert-image-to-pdf',
    slug: 'comment-convertir-une-image-en-pdf',
    seoTitle: 'Comment convertir une image en PDF sur mobile | PIDEXO',
    seoDescription:
      'Transformez vos photos JPG, PNG ou WebP en un document PDF ordonné dans le navigateur avec choix Taille d’origine ou A4.',
    title: 'Comment convertir une image en PDF prêt à partager',
    excerpt:
      'Regroupez photos de reçus, notes manuscrites ou justificatifs pris au téléphone dans un document PDF accepté partout.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'compress-pdf', 'pdf-to-jpg'],
    sections: [
      {
        heading: 'Pourquoi les plateformes préfèrent le PDF aux images JPG',
        paragraphs: [
          'De nombreux téléservices et banques n’acceptent qu’une seule pièce jointe au format PDF. Regrouper vos photos en PDF garantit un format homogène facile à lire et à imprimer.',
        ],
      },
      {
        heading: 'Choisir entre Taille d’origine et A4',
        paragraphs: ['Dans JPG en PDF, adaptez la mise en page à l’usage final :'],
        bullets: [
          'Taille d’origine : idéal pour la lecture sur écran sans marges blanches ajoutées.',
          'A4 Portrait ou Paysage : recommandé pour l’impression ou le classement administratif.',
          'Compatible JPG, PNG et WebP depuis Android, sans filigrane.',
        ],
      },
      {
        heading: 'Maîtriser le poids des photos haute définition',
        paragraphs: [
          'Si plusieurs photos récentes produisent un PDF trop lourd pour la messagerie, passez ensuite le document dans Compresser PDF.',
        ],
      },
    ],
    keyTakeaway:
      'Choisissez le format A4 pour imprimer et passez par Compresser PDF si vos photos d’appareil photo pèsent plusieurs mégaoctets.',
  },
  'how-to-organize-pdf-pages': {
    id: 'how-to-organize-pdf-pages',
    slug: 'comment-organiser-les-pages-dun-pdf',
    seoTitle: 'Comment organiser les pages d’un PDF | PIDEXO',
    seoDescription:
      'Apprenez à réordonner, pivoter et supprimer des pages d’un PDF visuellement grâce aux miniatures dans votre navigateur.',
    title: 'Comment organiser les pages d’un PDF visuellement',
    excerpt:
      'Remettez dans le bon ordre des scans mélangés, redressez les pages de côté et retirez les feuillets blancs en une session.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['organize-pdf', 'rotate-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Trois réglages dans un seul espace visuel',
        paragraphs: [
          'Les dossiers numérisés mélangent souvent pages à l’horizontale, versos blancs et feuillets inversés. Tout corriger au même endroit évite des manipulations répétitives.',
        ],
      },
      {
        heading: 'Méthode recommandée dans Organiser PDF',
        paragraphs: ['Suivez cette séquence simple pour obtenir un fichier propre :'],
        bullets: [
          'Importez le PDF et attendez l’affichage des miniatures numérotées.',
          'Supprimez d’abord les pages blanches ou en double.',
          'Pivotez par pas de 90° les feuilles orientées à l’envers ou sur le côté.',
          'Ajustez l’ordre des pages puis cliquez sur Enregistrer le PDF.',
        ],
      },
    ],
    keyTakeaway:
      'Retirez d’abord les pages inutiles, corrigez l’orientation ensuite et terminez par l’ordre final avant d’exporter.',
  },
  'reduce-pdf-size-without-losing-quality': {
    id: 'reduce-pdf-size-without-losing-quality',
    slug: 'reduire-taille-pdf-sans-perdre-qualite',
    seoTitle: 'Réduire la taille d’un PDF sans perte | PIDEXO',
    seoDescription:
      'Comprenez la compression structurelle face à la réduction d’images pour alléger vos PDF en préservant la lisibilité.',
    title: 'Comment réduire la taille d’un PDF sans trop perdre en qualité',
    excerpt:
      'Toutes les compressions n’agissent pas de la même façon. Découvrez comment préserver la netteté du texte et éviter le flou.',
    readingTimeMinutes: 5,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'organize-pdf'],
    sections: [
      {
        heading: 'Compaction structurelle contre rastérisation',
        paragraphs: [
          'La compaction structurelle réorganise les flux internes sans toucher aux images ni convertir les polices en pixels : la qualité visuelle reste identique même en zoomant.',
          'L’optimisation par image allège fortement les scans volumineux, mais doit être dosée avec prudence lorsque le document comporte de très petits caractères.',
        ],
      },
      {
        heading: 'Stratégie idéale pour garder un texte lisible',
        paragraphs: ['Avant d’appliquer une forte réduction d’images, procédez par étapes :'],
        bullets: [
          'Essayez d’abord le mode structurel dans Compresser PDF.',
          'Retirez les annexes ou pages blanches avec Supprimer pages : moins de pages signifie moins de poids sans perte.',
          'Sur un scan lourd, testez l’optimisation équilibrée avant le mode maximal et contrôlez la lisibilité.',
        ],
      },
    ],
    keyTakeaway:
      'Supprimer les pages inutiles et utiliser le mode structurel préserve 100 % de la netteté ; réservez la réduction d’images aux scans lourds.',
  },
  'choose-right-document-format': {
    id: 'choose-right-document-format',
    slug: 'comment-choisir-le-bon-format-de-document',
    seoTitle: 'Choisir le bon format pour vos documents | PIDEXO',
    seoDescription:
      'PDF, DOCX, JPG ou PNG ? Guide pratique pour choisir le format adapté selon l’édition, l’archivage, l’impression ou le partage.',
    title: 'Comment choisir le bon format pour vos documents',
    excerpt:
      'Sachez quand envoyer un PDF, quand privilégier un fichier Word éditable et quand exporter des pages en JPG ou PNG.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'pdf-to-jpg', 'merge-pdf'],
    sections: [
      {
        heading: 'Quand privilégier le format PDF',
        paragraphs: [
          'Le PDF fige les polices, marges et sauts de page afin que votre document reste identique sur mobile, ordinateur et à l’impression. C’est la référence pour contrats, factures, CV et dossiers finalisés.',
        ],
      },
      {
        heading: 'Quand préférer Word (DOCX) ou une image (JPG/PNG)',
        paragraphs: ['Adaptez le format à l’usage réel du destinataire :'],
        bullets: [
          'DOCX (Word) : lorsque des collaborateurs doivent relire, commenter ou modifier le texte.',
          'JPG : pratique pour les photos, un envoi rapide sur messagerie ou l’insertion dans une présentation.',
          'PNG : idéal pour les captures d’écran, schémas et logos aux bords très nets.',
        ],
      },
      {
        heading: 'Passer facilement d’un format à l’autre',
        paragraphs: [
          'Assemblez vos photos de justificatifs avec JPG en PDF pour l’archivage, ou extrayez un graphique précis grâce à PDF en JPG.',
        ],
      },
    ],
    keyTakeaway:
      'Choisissez le PDF pour les versions finales et l’archivage, DOCX pour l’édition et JPG/PNG pour les extraits visuels ponctuels.',
  },
};
