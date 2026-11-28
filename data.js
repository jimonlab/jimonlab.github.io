// お金の記録のデータ(10万円単位で丸める。年ごと=各年の年末の値、今年は最新の記録日の値)
// dividend が null の年は配当の棒を出さない(記録がない年)
// 出どころ:
//   2019〜2025年 … 資産運用/08_資産推移/グラフ/2019-2026_資産推移_年次.png の年ごとの合計
//                  (楽天証券はアプリのグラフからの読み取り値、ほかの口座は今の口座比率からの推定を含む概算)
//   2026年       … 資産運用/08_資産推移/資産推移.csv(2026-11-03 合計 34,670,049円)
//                  資産運用/00_ダッシュボード.md(年間受取配当見込み 税引前 485,259円)
window.ASSET_ASOF = '2026-11-03';
window.ASSET_HISTORY = [
  { year: 2019, total: 600000, dividend: null },
  { year: 2020, total: 3600000, dividend: null },
  { year: 2021, total: 7600000, dividend: null },
  { year: 2022, total: 8700000, dividend: null },
  { year: 2023, total: 13100000, dividend: null },
  { year: 2024, total: 19900000, dividend: null },
  { year: 2025, total: 28500000, dividend: null },
  { year: 2026, total: 34700000, dividend: 500000 }
];
