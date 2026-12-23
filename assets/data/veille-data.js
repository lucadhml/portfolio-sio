window.VEILLE_DATA = {
  "updatedAt": "2026-12-23",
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
          "date": "22 décembre 2026",
          "title": "iOS 27.3.1 : Apple corrige une faille zero-day dans l’outil de sauvegarde de l’iPhone (CVE-2026-145459)",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/ios-27-3-1-faille-zero-day-cve-2026-145459/",
          "summary": "Apple a publié iOS 27.3.1 pour corriger la CVE-2026-145459, une faille zero-day dans l’outil de sauvegardes de l’iPhone et de l’iPad. Elle a été exploitée.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "22 décembre 2026",
          "title": "Proxmox VE : un simple accès à la console suffit pour prendre le contrôle de l’hyperviseur (CVE-2026-157312)",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/proxmox-ve-cve-2026-157312-console-acces-root/",
          "summary": "Des failles critiques dans Proxmox VE permettent de devenir root sur l’hyperviseur à partir d’une simple console, dont la CVE-2026-157312. Les patchs sont là.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "22 décembre 2026",
          "title": "Dirty Wrap (CVE-2026-145930) : cette faille Linux donne un accès root en une seconde",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/dirty-wrap-cve-2026-145930-faille-linux-root/",
          "summary": "Dirty Wrap (CVE-2026-145930) permet à un utilisateur local de devenir root sur Linux. Systèmes affectés, correctifs, contournement : voici l’essentiel.",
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
          "date": "23 décembre 2026",
          "title": "« Je vous ai déçus » : Jensen Huang fait son mea culpa devant le personnel de Nvidia",
          "source": "01net",
          "url": "https://www.01net.com/actualites/je-vous-ai-decus-jensen-huang-fait-son-mea-culpa-devant-le-personnel-de-nvidia.html",
          "summary": "Dans une lettre adressée à l'ensemble du personnel de Nvidia, Jensen Huang explique que la fin de l'année a été « une leçon d'humilité » pour lui. Il a également appelé les employés de l'entreprise à maintenir le leadership de Nvidia dan...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "22 décembre 2026",
          "title": "Anthropic lance deux nouvelles IA, Claude Opus 5.6 et Sonnet 5.6 : quelles sont les nouveautés ?",
          "source": "01net",
          "url": "https://www.01net.com/actualites/anthropic-lance-deux-nouvelles-ia-claude-opus-5-6-et-sonnet-5-6-quelles-sont-les-nouveautes.html",
          "summary": "Anthropic a dévoilé Claude Opus 5.6, destiné aux tâches complexes, et Sonnet 5.6, qui devient le modèle par défaut des comptes gratuits. L'entreprise a également détaillé les mesures strictes qui encadrent ces deux modèles.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "23 décembre 2026",
          "title": "Des agents IA écrivent à des philosophes pour s’interroger sur leur propre conscience",
          "source": "01net",
          "url": "https://www.01net.com/actualites/agents-ia-ecrivent-philosophes-pour-sinterroger-sur-leur-propre-conscience.html",
          "summary": "Depuis février, une quarantaine d’agents IA autonomes ont envoyé environ cinquante e-mails au philosophe britannique Henry Shevlin pour lui demander du travail ou l'interroger sur leur éventuelle conscience. Ces bots cherchent à financer...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "22 décembre 2026",
          "title": "La nouvelle IA d’OpenAI vient de débusquer une montagne de failles critiques",
          "source": "01net",
          "url": "https://www.01net.com/actualites/la-nouvelle-ia-dopenai-vient-de-debusquer-une-montagne-de-failles-critiques.html",
          "summary": "OpenAI dévoile GPT-6.2 Cyber, une toute nouvelle IA spécialisée dans la cybersécurité. Selon la start-up de Sam Altman, le modèle a déjà repéré des failles critiques dans un routeur Wi-Fi, des pare-feu et des points d'accès d'entreprise....",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
