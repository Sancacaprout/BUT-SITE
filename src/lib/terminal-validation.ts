import type { Exercise } from "../content/week-1";
import { normalizePath, type TerminalState } from "./terminal-simulator";

export type ValidationResult = {
  ok: boolean;
  title: string;
  message: string;
  missing?: string[];
};

export function validateTerminalExercise(exercise: Exercise, state: TerminalState): ValidationResult {
  const hasCommand = (command: string) => state.history.some((item) => item.trim() === command || item.trim().startsWith(`${command} `));
  const hasDir = (path: string) => state.entries[normalizePath(path, "/home/student")]?.type === "dir";
  const hasFile = (path: string, includes?: string[]) => {
    const entry = state.entries[normalizePath(path, "/home/student")];
    return entry?.type === "file" && (!includes || includes.every((part) => entry.content.includes(part)));
  };

  let ok = false;
  const missing: string[] = [];

  switch (exercise.id) {
    case "d1-a":
      ok = hasCommand("pwd");
      if (!ok) missing.push("Tape `pwd` pour afficher le dossier courant.");
      break;
    case "d1-b":
      ok = hasDir("~/but-prepa") && hasDir("~/but-prepa/00_admin") && hasDir("~/but-prepa/01_python_algo") && hasDir("~/but-prepa/02_linux");
      if (!ok) missing.push("Crée `but-prepa`, puis `00_admin`, `01_python_algo`, `02_linux` dedans.");
      break;
    case "d1-c":
      ok = state.cwd === "/home/student/but-prepa/02_linux" && hasCommand("cd");
      if (!ok) missing.push("Place-toi dans `~/but-prepa/02_linux` avec des chemins relatifs.");
      break;
    case "d1-d":
      ok = hasFile("~/but-prepa/02_linux/commandes/commandes.txt", ["pwd", "ls", "cd"]);
      if (!ok) missing.push("Crée `commandes.txt` avec les lignes `pwd`, `ls`, `cd`.");
      break;
    case "d1-e":
      ok = hasFile("~/but-prepa/02_linux/commandes/mes_commandes.txt") && !hasFile("~/but-prepa/02_linux/commandes/commandes_backup.txt");
      if (!ok) missing.push("Copie puis renomme la sauvegarde en `mes_commandes.txt`.");
      break;
    case "d1-f":
      ok = hasFile("~/but-prepa/02_linux/commandes/archives/mes_commandes.txt");
      if (!ok) missing.push("Déplace `mes_commandes.txt` dans le dossier `archives`.");
      break;
    case "d1-g":
      ok = hasFile("~/but-prepa/jour_test/b/copie_note.txt");
      if (!ok) missing.push("Depuis `b`, copie `../a/note.txt` vers `copie_note.txt`.");
      break;
    case "d1-h":
      ok = !hasDir("~/but-prepa/jour_test") && hasCommand("rm");
      if (!ok) missing.push("Supprime seulement `jour_test` avec `rm -r`.");
      break;
    case "d1-bonus":
      ok = hasCommand("man rm") && hasFile("~/but-prepa/00_admin/checklists/reponse.txt");
      if (!ok) missing.push("Consulte `man rm`, puis écris une réponse dans `reponse.txt`.");
      break;
    default:
      ok = getRequiredTerminalCommands(exercise).every((command) => hasCommand(command));
      if (!ok) missing.push("Utilise les commandes clés de l'exercice dans le terminal simulé.");
  }

  return ok
    ? { ok: true, title: "Exercice validé", message: "Bien joué. L'état attendu est présent dans le simulateur." }
    : { ok: false, title: "Pas encore", message: "Il manque encore une étape pour valider l'exercice.", missing };
}

function getRequiredTerminalCommands(exercise: Exercise) {
  const text = `${exercise.statement} ${exercise.skills.join(" ")}`.toLowerCase();
  return ["pwd", "ls", "cd", "mkdir", "cp", "mv", "rm", "cat", "echo", "git"]
    .filter((command) => text.includes(command))
    .slice(0, 3);
}
