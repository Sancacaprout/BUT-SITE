import assert from "node:assert/strict";
import type { Exercise } from "../src/content/week-1";
import {
  createBaseTerminalState,
  executeTerminalCommand,
  normalizePath,
  tokenizeTerminalCommand,
  type TerminalState,
} from "../src/lib/terminal-simulator";
import { validateTerminalExercise } from "../src/lib/terminal-validation";

function createState(): TerminalState {
  const state = createBaseTerminalState();
  return {
    ...state,
    transcript: [],
    entries: {
      ...state.entries,
      "/home/student/dossier": { type: "dir" },
      "/home/student/dossier/note.txt": { type: "file", content: "ok\n" },
      "/home/student/readme.txt": { type: "file", content: "hello\n" },
      "/home/student/.cache": { type: "dir" },
    },
  };
}

function exercise(id: string, statement = "", skills: string[] = []): Exercise {
  return {
    id,
    title: id,
    day: 1,
    difficulty: "facile",
    estimatedMinutes: 5,
    skills,
    statement,
    frequentMistakes: [],
    hints: [],
    correctionId: `${id}-correction`,
  };
}

function run(input: string, state = createState()) {
  return executeTerminalCommand(state, input);
}

function runAll(inputs: string[], state = createState()) {
  return inputs.reduce((current, input) => run(input, current), state);
}

function outputOf(state: TerminalState) {
  return state.transcript.filter((line) => !line.startsWith("$")).join("\n");
}

function assertOutputIncludes(state: TerminalState, expected: string) {
  const output = outputOf(state);
  assert(output.includes(expected), output);
}

function assertOutputExcludes(state: TerminalState, expected: string) {
  const output = outputOf(state);
  assert(!output.includes(expected), output);
}

function assertNoLsCommandPath(state: TerminalState) {
  assertOutputExcludes(state, "/ls");
}

// Parsing
{
  assert.deepEqual(tokenizeTerminalCommand(""), []);
  assert.deepEqual(tokenizeTerminalCommand("   ls   -l   dossier  "), ["ls", "-l", "dossier"]);
  assert.deepEqual(tokenizeTerminalCommand('echo "hello world" > note.txt'), ["echo", "hello world", ">", "note.txt"]);
  assert.deepEqual(tokenizeTerminalCommand("mkdir mon-dossier test_123 .cache"), ["mkdir", "mon-dossier", "test_123", ".cache"]);
}

{
  const state = run("   ");
  assert.deepEqual(state, createState());
}

{
  const state = run("commande-inconnue");
  assertOutputIncludes(state, "commande-inconnue: commande non disponible");
}

// Path resolution
{
  assert.equal(normalizePath(".", "/home/student"), "/home/student");
  assert.equal(normalizePath("..", "/home/student"), "/home");
  assert.equal(normalizePath("..", "/"), "/");
  assert.equal(normalizePath("~", "/"), "/home/student");
  assert.equal(normalizePath("~/but-prepa", "/"), "/home/student/but-prepa");
  assert.equal(normalizePath("/home//student/dossier/", "/"), "/home/student/dossier");
  assert.equal(normalizePath("../../..", "/home/student"), "/");
}

// pwd and cd
{
  assertOutputIncludes(run("pwd"), "/home/student");
  const state = runAll(["cd ..", "pwd", "cd student", "pwd"]);
  assert.equal(state.cwd, "/home/student");
  assertOutputIncludes(state, "/home");
  assertOutputIncludes(state, "/home/student");
}

{
  assert.equal(run("cd dossier").cwd, "/home/student/dossier");
  assert.equal(run("cd .").cwd, "/home/student");
  assert.equal(run("cd ~", run("cd /")).cwd, "/home/student");
  assert.equal(run("cd /").cwd, "/");
  assert.equal(run("cd ..", run("cd /")).cwd, "/");
  assertOutputIncludes(run("cd absent"), "dossier introuvable");
  assertOutputIncludes(run("cd readme.txt"), "ce n'est pas un dossier");
  assertOutputIncludes(run("cd dossier autre"), "cd: trop d'arguments");
  assert.equal(run("cd /home/student/dossier").cwd, "/home/student/dossier");
}

// ls
{
  const state = run("ls");
  assertOutputIncludes(state, "dossier");
  assertOutputIncludes(state, "readme.txt");
  assertOutputExcludes(state, ".cache");
  assertNoLsCommandPath(state);
}

{
  const state = run("ls -l");
  assertOutputIncludes(state, "d dossier");
  assertOutputIncludes(state, "- readme.txt");
  assertNoLsCommandPath(state);
}

{
  assertOutputIncludes(run("ls -a"), ".cache");
  assertOutputIncludes(run("ls -la"), "d .cache");
  assertOutputIncludes(run("ls dossier -l"), "- note.txt");
  assertOutputIncludes(run("ls dossier"), "note.txt");
  assertOutputIncludes(run("ls /home"), "student");
  assertOutputIncludes(run("ls readme.txt"), "readme.txt");
}

{
  const state = run("ls dossier-inexistant");
  assertOutputIncludes(state, "/home/student/dossier-inexistant");
  assertOutputExcludes(state, "/home/student/ls");
}

{
  const state = run("ls -z");
  assertOutputIncludes(state, "option non reconnue '-z'");
  assertOutputExcludes(state, "/home/student/-z");
}

{
  const afterCd = run("cd ..");
  const afterLs = run("ls", afterCd);
  assert.equal(afterLs.cwd, "/home");
  assertOutputIncludes(afterLs, "student");
  assertOutputExcludes(afterLs, "/home/ls");
}

// mkdir
{
  const afterFirst = run("mkdir test");
  const afterSecond = run("mkdir test", afterFirst);
  assert.equal(afterSecond.entries["/home/student/test"]?.type, "dir");
  assertOutputIncludes(afterSecond, "mkdir: impossible de créer le répertoire « test »: Le fichier existe");
  assert.equal(Object.keys(afterSecond.entries).filter((path) => path === "/home/student/test").length, 1);
  assertNoLsCommandPath(run("ls", afterSecond));
}

{
  assertOutputIncludes(run("mkdir"), "indique le nom du dossier");
  assertOutputIncludes(run('mkdir ""'), "nom de dossier vide");
  assertOutputIncludes(run("mkdir parent/enfant"), "dossier parent '~/parent' n'existe pas");
  assert.equal(run("mkdir /home/student/abs").entries["/home/student/abs"]?.type, "dir");
  assert.equal(run("mkdir dossier/enfant").entries["/home/student/dossier/enfant"]?.type, "dir");
  assert.equal(run("mkdir -p parent/enfant").entries["/home/student/parent/enfant"]?.type, "dir");
  assertOutputIncludes(run("mkdir -z test"), "option non reconnue '-z'");
}

{
  const state = runAll(["mkdir 02_linux", "mkdir mon-dossier", "mkdir test_123", 'mkdir ".cache2"', 'mkdir "mon dossier"', "ls -a"]);
  assert.equal(state.entries["/home/student/02_linux"]?.type, "dir");
  assert.equal(state.entries["/home/student/mon-dossier"]?.type, "dir");
  assert.equal(state.entries["/home/student/test_123"]?.type, "dir");
  assert.equal(state.entries["/home/student/.cache2"]?.type, "dir");
  assert.equal(state.entries["/home/student/mon dossier"]?.type, "dir");
}

{
  const state = runAll(["touch parent-file", "mkdir -p parent-file/enfant"]);
  assertOutputIncludes(state, "existe déjà comme fichier");
  assert.equal(state.entries["/home/student/parent-file/enfant"], undefined);
}

// touch, echo, cat
{
  const state = runAll(["touch note.txt", 'echo "bonjour" > note.txt', 'echo "suite" >> note.txt', "cat note.txt"]);
  assert.deepEqual(state.entries["/home/student/note.txt"], { type: "file", content: "bonjour\nsuite\n" });
  assertOutputIncludes(state, "bonjour\nsuite");
}

{
  assertOutputIncludes(run("touch dossier"), "un dossier porte déjà ce nom");
  assertOutputIncludes(run('echo "x" > dossier'), "c'est un dossier");
  assertOutputIncludes(run("cat dossier"), "est un dossier");
  assertOutputIncludes(run("cat absent.txt"), "fichier introuvable");
}

// rm and rmdir
{
  const state = runAll(["mkdir test", "cd test", "cd ..", "rmdir test"]);
  assert.equal(state.entries["/home/student/test"], undefined);
}

{
  const state = runAll(["mkdir test", "cd test", "mkdir enfant", "cd ..", "rmdir test"]);
  assertOutputIncludes(state, "le dossier n'est pas vide");
  assert.equal(state.entries["/home/student/test"]?.type, "dir");
}

{
  assertOutputIncludes(run("rmdir"), "indique le dossier vide");
  assertOutputIncludes(run("rmdir readme.txt"), "ce n'est pas un dossier");
  assertOutputIncludes(run("rm -z readme.txt"), "option non reconnue '-z'");
  assertOutputIncludes(run("rm dossier"), "est un dossier");
  assert.equal(run("rm -r dossier").entries["/home/student/dossier"], undefined);
}

// Moving directories keeps children coherent.
{
  const state = runAll(["mkdir -p a/b", 'echo "ok" > a/b/file.txt', "mv a c"]);
  assert.equal(state.entries["/home/student/a"], undefined);
  assert.equal(state.entries["/home/student/c"]?.type, "dir");
  assert.equal(state.entries["/home/student/c/b/file.txt"]?.type, "file");
}

// Complete educational sequence
{
  const state = runAll([
    "pwd",
    "mkdir but-prepa",
    "cd but-prepa",
    "mkdir 00_admin",
    "mkdir 01_python_algo",
    "mkdir 02_linux",
    "cd ..",
    "ls",
    "cd but-prepa",
    "ls",
  ]);
  assert.equal(state.cwd, "/home/student/but-prepa");
  assertOutputIncludes(state, "but-prepa");
  assertOutputIncludes(state, "00_admin");
  assertOutputIncludes(state, "01_python_algo");
  assertOutputIncludes(state, "02_linux");
}

// Reset-equivalent base state
{
  const dirty = runAll(["mkdir test", "cd test", "clear"]);
  assert.equal(dirty.cwd, "/home/student/test");
  assert.deepEqual(dirty.transcript, []);
  const reset = createBaseTerminalState();
  assert.equal(reset.cwd, "/home/student");
  assert.equal(reset.entries["/home/student/test"], undefined);
  assert.deepEqual(reset.history, []);
}

// Pedagogical validation
{
  const valid = runAll(["mkdir but-prepa", "cd but-prepa", "mkdir 00_admin 01_python_algo 02_linux"]);
  assert.equal(validateTerminalExercise(exercise("d1-b"), valid).ok, true);
}

{
  const missingRoot: TerminalState = {
    ...createState(),
    entries: {
      ...createState().entries,
      "/home/student/but-prepa/00_admin": { type: "dir" },
      "/home/student/but-prepa/01_python_algo": { type: "dir" },
      "/home/student/but-prepa/02_linux": { type: "dir" },
    },
  };
  assert.equal(validateTerminalExercise(exercise("d1-b"), missingRoot).ok, false);
}

{
  const wrongName = runAll(["mkdir but-prepa", "cd but-prepa", "mkdir 00_admin 01_python_algo 02-linux"]);
  const wrongPlace = runAll(["mkdir but-prepa", "mkdir 00_admin 01_python_algo 02_linux"]);
  const wrongType = runAll(["mkdir but-prepa", "cd but-prepa", "mkdir 00_admin 01_python_algo", "touch 02_linux"]);
  assert.equal(validateTerminalExercise(exercise("d1-b"), wrongName).ok, false);
  assert.equal(validateTerminalExercise(exercise("d1-b"), wrongPlace).ok, false);
  assert.equal(validateTerminalExercise(exercise("d1-b"), wrongType).ok, false);
}

{
  const falseCommand = run("pwdx");
  assert.equal(validateTerminalExercise(exercise("d1-a"), falseCommand).ok, false);
  assert.equal(validateTerminalExercise(exercise("d1-a"), run("pwd")).ok, true);
}

console.log("terminal-simulator audit tests passed");
