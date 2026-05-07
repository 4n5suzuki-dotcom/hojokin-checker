import type { Subsidy } from '@/data/subsidies';

const probabilityStyle = {
  high: { label: '受給確率: 高', cls: 'bg-emerald-100 text-emerald-800' },
  medium: { label: '受給確率: 中', cls: 'bg-amber-100 text-amber-800' },
  low: { label: '受給確率: 低', cls: 'bg-gray-100 text-gray-700' },
} as const;

export function SubsidyCard({ subsidy }: { subsidy: Subsidy }) {
  const p = probabilityStyle[subsidy.probability];
  return (
    <article className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
          {subsidy.name}
        </h3>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${p.cls}`}
        >
          {p.label}
        </span>
      </div>
      <p className="text-blue-600 font-bold text-lg mb-3">{subsidy.maxAmount}</p>
      <p className="text-gray-600 leading-relaxed">{subsidy.description}</p>
    </article>
  );
}
