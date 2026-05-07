import { LinkButton } from './Button';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="max-w-5xl mx-auto px-6 py-20 sm:py-28 lg:py-32 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
          中小企業・個人事業主向け 簡単診断サービス
        </span>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
          2分で完了！
          <br className="sm:hidden" />
          あなたが受給できる
          <br />
          <span className="text-blue-600">補助金</span>がわかる無料診断
        </h1>
        <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          10問の簡単な質問に答えるだけで、利用できる可能性のある補助金・助成金を診断します。
        </p>
        <LinkButton href="/diagnose" size="lg" className="w-full sm:w-auto">
          無料診断を始める →
        </LinkButton>
        <p className="mt-4 text-sm text-gray-500">登録不要・完全無料</p>
      </div>
    </section>
  );
}
