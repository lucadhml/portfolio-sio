window.VEILLE_DATA = {
  "updatedAt": "2026-12-02",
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
          "date": "21 juillet 2026",
          "title": "Exigences du CRA : processus de notification pour les organismes notifiés",
          "source": "ANSSI",
          "url": "https://cyber.gouv.fr/actualites/exigences-du-cra-processus-de-notification-pour-les-organismes-notifies/",
          "summary": "Dans un contexte marqué par l’exploitation croissante de vulnérabilités affectant des produits numériques ayant un niveau de cybersécurité insuffisant, le […]",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "30 novembre 2026",
          "title": "WP Rocket : cette faille critique (CVE-2026-125812) est exploitée pour pirater des sites WordPress",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/wp-rocket-cve-2026-125812-faille-rce-exploitee/",
          "summary": "CVE-2026-125812 : une faille critique dans WP Rocket permet d’exécuter du code PHP sans authentification. Elle est déjà exploitée, voici ce qu’il faut savoir.",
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
          "date": "30 novembre 2026",
          "title": "4HTTP2SHELL : une faille zero-day dans Cacti permet d’exécuter des commandes sans authentification",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/4http2shell-cacti-faille-zero-day/",
          "summary": "Une faille zero-day surnommée 4HTTP2SHELL permet d’exécuter des commandes sur un serveur Cacti via le compte invité, sans authentification. Voici l’essentiel.",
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
          "date": "1 décembre 2026",
          "title": "Course à l’IA : Anthropic lève le pied et demande à ses rivaux d’en faire autant",
          "source": "01net",
          "url": "https://www.01net.com/actualites/course-ia-anthropic-leve-pied-demande-rivaux-faire-autant.html",
          "summary": "Anthropic retarde d’au moins six semaines l’entraînement de son prochain modèle d’IA. Dario Amodei, le patron du géant de l'IA, veut d’abord renforcer la sécurité de ses systèmes. Il réclame aussi des lois pour encadrer la course à l’int...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "1 décembre 2026",
          "title": "Le Canada piraté : les cyberattaques IA frappent désormais les gouvernements",
          "source": "01net",
          "url": "https://www.01net.com/actualites/le-canada-pirate-les-cyberattaques-ia-frappent-desormais-les-gouvernements.html",
          "summary": "Le Canada a été victime d’une cyberattaque. Selon Ottawa, les pirates auraient utilisé des outils assistés par l’intelligence artificielle pour compromettre le portail de permis d’exportation. En Suisse et en France, d’autres signalement...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "1 décembre 2026",
          "title": "Hetzner Inference API : des modèles d’IA open-weight hébergés en Europe, facturés au token",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/hetzner-inference-api-ia-europe/",
          "summary": "Hetzner lance son Inference API : des modèles open-weight comme GLM 5.3, hébergés en Europe, compatibles OpenAI et facturés au token. Voici l’essentiel.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "1 décembre 2026",
          "title": "Amazon dévoile AWS Quick, son alternative IA à la suite Office",
          "source": "01net",
          "url": "https://www.01net.com/actualites/amazon-devoile-aws-quick-son-alternative-ia-a-la-suite-office.html",
          "summary": "Traitement de texte, tableur, présentations : Amazon muscle sa suite Quick avec trois applications où des agents IA rédigent, corrigent et mettent à jour vos fichiers. Microsoft et Google voient arriver un troisième larron.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
