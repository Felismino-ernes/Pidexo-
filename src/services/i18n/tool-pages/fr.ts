import type { ToolPagesLocaleBundle } from './types';

export const frToolPages: ToolPagesLocaleBundle = {
  ui: {
    breadcrumbHome: 'Accueil',
    breadcrumbTools: 'Outils',
    stepsTitle: 'Instructions étape par étape',
    benefitsTitle: 'Avantages',
    limitationsTitle: 'Limites et transparence',
    faqTitle: 'Questions fréquentes sur cet outil',
    relatedTitle: 'Outils associés',
    relatedSubtitle: 'Poursuivez votre travail avec d’autres outils PIDEXO.',
  },
  tools: {
    'compress-pdf': {
      seoTitle: 'Compresser PDF en ligne gratuitement | PIDEXO',
      seoDescription:
        'Réduisez la taille de vos fichiers PDF directement dans votre navigateur. Choisissez l’optimisation adaptée et téléchargez le résultat en toute confidentialité.',
      h1: 'Compresser PDF en ligne gratuitement',
      lead: 'Réduisez simplement le poids de vos documents PDF. Choisissez un fichier, appliquez l’optimisation disponible et téléchargez le résultat.',
      steps: [
        'Choisissez votre PDF depuis votre smartphone ou ordinateur.',
        'Attendez l’analyse initiale de la structure et du nombre de pages.',
        'Sélectionnez la méthode d’optimisation souhaitée et lancez le traitement.',
        'Téléchargez le fichier final et comparez les tailles avant et après.',
      ],
      benefits: [
        'Traitement local dans le navigateur sans envoi vers un serveur externe.',
        'Mode structurel conservant le texte sélectionnable et les tracés vectoriels.',
        'Comparaison transparente entre le poids d’origine et le fichier final.',
      ],
      limitations: [
        'La réduction dépend toujours du contenu interne et des images du document.',
        'Un PDF déjà optimisé peut ne pas diminuer davantage sans compromis visuel.',
        'Les fichiers protégés par mot de passe doivent être déverrouillés au préalable.',
      ],
      editorialTitle: 'Quand et comment optimiser la taille d’un PDF',
      editorialParagraphs: [
        'Les messageries électroniques, portails universitaires et téléservices imposent souvent des limites strictes par pièce jointe. Compresser un PDF facilite l’envoi de contrats, dossiers ou documents numérisés.',
        'PIDEXO propose une compaction structurelle — qui conserve le texte sélectionnable — ainsi qu’une optimisation par image, utile lorsque des scans contiennent des photos très lourdes.',
      ],
      faqs: [
        {
          question: 'La compression réduit-elle toujours la taille du PDF ?',
          answer:
            'Pas toujours. Un document uniquement textuel est souvent déjà compact. Si le mode choisi ne réduit pas le poids, PIDEXO vous en informe et conserve l’original.',
        },
        {
          question: 'Le texte reste-t-il sélectionnable après compression ?',
          answer:
            'Oui en mode structurel. Dans les modes basés sur l’image, les pages sont converties en images optimisées.',
        },
        {
          question: 'Mes documents sont-ils envoyés sur un serveur ?',
          answer: 'Non. Toute l’analyse et l’optimisation se déroulent localement dans votre navigateur.',
        },
      ],
    },
    'merge-pdf': {
      seoTitle: 'Fusionner PDF en ligne gratuitement | PIDEXO',
      seoDescription:
        'Assemblez plusieurs fichiers PDF en un seul document ordonné directement dans votre navigateur sur mobile ou ordinateur.',
      h1: 'Fusionner PDF en ligne gratuitement',
      lead: 'Combinez plusieurs documents PDF en un seul fichier ordonné. Idéal pour réunir factures, annexes ou chapitres en un seul envoi.',
      steps: [
        'Sélectionnez au moins deux fichiers PDF sur votre appareil.',
        'Ajustez l’ordre des documents avec les boutons monter et descendre.',
        'Cliquez sur Fusionner pour assembler toutes les pages.',
        'Téléchargez le document PDF unifié.',
      ],
      benefits: [
        'Jusqu’à 20 fichiers PDF réunis en une seule opération.',
        'Réorganisation tactile conçue pour les écrans de smartphones Android.',
        'Qualité de texte, polices et images intégralement préservée.',
      ],
      limitations: [
        'Les documents protégés par mot de passe doivent être déverrouillés au préalable.',
        'Les fichiers très volumineux peuvent solliciter davantage de mémoire sur mobile.',
      ],
      editorialTitle: 'Réunir plusieurs PDF sans perdre le fil',
      editorialParagraphs: [
        'Envoyer un document unique plutôt qu’une série de pièces jointes dispersées garantit que votre destinataire consulte les pages dans le bon ordre.',
        'Une fois fusionné, vous pouvez ouvrir le fichier dans Organiser PDF pour retirer une page de garde en double ou ajuster l’ordre de certaines feuilles.',
      ],
      faqs: [
        {
          question: 'Puis-je réordonner les fichiers avant de fusionner ?',
          answer: 'Oui, utilisez les flèches monter et descendre dans la liste jusqu’à obtenir la bonne séquence.',
        },
        {
          question: 'Quelle est la limite de fichiers lors de la fusion ?',
          answer:
            'Vous pouvez réunir jusqu’à 20 fichiers PDF à la fois (jusqu’à 100 Mo par fichier), selon la mémoire disponible sur votre appareil.',
        },
        {
          question: 'La qualité du texte ou des images diminue-t-elle ?',
          answer: 'Non. Les pages sont copiées de manière structurelle sans recompression destructive.',
        },
      ],
    },
    'split-pdf': {
      seoTitle: 'Diviser PDF en ligne gratuitement | PIDEXO',
      seoDescription:
        'Extrayez des plages de pages ou séparez chaque page d’un document PDF directement dans votre navigateur avec export PDF ou ZIP.',
      h1: 'Diviser PDF en ligne gratuitement',
      lead: 'Extrayez uniquement les pages nécessaires ou séparez un document volumineux en fichiers individuels en quelques secondes.',
      steps: [
        'Importez le document PDF à diviser.',
        'Attendez le comptage automatique des pages.',
        'Saisissez des plages personnalisées (ex. : 1-3, 5) ou séparez toutes les pages.',
        'Téléchargez le PDF extrait ou l’archive ZIP complète.',
      ],
      benefits: [
        'Prise en charge de plusieurs plages séparées par des virgules en une seule fois.',
        'Export direct en PDF pour un extrait unique, ou ZIP accompagné de liens individuels.',
        'Permet d’enregistrer chaque page séparément sur mobile sans décompresser un ZIP.',
      ],
      limitations: [
        'Les plages saisies doivent rester dans la limite du nombre total de pages.',
        'Les PDF protégés par mot de passe doivent être déverrouillés avant division.',
      ],
      editorialTitle: 'Extraire uniquement l’essentiel de documents longs',
      editorialParagraphs: [
        'Plutôt que d’envoyer un manuel complet de plusieurs dizaines de pages, diviser un PDF permet de ne transmettre que la facture, le chapitre ou la page signée utile.',
        'Lorsque plusieurs fichiers sont produits, PIDEXO fournit une archive ZIP ainsi que des boutons individuels adaptés au téléchargement sur Android.',
      ],
      faqs: [
        {
          question: 'Comment saisir plusieurs plages de pages ?',
          answer: 'Séparez chaque plage ou page isolée par une virgule, par exemple : 1-3, 5, 8-10.',
        },
        {
          question: 'Puis-je séparer toutes les pages d’un seul coup ?',
          answer: 'Oui. Choisissez l’option permettant de générer un fichier PDF distinct par page.',
        },
        {
          question: 'Le fichier original est-il modifié ?',
          answer: 'Non, votre document source reste intact sur votre appareil.',
        },
      ],
    },
    'pdf-to-word': {
      seoTitle: 'PDF en Word — Statut technique | PIDEXO',
      seoDescription:
        'Informations transparentes sur les exigences techniques d’une conversion fidèle PDF vers Word (DOCX) sur PIDEXO.',
      h1: 'PDF en Word',
      lead: 'Conversion structurée entre PDF et format éditable DOCX. Consultez le statut actuel et les contraintes techniques côté navigateur.',
      steps: [
        'Consultez ci-dessous pourquoi une reconstruction DOCX fidèle demande un moteur dédié.',
        'Utilisez les outils locaux disponibles comme PDF en JPG pour extraire des pages dès aujourd’hui.',
        'Suivez le déploiement prévu sur infrastructure isolée avec consentement explicite.',
      ],
      benefits: [
        'Transparence complète sans simulation trompeuse ni mise en page cassée.',
        'Architecture prête pour un traitement sécurisé sans conservation de fichiers.',
      ],
      limitations: [
        'Indisponible en exécution 100 % locale dans le navigateur à ce stade.',
        'Nécessitera votre consentement explicite lors de l’activation du moteur isolé.',
      ],
      editorialTitle: 'Pourquoi nous ne simulons pas PDF en Word',
      editorialParagraphs: [
        'Un PDF enregistre la position fixe de chaque caractère, tandis qu’un fichier Word (DOCX) repose sur des paragraphes fluides, styles et tableaux. Extraire du texte brut sans reconstruire cette structure génère des documents illisibles.',
        'Pour offrir un résultat fiable, PIDEXO réserve cette fonctionnalité à une phase dédiée dotée d’un moteur documentaire complet sans rétention.',
      ],
      faqs: [
        {
          question: 'Puis-je extraire les pages ou images d’un PDF dès maintenant ?',
          answer: 'Oui. Utilisez PDF en JPG pour exporter des images nettes directement dans votre navigateur.',
        },
        {
          question: 'Des fichiers sont-ils envoyés lorsque j’ouvre cette page ?',
          answer: 'Non. Aucun transfert ni traitement caché n’a lieu sur cette page.',
        },
      ],
    },
    'word-to-pdf': {
      seoTitle: 'Word en PDF — Statut technique | PIDEXO',
      seoDescription:
        'Détails transparents sur la conversion fidèle de fichiers DOC et DOCX au format PDF dans PIDEXO.',
      h1: 'Word en PDF',
      lead: 'Conversion fidèle des documents DOC et DOCX vers PDF en préservant polices, marges et tableaux. Consultez les détails techniques.',
      steps: [
        'Consultez les exigences de rendu fidèle pour les formats Office.',
        'Utilisez Compresser, Fusionner ou Organiser PDF sur les fichiers déjà enregistrés en PDF.',
        'Suivez l’intégration future d’un moteur documentaire dédié.',
      ],
      benefits: [
        'Engagement envers la fidélité typographique et de mise en page avant activation.',
        'Aucun fichier envoyé sans information préalable ni consentement.',
      ],
      limitations: [
        'Les moteurs complets de mise en page Office dépassent le poids adapté aux navigateurs mobiles.',
        'Activation prévue ultérieurement via un environnement isolé sans rétention.',
      ],
      editorialTitle: 'Maîtriser la fidélité de mise en page Word vers PDF',
      editorialParagraphs: [
        'De légers écarts de métriques de polices ou de tableaux complexes peuvent décaler des signatures ou pieds de page sans moteur compatible.',
        'Une fois votre document exporté en PDF depuis votre traitement de texte habituel, tous les outils locaux PIDEXO fonctionnent immédiatement.',
      ],
      faqs: [
        {
          question: 'Puis-je déjà traiter des PDF créés depuis Word ?',
          answer: 'Oui. Dès que votre fichier est enregistré en PDF, vous pouvez le compresser, fusionner, diviser ou pivoter ici.',
        },
        {
          question: 'Les outils locaux comportent-ils des frais cachés ?',
          answer: 'Non. Toutes les fonctionnalités locales de PIDEXO sont gratuites et transparentes.',
        },
      ],
    },
    'jpg-to-pdf': {
      seoTitle: 'JPG en PDF en ligne gratuitement | PIDEXO',
      seoDescription:
        'Convertissez vos images JPG, PNG et WebP en un document PDF ordonné directement dans votre navigateur et sans filigrane.',
      h1: 'JPG en PDF en ligne gratuitement',
      lead: 'Regroupez vos images JPG, PNG ou WebP dans un seul document PDF prêt à partager ou imprimer, dans l’ordre exact souhaité.',
      steps: [
        'Sélectionnez une ou plusieurs images JPG, PNG ou WebP sur votre appareil.',
        'Ajustez l’ordre des images dans la liste avec les boutons dédiés.',
        'Choisissez la mise en page (Taille d’origine ou A4).',
        'Cliquez sur Créer le PDF et téléchargez le fichier final.',
      ],
      benefits: [
        'Compatible JPG, PNG et WebP directement depuis un smartphone Android.',
        'Permet de conserver les dimensions d’origine ou d’ajuster au format A4.',
        'Sans filigrane et sans envoi de photos personnelles vers un serveur.',
      ],
      limitations: [
        'Maximum 30 images par document et jusqu’à 50 Mo par image.',
        'Des photos très haute définition peuvent alourdir le PDF (compressible ensuite via Compresser PDF).',
      ],
      editorialTitle: 'Transformer des photos de documents en PDF propre',
      editorialParagraphs: [
        'Photographier factures, reçus ou notes sur mobile puis les assembler en un seul PDF simplifie l’archivage et évite d’envoyer des dizaines d’images séparées.',
        'Si le fichier obtenu est volumineux, passez-le ensuite dans Compresser PDF pour réduire son poids.',
      ],
      faqs: [
        {
          question: 'Puis-je mélanger PNG, WebP et JPG dans un même PDF ?',
          answer: 'Oui. Vous pouvez combiner librement des images JPG, PNG et WebP.',
        },
        {
          question: 'Quel format de page choisir ?',
          answer:
            'Optez pour Taille d’origine pour une lecture sur écran sans marges, ou A4 Portrait/Paysage pour imprimer.',
        },
        {
          question: 'Puis-je réorganiser les photos avant de générer le PDF ?',
          answer: 'Oui, utilisez les flèches à côté de chaque image avant de lancer la création.',
        },
      ],
    },
    'pdf-to-jpg': {
      seoTitle: 'PDF en JPG en ligne gratuitement | PIDEXO',
      seoDescription:
        'Exportez les pages d’un PDF sous forme d’images JPG nettes directement dans votre navigateur en JPG ou archive ZIP.',
      h1: 'PDF en JPG en ligne gratuitement',
      lead: 'Convertissez les pages choisies ou l’ensemble d’un document PDF en images JPG nettes prêtes pour vos présentations ou partages.',
      steps: [
        'Sélectionnez le fichier PDF sur votre téléphone ou ordinateur.',
        'Attendez le chargement des aperçus de pages.',
        'Cochez les pages souhaitées et choisissez la qualité.',
        'Cliquez sur Convertir en JPG et téléchargez vos images.',
      ],
      benefits: [
        'Sélection page par page pour n’exporter que l’essentiel.',
        'Deux niveaux de qualité : Normale (plus légère) et Haute résolution.',
        'Export direct en JPG pour 1 page ou archive ZIP avec liens individuels pour plusieurs.',
      ],
      limitations: [
        'De nombreux aperçus en haute résolution sollicitent davantage la mémoire mobile.',
        'Le texte contenu dans les images exportées n’est plus sélectionnable.',
      ],
      editorialTitle: 'Extraire des pages PDF en images haute netteté',
      editorialParagraphs: [
        'Convertir une page PDF en JPG est idéal pour insérer un graphique dans un diaporama ou partager rapidement un justificatif sur mobile.',
        'Si vous devez ensuite regrouper à nouveau des images en document, utilisez l’outil JPG en PDF.',
      ],
      faqs: [
        {
          question: 'Puis-je convertir une seule page du PDF ?',
          answer: 'Oui, effacez la sélection, cochez une seule page et téléchargez directement l’image JPG.',
        },
        {
          question: 'Quelle différence entre qualité Normale et Haute résolution ?',
          answer:
            'La qualité Normale produit des fichiers plus légers ; la Haute résolution utilise une échelle supérieure pour garder les petits caractères bien lisibles.',
        },
      ],
    },
    'rotate-pdf': {
      seoTitle: 'Pivoter PDF en ligne gratuitement | PIDEXO',
      seoDescription:
        'Corrigez l’orientation des pages PDF de 90°, 180° ou 270° directement dans votre navigateur sans perte de qualité.',
      h1: 'Pivoter PDF en ligne gratuitement',
      lead: 'Faites pivoter toutes les pages ou uniquement les pages choisies tout en préservant le texte et la netteté vectorielle d’origine.',
      steps: [
        'Sélectionnez le fichier PDF à corriger.',
        'Choisissez l’angle de rotation (90° droite, 180° ou 90° gauche).',
        'Appliquez à tout le document ou sélectionnez des pages précises.',
        'Cliquez sur Pivoter PDF et téléchargez le document corrigé.',
      ],
      benefits: [
        'Aperçu visuel immédiat de la rotation sur les miniatures.',
        'Permet de pivoter des pages précises sans modifier le reste du fichier.',
        'Modification structurelle sans perte de qualité ni recompression.',
      ],
      limitations: [
        'Les PDF protégés par mot de passe doivent être déverrouillés au préalable.',
        'Les documents très longs peuvent prendre quelques secondes à afficher les miniatures sur mobile.',
      ],
      editorialTitle: 'Corriger l’orientation de documents numérisés',
      editorialParagraphs: [
        'Les scanners et appareils photo insèrent souvent des pages orientées à l’horizontale au milieu d’un dossier vertical. Corriger uniquement ces pages rend la lecture fluide.',
        'La rotation met directement à jour l’orientation interne des pages PDF sans dégrader ni le texte ni les schémas.',
      ],
      faqs: [
        {
          question: 'Puis-je pivoter uniquement la page 3 d’un PDF ?',
          answer:
            'Oui. Choisissez le mode Pages sélectionnées, touchez la page 3 sur la grille et appliquez l’angle voulu.',
        },
        {
          question: 'La rotation est-elle définitive dans le fichier ?',
          answer: 'Oui, le PDF téléchargé s’ouvrira avec la nouvelle orientation dans tout lecteur.',
        },
      ],
    },
    'organize-pdf': {
      seoTitle: 'Organiser PDF en ligne gratuitement | PIDEXO',
      seoDescription:
        'Réordonnez, pivotez ou supprimez des pages PDF visuellement grâce aux miniatures directement dans votre navigateur.',
      h1: 'Organiser PDF en ligne gratuitement',
      lead: 'Réorganisez l’ordre des pages, pivotez des feuilles individuelles ou retirez les pages inutiles dans un seul espace visuel.',
      steps: [
        'Importez votre document PDF depuis votre appareil.',
        'Consultez les miniatures numérotées de toutes les pages.',
        'Déplacez des pages, pivotez de 90° ou supprimez les feuilles superflues.',
        'Enregistrez et téléchargez le PDF organisé.',
      ],
      benefits: [
        'Réorganisation, rotation et suppression réunies dans une même session locale.',
        'Bouton Tout restaurer pour annuler vos modifications avant l’export.',
        'Exécution 100 % locale respectant la confidentialité de vos documents.',
      ],
      limitations: [
        'Le PDF final doit conserver au moins une page.',
        'Les documents de plusieurs centaines de pages demandent un peu plus de temps pour générer les miniatures.',
      ],
      editorialTitle: 'Mettre de l’ordre dans un PDF avant l’envoi',
      editorialParagraphs: [
        'Idéal après une fusion ou une numérisation en désordre : organiser votre PDF garantit une présentation soignée et cohérente.',
        'Toutes les modifications sont appliquées en un seul export propre sans altérer la qualité d’origine.',
      ],
      faqs: [
        {
          question: 'Puis-je restaurer une page supprimée avant d’exporter ?',
          answer: 'Oui, grâce au bouton Tout restaurer disponible avant la génération du fichier.',
        },
        {
          question: 'Puis-je fusionner plusieurs PDF puis les réorganiser ?',
          answer: 'Oui. Utilisez d’abord Fusionner PDF puis ouvrez le résultat dans Organiser PDF.',
        },
      ],
    },
    'remove-pages': {
      seoTitle: 'Supprimer des pages PDF gratuitement | PIDEXO',
      seoDescription:
        'Retirez rapidement les pages blanches ou superflues de tout document PDF directement dans votre navigateur.',
      h1: 'Supprimer des pages PDF gratuitement',
      lead: 'Éliminez les feuilles blanches, doublons ou sections inutiles de votre PDF en quelques secondes.',
      steps: [
        'Sélectionnez votre fichier PDF sur smartphone ou ordinateur.',
        'Consultez les miniatures de chaque page.',
        'Touchez Supprimer sur les pages à retirer du document.',
        'Exportez et téléchargez le PDF nettoyé.',
      ],
      benefits: [
        'Nettoyage visuel rapide sans perte de qualité sur les pages conservées.',
        'Possibilité de tout restaurer avant l’export final.',
        'Votre fichier original reste intact sur votre appareil.',
      ],
      limitations: [
        'Impossible d’exporter un PDF vide (au moins une page doit rester).',
        'Les documents chiffrés doivent être déverrouillés avant modification.',
      ],
      editorialTitle: 'Éliminer les pages blanches après numérisation',
      editorialParagraphs: [
        'Les scanners recto verso produisent souvent des versos blancs intercalés qui alourdissent les dossiers. Les supprimer rend le document plus léger et agréable à lire.',
        'Si vous souhaitez plutôt extraire des chapitres dans des fichiers distincts, essayez Diviser PDF.',
      ],
      faqs: [
        {
          question: 'Mon fichier d’origine perd-il des pages sur mon appareil ?',
          answer: 'Non. PIDEXO génère un nouveau fichier PDF téléchargeable et conserve l’original intact.',
        },
        {
          question: 'Puis-je supprimer plusieurs pages en une seule fois ?',
          answer: 'Oui, retirez toutes les pages souhaitées dans la grille puis exportez en un clic.',
        },
      ],
    },
  },
};
