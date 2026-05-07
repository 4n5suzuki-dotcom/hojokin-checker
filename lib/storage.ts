import type { Answer } from './diagnose';

const KEY = 'diagnose_answers';

export function saveAnswers(answers: Partial<Answer>): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(KEY, JSON.stringify(answers));
}

export function loadAnswers(): Partial<Answer> | null {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Partial<Answer>;
  } catch {
    return null;
  }
}

export function clearAnswers(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(KEY);
}

export function isComplete(answers: Partial<Answer> | null): answers is Answer {
  if (!answers) return false;
  const keys: (keyof Answer)[] = [
    'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10',
  ];
  return keys.every((k) => typeof answers[k] === 'string' && answers[k] !== '');
}
