export type Subsidy = {
  id: string;
  name: string;
  maxAmount: string;
  description: string;
  probability: 'high' | 'medium' | 'low';
};

export const subsidies = {
  it: {
    id: 'it',
    name: 'IT導入補助金',
    maxAmount: '最大450万円',
    description: 'ITツール導入による業務効率化・DX推進を支援',
    probability: 'high' as const,
  },
  monozukuri: {
    id: 'monozukuri',
    name: 'ものづくり補助金',
    maxAmount: '最大1,250万円',
    description: '中小企業の革新的サービス開発・試作品開発を支援',
    probability: 'medium' as const,
  },
  saikouchiku: {
    id: 'saikouchiku',
    name: '事業再構築補助金',
    maxAmount: '最大1.5億円',
    description: 'ポストコロナ時代の経済社会変化に対応する事業再構築',
    probability: 'medium' as const,
  },
  ryouritsu: {
    id: 'ryouritsu',
    name: '両立支援等助成金',
    maxAmount: '最大72万円',
    description: '仕事と育児の両立支援に関する取組を支援',
    probability: 'high' as const,
  },
  koureisha: {
    id: 'koureisha',
    name: '65歳超雇用推進助成金',
    maxAmount: '最大160万円',
    description: '65歳以上の高年齢者の雇用推進を支援',
    probability: 'high' as const,
  },
} satisfies Record<string, Subsidy>;
