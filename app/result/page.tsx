'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { LinkButton } from '@/components/Button';
import { SubsidyCard } from '@/components/SubsidyCard';
import { diagnose } from '@/lib/diagnose';
import { isComplete, loadAnswers } from '@/lib/storage';

export default function ResultPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [answersValid, setAnswersValid] = useState(false);
  const [answers, setAnswers] = useState(loadAnswers());

  useEffect(() => {
    const stored = loadAnswers();
    if (!isComplete(stored)) {
      router.replace('/diagnose');
      return;
    }
    setAnswers(stored);
    setAnswersValid(true);
    setReady(true);
  }, [router]);

  const subsidies = useMemo(() => {
    if (!answersValid || !isComplete(answers)) return [];
    return diagnose(answers);
  }, [answers, answersValid]);

  if (!ready) {
    return (
      <main className="flex-1 flex items-center justify-center bg-blue-50 px-6">
        <p className="text-gray-500">診断結果を表示中...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-blue-50 py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            診断完了
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            診断結果
          </h1>
          <p className="text-gray-600">
            あなたの回答から、以下の補助金・助成金が該当する可能性があります。
          </p>
        </div>

        {subsidies.length > 0 ? (
          <>
            <div className="bg-white border border-blue-200 rounded-xl p-4 sm:p-5 mb-8 text-center">
              <p className="text-gray-700">
                該当する補助金が
                <span className="text-2xl font-bold text-blue-600 mx-2">
                  {subsidies.length}
                </span>
                件 見つかりました
              </p>
            </div>
            <div className="space-y-4 sm:space-y-6 mb-12">
              {subsidies.map((s) => (
                <SubsidyCard key={s.id} subsidy={s} />
              ))}
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl p-8 sm:p-12 text-center mb-12 shadow-sm">
            <div className="text-5xl mb-4" aria-hidden>
              🔍
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              該当する補助金が見つかりませんでした
            </h2>
            <p className="text-gray-600 leading-relaxed">
              現在の条件では該当する補助金が見つかりませんでした。
              <br />
              条件変更や専門家相談をご検討ください。
            </p>
          </div>
        )}

        <div className="bg-blue-600 rounded-2xl p-8 sm:p-10 text-center text-white shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold mb-3">
            もっと詳しく知りたいですか？
          </h2>
          <p className="text-blue-50 mb-6 leading-relaxed">
            補助金の申請には専門知識が必要です。
            <br className="hidden sm:block" />
            まずは無料で専門家にご相談ください。
          </p>
          <LinkButton
            href="/contact"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            詳細を相談する →
          </LinkButton>
        </div>

        <div className="text-center mt-8">
          <LinkButton href="/diagnose" variant="ghost" size="md">
            診断をやり直す
          </LinkButton>
        </div>
      </div>
    </main>
  );
}
