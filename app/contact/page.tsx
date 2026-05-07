'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { isComplete, loadAnswers } from '@/lib/storage';

type FormState = {
  company: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
};

const initial: FormState = {
  company: '',
  name: '',
  email: '',
  phone: '',
  message: '',
  consent: false,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = loadAnswers();
    if (!isComplete(stored)) {
      router.replace('/diagnose');
      return;
    }
    setReady(true);
  }, [router]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.company.trim()) next.company = '会社名を入力してください';
    if (!form.name.trim()) next.name = '担当者名を入力してください';
    if (!form.email.trim()) next.email = 'メールアドレスを入力してください';
    else if (!emailPattern.test(form.email)) next.email = 'メールアドレスの形式が正しくありません';
    if (!form.phone.trim()) next.phone = '電話番号を入力してください';
    if (!form.consent) next.consent = '個人情報の取り扱いに同意してください';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const answers = loadAnswers();
    console.log('[contact] submission', { ...form, answers });
    router.push('/thanks');
  };

  if (!ready) {
    return (
      <main className="flex-1 flex items-center justify-center bg-blue-50 px-6">
        <p className="text-gray-500">読み込み中...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-blue-50 py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            お問い合わせ
          </h1>
          <p className="text-gray-600">
            ご入力いただいた情報をもとに、3営業日以内に担当者よりご連絡いたします。
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-10 space-y-6"
          noValidate
        >
          <Field
            label="会社名"
            required
            error={errors.company}
            input={
              <input
                type="text"
                value={form.company}
                onChange={(e) => update('company', e.target.value)}
                className={inputCls(!!errors.company)}
                placeholder="株式会社〇〇"
              />
            }
          />
          <Field
            label="担当者名"
            required
            error={errors.name}
            input={
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className={inputCls(!!errors.name)}
                placeholder="山田 太郎"
              />
            }
          />
          <Field
            label="メールアドレス"
            required
            error={errors.email}
            input={
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className={inputCls(!!errors.email)}
                placeholder="example@example.com"
              />
            }
          />
          <Field
            label="電話番号"
            required
            error={errors.phone}
            input={
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                className={inputCls(!!errors.phone)}
                placeholder="03-1234-5678"
              />
            }
          />
          <Field
            label="ご相談内容"
            error={errors.message}
            input={
              <textarea
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                rows={5}
                className={inputCls(false)}
                placeholder="ご相談内容をご記入ください（任意）"
              />
            }
          />

          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => update('consent', e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold">個人情報の取り扱い</span>に同意します。ご入力いただいた情報は、お問い合わせ対応の目的でのみ使用いたします。
              </span>
            </label>
            {errors.consent && (
              <p className="mt-2 text-sm text-red-600">{errors.consent}</p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={submitting}
          >
            {submitting ? '送信中...' : '送信する'}
          </Button>
        </form>
      </div>
    </main>
  );
}

function inputCls(hasError: boolean) {
  return `w-full px-4 py-3 rounded-lg border-2 bg-white text-gray-900 focus:outline-none transition ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
      : 'border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200'
  }`;
}

function Field({
  label,
  required,
  error,
  input,
}: {
  label: string;
  required?: boolean;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-2">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
        {!required && (
          <span className="ml-2 text-xs font-normal text-gray-500">（任意）</span>
        )}
      </label>
      {input}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
