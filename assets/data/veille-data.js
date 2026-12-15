window.VEILLE_DATA = {
  "updatedAt": "2026-12-15",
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
          "date": "11 décembre 2026",
          "title": "IIS : Microsoft corrige en urgence une faille zero-day identifiée dans la foulée de NemesIIS",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/cve-2026-105519-iis-faille-zero-day-correctif-urgence/",
          "summary": "Microsoft a corrigé en urgence la faille zero-day CVE-2026-105519 dans IIS, déjà exploitée et liée à NemesIIS. Voici comment protéger vos serveurs.",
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
          "date": "11 décembre 2026",
          "title": "h2oodwink : une faille critique dans HTTP/2 permet de prendre le contrôle des serveurs Apache",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/h2oodwink-faille-apache-cve-2026-137827/",
          "summary": "h2oodwink (CVE-2026-137827) : une faille critique dans le module HTTP/2 d’Apache permet d’exécuter du code à distance. Voici comment vous protéger.",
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
          "date": "14 décembre 2026",
          "title": "OpenAI annonce un nouveau ChatGPT pour faire oublier le fiasco du précédent",
          "source": "01net",
          "url": "https://www.01net.com/actualites/openai-annonce-nouveau-chatgpt-faire-oublier-fiasco-precedent.html",
          "summary": "OpenAI vient de lancer GPT-6.3 Astra, une toute nouvelle version de ChatGPT. Cette itération est taillée pour comprendre et interpréter les vidéos. L’IA peut aussi travailler seule pendant des heures. Tout n’est cependant pas rose. Selon...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "14 décembre 2026",
          "title": "« Ce que vous dites n’est pas cohérent » : ChatGPT détecte des signes d’AVC dans une conversation et évite le pire à un utilisateur",
          "source": "01net",
          "url": "https://www.01net.com/actualites/ce-que-vous-dites-nest-pas-coherent-chatgpt-detecte-des-signes-davc-dans-une-conversation-et-evite-le-pire-a-un-utilisateur.html",
          "summary": "Un homme de 60 ans qui discutait de sujets informatiques avec ChatGPT a été alerté par l'IA sur un possible problème neurologique. Il a suivi son conseil d'appeler les secours et a finalement été diagnostiqué d'un accident ischémique tra...",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "14 décembre 2026",
          "title": "Pourquoi OpenAI doit continuer de sortir de nouvelles IA",
          "source": "01net",
          "url": "https://www.01net.com/actualites/pourquoi-openai-doit-continuer-de-sortir-de-nouvelles-ia.html",
          "summary": "OpenAI a un problème : ses finances dépendent trop de la sortie de ses nouveaux modèles d'IA. C'est d'ailleurs la raison pour laquelle l'entreprise a lancé GPT-6.3 Astra la semaine dernière, quelques semaines après un GPT-6.2 qui a déçu.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        },
        {
          "date": "10 décembre 2026",
          "title": "Lumo Code : Proton dégaine son agent IA open source face à Claude Code et Codex",
          "source": "IT-Connect",
          "url": "https://www.it-connect.fr/proton-lumo-code-agent-ia-open-source/",
          "summary": "Proton lance Lumo Code, un agent IA open source pour coder depuis le terminal, présenté comme plus respectueux de la vie privée que Claude Code.",
          "interest": "Cette publication alimente ma veille IA car elle montre un usage, un risque ou un impact professionnel lié à l'intelligence artificielle."
        }
      ]
    }
  }
};
