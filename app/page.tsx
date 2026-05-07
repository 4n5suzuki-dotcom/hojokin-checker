import Link from 'next/link';
import { LinkButton } from '@/components/Button';
import { Features } from '@/components/Features';
import { Hero } from '@/components/Hero';

export default function Home() {
  return (
    <>
      <Hero />
      <Features />

      <section className="py-16 sm:py-24 bg-blue-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              補助金と助成金の違い
            </h2>
            <p className="text-gray-600">それぞれの特徴を知って、最適な制度を選びましょう</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4">
                補助金
              </h3>
              <dl className="space-y-3 text-sm sm:text-base">
                <div>
                  <dt className="font-semibold text-gray-900">管轄</dt>
                  <dd className="text-gray-600">主に経済産業省・自治体</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">受給金額</dt>
                  <dd className="text-gray-600">数百万円〜数億円と高額</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">受給難易度</dt>
                  <dd className="text-gray-600">審査あり・採択率はまちまち</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">主な目的</dt>
                  <dd className="text-gray-600">事業拡大・設備投資・DXなど</dd>
                </div>
              </dl>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4">
                助成金
              </h3>
              <dl className="space-y-3 text-sm sm:text-base">
                <div>
                  <dt className="font-semibold text-gray-900">管轄</dt>
                  <dd className="text-gray-600">主に厚生労働省</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">受給金額</dt>
                  <dd className="text-gray-600">数十万円〜数百万円</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">受給難易度</dt>
                  <dd className="text-gray-600">要件を満たせば原則受給可</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">主な目的</dt>
                  <dd className="text-gray-600">雇用維持・人材育成・働き方改革</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ご利用の流れ
            </h2>
            <p className="text-gray-600">3ステップでカンタンに利用できます</p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: 1, title: '質問に回答', desc: '10問の簡単な質問に答えていただきます。' },
              { n: 2, title: '該当補助金を確認', desc: '診断結果から該当する補助金を確認できます。' },
              { n: 3, title: '専門家に相談（任意）', desc: '気になる補助金は専門家への相談も可能です。' },
            ].map((s) => (
              <li
                key={s.n}
                className="relative bg-white border border-gray-200 rounded-2xl p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white text-xl font-bold mb-4">
                  {s.n}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
          <div className="text-center mt-12">
            <LinkButton href="/diagnose" size="lg" className="w-full sm:w-auto">
              無料診断を始める →
            </LinkButton>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-12 mt-auto">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-white font-bold mb-2">補助金診断（仮）</p>
              <p className="text-sm leading-relaxed">
                中小企業・個人事業主向けの補助金・助成金診断サービスです。
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-white font-bold mb-2">運営者情報</p>
              <p className="text-sm">株式会社サンプル（仮）</p>
              <p className="text-sm">東京都〇〇区〇〇 1-2-3（仮）</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
            <ul className="flex flex-wrap gap-6">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  利用規約
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  特定商取引法に基づく表記
                </Link>
              </li>
            </ul>
            <p className="text-xs">© 2026 補助金診断（プロトタイプ）</p>
          </div>
        </div>
      </footer>
    </>
  );
}
