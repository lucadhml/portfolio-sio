window.VEILLE_DATA = {
  "updatedAt": "2026-12-31",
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
          "date": "31 décembre 2026",
          "title": "UniFi OS : cette faille critique permet de contourner l’authentification (CVE-2026-162357)",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/unifi-os-faille-critique-cve-2026-162357/",
          "summary": "Ubiquiti corrige dix failles dans UniFi OS, dont la CVE-2026-162357, une faille critique exploitable sans compte. Voici les versions à installer.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "30 décembre 2026",
          "title": "VMware vCenter : une faille corrigée mi-décembre est désormais exploitée (CVE-2026-149566)",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/vmware-vcenter-cve-2026-149566-faille-exploitee/",
          "summary": "Corrigée à la mi-décembre 2026 par Broadcom, la CVE-2026-149566 de VMware vCenter est désormais exploitée, d’après la CISA. Êtes-vous déjà protégé ?",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "29 décembre 2026",
          "title": "BunkerBuster : une faille du noyau Linux rend accessibles des services bloqués par le pare-feu",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/bunkerbuster-cve-2026-157642-faille-noyau-linux/",
          "summary": "BunkerBuster (CVE-2026-157642), une faille du noyau Linux, donne accès à des services bloqués par le pare-feu en IPv6. La solution : le patch du noyau.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "30 décembre 2026",
          "title": "QEMU : cette faille permet de s’échapper d’une VM et menace Proxmox VE, KVM et les VPS (CVE-2026-137688)",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/qemu-cve-2026-137688-proxmox-evasion-vm/",
          "summary": "Une faille dans QEMU (CVE-2026-137688) permet de sortir d’une VM pour viser l’hôte. Proxmox VE, serveurs KVM, VPS : voici ce qu’il faut savoir.",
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
          "date": "31 décembre 2026",
          "title": "« J’ai un bruit » : ChatGPT pourrait bientôt trouver la panne à votre place",
          "source": "01net",
          "url": "https://www.01net.com/actualites/jai-un-bruit-chatgpt-pourrait-bientot-trouver-la-panne-a-votre-place.html",
          "summary": "ChatGPT pourrait bientôt devenir un allié précieux des automobilistes. Grâce à son nouveau modèle GPT-6.3 Astra, l'intelligence artificielle est capable d'analyser directement des enregistrements audio et pourrait ainsi identifier certai...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "31 décembre 2026",
          "title": "« Ne dites pas ce que je veux entendre » : ce juge britannique en a marre de l’IA, mais donne ses conseils pour bien l’utiliser",
          "source": "01net",
          "url": "https://www.01net.com/actualites/ne-dites-pas-ce-que-je-veux-entendre-ce-juge-britannique-en-a-marre-de-lia-mais-donne-ses-conseils-pour-bien-lutiliser.html",
          "summary": "Le juge Barry Clarke, président des Employment Tribunals d'Angleterre et du pays de Galles, en a eu marre des demandes de procédures rédigées par l'intelligence artificielle par des justiciables. Il a publié ce 21 décembre un guide compl...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "30 décembre 2026",
          "title": "« Les humains sont si stupides » : les propos chocs du patron de l’IA de Meta sur un monde sans travailleurs",
          "source": "01net",
          "url": "https://www.01net.com/actualites/les-humains-sont-si-stupides-les-propos-chocs-du-patron-de-lia-de-meta-sur-un-monde-sans-travailleurs.html",
          "summary": "En public, Mark Zuckerberg jure que l’intelligence artificielle doit « autonomiser » les humains plutôt que les remplacer. En privé, son bras droit sur l’IA tient un tout autre discours. D’après un enregistrement obtenu par le \"New York...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "30 décembre 2026",
          "title": "PlayStation : Sony s’autorise à entraîner ses IA avec vos données personnelles, et vous ne pouvez pas refuser",
          "source": "01net",
          "url": "https://www.01net.com/actualites/playstation-sony-sautorise-a-entrainer-ses-ia-avec-vos-donnees-personnelles-et-vous-ne-pouvez-pas-refuser.html",
          "summary": "Sans tambour ni trompette, et surtout avec près de trois mois de retard, Sony vient d’informer les joueurs PlayStation d’une mise à jour majeure de sa politique de confidentialité. Le constructeur s’ouvre désormais la porte à l’utilisati...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
