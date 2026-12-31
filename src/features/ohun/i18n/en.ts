import type { OhunDictionary } from './fr';

export const en: OhunDictionary = {
  brand: {
    name: 'Ohun',
    tagline: 'Estate transparency',
    promise: 'Record everything, verify everything, confirm everything — with peace of mind.',
    byGloriam: 'A Gloriam Consulting product',
  },
  nav: {
    overview: 'Overview',
    demo: 'Interactive demo',
    backToGloriam: 'Gloriam Consulting',
    openDemo: 'Open demo',
    contact: 'Contact us',
  },
  footer: {
    legalTitle: 'Important legal notice',
    legalText:
      'Ohun is a documentation and collaborative tracking tool. It does not constitute legal advice or an authentic deed, and does not replace a notary or lawyer where required by law.',
    demoNote:
      'Phase 1: local browser-only demonstration. No data leaves or is stored outside your browser.',
    copyright: '© {year} Ohun · Gloriam Consulting. All rights reserved.',
    linksTitle: 'Navigation',
  },
  landing: {
    hero: {
      eyebrow: 'Phase 1 · Free interactive demo (FR / EN)',
      title: 'Record everything, verify everything, confirm everything — with peace of mind.',
      subtitle:
        'Ohun gives professionals and families a dignified, clear, and traceable workspace to inventory every item in an estate, document each handover with proofs, and collect timestamped confirmations from loved ones.',
      primaryCta: 'Launch the interactive demo',
      secondaryCta: 'Contact us for early access',
      reassurance:
        'No sign-up required · Fictional local data · Does not replace a notary',
      previewHeader: 'Dossier OHUN-DEMO-001 · Martin Family',
      previewMode: 'Family-managed',
      previewItems: [
        {
          title: 'Gold pocket watch (1958)',
          meta: 'Lucas Martin · Receipt verified',
          status: 'confirmed' as const,
        },
        {
          title: 'Family photo albums & letters',
          meta: 'Amélie Martin · Photo uploaded',
          status: 'pending' as const,
        },
        {
          title: 'Peugeot 3008 Hybrid (2022)',
          meta: 'Valuation question · Organizer replied',
          status: 'disputed_question' as const,
        },
      ],
      previewFooter: '8 catalogued items (incl. 1 liability & 2 unpriced keepsakes)',
    },
    audiences: {
      eyebrow: 'Two management modes, one standard of clarity',
      title: 'Built equally for professional firms and independent families',
      subtitle:
        'Whether led by a practitioner or coordinated directly by a trusted family member, everyone shares a calm and accountable view.',
      pro: {
        badge: 'Professional',
        title: 'Notaries, lawyers & estate managers',
        description:
          'Manage multiple client estates, separate assets from liabilities, verify supporting evidence, and keep an exportable chronological trail.',
        bullets: [
          'Clear multi-dossier portfolio oversight',
          'Verify, request clarification, or reject proofs with a required reason',
          'Export JSON / CSV and printable reports for your archives',
        ],
      },
      family: {
        badge: 'Independent family',
        title: 'Family organizer & relatives',
        description:
          'Open and run your own family dossier alone without requiring a professional, catalogue keepsakes and belongings, and keep everyone informed calmly.',
        bullets: [
          'Instant self-service creation of a family dossier',
          'Optional monetary values that can be hidden in one click',
          'Personal receipt confirmation or reasoned question by each heir',
        ],
      },
    },
    workflow: {
      eyebrow: '4-step traceability flow',
      title: 'A transparent chain from first inventory to timestamped audit log',
      steps: [
        {
          number: '01',
          title: 'Inventory',
          description:
            'Catalogue real estate, bank balances, vehicles, furniture, digital archives, unpriced keepsakes, and debts in clearly separated sections.',
        },
        {
          number: '02',
          title: 'Distribute',
          description:
            'Assign each item in kind, by percentage, or by amount. Ohun immediately warns when percentage shares exceed 100%.',
        },
        {
          number: '03',
          title: 'Substantiate',
          description:
            'Attach photos, PDFs, receipts, or attestations. Each proof is reviewed (verified, more info requested, or rejected with reason).',
        },
        {
          number: '04',
          title: 'Confirm & trace',
          description:
            'Each heir confirms receipt or submits a reasoned question. Nobody can confirm on another’s behalf. Every action is timestamped.',
        },
      ],
    },
    pillars: {
      eyebrow: 'Designed with restraint',
      title: 'What sets Ohun apart from a spreadsheet',
      items: [
        {
          title: 'No proxy confirmations',
          description:
            'A professional or organizer can never confirm receipt of an allocation on behalf of another heir.',
        },
        {
          title: 'Optional & hideable values',
          description:
            'Some items matter for memory, not price. Hide monetary figures in one click to focus on shared clarity.',
        },
        {
          title: 'Mandatory reasons on exceptions',
          description:
            'Rejected proofs or heir questions always require a written explanation and open a traced organizer reply.',
        },
        {
          title: 'Asset / liability separation',
          description:
            'Debts and obligations stay isolated so the indicative net estate value always remains clear.',
        },
        {
          title: 'Full audit log',
          description:
            'Every creation, edit, proof review, and confirmation is recorded chronologically and ready to export.',
        },
        {
          title: 'Phase 2 cloud-ready',
          description:
            'Clean repository layer isolates storage so moving to Supabase (Auth, RLS, private Storage) requires no UI rewrite.',
        },
      ],
    },
    trust: {
      eyebrow: 'Trust & clear boundaries',
      title: 'Transparent support that respects every legal role',
      legalHeading: 'What Ohun does not replace',
      legalBody:
        'Ohun does not draft authentic deeds, calculate estate taxes, or replace a notary or lawyer. It supports preparation, documentary proof, and serene communication between all parties.',
      demoHeading: 'Phase 1 privacy (demo mode)',
      demoBody:
        'Every action in the demo is stored strictly inside your browser’s localStorage. Do not enter real personal, identity, or financial data.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Answers before you explore',
      items: [
        {
          q: 'Can a family use Ohun without a notary?',
          a: 'Yes. The “Family Organizer” view lets you create and manage a family dossier independently to catalogue belongings, share keepsakes, and trace handovers.',
        },
        {
          q: 'Are my demo edits sent to any server?',
          a: 'No. Phase 1 runs entirely inside your browser using localStorage. You can test all 3 roles, add fictional assets or proofs, and reset everything in one click.',
        },
        {
          q: 'Can we record items without a monetary value?',
          a: 'Absolutely. Estimated values are optional: photo albums, letters, and family heirlooms can be tracked unpriced, and you can hide all monetary values at any time.',
        },
        {
          q: 'What is planned for Phase 2?',
          a: 'Secure authentication, email invitations, PostgreSQL protected by strict Row Level Security (RLS), private encrypted document storage, and an immutable server audit log.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Experience it firsthand',
      title: 'Explore all 3 perspectives in the interactive demo',
      subtitle:
        'Switch instantaneously between Professional (multi-dossier), Family Organizer, and Heir / Relative on the fictional Martin Family scenario.',
      primary: 'Open the demo workspace',
      secondary: 'Talk to Gloriam Consulting',
    },
  },
  workspace: {
    demoBannerTitle: 'Local demonstration mode',
    demoBannerText:
      'All data is fictional and stored strictly in your browser (localStorage). Do not enter any real personal information.',
    resetDemo: 'Reset demo',
    loading: 'Loading dossier…',
    storageError:
      'Unable to save to local storage (quota exceeded or disabled). Try resetting the demo or using a smaller image.',
    tabs: {
      assets: 'Inventory',
      distributions: 'Distributions & Confirmations',
      proofs: 'Proofs',
      participants: 'Participants',
      audit: 'Audit log',
    },
    roles: {
      label: 'Active view (role simulation)',
      pro_owner: {
        label: 'Professional',
        short: 'Pro',
        description:
          'Multi-dossier access (Martin + Moreau). Manages inventory, allocations, and reviews proofs. Cannot confirm on an heir’s behalf.',
      },
      family_owner: {
        label: 'Family Organizer',
        short: 'Organizer',
        description:
          'Creates and runs a family dossier independently (no pro required). Manages assets, allocations, proofs, and replies to questions.',
      },
      heir_participant: {
        label: 'Heir / Relative',
        short: 'Heir',
        description:
          'Views the dossier and assigned items, uploads receipt proofs, confirms receipt, or raises a reasoned question.',
      },
      observer: {
        label: 'Observer',
        short: 'Observer',
        description: 'Read-only witness access (planned for Phase 2).',
      },
    },
    caseSwitcher: {
      label: 'Active dossier',
      newFamilyCase: 'New family dossier',
      newCaseTitle: 'Create a new dossier',
      newCaseSubtitle:
        'Coordinate a family estate independently or open a professional client dossier.',
      multiCaseHint: '{count} dossiers accessible in this view',
      singleCaseHint: 'Active family view',
      modePro: 'Pro mode',
      modeFamily: 'Family mode',
      deceasedPrefix: 'Deceased:',
      passingPrefix: 'Passed away',
      fields: {
        title: 'Dossier title',
        titlePlaceholder: 'e.g., Bernard Family Estate',
        deceased: 'Deceased full name',
        deceasedPlaceholder: 'e.g., Madeleine Bernard',
        passingDate: 'Date of passing',
        mode: 'Management mode',
        currency: 'Currency',
        location: 'Location / City',
        locationPlaceholder: 'e.g., Nantes, France',
        organizerName: 'Your name (organizer)',
        organizerRelationship: 'Relationship / capacity',
        notes: 'Organization notes',
        notesPlaceholder: 'Context, key contacts, or family reminders…',
      },
      create: 'Create dossier',
      cancel: 'Cancel',
      requiredError: 'Please fill in the dossier title, deceased name, and organizer name.',
    },
    summary: {
      assetsLabel: 'Gross indicative assets',
      liabilitiesLabel: 'Liabilities / debts',
      netLabel: 'Net indicative estate',
      itemsCount: 'Items',
      sentimentalCount: '{count} keepsake(s)',
      proofsCount: 'Proofs',
      verifiedCount: '{count} verified',
      confirmationsLabel: 'Confirmations',
      confirmedShort: 'confirmed',
      pendingShort: 'pending',
      disputedShort: 'question(s)',
      hideValues: 'Hide values',
      showValues: 'Show values',
      hiddenPlaceholder: '••••••',
    },
    assets: {
      title: 'Asset & liability inventory',
      subtitle: 'Assets, unpriced keepsakes, and debts isolated as liabilities.',
      add: 'Add item',
      searchPlaceholder: 'Search item, location, note…',
      filterAll: 'All',
      filterAsset: 'Assets',
      filterLiability: 'Liabilities / debts',
      allCategories: 'All categories',
      empty: 'No items match these filters.',
      unpriced: 'Unpriced',
      sentimentalBadge: 'Keepsake',
      distribute: 'Assign',
      edit: 'Edit',
      delete: 'Delete',
      confirmDeleteTitle: 'Remove this item?',
      confirmDeleteBody:
        'This removes “{title}” from the inventory and records the event in the audit log.',
      deleteBlockedNote:
        'Deletion blocked (rule RM-09): this item already has a distribution confirmed by an heir.',
      columns: {
        item: 'Item / obligation',
        category: 'Category',
        side: 'Side',
        value: 'Estimate',
        location: 'Location / holder',
        actions: 'Actions',
      },
      categories: {
        real_estate: 'Real estate',
        financial: 'Financial / savings',
        vehicle: 'Vehicle',
        valuables: 'Valuables',
        furniture: 'Furniture',
        keepsakes: 'Family keepsakes',
        digital_asset: 'Digital archive',
        debt_liability: 'Debt / liability',
        other: 'Other',
      },
      sides: {
        asset: 'Asset',
        liability: 'Liability',
      },
      modal: {
        createTitle: 'Add an asset or liability',
        editTitle: 'Edit item',
        title: 'Title',
        titlePlaceholder: 'e.g., Apartment, savings account, photo albums…',
        category: 'Category',
        side: 'Accounting side',
        estimatedValue: 'Estimated value (optional)',
        estimatedValuePlaceholder: 'Leave blank for keepsakes',
        isSentimental: 'Mark as keepsake / sentimental value',
        location: 'Location / institution',
        locationPlaceholder: 'e.g., Living room, bank, safe deposit…',
        condition: 'Condition / note',
        conditionPlaceholder: 'e.g., Good condition, frozen balance…',
        description: 'Detailed description',
        descriptionPlaceholder: 'Useful context for the family or professional…',
        save: 'Save',
        cancel: 'Cancel',
        rm09Warning:
          'Warning (RM-09): this item already has a confirmed distribution. Any change will be logged.',
        requiredError: 'Please enter a title for this item.',
      },
    },
    distributions: {
      title: 'Distributions & Confirmations',
      subtitle:
        'Allocate items in kind, by percentage, or by amount. Confirmations remain strictly personal.',
      add: 'New distribution',
      filterAll: 'All',
      empty: 'No distributions match this filter.',
      allocationAlertTitle: 'Share allocation warning (RM-04)',
      allocationAlertBody:
        '“{asset}” exceeds 100% allocated ({total}%). Adjust shares before finalizing.',
      allocationProgressLabel: 'Total allocated: {total}% ({remaining}% remaining)',
      types: {
        in_kind: 'In kind',
        percentage: 'Percentage',
        amount: 'Amount',
      },
      statuses: {
        planned: 'Planned',
        handed_over: 'Handed over',
        cancelled: 'Cancelled',
      },
      confirmationStatuses: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        disputed_question: 'Question / disputed',
      },
      recipientLabel: 'Recipient',
      proofsButton: 'Proofs ({count})',
      heirOnlyNotice:
        'Rule RM-02 (no proxy): you cannot confirm receipt on behalf of {name}. Switch to Heir view to simulate their confirmation.',
      heirSelfOnlyNotice:
        'Rule RM-02: this allocation belongs to {name}. Only the recipient can confirm their own receipt.',
      confirmAction: 'Confirm receipt',
      disputeAction: 'Question / dispute',
      confirmPlaceholder: 'Optional comment (condition on handover, witnesses…)',
      disputePlaceholder: 'Required reason: explain your question or objection…',
      disputeRequiredError: 'A written reason is required to raise a question or dispute.',
      submitConfirm: 'Save confirmation',
      submitDispute: 'Submit question / dispute',
      cancel: 'Cancel',
      confirmedOn: 'Confirmed on',
      organizerReplyLabel: 'Organizer reply',
      replyButton: 'Reply',
      replyPlaceholder: 'Write a clear, factual reply for the heir…',
      sendReply: 'Post reply',
      replyRequiredError: 'Please enter a reply before submitting.',
      noRecipientHint: 'Add an heir or organizer in the Participants tab first.',
      createModal: {
        title: 'Create a distribution',
        asset: 'Asset',
        recipient: 'Recipient',
        type: 'Allocation type',
        percent: 'Share (%)',
        remainingInfo: 'Remaining available share on this asset: {remaining}%',
        exceedWarning: 'This allocation will bring total shares to {total}% (> 100%).',
        amount: 'Amount',
        quantityLabel: 'Lot detail (optional)',
        quantityPlaceholder: 'e.g., 1 watch + box, 2 archive boxes…',
        status: 'Handover status',
        note: 'Handover note',
        notePlaceholder: 'Context, witnesses, balancing note…',
        submit: 'Create distribution',
        cancel: 'Cancel',
      },
    },
    proofs: {
      title: 'Proofs & supporting documents',
      subtitle:
        'Simulated local upload (validated ≤ 10 MB, compressed thumbnail < 150 KB to protect browser storage).',
      add: 'Add proof',
      drawerTitle: 'Linked proofs',
      drawerAllTitle: 'Dossier proofs',
      empty: 'No proofs uploaded yet.',
      close: 'Close',
      linkedTo: 'Linked to:',
      uploadedBy: 'Uploaded by',
      reviewedBy: 'Reviewed by',
      types: {
        photo: 'Photo',
        pdf: 'PDF document',
        receipt: 'Receipt',
        attestation: 'Attestation',
        note: 'Written note',
      },
      statuses: {
        submitted: 'Submitted',
        verified: 'Verified',
        needs_info: 'Info requested',
        rejected: 'Rejected',
      },
      uploadForm: {
        title: 'Upload a new proof (local simulation)',
        docTitle: 'Document title',
        docTitlePlaceholder: 'e.g., Signed handover receipt',
        proofType: 'Proof type',
        distribution: 'Linked distribution (optional)',
        noDistribution: 'General dossier document',
        fileLabel: 'Local file (JPEG, PNG, WebP, PDF ≤ 10 MB)',
        pickFile: 'Choose file',
        quickTemplates: 'Or pick a quick fictional template:',
        templateReceipt: 'Sample receipt PDF',
        templatePhoto: 'Sample item photo',
        templateAttestation: 'Sample appraisal note',
        note: 'Note / comment',
        notePlaceholder: 'Context, signature date, observation…',
        submit: 'Save proof',
        fileTooLarge: 'File rejected: size exceeds the 10 MB limit.',
        fileTypeUnsupported: 'Unsupported file type. Use JPEG, PNG, WebP, PDF, or TXT.',
        requiredError: 'Please enter a proof title.',
        fileReady: 'File ready:',
        previewCompressed: 'Thumbnail compressed for localStorage',
      },
      review: {
        verify: 'Verify',
        needsInfo: 'Request info',
        reject: 'Reject',
        commentPlaceholder: 'Required reason when requesting info or rejecting…',
        commentRequired: 'Please provide a written reason before saving this review.',
        confirmReview: 'Save review',
        cancel: 'Cancel',
      },
    },
    participants: {
      title: 'Dossier participants',
      subtitle: 'Professionals, family organizers, and heirs aligned on shared information.',
      invite: 'Invite participant (simulation)',
      inviteTitle: 'Add a fictional participant',
      fullName: 'Full name',
      email: 'Email address (fictional)',
      role: 'Role',
      relationship: 'Relationship / capacity',
      relationshipPlaceholder: 'e.g., Daughter, notary, witness…',
      submitInvite: 'Add to dossier',
      cancel: 'Cancel',
      joinedOn: 'Added on',
      requiredError: 'Please fill in the participant name and email.',
      observerHint: 'Phase 2: the Observer role provides strictly read-only witness access.',
    },
    audit: {
      title: 'Timestamped audit log',
      subtitle:
        'Chronological trail of every action in this dossier. Exportable for archive or printing.',
      filterAll: 'All actions',
      searchPlaceholder: 'Filter by actor, action, or summary…',
      exportJson: 'Export JSON',
      exportCsv: 'Export CSV',
      print: 'Print',
      empty: 'No entries match your search.',
      entriesCount: '{count} event(s)',
      actionGroups: {
        all: 'All',
        asset: 'Inventory',
        distribution: 'Distributions',
        proof: 'Proofs',
        confirmation: 'Confirmations',
        system: 'Dossier & roles',
      },
    },
    resetDialog: {
      title: 'Reset the demo?',
      description:
        'This clears your local edits (new dossiers, assets, proofs, confirmations) and restores the default Martin Family and Moreau scenarios.',
      confirm: 'Yes, reset',
      cancel: 'Cancel',
    },
    toasts: {
      roleSwitched: 'Active view: {role}',
      caseCreated: 'New dossier created: {title}',
      memberInvited: 'Participant added: {name}',
      assetCreated: 'Item added to inventory.',
      assetUpdated: 'Item updated.',
      assetDeleted: 'Item removed from inventory.',
      distributionCreated: 'Distribution created.',
      proofAdded: 'Proof saved locally.',
      proofReviewed: 'Proof status updated.',
      confirmationSaved: 'Receipt confirmation recorded.',
      disputeSaved: 'Question / dispute recorded.',
      replySaved: 'Reply posted.',
      demoReset: 'Demo restored to default data.',
      exported: 'Export downloaded.',
    },
  },
};
