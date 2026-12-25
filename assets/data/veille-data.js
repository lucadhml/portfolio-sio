window.VEILLE_DATA = {
  "updatedAt": "2026-12-25",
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
          "date": "24 décembre 2026",
          "title": "Alors qu’Anthropic restreint l’accès à Claude, Mistral ouvre grand les portes de l’IA aux scientifiques",
          "source": "01net",
          "url": "https://www.01net.com/actualites/alors-quanthropic-restreint-lacces-a-claude-mistral-ouvre-grand-les-portes-de-lia-aux-scientifiques.html",
          "summary": "Alors qu’Anthropic restreint l’accès à certaines capacités de Claude Opus 5.6 pour les scientifiques, Mistral prend le contre-pied avec la création d'un groupe de chercheurs baptisé Mistral Discovery. L’entreprise française veut leur per...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "24 décembre 2026",
          "title": "Joyeux Noël avec Claude : Anthropic fait un beau cadeau de fin d’année aux utilisateurs de son IA",
          "source": "01net",
          "url": "https://www.01net.com/actualites/joyeux-noel-avec-claude-anthropic-fait-un-beau-cadeau-de-fin-dannee-aux-utilisateurs-de-son-ia.html",
          "summary": "Pour les fêtes de fin d’année, Anthropic double temporairement les quotas d’utilisation de Claude pour les abonnés de ses offres payantes, du 21 décembre au 3 janvier. Une opération qui ne concerne toutefois pas tous les utilisateurs et...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "24 décembre 2026",
          "title": "Avec Claude, vous n’avez plus besoin d’entrer votre mot de passe sur Mac et iPhone",
          "source": "01net",
          "url": "https://www.01net.com/actualites/avec-claude-vous-navez-plus-besoin-dentrer-votre-mot-de-passe-sur-mac-et-iphone.html",
          "summary": "Anthropic lance en bêta une fonction sur iPhone et Mac qui permet à Claude d'utiliser les identifiants déjà enregistrés sur l'appareil pour se connecter sur les sites. Le chatbot n'a plus besoin d'attendre que vous lui donniez les identi...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "24 décembre 2026",
          "title": "« Les films coûtent très cher » : Marvel envisage d’utiliser l’IA pour les prochains Avengers",
          "source": "01net",
          "url": "https://www.01net.com/actualites/les-films-coutent-tres-cher-marvel-envisage-dutiliser-lia-pour-les-prochains-avengers.html",
          "summary": "Dans une interview, le président de Marvel Studios Kevin Feige a abordé la question de l'arrivée de l'IA dans le cinéma. Pour lui, c'est « inévitable » et son studio l'envisage pour gagner en efficacité et donc réaliser de nouveaux films...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
