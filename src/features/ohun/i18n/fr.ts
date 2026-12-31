export const fr = {
  brand: {
    name: 'Ohun',
    tagline: 'Transparence successorale',
    promise: 'Tout recenser, tout justifier, tout confirmer — sereinement.',
    byGloriam: 'Un produit Gloriam Consulting',
  },
  nav: {
    overview: 'Présentation',
    demo: 'Démo interactive',
    backToGloriam: 'Gloriam Consulting',
    openDemo: 'Ouvrir la démo',
    contact: 'Nous contacter',
  },
  footer: {
    legalTitle: 'Mention légale importante',
    legalText:
      'Ohun est un outil d’organisation documentaire et de suivi collaboratif. Il ne constitue ni un conseil juridique, ni un acte authentique, et ne remplace pas l’intervention d’un notaire ou d’un avocat lorsque la loi l’exige.',
    demoNote:
      'Phase 1 : démonstration locale sans serveur. Aucune donnée n’est transmise ni stockée à l’extérieur de votre navigateur.',
    copyright: '© {year} Ohun · Gloriam Consulting. Tous droits réservés.',
    linksTitle: 'Navigation',
  },
  landing: {
    hero: {
      eyebrow: 'Phase 1 · Démo interactive gratuite (FR / EN)',
      title: 'Tout recenser, tout justifier, tout confirmer — sereinement.',
      subtitle:
        'Ohun offre aux professionnels et aux familles un espace sobre, clair et traçable pour inventorier tous les biens d’une succession, suivre chaque remise avec ses preuves et recueillir les confirmations horodatées des proches.',
      primaryCta: 'Lancer la démo interactive',
      secondaryCta: 'Nous contacter pour l’accès anticipé',
      reassurance:
        'Aucune inscription · Données fictives stockées localement · Ne remplace pas un notaire',
      previewHeader: 'Dossier OHUN-DEMO-001 · Famille Martin',
      previewMode: 'Gestion familiale',
      previewItems: [
        {
          title: 'Montre à gousset en or (1958)',
          meta: 'Lucas Martin · Récépissé vérifié',
          status: 'confirmed' as const,
        },
        {
          title: 'Albums photo & lettres manuscrites',
          meta: 'Amélie Martin · Photo déposée',
          status: 'pending' as const,
        },
        {
          title: 'Peugeot 3008 Hybride (2022)',
          meta: 'Question sur l’estimation · Réponse apportée',
          status: 'disputed_question' as const,
        },
      ],
      previewFooter: '8 biens recensés (dont 1 passif & 2 souvenirs sans valeur chiffrée)',
    },
    audiences: {
      eyebrow: 'Deux modes de gestion, une même exigence',
      title: 'Pensé autant pour les études que pour les familles autonomes',
      subtitle:
        'Qu’un dossier soit piloté par un professionnel ou organisé directement par un proche de confiance, chacun agit dans un cadre lisible et respectueux.',
      pro: {
        badge: 'Professionnel',
        title: 'Notaires, avocats & gestionnaires',
        description:
          'Centralisez plusieurs dossiers clients, structurez l’inventaire actif/passif, contrôlez la qualité des justificatifs et conservez un historique exportable.',
        bullets: [
          'Pilotage multi-dossiers clair et cloisonné',
          'Vérification, demande de complément ou rejet motivé des preuves',
          'Export JSON / CSV et vue imprimable pour vos archives',
        ],
      },
      family: {
        badge: 'Particulier autonome',
        title: 'Organisateur familial & proches',
        description:
          'Créez votre propre dossier familial seul, sans professionnel obligatoire, recensez souvenirs et effets personnels, puis partagez l’avancement en toute sérénité.',
        bullets: [
          'Création immédiate d’un dossier familial en autonomie',
          'Valeurs monétaires optionnelles et masquables d’un clic',
          'Confirmation de réception ou question motivée par chaque héritier',
        ],
      },
    },
    workflow: {
      eyebrow: 'Parcours en 4 étapes',
      title: 'Une chaîne de traçabilité limpide, du premier inventaire au journal d’audit',
      steps: [
        {
          number: '01',
          title: 'Inventorier',
          description:
            'Recensez immobilier, comptes, véhicules, mobilier, archives numériques, souvenirs sans valeur marchande et dettes dans un actif/passif séparé.',
        },
        {
          number: '02',
          title: 'Distribuer',
          description:
            'Attribuez un lot en nature, en pourcentage ou en montant. Ohun alerte immédiatement si la somme des quotes-parts dépasse 100 %.',
        },
        {
          number: '03',
          title: 'Justifier',
          description:
            'Rattachez photos, PDF, reçus ou attestations. Chaque preuve est relue (vérifiée, complément demandé ou rejetée avec motif).',
        },
        {
          number: '04',
          title: 'Confirmer & tracer',
          description:
            'Chaque héritier confirme sa réception ou pose une question motivée. Personne ne confirme à la place d’un autre. Tout est horodaté.',
        },
      ],
    },
    pillars: {
      eyebrow: 'Conçu avec retenue',
      title: 'Ce qui distingue Ohun d’un simple tableur',
      items: [
        {
          title: 'Non-substitution garantie',
          description:
            'Un professionnel ou un organisateur ne peut jamais confirmer la réception d’un lot à la place d’un autre héritier.',
        },
        {
          title: 'Valeurs optionnelles & masquables',
          description:
            'Certains objets comptent pour leur mémoire. Masquez les montants en un clic pour concentrer l’échange sur l’essentiel.',
        },
        {
          title: 'Motif obligatoire en cas d’écart',
          description:
            'Rejet de preuve ou question d’un proche : toute réserve impose une explication écrite et ouvre un fil de réponse tracé.',
        },
        {
          title: 'Séparation actif / passif',
          description:
            'Les dettes et charges sont isolées pour afficher un patrimoine net indicatif réaliste sans confusion.',
        },
        {
          title: 'Journal d’audit complet',
          description:
            'Chaque création, modification, vérification et confirmation est enregistrée chronologiquement et exportable.',
        },
        {
          title: 'Prêt pour la Phase 2 sécurisée',
          description:
            'Architecture modulaire isolant les données : prête à basculer vers Supabase (Auth, RLS, Storage privé) sans réécrire l’interface.',
        },
      ],
    },
    trust: {
      eyebrow: 'Confiance & limites claires',
      title: 'Un cadre transparent, respectueux du rôle de chacun',
      legalHeading: 'Ce qu’Ohun ne remplace pas',
      legalBody:
        'Ohun ne rédige pas d’actes authentiques, ne calcule pas les droits fiscaux de succession et ne remplace pas un notaire ou un avocat. Il facilite la préparation, la preuve documentaire et le dialogue serein entre toutes les parties.',
      demoHeading: 'Confidentialité en Phase 1 (démo)',
      demoBody:
        'Toutes les actions de la démo sont enregistrées uniquement dans le stockage local (localStorage) de votre navigateur. N’y saisissez aucune donnée personnelle ou bancaire réelle.',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'En savoir plus avant d’essayer',
      items: [
        {
          q: 'Un particulier peut-il utiliser Ohun sans notaire ?',
          a: 'Oui. Le mode « Particulier Organisateur » permet de créer et piloter un dossier familial en autonomie pour inventorier les biens, partager les souvenirs et tracer les remises entre proches.',
        },
        {
          q: 'Mes modifications dans la démo sont-elles envoyées sur un serveur ?',
          a: 'Non. La Phase 1 fonctionne entièrement dans votre navigateur via localStorage. Vous pouvez tester les 3 rôles, ajouter des biens ou des preuves fictives, puis tout réinitialiser en un clic.',
        },
        {
          q: 'Peut-on inclure des objets sans valeur financière ?',
          a: 'Absolument. La valeur estimée est optionnelle : les albums photo, lettres ou souvenirs familiaux peuvent être suivis sans aucun montant, et vous pouvez masquer toutes les valeurs chiffrées.',
        },
        {
          q: 'Que prévoit la Phase 2 ?',
          a: 'Authentification sécurisée, invitations par e-mail, base PostgreSQL isolée par Row Level Security (RLS), stockage chiffré privé pour les pièces justificatives et journal d’audit serveur immuable.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Découvrir en conditions réelles',
      title: 'Explorez les 3 points de vue dans la démo interactive',
      subtitle:
        'Basculez instantanément entre Professionnel (multi-dossiers), Particulier Organisateur et Héritier / Proche sur le scénario fictif Famille Martin.',
      primary: 'Ouvrir l’espace de démonstration',
      secondary: 'Échanger avec Gloriam Consulting',
    },
  },
  workspace: {
    demoBannerTitle: 'Mode démonstration local',
    demoBannerText:
      'Toutes les données sont fictives et enregistrées uniquement dans votre navigateur (localStorage). Ne saisissez aucune vraie donnée personnelle.',
    resetDemo: 'Réinitialiser la démo',
    loading: 'Chargement du dossier…',
    storageError:
      'Impossible d’enregistrer dans le stockage local (quota atteint ou désactivé). Essayez de réinitialiser la démo ou d’utiliser une image plus légère.',
    tabs: {
      assets: 'Inventaire',
      distributions: 'Distributions & Confirmations',
      proofs: 'Preuves',
      participants: 'Participants',
      audit: 'Journal d’audit',
    },
    roles: {
      label: 'Vue active (simulation de rôle)',
      pro_owner: {
        label: 'Professionnel',
        short: 'Pro',
        description:
          'Accès multi-dossiers (Martin + Moreau). Gère inventaire, attributions et vérifie les preuves. Ne confirme pas à la place d’un héritier.',
      },
      family_owner: {
        label: 'Particulier Organisateur',
        short: 'Organisateur',
        description:
          'Crée et pilote un dossier familial en autonomie (sans pro). Gère biens, attributions, preuves et répond aux questions des proches.',
      },
      heir_participant: {
        label: 'Héritier / Proche',
        short: 'Héritier',
        description:
          'Consulte le dossier et ses lots, dépose une preuve de réception, confirme ou pose une question motivée sur les lots attribués.',
      },
      observer: {
        label: 'Observateur',
        short: 'Observateur',
        description: 'Accès en lecture seule (prévu pour la Phase 2).',
      },
    },
    caseSwitcher: {
      label: 'Dossier actif',
      newFamilyCase: 'Nouveau dossier familial',
      newCaseTitle: 'Créer un nouveau dossier',
      newCaseSubtitle:
        'Organisez une succession en autonomie familiale ou ouvrez un dossier professionnel.',
      multiCaseHint: '{count} dossiers accessibles dans cette vue',
      singleCaseHint: 'Vue familiale active',
      modePro: 'Mode Pro',
      modeFamily: 'Mode Familial',
      deceasedPrefix: 'Défunt(e) :',
      passingPrefix: 'Décès le',
      fields: {
        title: 'Intitulé du dossier',
        titlePlaceholder: 'Ex. Succession Famille Bernard',
        deceased: 'Nom complet du défunt',
        deceasedPlaceholder: 'Ex. Madeleine Bernard',
        passingDate: 'Date du décès',
        mode: 'Mode de gestion',
        currency: 'Devise',
        location: 'Lieu / Ville',
        locationPlaceholder: 'Ex. Nantes, France',
        organizerName: 'Votre nom (organisateur)',
        organizerRelationship: 'Lien familial / qualité',
        notes: 'Notes d’organisation',
        notesPlaceholder: 'Contexte, coordonnées utiles ou repères familiaux…',
      },
      create: 'Créer le dossier',
      cancel: 'Annuler',
      requiredError: 'Veuillez renseigner l’intitulé, le nom du défunt et le nom de l’organisateur.',
    },
    summary: {
      assetsLabel: 'Actif brut indicatif',
      liabilitiesLabel: 'Passif / dettes',
      netLabel: 'Actif net indicatif',
      itemsCount: 'Éléments',
      sentimentalCount: '{count} souvenir(s)',
      proofsCount: 'Preuves',
      verifiedCount: '{count} vérifiée(s)',
      confirmationsLabel: 'Confirmations',
      confirmedShort: 'confirmé(s)',
      pendingShort: 'en attente',
      disputedShort: 'question(s)',
      hideValues: 'Masquer les valeurs',
      showValues: 'Afficher les valeurs',
      hiddenPlaceholder: '••••••',
    },
    assets: {
      title: 'Inventaire des biens & charges',
      subtitle: 'Actifs, souvenirs sans valeur chiffrée et dettes isolées au passif.',
      add: 'Ajouter un bien',
      searchPlaceholder: 'Rechercher un bien, un lieu, une note…',
      filterAll: 'Tous',
      filterAsset: 'Actifs',
      filterLiability: 'Passif / dettes',
      allCategories: 'Toutes les catégories',
      empty: 'Aucun élément ne correspond à ces filtres.',
      unpriced: 'Non chiffré',
      sentimentalBadge: 'Souvenir',
      distribute: 'Attribuer',
      edit: 'Modifier',
      delete: 'Supprimer',
      confirmDeleteTitle: 'Supprimer cet élément ?',
      confirmDeleteBody:
        'Cette action retire « {title} » de l’inventaire et est tracée dans le journal d’audit.',
      deleteBlockedNote:
        'Suppression bloquée (règle RM-09) : ce bien possède déjà une distribution confirmée par un héritier.',
      columns: {
        item: 'Bien / charge',
        category: 'Catégorie',
        side: 'Nature',
        value: 'Estimation',
        location: 'Lieu / détenteur',
        actions: 'Actions',
      },
      categories: {
        real_estate: 'Immobilier',
        financial: 'Financier / épargne',
        vehicle: 'Véhicule',
        valuables: 'Objets de valeur',
        furniture: 'Mobilier',
        keepsakes: 'Souvenirs familiaux',
        digital_asset: 'Archive numérique',
        debt_liability: 'Dette / passif',
        other: 'Autre',
      },
      sides: {
        asset: 'Actif',
        liability: 'Passif',
      },
      modal: {
        createTitle: 'Ajouter un bien ou une charge',
        editTitle: 'Modifier l’élément',
        title: 'Intitulé',
        titlePlaceholder: 'Ex. Appartement, livret bancaire, albums photo…',
        category: 'Catégorie',
        side: 'Nature comptable',
        estimatedValue: 'Valeur estimée (optionnelle)',
        estimatedValuePlaceholder: 'Laisser vide pour un souvenir',
        isSentimental: 'Marquer comme souvenir / valeur sentimentale',
        location: 'Lieu / établissement',
        locationPlaceholder: 'Ex. Salon familial, banque, coffre…',
        condition: 'État / précision',
        conditionPlaceholder: 'Ex. Bon état, solde attesté…',
        description: 'Description détaillée',
        descriptionPlaceholder: 'Notes utiles pour la famille ou le professionnel…',
        save: 'Enregistrer',
        cancel: 'Annuler',
        rm09Warning:
          'Attention (RM-09) : ce bien fait déjà l’objet d’une distribution confirmée. Toute modification sera journalisée.',
        requiredError: 'Veuillez saisir un intitulé pour ce bien.',
      },
    },
    distributions: {
      title: 'Distributions & Confirmations',
      subtitle:
        'Attribuez chaque lot en nature, en pourcentage ou en montant. Les confirmations restent strictement personnelles.',
      add: 'Nouvelle distribution',
      filterAll: 'Toutes',
      empty: 'Aucune distribution enregistrée pour ce filtre.',
      allocationAlertTitle: 'Alerte quotes-parts (RM-04)',
      allocationAlertBody:
        'Le bien « {asset} » dépasse 100 % attribué ({total} %). Ajustez les parts avant validation.',
      allocationProgressLabel: 'Répartition cumulée : {total} % (reste {remaining} %)',
      types: {
        in_kind: 'En nature',
        percentage: 'Pourcentage',
        amount: 'Montant',
      },
      statuses: {
        planned: 'Prévue',
        handed_over: 'Remise effectuée',
        cancelled: 'Annulée',
      },
      confirmationStatuses: {
        pending: 'En attente',
        confirmed: 'Confirmé',
        disputed_question: 'Question / contestation',
      },
      recipientLabel: 'Bénéficiaire',
      proofsButton: 'Preuves ({count})',
      heirOnlyNotice:
        'Règle RM-02 (non-substitution) : vous ne pouvez pas confirmer la réception à la place de {name}. Passez en vue Héritier pour simuler sa confirmation.',
      heirSelfOnlyNotice:
        'Règle RM-02 : cette attribution concerne {name}. Seul le bénéficiaire peut confirmer sa propre réception.',
      confirmAction: 'Confirmer la réception',
      disputeAction: 'Question / contester',
      confirmPlaceholder: 'Commentaire optionnel (état de réception, présence des proches…)',
      disputePlaceholder: 'Motif obligatoire : précisez votre question ou votre réserve…',
      disputeRequiredError: 'Un motif écrit est obligatoire pour poser une question ou contester.',
      submitConfirm: 'Enregistrer la confirmation',
      submitDispute: 'Envoyer la question / contestation',
      cancel: 'Annuler',
      confirmedOn: 'Confirmé le',
      organizerReplyLabel: 'Réponse de l’organisateur',
      replyButton: 'Répondre',
      replyPlaceholder: 'Votre réponse claire et factuelle pour le proche…',
      sendReply: 'Publier la réponse',
      replyRequiredError: 'Veuillez saisir une réponse avant d’envoyer.',
      noRecipientHint:
        'Ajoutez d’abord un participant héritier ou organisateur dans l’onglet Participants.',
      createModal: {
        title: 'Créer une distribution',
        asset: 'Bien concerné',
        recipient: 'Bénéficiaire',
        type: 'Mode d’attribution',
        percent: 'Quote-part (%)',
        remainingInfo: 'Part restante disponible sur ce bien : {remaining} %',
        exceedWarning: 'Cette attribution portera le total à {total} % (> 100 %).',
        amount: 'Montant',
        quantityLabel: 'Précision du lot (optionnel)',
        quantityPlaceholder: 'Ex. 1 montre + écrin, 2 boîtes…',
        status: 'Statut de remise',
        note: 'Note de remise',
        notePlaceholder: 'Circonstances, témoins, remarque d’équilibre…',
        submit: 'Créer la distribution',
        cancel: 'Annuler',
      },
    },
    proofs: {
      title: 'Preuves & justificatifs',
      subtitle:
        'Dépôt simulé en local (validation ≤ 10 Mo, miniature compressée < 150 Ko pour préserver le navigateur).',
      add: 'Ajouter une preuve',
      drawerTitle: 'Preuves associées',
      drawerAllTitle: 'Preuves du dossier',
      empty: 'Aucune preuve déposée pour le moment.',
      close: 'Fermer',
      linkedTo: 'Liée à :',
      uploadedBy: 'Déposée par',
      reviewedBy: 'Examinée par',
      types: {
        photo: 'Photo',
        pdf: 'Document PDF',
        receipt: 'Récépissé',
        attestation: 'Attestation',
        note: 'Note écrite',
      },
      statuses: {
        submitted: 'Soumise',
        verified: 'Vérifiée',
        needs_info: 'Complément requis',
        rejected: 'Rejetée',
      },
      uploadForm: {
        title: 'Déposer une nouvelle preuve (simulation locale)',
        docTitle: 'Titre de la pièce',
        docTitlePlaceholder: 'Ex. Récépissé signé de remise',
        proofType: 'Type de preuve',
        distribution: 'Distribution liée (optionnel)',
        noDistribution: 'Preuve générale du dossier',
        fileLabel: 'Fichier local (JPEG, PNG, WebP, PDF ≤ 10 Mo)',
        pickFile: 'Choisir un fichier',
        quickTemplates: 'Ou utiliser un modèle fictif rapide :',
        templateReceipt: 'Récépissé PDF fictif',
        templatePhoto: 'Photo d’objet fictive',
        templateAttestation: 'Attestation d’estimation',
        note: 'Note / commentaire',
        notePlaceholder: 'Contexte, date de signature, observation…',
        submit: 'Enregistrer la preuve',
        fileTooLarge: 'Fichier refusé : la taille dépasse la limite de 10 Mo.',
        fileTypeUnsupported: 'Type non pris en charge. Utilisez JPEG, PNG, WebP, PDF ou TXT.',
        requiredError: 'Veuillez saisir un titre pour la preuve.',
        fileReady: 'Fichier prêt :',
        previewCompressed: 'Miniature compressée pour localStorage',
      },
      review: {
        verify: 'Vérifier',
        needsInfo: 'Demander complément',
        reject: 'Rejeter',
        commentPlaceholder: 'Motif obligatoire pour un complément ou un rejet…',
        commentRequired: 'Veuillez préciser un motif avant de valider cette décision.',
        confirmReview: 'Valider la revue',
        cancel: 'Annuler',
      },
    },
    participants: {
      title: 'Participants du dossier',
      subtitle:
        'Professionnels, organisateurs familiaux et héritiers réunis autour d’une information partagée.',
      invite: 'Inviter un participant (simulation)',
      inviteTitle: 'Ajouter un participant fictif',
      fullName: 'Nom complet',
      email: 'Adresse e-mail (fictive)',
      role: 'Rôle',
      relationship: 'Lien / qualité',
      relationshipPlaceholder: 'Ex. Fille, notaire, témoin…',
      submitInvite: 'Ajouter au dossier',
      cancel: 'Annuler',
      joinedOn: 'Ajouté le',
      requiredError: 'Veuillez renseigner le nom et l’e-mail du participant.',
      observerHint: 'Phase 2 : le rôle Observateur permet un accès strictement en lecture seule.',
    },
    audit: {
      title: 'Journal d’audit horodaté',
      subtitle:
        'Trace chronologique de chaque action dans ce dossier. Exportable pour archivage ou impression.',
      filterAll: 'Toutes les actions',
      searchPlaceholder: 'Filtrer par acteur, action ou libellé…',
      exportJson: 'Exporter JSON',
      exportCsv: 'Exporter CSV',
      print: 'Imprimer',
      empty: 'Aucune entrée ne correspond à votre recherche.',
      entriesCount: '{count} événement(s)',
      actionGroups: {
        all: 'Toutes',
        asset: 'Inventaire',
        distribution: 'Distributions',
        proof: 'Preuves',
        confirmation: 'Confirmations',
        system: 'Dossier & rôles',
      },
    },
    resetDialog: {
      title: 'Réinitialiser la démonstration ?',
      description:
        'Cette action efface vos modifications locales (nouveaux dossiers, biens, preuves, confirmations) et restaure les scénarios d’origine Famille Martin et Moreau.',
      confirm: 'Oui, réinitialiser',
      cancel: 'Annuler',
    },
    toasts: {
      roleSwitched: 'Vue active : {role}',
      caseCreated: 'Nouveau dossier créé : {title}',
      memberInvited: 'Participant ajouté : {name}',
      assetCreated: 'Bien ajouté à l’inventaire.',
      assetUpdated: 'Bien mis à jour.',
      assetDeleted: 'Bien retiré de l’inventaire.',
      distributionCreated: 'Distribution créée.',
      proofAdded: 'Preuve enregistrée localement.',
      proofReviewed: 'Statut de la preuve mis à jour.',
      confirmationSaved: 'Confirmation de réception enregistrée.',
      disputeSaved: 'Question / contestation enregistrée.',
      replySaved: 'Réponse publiée.',
      demoReset: 'Démo réinitialisée avec les données d’origine.',
      exported: 'Export téléchargé.',
    },
  },
};

export type OhunDictionary = typeof fr;
