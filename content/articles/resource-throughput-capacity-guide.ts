import type { HandwrittenArticle } from './types.ts'

export const resourceThroughputCapacityGuideArticle = {
  slug: 'resource-throughput-capacity-guide',
  title: '共有原料と搬送上限から工場の最大台数を決める',
  description: '複数レシピの共有原料、ベルト定格、配管需要を同じ収支式へ置き、機械を何台まで動かせるかを計算して不足箇所を診断します。',
  publishedDate: '2026-10-20',
  updatedDate: '2026-10-20',
  versionNotice: 'レシピと搬送設備の数値はPlanner同梱の1.1.xデータを使った計算例です。現行ゲームの実流量や詰まり方を測った結果ではありません。ゲームのバージョンと設備表示を記録し、実配置で再確認してください。',
  sections: [
    { heading: '設備を増やす前に制約を一つの式へ置く', paragraphs: [
      '同じ原料を複数ラインが使う場合は、各ラインの消費量を合計し、供給量以下に収めます。基本形は「消費量の合計 ≤ 消費点に実際に届く供給量」です。供給量はノードや配管の公称値ではなく、採鉱機・上流製造・ベルト分岐などを通過した後に届く量として扱います。',
      'Planner同梱の1.1.x標準レシピでは、AIリミッターの組立機1台は高速ワイヤー20個を12秒ごとに使うため、毎分100個を消費します。高速コネクターの製造機1台は56個を16秒ごとに使うため、毎分210個です。AをAIリミッターの台数、Hを高速コネクターの台数とし、共有供給を仮に500個/分とすると、100A + 210H ≤ 500です。A=4なら残りは100個/分で、高速コネクターを追加できる台数は0台です。混合例のA=2、H=1なら消費は410個/分、残りは90個/分です。500個/分は説明用の仮定で、ゲーム内測定値ではありません。',
    ], tables: [{ caption: '共有入力を数える表（1.1.x標準レシピ、100%クロック）', headers: ['消費先', '1台あたりの高速ワイヤー消費', '台数', '合計消費'], rows: [
      ['AIリミッター', '100個/分', 'A', '100A個/分'],
      ['高速コネクター', '210個/分', 'H', '210H個/分'],
      ['その他の用途', '実際の総消費量', '—', 'O個/分'],
      ['仮定する共有供給', '500個/分', '—', '消費合計 100A + 210H + O ≤ 500個/分'],
    ]}] },
    { heading: 'ベルト上限は上流レシピから逆算する', paragraphs: [
      'ネジを240個/min必要とする重量モジュラー・フレームの例では、1.1.xデータ上の必要量240個/minを搬送機の表示定格と照合します。Mk.3ベルトの公称270個/minを仮定すると名目余裕は30個/minです。分岐先や上流の混合搬送があればその消費も差し引きます。公称値を満たしていても、実際の搬送試験をしたことにはなりません。',
      '配管では「設備台数 × 1台あたりの液体投入量」を先に求めます。溶融モジュラー・フレームのPlanner例は窒素37.5 m³/min/台なので、N台なら37.5N m³/minです。共通幹線を流れる別消費を足し、パイプの表示上限と比較します。上限と実流量を同じ数字として扱わないでください。',
    ] },
    { heading: '計算を現地の失速原因へつなげる', paragraphs: [
      '同じ出力目標でPlannerの供給・設備台数を固定してから、現地では搬送路ごとに流量の出入りを記録します。上流の総量が足りないのか、共有後の配分が偏るのか、搬送路の定格に近づきすぎたのかを分けるためです。複数のベルトや配管を一度に付け替えると原因が分からなくなるため、変更は一つずつにします。',
    ], lists: [{ ordered: true, items: [
      '消費設備を一つずつ止め、上流供給が戻るかを見る。戻るなら供給量か共有配分が候補です。',
      '供給量は足りているのに末端だけ不足するなら、分岐より前後で搬送路の通過量と詰まりを比較します。',
      'ベルトや配管を大型化した時だけ改善するなら、公称定格に対する余裕と合流点を再計算します。',
      '同じ変更を元に戻して症状が再現するか試す。再現しない場合は、レシピ、クロック、入力在庫など別条件を記録します。',
    ]}] },
    { heading: '書き残すべき条件', paragraphs: [
      '再利用する計算には、ゲーム/Plannerデータの版、レシピ名、クロック、1台あたり投入量、稼働台数、他の共有消費、供給地点、搬送設備の種類を併記します。サンプル供給500個/minやベルト定格の計算は条件付きの例です。著者が現行ゲームで設備を設置・計測した結果ではありません。実測した場合は観測区間、空の時間、計器の表示単位も一緒に記録します。',
    ] },
  ],
  references: { heading: '数値の出どころ', links: [
    { label: 'Satisfactory Planner: bundled recipes and data scope', href: 'https://github.com/mikirice/satisfactory-planner/blob/main/data-source/DATA_SOURCES.md' },
    { label: 'Satisfactory Wiki: Conveyor Belts', href: 'https://satisfactory.wiki.gg/wiki/Conveyor_Belt' },
    { label: 'Satisfactory Wiki: Pipelines', href: 'https://satisfactory.wiki.gg/wiki/Pipeline' },
  ]},
  relatedItemIds: [],
  relatedArticleSlugs: ['shared-circuit-board-computer-feedstock-budget', 'aluminum-production-guide', 'packaged-nitrogen-empty-fluid-tank-circulation-planning'],
} as const satisfies HandwrittenArticle
