window.VEILLE_DATA = {
  "updatedAt": "2026-12-16",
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
          "date": "23 novembre 2026",
          "title": "L’ANSSI accompagne les organisations dans leur sécurisation",
          "source": "ANSSI",
          "url": "https://cyber.gouv.fr/actualites/lanssi-accompagne-les-organisations-dans-leur-securisation/",
          "summary": "Toutes les organisations doivent faire face à de potentielles cyberattaques. Relevez votre niveau de sécurité avec le parcours de cybersécurité.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "21 janvier 2026",
          "title": "Vulnérabilité dans telnetd (21 janvier 2026)",
          "source": "CERT-FR",
          "url": "https://www.cert.cyber.gouv.fr/actualite/CERTFR-2026-ACT-003/",
          "summary": "Le 20 janvier 2026, les détails de la vulnérabilité CVE-2026-24061, affectant *telnetd*, ont été publiés. Cette vulnérabilité permet à un attaquant de contourner l'authentification et de se connecter à une machine vulnérable en tant que...",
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
          "date": "16 décembre 2026",
          "title": "ChatGPT Dots peut désormais recevoir des mails, comme un véritable collègue de travail",
          "source": "01net",
          "url": "https://www.01net.com/actualites/chatgpt-dots-peut-desormais-recevoir-des-mails-comme-un-veritable-collegue-de-travail.html",
          "summary": "OpenAI permet désormais à chaque ChatGPT Dot de disposer de sa propre adresse e-mail @dotmail.com, afin notamment de recevoir des instructions, de transférer des messages ou de participer à des conversations.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "16 décembre 2026",
          "title": "Google dévoile une IA capable de transformer un air fredonné en chanson",
          "source": "01net",
          "url": "https://www.01net.com/actualites/google-devoile-une-ia-capable-de-transformer-un-air-fredonne-en-chanson.html",
          "summary": "Google vient de dévoiler Lyria 4, son modèle d’intelligence artificielle le plus avancé dédié à la création musicale. Il est capable de générer un morceau entier à partir d’une mélodie que vous fredonnez.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "16 décembre 2026",
          "title": "Acheter des millions de livres pour les détruire : le plan machiavélique de Meta pour son IA",
          "source": "01net",
          "url": "https://www.01net.com/actualites/meta-a-achete-scanne-et-detruit-des-millions-de-livres-pour-entrainer-son-ia.html",
          "summary": "Des documents judiciaires récemment dévoilés révèlent que Meta a lancé une opération d'envergure consistant à acheter, numériser puis détruire plusieurs millions de livres physiques. Ce virage analogique soudain vise à alimenter son inte...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
