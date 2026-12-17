window.VEILLE_DATA = {
  "updatedAt": "2026-12-17",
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
          "date": "16 décembre 2026",
          "title": "NemesIIS Autohunt : ce ver informatique pirate tout seul les serveurs IIS non patchés",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/nemesiis-autohunt-ver-serveurs-iis/",
          "summary": "NemesIIS Autohunt, un ver repéré par ESET, exploite la faille CVE-2026-142748 pour pirater les serveurs IIS. La France fait partie de ses cibles prioritaires.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "16 décembre 2026",
          "title": "ONLYOFFICE Workspace : la faille CVE-2026-142119 est exploitée pour pirater les serveurs Linux",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/cve-2026-142119-onlyoffice-workspace-faille-exploitee/",
          "summary": "La faille CVE-2026-142119 d’ONLYOFFICE Workspace permet d’exécuter des commandes sans authentification sous Linux. Elle est exploitée : voici comment réagir.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "17 décembre 2026",
          "title": "Oracle24Shell : cette faille vieille de 24 ans permet de prendre le contrôle d’un serveur Oracle Database",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/oracle24shell-cve-2026-127507-oracle-database/",
          "summary": "Oracle24Shell (CVE-2026-127507) permet d’exécuter des commandes sur un serveur Oracle Database sans identifiant. Elle a 24 ans : voici comment s’en protéger.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "23 novembre 2026",
          "title": "L’ANSSI accompagne les organisations dans leur sécurisation",
          "source": "ANSSI",
          "url": "https://cyber.gouv.fr/actualites/lanssi-accompagne-les-organisations-dans-leur-securisation/",
          "summary": "Toutes les organisations doivent faire face à de potentielles cyberattaques. Relevez votre niveau de sécurité avec le parcours de cybersécurité.",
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
          "date": "16 décembre 2026",
          "title": "Sysmon : Microsoft réécrit son outil de journalisation en Rust avec l’aide de l’IA",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/sysmon-15-3-rust-sysinternals/",
          "summary": "Sysmon 15.3 repose sur une nouvelle implémentation en Rust, réalisée en grande partie avec l’IA agentique. D’autres outils Sysinternals suivront.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "17 décembre 2026",
          "title": "Une IA devine le code PIN d’un smartphone sans voir l’écran, mais un détail cloche",
          "source": "01net",
          "url": "https://www.01net.com/actualites/gpt-6-3-astra-devine-code-pin-smartphone-sans-voir-ecran.html",
          "summary": "Quatre fois sur cinq, GPT-6.3 Astra aurait réussi à deviner le code PIN à quatre chiffres d'un smartphone simplement en regardant une vidéo où l'écran reste caché. Cette démonstration a été faite par la start-up Intelligence, qui vient d...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "17 décembre 2026",
          "title": "Muse : l’IA de Meta sait désormais créer des images et des vidéos",
          "source": "01net",
          "url": "https://www.01net.com/actualites/muse-ia-meta-video-image-generation.html",
          "summary": "À quelques jours des fêtes de fin d’année, Meta muscle son agent grand public Muse avec la génération d’images et de vidéos. Derrière cette mise à jour signée Superintelligence Labs se cache un objectif clair : donner aux utilisateurs de...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "16 décembre 2026",
          "title": "L’Assurance Maladie va lancer une IA médicale gratuite pour répondre à toutes vos questions de santé",
          "source": "01net",
          "url": "https://www.01net.com/actualites/lassurance-maladie-va-lancer-une-ia-medicale-gratuite-pour-repondre-a-toutes-vos-questions-de-sante.html",
          "summary": "L’État français et l’Assurance Maladie préparent un assistant IA gratuit et souverain dédié à la santé, dont le déploiement débutera au printemps 2027. Il permettra de répondre à des questions d’ordre médical, sans toutefois poser de dia...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
