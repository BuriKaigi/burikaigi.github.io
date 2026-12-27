// BuriKaigi 2027 の開催情報。1 件だけの設定値なので Content Collections ではなくここに置く。
// URL 系は確定したら値を入れる（undefined の間はボタン・リンクを出さない）。
export const conference = {
  year: 2027,
  days: ['2027-01-08', '2027-01-09'],
  venue: {
    name: '富山国際会議場',
    address: '富山県富山市大手町1番2号',
    mapUrl: 'https://maps.app.goo.gl/PN7ezeu4XtBsWrx37',
    /** Google マップの「共有 → 地図を埋め込む」で取得した iframe の src */
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3199.293058081478!2d137.21095499999998!3d36.691495100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5ff79089c7935b2b%3A0x9f025570df322b16!2z5a-M5bGx5Zu96Zqb5Lya6K2w5aC0IOWkp-aJi-eUuuODleOCqeODvOODqeODoA!5e0!3m2!1sja!2sjp!4v1796214554920!5m2!1sja!2sjp',
    /** 開催情報欄の「アクセス」 */
    access: {
      train: ['富山駅から徒歩約 15 分（城址大通りを南へ約 1.2 km）', '市内電車（環状線）で約 7 分、「国際会議場前」下車'],
      car: ['北陸自動車道「富山IC」から約 15 分', '駐車場は周辺のコインパーキングをご利用ください'],
    },
  },
  /** 開催情報欄の「参加対象」 */
  audience: ['IT 技術を学びたいすべてのエンジニア', '実践的な知識を深めたい方', '初心者・学生も歓迎'],
  /** 開催情報欄の「参加費」 */
  fee: ['無料', '事前登録制（connpass）', '2 日間の参加も、1 日だけの参加も可能'],
  lead: '年に一度、寒ブリの季節に、ソフトウェア開発・IT の最前線に立つエキスパートを全国から北陸へお招きし、技術の旬を持ち寄るカンファレンスです。',
  /** 参加申し込み（connpass など）。設定するとヘッダーに申し込みボタンを出す */
  registrationUrl: 'https://toyama-eng.connpass.com/event/411004/' as string | undefined,
  /** タイムテーブル（fortee など）。設定するとヘッダーと「BuriKaigiとは？」にリンクを出す */
  timetableUrl: 'https://fortee.jp/burikaigi-2027/timetable' as string | undefined,
  x: 'burikaigi',
  /**
   * スポンサー募集中の告知。設定するとスポンサーが 0 件でもスポンサー欄を出し、その先頭に表示する。
   * 募集が終わったら undefined にする
   */
  sponsorRecruitment: undefined as
    | { deadline: string; formUrl: string; documentUrl?: string; newsUrl?: string }
    | undefined,
  /** ハッシュタグ（# なし）。ヒーローの日付・会場の下に X の検索リンクとして出す */
  hashtag: 'burikaigi',
  /**
   * 「BuriKaigiとは？」の上に大きく出す告知リンク（CFP 募集中など）。この順に並べる。
   * 終わったものは配列から消す
   */
  highlights: [
    {
      label: '参加申し込み受付中',
      href: 'https://toyama-eng.connpass.com/event/411004/',
    },
    {
      // 一般枠と学生枠で申し込み先が分かれるため、両方を載せたお知らせに送る
      label: '懇親会 参加申し込み受付中',
      href: '/news/2026-12-22/',
    },
  ] as { label: string; href: string; note?: string }[],
} as const;

// 'YYYY-MM-DD' を日付表示用に分解する。タイムゾーンの影響を受けないよう UTC で曜日を求める。
const WEEKDAYS_EN = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const;
const WEEKDAYS_JA = ['日', '月', '火', '水', '木', '金', '土'] as const;

export type DayParts = {
  year: number;
  month: number;
  day: number;
  weekdayEn: (typeof WEEKDAYS_EN)[number];
  weekdayJa: (typeof WEEKDAYS_JA)[number];
};

export const toDayParts = (iso: string): DayParts => {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return { year, month, day, weekdayEn: WEEKDAYS_EN[weekday], weekdayJa: WEEKDAYS_JA[weekday] };
};
