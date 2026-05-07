const features = [
  {
    icon: '⏱️',
    title: '2分で完了',
    description: 'たった10問の質問に答えるだけ。スマホからでも簡単に診断できます。',
  },
  {
    icon: '💰',
    title: '最大1,000万円超',
    description: 'ものづくり補助金・事業再構築補助金など大型の補助金にも対応。',
  },
  {
    icon: '👨‍💼',
    title: '専門家への相談も可能',
    description: '診断後は補助金に詳しい専門家への無料相談もご用意しています。',
  },
];

export function Features() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            選ばれる3つの理由
          </h2>
          <p className="text-gray-600">
            複雑な補助金制度を、誰でもわかりやすく
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-blue-50 rounded-2xl p-8 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-5xl mb-4" aria-hidden>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
