const KEY = "memo-geschiedenis-progress-v1";

export type Progress = {
  completedModules: Record<string, number>;
  scores: Record<string, { correct: number; total: number; at: number }>;
  streak: number;
  lastDay: string;
  knownBegrippen: string[];
};

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

function empty(): Progress {
  return {
    completedModules: {},
    scores: {},
    streak: 0,
    lastDay: "",
    knownBegrippen: [],
  };
}

export function saveProgress(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function recordSession(
  moduleId: string,
  correct: number,
  total: number,
  knownIds: string[] = [],
): Progress {
  const p = loadProgress();
  const d = today();
  if (p.lastDay !== d) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = yesterday.toISOString().slice(0, 10);
    p.streak = p.lastDay === y ? p.streak + 1 : 1;
    p.lastDay = d;
  }
  p.completedModules[moduleId] = (p.completedModules[moduleId] ?? 0) + 1;
  p.scores[moduleId] = { correct, total, at: Date.now() };
  for (const id of knownIds) {
    if (!p.knownBegrippen.includes(id)) p.knownBegrippen.push(id);
  }
  saveProgress(p);
  return p;
}

export function resetProgress() {
  localStorage.removeItem(KEY);
}
