window.VEILLE_DATA = {
  "updatedAt": "2026-12-09",
  "methodologie": {
    "title": "Méthodologie de veille",
    "summary": "Ma veille technologique repose sur plusieurs sources complémentaires : IT-Connect, ANSSI et le CERT-FR pour la cybersécurité, 01net et Le Monde Informatique pour l'IA. Chaque jour, un script récupère automatiquement les nouvelles publications, calcule un score de pertinence par mots-clés, et sélectionne les 4 meilleures entrées par thème.",
    "frequency": "Mise à jour automatique quotidienne",
    "tooling": [
      "IT-Connect, ANSSI, CERT-FR (cybersécurité)",
      "01net, Le Monde Informatique (IA)",
      "Collecte automatique quotidienne",
      "Score de pertinence par mots-clés",
      "Sélection des 4 meilleures entrées par thème"
    ],
    "steps": [
      {
        "title": "1. Collecte multi-sources",
        "description": "Un script interroge chaque jour plusieurs sources fiables : presse technique, sources institutionnelles et revues spécialisées IA."
      },
      {
        "title": "2. Score de pertinence",
        "description": "Chaque publication reçoit un score basé sur ses mots-clés, sa source et son thème. Les scores négatifs permettent d'exclure les hors-sujets."
      },
      {
        "title": "3. Sélection des meilleures entrées",
        "description": "Le système conserve les 4 publications avec le score le plus élevé par thème, adaptées au parcours SISR."
      },
      {
        "title": "4. Publication automatique",
        "description": "Les entrées retenues sont publiées automatiquement sur le portfolio avec leur date, leur source et un résumé."
      }
    ],
    "criteria": [
      "Sources identifiées et crédibles",
      "Mise à jour quotidienne automatisée",
      "Score de pertinence adapté à l'option SISR",
      "Synthèses réutilisables devant le jury"
    ]
  },
  "topics": {
    "cybersecurite": {
      "title": "Cybersécurité",
      "subtitle": "Menaces, vulnérabilités et recommandations suivies à partir de sources techniques et institutionnelles.",
      "objective": "Cette veille me permet de suivre les vulnérabilités critiques, les recommandations de sécurité et les tendances de la menace afin d'alimenter ma culture sécurité sur les systèmes et les réseaux dans un cadre cohérent avec l'option SISR.",
      "interest": "L'intérêt de ce sujet est de relier des publications techniques à des situations concrètes : gestion des vulnérabilités, correctifs, sécurité des postes, sécurisation des services et compréhension de la menace actuelle.",
      "sources": [
        {
          "name": "IT-Connect",
          "type": "Presse technique",
          "url": "https://www.it-connect.fr/actualites/"
        },
        {
          "name": "ANSSI",
          "type": "Source institutionnelle",
          "url": "https://cyber.gouv.fr/actualites/rss/"
        },
        {
          "name": "CERT-FR",
          "type": "Bulletins et alertes",
          "url": "https://www.cert.ssi.gouv.fr/actualite/feed/"
        }
      ],
      "entries": [
        {
          "date": "7 décembre 2026",
          "title": "Exchange Server : cette faille zero-day dans Outlook Web Access permet de lire vos e-mails",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/cve-2026-145693-exchange-zero-day-owa/",
          "summary": "La faille CVE-2026-145693 dans OWA d’Exchange Server SE est déjà exploitée et toujours sans correctif. Voici comment activer la mesure d’atténuation officielle.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "21 juillet 2026",
          "title": "Exigences du CRA : processus de notification pour les organismes notifiés",
          "source": "ANSSI",
          "url": "https://cyber.gouv.fr/actualites/exigences-du-cra-processus-de-notification-pour-les-organismes-notifies/",
          "summary": "Dans un contexte marqué par l’exploitation croissante de vulnérabilités affectant des produits numériques ayant un niveau de cybersécurité insuffisant, le […]",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "8 décembre 2026",
          "title": "Patch Tuesday – Décembre 2026 : 1 327 failles corrigées, mais pas la zero-day d’Exchange",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/patch-tuesday-decembre-2026-recapitulatif/",
          "summary": "Microsoft a corrigé 1 327 failles avec le Patch Tuesday de décembre 2026, dont 105 critiques. La zero-day d’Exchange reste sans correctif : voici le récap.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "7 décembre 2026",
          "title": "TeamViewer bloque les nouvelles connexions vers ses clients vulnérables, à cause d’une faille critique",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/teamviewer-faille-cve-2026-125690/",
          "summary": "TeamViewer a corrigé une vulnérabilité critique (CVE-2026-125690) et filtré les connexions vers les clients vulnérables par précaution.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        }
      ]
    },
    "intelligence-artificielle": {
      "title": "Intelligence artificielle",
      "subtitle": "Usages, risques et enjeux de l'IA suivis depuis des sources spécialisées françaises et internationales.",
      "objective": "Cette veille me permet de suivre les évolutions de l'intelligence artificielle dans un cadre professionnel : nouveaux usages, risques de sécurité, agents autonomes, conformité et impacts sur les outils informatiques.",
      "interest": "L'intérêt de ce sujet est de garder une vision réaliste de l'IA : à la fois ses apports pour les métiers de l'IT et les nouveaux risques qu'elle introduit en matière de sécurité, d'automatisation et de gouvernance.",
      "sources": [
        {
          "name": "IT-Connect",
          "type": "Presse technique",
          "url": "https://www.it-connect.fr/actualites/"
        },
        {
          "name": "01net",
          "type": "Presse tech française",
          "url": "https://www.01net.com/feed/"
        },
        {
          "name": "Le Monde Informatique",
          "type": "Presse IT professionnelle",
          "url": "https://www.lemondeinformatique.fr/flux-rss/thematique/intelligence-artificielle/1.xml"
        }
      ],
      "entries": [
        {
          "date": "9 décembre 2026",
          "title": "Un Français sur cinq : les arnaques font des ravages en France et l’IA risque d’aggraver le problème",
          "source": "01net",
          "url": "https://www.01net.com/actualites/un-francais-sur-cinq-les-arnaques-font-des-ravages-en-france-et-lia-risque-daggraver-le-probleme.html",
          "summary": "Les escroqueries financières gagnent du terrain en France, au point de concerner désormais plus d'un Français sur cinq. Face à des fraudeurs qui perfectionnent leurs méthodes, notamment grâce à l'intelligence artificielle, l'Autorité des...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "9 décembre 2026",
          "title": "Anthropic interdit désormais à Claude de casser le chiffrement d’Internet",
          "source": "01net",
          "url": "https://www.01net.com/actualites/anthropic-interdit-desormais-a-claude-de-casser-le-chiffrement-dinternet.html",
          "summary": "Trois jours après avoir reconnu, avec OpenAI, des faiblesses dans la cryptographie qui protège Internet, Anthropic verrouille Claude. La nouvelle interdiction ne prévoit aucune exception, pas même pour les spécialistes que l'entreprise a...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "9 décembre 2026",
          "title": "Google dévoile Nano Banana 3, l’IA qui veut rendre Photoshop obsolète",
          "source": "01net",
          "url": "https://www.01net.com/actualites/google-devoile-nano-banana-3-lia-qui-veut-rendre-photoshop-obsolete.html",
          "summary": "Google a dévoilé Nano Banana 3, son nouveau modèle d’IA qui permet de retoucher des images avec davantage de précision, d’isoler des éléments et de travailler sur des calques distincts. Déployé mondialement dès aujourd’hui, il vient nota...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "9 décembre 2026",
          "title": "Google lance Nano Banana 3 pour éditer vos images IA : calques, SVG, fonds transparents…",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/nano-banana-3-google-modele-image/",
          "summary": "Nano Banana 3 est disponible dans Gemini : le modèle d’images de Google peut retoucher un seul objet, séparer une image en calques et exporter en SVG.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
