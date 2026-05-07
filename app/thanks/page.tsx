'use client';

import { useEffect } from 'react';
import { LinkButton } from '@/components/Button';
import { clearAnswers } from '@/lib/storage';

export default function ThanksPage() {
  useEffect(() => {
    clearAnswers();
  }, []);

  return (
    <main className="flex-1 bg-blue-50 flex items-center px-4 sm:px-6 py-16 sm:py-24">
      <div className="max-w-xl mx-auto w-full bg-white rounded-2xl shadow-sm p-8 sm:p-12 text-center">
        <div
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center"
          aria-hidden
        >
          <svg
            className="w-10 h-10 text-emerald-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          お問い合わせありがとうございます
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          内容を確認のうえ、3営業日以内に
          <br className="sm:hidden" />
          担当者よりご連絡いたします。
          <br />
          今しばらくお待ちください。
        </p>
        <LinkButton href="/" size="lg" className="w-full sm:w-auto">
          トップに戻る
        </LinkButton>
      </div>
    </main>
  );
}
