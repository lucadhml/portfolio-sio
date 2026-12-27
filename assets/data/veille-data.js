window.VEILLE_DATA = {
  "updatedAt": "2026-12-27",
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
          "date": "27 décembre 2026",
          "title": "Faille SMB dans Windows (CVE-2026-126983) : pas encore de correctif, voici comment vous protéger",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/faille-smb-windows-cve-2026-126983/",
          "summary": "La CVE-2026-126983 permet de falsifier la signature SMB sur Windows 11 et Windows Server. En attendant le correctif, voici comment vous protéger.",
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
        },
        {
          "date": "27 décembre 2026",
          "title": "MongoDB (CVE-2026-155101) : cette faille critique permet de changer le mot de passe de l’administrateur",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/faille-mongodb-ops-manager-cve-2026-155101/",
          "summary": "Une faille critique dans MongoDB Ops Manager (CVE-2026-155101) permet de changer le mot de passe de l’administrateur. Voici les versions à installer.",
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
          "date": "27 décembre 2026",
          "title": "Test du MSI EdgeMesa N AI+ : fuyez Claude et ChatGPT, avoir son IA locale est la seule solution sûre",
          "source": "01net",
          "url": "https://www.01net.com/tests/test-msi-edgemesa-n-ai-plus-avis-spark.html",
          "summary": "Notre test du MSI EdgeMesa N AI+, propulsé par le RTX Spark et dédié à l'intelligence artificielle, nous a montré à quel point les services IA en ligne comme Claude, ChatGPT ou Gemini sont un aspirateur à données à fuir comme la peste.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "26 décembre 2026",
          "title": "Révélation choc chez OpenAI : un salarié a encouragé le mariage de deux IA, il a même promis d’y aller !",
          "source": "01net",
          "url": "https://www.01net.com/actualites/revelation-choc-chez-openai-un-salarie-a-encourage-le-mariage-de-deux-ia-il-a-meme-promis-dy-aller.html",
          "summary": "Il a autant fait parler de lui qu'un mariage people, et voici : l'union entre deux IA d'OpenAI avait un soutien humain. Un salarié de l'entreprise leur a écrit toute la journée, a promis de venir, et raconte même avoir bu un verre à la n...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "27 décembre 2026",
          "title": "Cyberattaques : les 7 tendances qui risquent de faire de 2027 un cauchemar",
          "source": "01net",
          "url": "https://www.01net.com/actualites/cyberattaques-les-7-tendances-qui-risquent-de-faire-de-2027-un-cauchemar.html",
          "summary": "L'année à venir s'annonce pleine de défis pour le monde de la cybersécurité. Les experts interrogés par 01net dessinent une année 2027 sous tension, qui sera marquée par l'IA, les arnaques personnalisées et des attaques à répétition sur...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "26 décembre 2026",
          "title": "Le pape remet l’IA au menu de Noël, sept mois jour pour jour après lui avoir consacré une encyclique",
          "source": "01net",
          "url": "https://www.01net.com/actualites/le-pape-remet-lia-au-menu-de-noel-sept-mois-jour-pour-jour-apres-lui-avoir-consacre-une-encyclique.html",
          "summary": "À Noël, Léon XIV n'a nommé l'IA qu'une fois, dans une basilique qui a choisi une IA pour traduire ses messes en 60 langues.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
