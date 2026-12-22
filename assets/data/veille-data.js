window.VEILLE_DATA = {
  "updatedAt": "2026-12-22",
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
          "date": "17 décembre 2026",
          "title": "FortiWeb : la faille critique CVE-2026-142383 est exploitée pour créer des comptes admins pirates",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/fortiweb-cve-2026-142383-faille-exploitee/",
          "summary": "La faille critique CVE-2026-142383 de FortiWeb est exploitée pour créer des comptes admins pirates, qui survivent au patch. Voici ce qu’il faut savoir.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "21 décembre 2026",
          "title": "GPT-6.2 Cyber : l’IA d’OpenAI patche des firmwares sans avoir le code source",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/openai-gpt-6-2-cyber-firmwares/",
          "summary": "GPT-6.2 Cyber, la nouvelle IA d’OpenAI spécialisée en cybersécurité, trouve des failles dans des firmwares et les corrige sans le code source.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "21 décembre 2026",
          "title": "Keycloak : la faille critique CVE-2026-127227 serait exploitée pour pirater des comptes",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/keycloak-cve-2026-127227-faille-exploitee/",
          "summary": "La faille critique CVE-2026-127227 permet de prendre le contrôle de comptes Keycloak, admins compris, sans mot de passe ni MFA. Voici l’essentiel à savoir.",
          "interest": "Cette publication alimente ma veille cybersécurité car elle met en avant un risque, une recommandation ou une pratique directement utile à connaître dans l'administration des systèmes et réseaux."
        },
        {
          "date": "22 décembre 2026",
          "title": "Dirty Wrap (CVE-2026-145930) : cette faille Linux donne un accès root en une seconde",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/dirty-wrap-cve-2026-145930-faille-linux-root/",
          "summary": "Dirty Wrap (CVE-2026-145930) permet à un utilisateur local de devenir root sur Linux. Systèmes affectés, correctifs, contournement : voici l’essentiel.",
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
          "date": "22 décembre 2026",
          "title": "« Ne pas tuer ou priver de pouvoir une grande partie de l’humanité » : voici les 7 nouveaux commandements de Claude",
          "source": "01net",
          "url": "https://www.01net.com/actualites/les-7-nouveaux-commandements-de-claude-revelent-ce-qui-inquiete-vraiment-anthropic.html",
          "summary": "Lundi, Anthropic a mis à jour la « constitution de Claude » pour lui interdire explicitement de tuer ou de renverser l'humanité, ce qui est plutôt une bonne initiative. Ce texte fixe sept limites que l'intelligence artificielle ne devra...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "21 décembre 2026",
          "title": "Apple veut enfin des agents IA pour Siri, mais Meta et OpenAI ont déjà une longueur d’avance",
          "source": "01net",
          "url": "https://www.01net.com/actualites/apple-veut-enfin-des-agents-ia-pour-siri-mais-meta-et-openai-ont-deja-une-longueur-davance.html",
          "summary": "Dans une offre d’emploi publiée le 19 décembre, l’équipe Siri d’Apple affirme construire « la prochaine génération d’agents », des IA capables de mener une tâche de bout en bout. Des modèles qu’Apple veut faire tourner directement sur se...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "22 décembre 2026",
          "title": "Face à l’IA, Microsoft avance le chiffrement post-quantique à 2027",
          "source": "01net",
          "url": "https://www.01net.com/actualites/face-a-lia-microsoft-avance-le-chiffrement-post-quantique-a-2027.html",
          "summary": "Microsoft n'attendra pas 2029 pour blinder ses services critiques : la bascule vers le chiffrement post-quantique devra être bouclée fin 2027. Et la menace qui presse le calendrier porte un nom inattendu, l'intelligence artificielle.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "22 décembre 2026",
          "title": "Anthropic lance deux nouvelles IA, Claude Opus 5.6 et Sonnet 5.6 : quelles sont les nouveautés ?",
          "source": "01net",
          "url": "https://www.01net.com/actualites/anthropic-lance-deux-nouvelles-ia-claude-opus-5-6-et-sonnet-5-6-quelles-sont-les-nouveautes.html",
          "summary": "Anthropic a dévoilé Claude Opus 5.6, destiné aux tâches complexes, et Sonnet 5.6, qui devient le modèle par défaut des comptes gratuits. L'entreprise a également détaillé les mesures strictes qui encadrent ces deux modèles.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
