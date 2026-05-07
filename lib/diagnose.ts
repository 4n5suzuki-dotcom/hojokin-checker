import { type Subsidy, subsidies } from '@/data/subsidies';

export type Answer = {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: 'yes' | 'no';
  q6: 'yes' | 'no';
  q7: 'yes' | 'no';
  q8: 'yes' | 'no';
  q9: 'yes' | 'no';
  q10: 'yes' | 'no';
};

export function diagnose(answer: Answer): Subsidy[] {
  const results: Subsidy[] = [];

  if (answer.q5 === 'yes') {
    results.push(subsidies.it);
  }
  if (answer.q6 === 'yes') {
    results.push(subsidies.monozukuri);
  }
  if (answer.q7 === 'yes') {
    results.push(subsidies.saikouchiku);
  }
  if (answer.q8 === 'yes' && answer.q9 === 'yes') {
    results.push(subsidies.ryouritsu);
  }
  if (answer.q8 === 'yes' && answer.q10 === 'yes') {
    results.push(subsidies.koureisha);
  }

  return results;
}
