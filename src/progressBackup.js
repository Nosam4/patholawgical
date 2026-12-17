import { STORAGE_KEY } from "./quizLogic.js";

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isText = (value) => typeof value === "string" && value.length > 0;
const isCount = (value) => Number.isSafeInteger(value) && value >= 0;
const isIdList = (value) => Array.isArray(value) && value.every(isText);

function validRun(run) {
  if (!isObject(run) || !isIdList(run.targetIds) || !isIdList(run.guessedIds)) return false;
  const targets = new Set(run.targetIds);
  const generation = run.generation;
  return targets.size > 0 && run.guessedIds.every((id) => targets.has(id))
    && (run.id === undefined || isText(run.id))
    && (run.updatedAt === undefined || isCount(run.updatedAt))
    && (run.practice === undefined || typeof run.practice === "boolean")
    && (run.closed === undefined || typeof run.closed === "boolean")
    && (generation === undefined || (Array.isArray(generation) && generation.length === 3
      && Number.isFinite(generation[0]) && isText(generation[1]) && isCount(generation[2])));
}

function validEntry([id, entry]) {
  // Validate the storage key independently of the active catalog. Retired and
  // hidden drills must survive, including older, score-only records.
  if (!isText(id) || id in Object.prototype || !isObject(entry)) return false;
  try { encodeURIComponent(id); } catch { return false; }
  const scores = ["attempts", "practiceAttempts", "bestScore", "lastScore", "lastTotal"];
  return scores.every((key) => entry[key] === undefined || isCount(entry[key]))
    && (entry.lastAttempted === undefined || isText(entry.lastAttempted))
    && (entry.missedIds === undefined || isIdList(entry.missedIds))
    && (entry.revision === undefined || isText(entry.revision))
    && (entry.run == null ? scores.some((key) => isCount(entry[key]))
      : isText(entry.revision) && validRun(entry.run));
}

export function exportBackup(progress) {
  if (!Object.entries(progress).every(validEntry)) {
    throw new Error("Some saved records are damaged. Keep your browser data until you can back them up.");
  }
  return JSON.stringify({ format: STORAGE_KEY, exportedAt: new Date().toISOString(), progress });
}

export function parseBackup(text) {
  let backup;
  try { backup = JSON.parse(text); } catch { /* Use the same message for unreadable files. */ }
  if (backup?.format !== STORAGE_KEY || !isObject(backup.progress)
    || !Object.entries(backup.progress).every(validEntry)) {
    throw new Error("Choose a valid RulePath progress backup (.json). No progress changed.");
  }
  return Object.entries(backup.progress);
}
