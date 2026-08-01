import type { Day, LessonSection, Week } from "@/content/week-1";

type CourseBlock = {
  id: string;
  title: string;
  keywords: string[];
  content: string;
  exampleCode: string;
  keyTakeaways: string[];
  priority: number;
};

const courseBlocks: CourseBlock[] = [
  {
    id: "terminal",
    title: "Commandes Linux indispensables",
    priority: 1,
    keywords: ["terminal", "ubuntu", "linux", "pwd", "ls", "cd", "mkdir", "touch", "echo", "cat", "cp", "mv", "rm", "man", "chemin", "arborescence", "rm -r"],
    content:
      "Avant de manipuler des fichiers, pense toujours en trois temps : où suis-je, qu'est-ce qu'il y a ici, puis quelle action je fais. Les commandes Linux s'écrivent en minuscules. `mkdir` crée un dossier, `touch` crée un fichier vide, `echo` peut écrire du texte, `cat` lit un petit fichier, `cp` copie, `mv` déplace ou renomme, et `rm` supprime.",
    exampleCode:
      "pwd                         # affiche le dossier courant\nls                          # liste le dossier courant\nmkdir 02_linux              # crée un dossier\ncd 02_linux                 # entre dans le dossier\ntouch commandes.txt         # crée un fichier vide\necho \"pwd\" > commandes.txt  # écrit une première ligne\necho \"ls\" >> commandes.txt  # ajoute une ligne\ncat commandes.txt           # affiche le fichier\ncp commandes.txt copie.txt  # copie\nmv copie.txt archive.txt    # renomme ou déplace\nrm archive.txt              # supprime un fichier",
    keyTakeaways: [
      "`pwd` puis `ls` avant une action risquée.",
      "`mkdir nom` échoue si le dossier existe déjà.",
      "`>` remplace un fichier, `>>` ajoute à la fin.",
      "`rm -r dossier` supprime un dossier et son contenu : à utiliser seulement après vérification.",
    ],
  },
  {
    id: "python-basics",
    title: "Python : variables, affichage et saisie",
    priority: 2,
    keywords: ["variable", "variables", "print", "input", "int", "float", "str", "conversion", "opérateurs", "calcul", "prix", "ttc", "minutes"],
    content:
      "Un script Python lit des données, les transforme, puis affiche un résultat. `input()` renvoie toujours du texte : si tu veux calculer, convertis avec `int(...)` pour un entier ou `float(...)` pour un nombre décimal. Une variable doit avoir un nom qui explique son rôle.",
    exampleCode:
      "prenom = input(\"Prénom : \")\nage = int(input(\"Âge : \"))\nprix_ht = float(input(\"Prix HT : \"))\nprix_ttc = prix_ht * 1.20\nprint(\"Bonjour\", prenom)\nprint(\"Dans un an tu auras\", age + 1)\nprint(\"Prix TTC :\", prix_ttc)",
    keyTakeaways: [
      "`input()` donne du texte, même si l'utilisateur tape un nombre.",
      "`int` pour les entiers, `float` pour les décimaux.",
      "`print` affiche, il ne calcule pas tout seul.",
      "Une formule se teste avec des petits nombres faciles.",
    ],
  },
  {
    id: "conditions",
    title: "Conditions : décider proprement",
    priority: 3,
    keywords: ["if", "elif", "else", "condition", "comparaison", "majeur", "mineur", "pair", "impair", "and", "or", "not", "booléen", "booléens", "modulo", "%"],
    content:
      "Une condition pose une question dont la réponse est `True` ou `False`. `=` stocke une valeur, `==` compare deux valeurs. `elif` sert à gérer plusieurs cas sans empiler des `if` séparés. `and` demande que tout soit vrai, `or` accepte qu'une seule partie soit vraie.",
    exampleCode:
      "nombre = int(input(\"Nombre : \"))\nif nombre > 0:\n    print(\"positif\")\nelif nombre < 0:\n    print(\"négatif\")\nelse:\n    print(\"nul\")\n\nif nombre % 2 == 0:\n    print(\"pair\")\nelse:\n    print(\"impair\")",
    keyTakeaways: [
      "`==` compare, `=` affecte.",
      "`elif` évite de traiter plusieurs cas en même temps.",
      "`%` donne le reste d'une division.",
      "L'indentation indique ce qui appartient au `if`.",
    ],
  },
  {
    id: "loops",
    title: "Boucles : répéter sans copier-coller",
    priority: 4,
    keywords: ["for", "while", "range", "boucle", "compteur", "accumulateur", "somme", "répétition", "factorielle"],
    content:
      "Une boucle répète une action. `for` est pratique quand tu sais combien de tours faire ou quand tu parcours une collection. `while` est utile quand tu répètes tant qu'une condition n'est pas satisfaite. Un compteur compte des cas ; un accumulateur additionne des valeurs.",
    exampleCode:
      "total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)\n\nreponse = \"\"\nwhile reponse != \"python\":\n    reponse = input(\"Mot secret : \")\nprint(\"Bravo\")",
    keyTakeaways: [
      "`range(1, 6)` produit 1, 2, 3, 4, 5.",
      "Initialise un compteur ou un total avant la boucle.",
      "Dans un `while`, modifie la variable testée sinon la boucle ne s'arrête pas.",
      "Teste avec un cas très petit avant de généraliser.",
    ],
  },
  {
    id: "functions",
    title: "Fonctions : découper et réutiliser",
    priority: 5,
    keywords: ["fonction", "fonctions", "def", "return", "paramètre", "paramètres", "argument", "main", "découpage", "responsabilité"],
    content:
      "Une fonction regroupe une tâche précise. Les paramètres sont les informations reçues par la fonction. `return` renvoie un résultat réutilisable ; `print` affiche seulement à l'écran. Une fonction propre se teste plus facilement.",
    exampleCode:
      "def moyenne(note1, note2):\n    return (note1 + note2) / 2\n\nresultat = moyenne(12, 16)\nprint(resultat)\n\ndef main():\n    note = moyenne(10, 14)\n    print(\"Moyenne :\", note)\n\nmain()",
    keyTakeaways: [
      "`def` définit la fonction, l'appel vient après.",
      "`return` sert quand le résultat doit être réutilisé.",
      "Une fonction = une responsabilité claire.",
      "`main()` organise le scénario principal.",
    ],
  },
  {
    id: "strings-lists",
    title: "Chaînes et listes : manipuler plusieurs valeurs",
    priority: 6,
    keywords: ["chaîne", "chaînes", "caractère", "index", "slicing", "slice", "liste", "listes", "append", "len", "sort", "split", "maximum", "filtre"],
    content:
      "Une chaîne est du texte, une liste contient plusieurs valeurs. Les index commencent à 0. `append` ajoute à une liste, `len` donne sa taille, `sort` trie la liste sur place, et `split` découpe un texte selon un séparateur.",
    exampleCode:
      "mot = \"python\"\nprint(mot[0])      # p\nprint(mot[-1])     # n\nprint(mot[::-1])   # nohtyp\n\nnotes = [8, 12, 15]\nnotes.append(10)\nnotes.sort()\nprint(len(notes))\n\nligne = \"Algo;14\"\nmatiere, note = ligne.split(\";\")",
    keyTakeaways: [
      "Premier élément : index 0.",
      "`mot[-1]` donne le dernier caractère.",
      "`append` modifie la liste.",
      "`split` transforme une ligne texte en morceaux exploitables.",
    ],
  },
  {
    id: "files",
    title: "Fichiers Python : lire, écrire, ajouter",
    priority: 7,
    keywords: ["open", "fichier", "fichiers", "write", "read", "journal", "encoding", "strip", "ligne", "lignes", "append"],
    content:
      "Un fichier permet de garder une trace après l'arrêt du programme. Utilise `with open(...)` pour ouvrir et refermer proprement. Le mode `r` lit, `w` remplace le contenu, `a` ajoute à la fin. Quand tu lis une ligne, `strip()` retire le retour à la ligne.",
    exampleCode:
      "with open(\"journal.txt\", \"w\", encoding=\"utf-8\") as fichier:\n    fichier.write(\"Première ligne\\n\")\n\nwith open(\"journal.txt\", \"a\", encoding=\"utf-8\") as fichier:\n    fichier.write(\"Nouvelle ligne\\n\")\n\nwith open(\"journal.txt\", \"r\", encoding=\"utf-8\") as fichier:\n    for ligne in fichier:\n        print(ligne.strip())",
    keyTakeaways: [
      "`w` écrase, `a` ajoute.",
      "`with` ferme le fichier automatiquement.",
      "`encoding=\"utf-8\"` évite beaucoup de soucis d'accents.",
      "`strip()` nettoie une ligne lue.",
    ],
  },
  {
    id: "dictionaries",
    title: "Dictionnaires : nommer les informations",
    priority: 8,
    keywords: ["dict", "dictionnaire", "dictionnaires", "clé", "clés", "valeur", "items", "annuaire"],
    content:
      "Un dictionnaire associe une clé à une valeur. Il est utile quand les données ont un nom : `nom`, `age`, `moyenne`, `telephone`. Avant de lire une clé qui peut manquer, teste sa présence avec `if cle in dictionnaire`.",
    exampleCode:
      "etudiant = {\"nom\": \"Nadia\", \"age\": 18}\netudiant[\"moyenne\"] = 14.5\n\nif \"nom\" in etudiant:\n    print(etudiant[\"nom\"])\n\nfor cle, valeur in etudiant.items():\n    print(cle, \":\", valeur)",
    keyTakeaways: [
      "Une clé donne accès à une information nommée.",
      "Affecter une nouvelle clé l'ajoute.",
      "`items()` donne clé et valeur.",
      "Teste l'existence d'une clé avant un accès incertain.",
    ],
  },
  {
    id: "git",
    title: "Git : enregistrer des étapes propres",
    priority: 9,
    keywords: ["git", "commit", "status", "log", "diff", "add", ".gitignore", "dépôt", "versionner"],
    content:
      "Git garde l'historique d'un projet. Le cycle minimal est : vérifier l'état, préparer les fichiers, enregistrer un commit. Un commit doit représenter une étape claire, pas un mélange de changements au hasard.",
    exampleCode:
      "git status\ngit add main.py\ngit commit -m \"Add main script\"\ngit diff\ngit log --oneline\n\necho \"*.tmp\" > .gitignore",
    keyTakeaways: [
      "`status` dit ce qui a changé.",
      "`add` prépare, `commit` enregistre.",
      "`diff` montre ce que tu as modifié.",
      "`.gitignore` évite de versionner les fichiers inutiles.",
    ],
  },
  {
    id: "sql",
    title: "SQL : lire une table",
    priority: 10,
    keywords: ["sql", "select", "from", "where", "order", "join", "jointure", "table", "clé primaire", "clé étrangère"],
    content:
      "SQL sert à interroger des tables. Une requête simple choisit les colonnes avec `SELECT`, la table avec `FROM`, filtre les lignes avec `WHERE`, puis trie avec `ORDER BY`. Une jointure relie deux tables grâce à une clé commune.",
    exampleCode:
      "SELECT nom, moyenne\nFROM etudiants\nWHERE moyenne >= 10\nORDER BY moyenne DESC;\n\nSELECT etudiants.nom, groupes.nom\nFROM etudiants\nJOIN groupes ON etudiants.groupe_id = groupes.id;",
    keyTakeaways: [
      "`SELECT` choisit les colonnes.",
      "`WHERE` filtre les lignes.",
      "`ORDER BY` trie le résultat.",
      "`JOIN` relie deux tables.",
    ],
  },
  {
    id: "web",
    title: "Web : HTML, CSS et JavaScript",
    priority: 11,
    keywords: ["html", "css", "javascript", "dom", "addEventListener", "querySelector", "input", "button", "page", "style"],
    content:
      "HTML donne la structure, CSS donne l'apparence, JavaScript ajoute l'interaction. Le DOM est la représentation de la page que JavaScript peut lire et modifier. Pour une interaction simple, on récupère un élément, on écoute un événement, puis on met à jour la page.",
    exampleCode:
      "<input id=\"notion\" />\n<button id=\"ajouter\">Ajouter</button>\n<ul id=\"liste\"></ul>\n\n<script>\nconst input = document.querySelector(\"#notion\");\nconst liste = document.querySelector(\"#liste\");\ndocument.querySelector(\"#ajouter\").addEventListener(\"click\", () => {\n  liste.innerHTML += `<li>${input.value}</li>`;\n});\n</script>",
    keyTakeaways: [
      "HTML structure le contenu.",
      "CSS rend la page lisible.",
      "JavaScript réagit aux actions.",
      "Valide une entrée avant de l'utiliser.",
    ],
  },
  {
    id: "modules-tests-errors",
    title: "Python solide : modules, erreurs et tests",
    priority: 12,
    keywords: ["module", "import", "__name__", "try", "except", "exception", "ValueError", "FileNotFoundError", "assert", "pytest", "test", "tests", "cas limite"],
    content:
      "Quand un programme grandit, il faut le structurer et le sécuriser. Un module regroupe des fonctions importables. `try/except` gère une erreur prévue sans faire planter tout le programme. `assert` vérifie automatiquement qu'une fonction donne le résultat attendu.",
    exampleCode:
      "# calculs.py\ndef moyenne(notes):\n    if len(notes) == 0:\n        return None\n    return sum(notes) / len(notes)\n\n# test_calculs.py\nassert moyenne([10, 20]) == 15\nassert moyenne([]) is None\n\ntry:\n    age = int(input(\"Âge : \"))\nexcept ValueError:\n    print(\"Âge invalide\")",
    keyTakeaways: [
      "Un module doit pouvoir être importé sans effet surprise.",
      "Cible l'exception prévue, par exemple `ValueError`.",
      "Un test vérifie un comportement précis.",
      "Teste aussi les cas limites.",
    ],
  },
  {
    id: "algorithms-quality",
    title: "Algorithmes et qualité de code",
    priority: 13,
    keywords: ["algorithme", "recherche", "tri", "minimum", "occurrences", "qualité", "lisibilité", "README", "review", "revue", "debug", "hypothèse"],
    content:
      "Un algorithme est une méthode précise pour résoudre un problème. La qualité consiste à rendre cette méthode lisible, testable et explicable. Avant de corriger un bug, reproduis-le, formule une hypothèse, puis vérifie une chose à la fois.",
    exampleCode:
      "def contient(liste, valeur):\n    for element in liste:\n        if element == valeur:\n            return True\n    return False\n\n# Checklist rapide\n# - noms clairs\n# - cas limites testés\n# - README à jour\n# - git status compris",
    keyTakeaways: [
      "Ne retourne `False` qu'après avoir tout vérifié.",
      "Un compteur mesure une quantité, pas une valeur.",
      "Un README explique comment lancer et tester.",
      "Une correction doit être vérifiée par un test ou un exemple.",
    ],
  },
  {
    id: "json-api-auth-deploy",
    title: "Projet web : JSON, API, droits et production",
    priority: 14,
    keywords: ["json", "api", "endpoint", "crud", "http", "post", "get", "patch", "delete", "auth", "autorisation", "user_id", "rls", "policy", "déploiement", "production", "build", "env", "secret", "logs"],
    content:
      "Un projet web échange des données structurées. JSON représente les données, une API expose des routes, CRUD décrit les actions de base, l'authentification identifie l'utilisateur et l'autorisation décide ce qu'il peut faire. Avant la production, on vérifie build, variables d'environnement, secrets et routes importantes.",
    exampleCode:
      "{ \"id\": 1, \"titre\": \"Réviser SQL\", \"fait\": false }\n\nGET /tasks        # lire\nPOST /tasks       # créer\nPATCH /tasks/1    # modifier\nDELETE /tasks/1   # supprimer\n\nRègle : autoriser la lecture seulement si task.user_id == utilisateur_connecte.id",
    keyTakeaways: [
      "JSON transporte des données structurées.",
      "GET lit, POST crée, PATCH modifie, DELETE supprime.",
      "Authentification = identité ; autorisation = droits.",
      "Un secret ne doit jamais être envoyé au navigateur.",
    ],
  },
];

export function enrichWeekCourses(week: Week): Week {
  return {
    ...week,
    days: week.days.map(enrichDayCourses),
  };
}

function enrichDayCourses(day: Day): Day {
  const existingIds = new Set(day.morning.map((section) => section.id));
  const text = [
    day.title,
    day.theme,
    ...day.afternoonExercises.flatMap((exercise) => [
      exercise.title,
      exercise.statement,
      ...exercise.skills,
      ...exercise.hints,
      ...exercise.frequentMistakes,
    ]),
  ]
    .join(" ")
    .toLowerCase();

  const additions = courseBlocks
    .map((block) => ({
      block,
      score: block.keywords.filter((keyword) => matchesKeyword(text, keyword)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.block.priority - b.block.priority)
    .slice(0, 4)
    .map(({ block }) => toLessonSection(block, day))
    .filter((section) => !existingIds.has(section.id));

  if (!additions.length) {
    return day;
  }

  return {
    ...day,
    morning: [...day.morning, ...additions],
  };
}

function matchesKeyword(text: string, keyword: string) {
  const normalizedKeyword = keyword.toLowerCase();
  if (/^[\p{L}\p{N}_%-]+$/u.test(normalizedKeyword)) {
    const escaped = escapeRegExp(normalizedKeyword);
    return new RegExp(`(^|[^\\p{L}\\p{N}_])${escaped}($|[^\\p{L}\\p{N}_])`, "u").test(text);
  }

  return text.includes(normalizedKeyword);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function toLessonSection(block: CourseBlock, day: Day): LessonSection {
  return {
    id: `w${day.week}-d${day.dayNumber}-prep-${block.id}`,
    title: `Préparer les exercices : ${block.title}`,
    content: block.content,
    exampleCode: block.exampleCode,
    keyTakeaways: block.keyTakeaways,
    analogy: "Lis ce bloc avant les exercices : chaque commande ou notion montrée ici est réutilisée juste après.",
  };
}
