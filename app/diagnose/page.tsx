'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { ProgressBar } from '@/components/ProgressBar';
import { prefectures } from '@/data/prefectures';
import type { Answer } from '@/lib/diagnose';
import { loadAnswers, saveAnswers } from '@/lib/storage';

type QuestionKey = keyof Answer;

type ChoiceQuestion = {
  key: QuestionKey;
  type: 'choice';
  title: string;
  options: { value: string; label: string }[];
};

type SelectQuestion = {
  key: QuestionKey;
  type: 'select';
  title: string;
  options: { value: string; label: string }[];
  placeholder: string;
};

type Question = ChoiceQuestion | SelectQuestion;

const yesNo = [
  { value: 'yes', label: 'はい' },
  { value: 'no', label: 'いいえ' },
];

const questions: Question[] = [
  {
    key: 'q1',
    type: 'choice',
    title: '業種は何ですか？',
    options: [
      { value: '製造業', label: '製造業' },
      { value: '建設業', label: '建設業' },
      { value: 'IT情報通信業', label: 'IT・情報通信業' },
      { value: '小売業', label: '小売業' },
      { value: 'サービス業', label: 'サービス業' },
      { value: '医療業', label: '医療業' },
      { value: 'その他', label: 'その他' },
    ],
  },
  {
    key: 'q2',
    type: 'choice',
    title: '従業員数は何人ですか？',
    options: [
      { value: '0', label: '0人' },
      { value: '1-5', label: '1〜5人' },
      { value: '6-20', label: '6〜20人' },
      { value: '21-50', label: '21〜50人' },
      { value: '51-100', label: '51〜100人' },
      { value: '101-300', label: '101〜300人' },
      { value: '300+', label: '300人以上' },
    ],
  },
  {
    key: 'q3',
    type: 'choice',
    title: '法人形態は何ですか？',
    options: [
      { value: '株式会社', label: '株式会社' },
      { value: '合同会社', label: '合同会社' },
      { value: '個人事業主', label: '個人事業主' },
      { value: 'その他', label: 'その他' },
    ],
  },
  {
    key: 'q4',
    type: 'select',
    title: '本社所在地はどこですか？',
    placeholder: '都道府県を選択してください',
    options: prefectures.map((p) => ({ value: p, label: p })),
  },
  {
    key: 'q5',
    type: 'choice',
    title: '100万円以上のIT投資を検討していますか？',
    options: yesNo,
  },
  {
    key: 'q6',
    type: 'choice',
    title: '400万円以上の設備投資を検討していますか？',
    options: yesNo,
  },
  {
    key: 'q7',
    type: 'choice',
    title: '1,000万円以上の大規模設備投資を検討していますか？',
    options: yesNo,
  },
  {
    key: 'q8',
    type: 'choice',
    title: '雇用保険に加入していますか？',
    options: yesNo,
  },
  {
    key: 'q9',
    type: 'choice',
    title: 'これから女性従業員の出産予定はありますか？',
    options: yesNo,
  },
  {
    key: 'q10',
    type: 'choice',
    title: '60歳以上の従業員を雇用していますか／雇用予定はありますか？',
    options: yesNo,
  },
];

export default function DiagnosePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answer>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadAnswers();
    if (stored) setAnswers(stored);
    setHydrated(true);
  }, []);

  const total = questions.length;
  const q = questions[step];
  const current = answers[q.key];

  const persist = (next: Partial<Answer>) => {
    setAnswers(next);
    saveAnswers(next);
  };

  const advance = () => {
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      router.push('/result');
    }
  };

  const handleChoice = (value: string) => {
    const next = { ...answers, [q.key]: value };
    persist(next);
    setTimeout(advance, 150);
  };

  const handleSelectChange = (value: string) => {
    persist({ ...answers, [q.key]: value });
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  if (!hydrated) {
    return (
      <main className="flex-1 flex items-center justify-center bg-blue-50 px-6">
        <p className="text-gray-500">読み込み中...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-blue-50 py-8 sm:py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <ProgressBar current={step + 1} total={total} />
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-10">
          <p className="text-sm font-semibold text-blue-600 mb-2">
            Q{step + 1}.
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 leading-relaxed">
            {q.title}
          </h1>

          {q.type === 'choice' ? (
            <div className="space-y-3">
              {q.options.map((opt) => {
                const selected = current === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleChoice(opt.value)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all font-medium ${
                      selected
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-6">
              <select
                value={(current as string) ?? ''}
                onChange={(e) => handleSelectChange(e.target.value)}
                className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 bg-white text-gray-900 font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition"
              >
                <option value="" disabled>
                  {q.placeholder}
                </option>
                {q.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <Button
                onClick={advance}
                disabled={!current}
                size="lg"
                className="w-full"
              >
                次へ
              </Button>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-start">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={step === 0}
          >
            ← 戻る
          </Button>
        </div>
      </div>
    </main>
  );
}
