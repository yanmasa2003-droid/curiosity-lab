'use strict';
const LAB_GROUPS=[{"name":"社会と制度","en":"SOCIETY","ink":"#174f58","bg":"#d5ece8","image":"city"},{"name":"言葉と対話","en":"WORDS","ink":"#714c68","bg":"#f1e0eb","image":"writing"},{"name":"歴史と文化","en":"HISTORY","ink":"#805337","bg":"#f1e2cf","image":"history"},{"name":"芸術とデザイン","en":"ART","ink":"#4b4e8c","bg":"#e5e4f7","image":"tools"},{"name":"暮らしと料理","en":"EVERYDAY","ink":"#946039","bg":"#f7ead7","image":"kitchen"},{"name":"心理とデータ","en":"MIND","ink":"#805260","bg":"#f2e1dc","image":"forest"},{"name":"自然と生きもの","en":"NATURE","ink":"#416b44","bg":"#e2edda","image":"forest"},{"name":"科学と偶然","en":"SCIENCE","ink":"#386c88","bg":"#e1eef5","image":"ocean"}];
const LAB_EXPERIMENTS=[
 {
 "id": "pivot-playground",
 "group": "科学と偶然",
 "title": "支点を５つ置いたら？",
 "short": "好きな場所を固定して、シーソーや関節人形に力を加えてみよう。",
 "article": "wave",
 "controls": [
  {
   "key": "mode",
   "label": "模型",
   "type": "select",
   "options": [
    "シーソー",
    "関節人形"
   ],
   "value": 0
  }
 ],
 "preset": {
  "mode": 0
 },
 "prompt": "「左右の力がつり合う」から始めて、片方の力点を支点に近づけてみましょう。力の強さを変えなくても傾きます。",
 "explain": "板を回そうとする効果（モーメント）は、力の向きと支点からの距離で変わります。向きの異なる回転の効果が同じなら、回転はつり合います。離れた２点を固定した硬い板は回れません。関節人形では、固定していない関節に動きが残ることがあります。",
 "limit": "ピンは空間に固定されます。板の角度と移動量はモーメントと合力を見比べるための表示です。人形は長さを保つ棒の模型で、位置の変化を近似しています。重さ、筋肉、関節の可動域、床との接触は省略しています。",
 "references": [
  {
   "name": "小学校第６学年 てこのしくみとはたらき（三条市）",
   "url": "https://www.city.sanjo.niigata.jp/material/files/group/29/teaching_plan_6.pdf",
   "language": "ja"
  }
 ],
 "checked": "2026-11-25"
},
 {
  "id": "seat-formulas",
  "group": "社会と制度",
  "title": "同じ票を、二つの式で数える",
  "short": "票を固定して割り方だけ変える。",
  "article": "seat-rounding",
  "controls": [
   {
    "key": "a",
    "label": "Aの票",
    "min": 1,
    "max": 100,
    "value": 54,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "Bの票",
    "min": 1,
    "max": 100,
    "value": 33,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "c",
    "label": "Cの票",
    "min": 1,
    "max": 100,
    "value": 13,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "n",
    "label": "議席数",
    "min": 1,
    "max": 20,
    "value": 4,
    "unit": "席",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "4議席でCが議席を得る方式を見つけてください。次に定数を1にして違いを比べます。",
  "explain": "各枠で全党の商を比べます。すでに取った議席を k とすると、ドント式は k＋1、サンラグ式は 2k＋1 で得票を割るため、同じ票でも次の順位が変わります。",
  "limit": "架空の3グループのモデルです。商が同点なら A→B→C の順。選挙法上の要件は扱いません。",
  "preset": {
   "n": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "meal-window",
  "group": "暮らしと料理",
  "title": "給食の見え方を、一日から一週間へ",
  "short": "一日の記録と五日の平均を並べる。",
  "article": "meal-snapshot",
  "controls": [
   {
    "key": "series",
    "label": "献立の週",
    "options": [
     "日によって違う週",
     "そろった週"
    ],
    "value": 0,
    "type": "select"
   },
   {
    "key": "day",
    "label": "注目する曜日",
    "min": 1,
    "max": 5,
    "value": 1,
    "unit": "日目",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "一日目の差を確認し、週の平均と見比べてください。",
  "explain": "表示した架空の週は、毎日の振れが違っても平均は同じです。ほかの日をクリックする代わりに、曜日のつまみを動かして観察範囲がどう変わるか確かめられます。",
  "limit": "指数は理解のための架空の値です。実際の給食の重量、栄養量、必要量、献立の評価は表しません。",
  "preset": {
   "series": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "sound-sync",
  "group": "芸術とデザイン",
  "title": "箱が床に触れたのは、どの音？",
  "short": "同じ動きに、違う素材とタイミングを合わせる。",
  "article": "foley-cues",
  "controls": [
   {
    "key": "offset",
    "label": "接触から音までのずれ",
    "min": -300,
    "max": 300,
    "value": 0,
    "unit": " ms",
    "step": 25,
    "type": "range"
   },
   {
    "key": "material",
    "label": "音の響き",
    "options": [
     "短い打音",
     "低い響き"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "0 msで再生したら、前後200 msでも再生してみてください。",
  "explain": "接触する見た目は同じで、音の発生時刻と響きだけを変えます。タイミングをずらすと、音が接触と一緒に感じられるか比べられます。",
  "limit": "音はラボで合成した作例です。端末の再生遅延があり、知覚を精密に測定する機器ではありません。",
  "preset": {
   "offset": 225,
   "material": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "repair-identity",
  "group": "歴史と文化",
  "title": "全部の木を替えたら、同じ門？",
  "short": "残したいものを選んで、修理の前後を比べる。",
  "article": "joinery-memory",
  "controls": [
   {
    "key": "changed",
    "label": "交換した部材",
    "min": 0,
    "max": 8,
    "value": 2,
    "unit": "点",
    "step": 1,
    "type": "range"
   },
   {
    "key": "design",
    "label": "形",
    "options": [
     "元の形を保つ",
     "形を変更する"
    ],
    "value": 0,
    "type": "select"
   },
   {
    "key": "records",
    "label": "修理記録",
    "options": [
     "公開する",
     "残っていない"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "8点すべて替えた状態を残し、形だけ変えて、同じ門と思うか比べてください。",
  "explain": "部材の量は数えられます。建物の形、利用の継続、工事の記録は別の手掛かりです。どの連続性を重視するかによって、同じ建物かという答えが変わります。",
  "limit": "架空の門を使った思考実験です。部材の内訳は記号化しており、文化財の認定基準や工法は扱いません。",
  "preset": {
   "changed": 8
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "sample-evidence",
  "group": "科学と偶然",
  "title": "小惑星の粒、ラベルが消えると？",
  "short": "観測方法と出どころの組み合わせを変える。",
  "article": "asteroid-samples",
  "controls": [
   {
    "key": "mode",
    "label": "観測方法",
    "options": [
     "遠隔観測",
     "現地の探査機",
     "地球で試料を分析"
    ],
    "value": 2,
    "type": "select"
   },
   {
    "key": "label",
    "label": "試料の採取場所",
    "options": [
     "記録あり",
     "記録なし"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "分析方法を固定し、採取場所の記録だけ変えます。どの問いの結果が変わりますか。",
  "explain": "現物の成分分析、天体の地図づくり、観測地点との照合は別の操作です。現物と地図の両方を得ても、どの場所と対応するかには採取記録が役立ちます。",
  "limit": "観測の分担を見るための模型です。探査機や遠隔機器が測れる量は実際には装備・波長・試料で変わります。",
  "preset": {
   "label": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "archive-chain",
  "group": "歴史と文化",
  "title": "その声、検索で見つけられる？",
  "short": "音源が残った後に、聴けるまでの条件を変える。",
  "article": "archival-voice",
  "controls": [
   {
    "key": "meta",
    "label": "名前の目録",
    "options": [
     "あり",
     "なし"
    ],
    "value": 0,
    "type": "select"
   },
   {
    "key": "access",
    "label": "視聴条件",
    "options": [
     "公開",
     "館内のみ"
    ],
    "value": 0,
    "type": "select"
   },
   {
    "key": "place",
    "label": "調べる場所",
    "options": [
     "自宅",
     "所蔵館"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "音源は同じまま、公開範囲と目録を一つずつ変えてください。",
  "explain": "音をファイルにするだけで、すべての人が名前で検索して再生できるとは限りません。検索用の目録と公開範囲はそれぞれ別の条件です。",
  "limit": "架空の音源1点を名前で検索するモデルです。実際の図書館にはさまざまな利用条件や別の検索方法があります。",
  "preset": {
   "meta": 1,
   "access": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "painted-highlight",
  "group": "芸術とデザイン",
  "title": "明るい二点で、丸く見える？",
  "short": "輪郭と背景を動かし、反射の見え方を比べる。",
  "article": "painted-pearl",
  "controls": [
   {
    "key": "background",
    "label": "背景の明るさ",
    "min": 20,
    "max": 160,
    "value": 24,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "highlight",
    "label": "上の反射の強さ",
    "min": 0,
    "max": 100,
    "value": 90,
    "unit": "%",
    "step": 1,
    "type": "range"
   },
   {
    "key": "outline",
    "label": "輪郭",
    "options": [
     "隠す",
     "描く"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "まず背景だけを動かし、次に反射を弱くします。いちばん丸く見える条件を残してみてください。",
  "explain": "暗い背景と明るい反射は、材質や丸みを考える手掛かりになります。反射を残したまま輪郭や地の明るさを変えると、それぞれの手掛かりを比較できます。",
  "limit": "ラボが描いた点と線の作例です。フェルメールの絵の模写や光沢の物理シミュレーションではありません。",
  "preset": {
   "background": 125,
   "outline": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "seats",
  "group": "社会と制度",
  "title": "その票は、何議席になる？",
  "short": "票を動かして、小さな議会をつくる。",
  "article": "money",
  "controls": [
   {
    "key": "a",
    "label": "Aの票",
    "min": 1,
    "max": 100,
    "value": 45,
    "unit": "票",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "Bの票",
    "min": 1,
    "max": 100,
    "value": 35,
    "unit": "票",
    "step": 1,
    "type": "range"
   },
   {
    "key": "c",
    "label": "Cの票",
    "min": 1,
    "max": 100,
    "value": 20,
    "unit": "票",
    "step": 1,
    "type": "range"
   },
   {
    "key": "n",
    "label": "議席の数",
    "min": 3,
    "max": 20,
    "value": 10,
    "unit": "席",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "議席を3席まで減らし、得票の比率と議席の比率を見比べてみましょう。",
  "explain": "ドント式では各得票を1、2、3…で割り、商の大きい順に席を配ります。票数を少しずつ変えても、議席は整数。その丸め方が結果に表れます。下の配分順も見てみてください。",
  "limit": "架空の3グループの教材。商が同点ならA→B→Cを優先する独自ルールです。現実の選挙の同点処理やすべての法的条件は再現しません。",
  "preset": {
   "n": 3
  },
  "references": [
   {
    "name": "国分寺市：ドント式の計算例",
    "url": "https://www.city.kokubunji.tokyo.jp/faq/kurashi/1005242/1005321/1006573.html",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "budget",
  "group": "社会と制度",
  "title": "100枚の予算を、どう配る？",
  "short": "増やすと、どこが減るだろう。",
  "article": "money",
  "controls": [
   {
    "key": "a",
    "label": "学びへの希望",
    "min": 0,
    "max": 100,
    "value": 50,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "公園への希望",
    "min": 0,
    "max": 100,
    "value": 30,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "c",
    "label": "交通への希望",
    "min": 0,
    "max": 100,
    "value": 20,
    "unit": "",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "学びだけを増やしたとき、ほかの配分も眺めてください。",
  "explain": "希望の重みを合計100枚に比例配分しています。合計は増えないので、一つの比率を上げると別の比率が下がります。どれがよいかではなく、同じ資源を分けるときの関係を見る模型です。",
  "limit": "希望値は金額ではありません。すべて0なら均等に配分します。行政の費用・政策効果・幸福度は計算していません。",
  "preset": {
   "a": 90,
   "b": 5,
   "c": 5
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "majority",
  "group": "社会と制度",
  "title": "多数決が、ぐるぐる回る。",
  "short": "Aに勝つB、そのBに勝つのは？",
  "article": "choice",
  "controls": [
   {
    "key": "a",
    "label": "A→B→Cが好きな人",
    "min": 1,
    "max": 15,
    "value": 5,
    "unit": "人",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "B→C→Aが好きな人",
    "min": 1,
    "max": 15,
    "value": 5,
    "unit": "人",
    "step": 1,
    "type": "range"
   },
   {
    "key": "c",
    "label": "C→A→Bが好きな人",
    "min": 1,
    "max": 15,
    "value": 5,
    "unit": "人",
    "step": 1,
    "type": "range"
   },
   {
    "key": "order",
    "label": "最初の対決",
    "options": [
     "A 対 B",
     "B 対 C",
     "C 対 A"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "人数は同じまま、最初の対決だけを変えてみましょう。",
  "explain": "一人ずつの好みが一貫していても、集計した一対一の多数決は循環することがあります。勝った案と残りの案を対決させると、順番によって最後の勝者が変わる例を計算しています。",
  "limit": "架空の好みの算術モデル。同票の対決は引き分けで止めます。人数を変えると循環しない場合もあります。実際の集団の価値判断を採点するものではありません。",
  "preset": {
   "order": 1
  },
  "references": [
   {
    "name": "福島県教育委員会：多数決における一つの矛盾（PDF）",
    "url": "https://www.pref.fukushima.lg.jp/img/kyouiku/attachment/905140.pdf",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "wordorder",
  "group": "言葉と対話",
  "title": "同じ情報、順番だけ変える。",
  "short": "説明を「相手が使う順」に組み替える。",
  "article": "plain",
  "controls": [
   {
    "key": "order",
    "label": "先に伝えるもの",
    "options": [
     "すること → 期限 → 理由",
     "理由 → 期限 → すること",
     "期限 → すること → 理由"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "最初の一文だけを読み、何をすればいいか分かるか比べてみてください。",
  "explain": "情報の内容を変えず、並ぶ順だけを動かします。結論が先だと行動を探しやすい場面があり、理由が先だと背景を考えやすい場面もあります。相手の目的と、いま必要な情報の組合せを考えるための作例です。",
  "limit": "架空の案内文です。万人に最も伝わる順序を測定・判定しているわけではありません。",
  "preset": {
   "order": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "ambiguity",
  "group": "言葉と対話",
  "title": "その「白い」、どこまでかかる？",
  "short": "文の中の、二つの景色を見比べる。",
  "article": "plain",
  "controls": [
   {
    "key": "scope",
    "label": "どんな場面を伝えたい？",
    "options": [
     "女の子の帽子だけ白い",
     "二人とも白い帽子"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "場面を切り替えたら、下に出る言い換えも読んでみましょう。",
  "explain": "「白い帽子の女の子と男の子」という文だけでは、男の子の帽子について何を伝えたいかが曖昧です。図の二つの場面は、言葉を具体的に足して区別できます。分かりやすさは、短さだけでは決まりません。",
  "limit": "意味の範囲を比べる編集部の作例です。文脈や話し方によって解釈が絞られる場合もあります。",
  "preset": {
   "scope": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "framing",
  "group": "言葉と対話",
  "title": "80%成功と、20%失敗。",
  "short": "同じ内訳を、二つの言い方で眺める。",
  "article": "choice",
  "controls": [
   {
    "key": "p",
    "label": "成功した人数",
    "min": 0,
    "max": 100,
    "value": 80,
    "unit": "人",
    "step": 1,
    "type": "range"
   },
   {
    "key": "view",
    "label": "強調する見出し",
    "options": [
     "成功から伝える",
     "失敗から伝える"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "見出しを切り替えても、下の100人は変わらないことを確かめてください。",
  "explain": "同じ結果でも、どちら側を見出しにするかで目に入りやすい情報は変わります。内訳を両方表示すると、見出しから抜け落ちた側も見えます。自分がどんな印象を受けるか、立ち止まって比べてみましょう。",
  "limit": "架空の100人。実際の行動変化や心理効果の大きさは予測しません。個人の性格・偏りの診断にも使いません。",
  "preset": {
   "view": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "localtime",
  "group": "歴史と文化",
  "title": "町ごとに、時計が違ったら。",
  "short": "鉄道の前と後を、時計の模型で比べる。",
  "article": "railtime",
  "controls": [
   {
    "key": "hour",
    "label": "共通の基準時刻",
    "min": 8,
    "max": 18,
    "value": 12,
    "unit": "時",
    "step": 1,
    "type": "range"
   },
   {
    "key": "mode",
    "label": "使う時計",
    "options": [
     "町の太陽を基準にする",
     "共通の時刻にそろえる"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "共通時刻へ切り替え、町ごとの数字がどうなるか比べてください。",
  "explain": "平均太陽時の考え方では、経度15度の差が1時間に相当します。この模型では経度135度を基準に、西の町125度、東の町145度を置きました。共通時刻の採用は、離れた町の予定を合わせるための制度としても見られます。",
  "limit": "架空の町と平均太陽時の模型。季節による均時差や夏時間、歴史上の全地域の制度は再現しません。",
  "preset": {
   "mode": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "barter",
  "group": "歴史と文化",
  "title": "欲しいものが、すれ違う町。",
  "short": "交換をつなぐ「共通の券」を入れてみる。",
  "article": "money",
  "controls": [
   {
    "key": "token",
    "label": "交換の条件",
    "options": [
     "物と物だけで交換",
     "共通の券も受け取る"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "直接交換できる相手と、券を使った受け渡しの違いを見てください。",
  "explain": "パン屋は布、仕立屋は魚、魚屋はパンが欲しいとします。一対一の物々交換では欲しいものが一致しませんが、三人で同時に交換する道はあります。共通の券なら売る時と買う時を分けられる、という条件の違いを比べます。",
  "limit": "架空の交換例です。貨幣の起源が物々交換だけだったと主張するものではありません。券が使えるには受け手の同意などの条件が必要です。",
  "preset": {
   "token": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "evidence",
  "group": "歴史と文化",
  "title": "一枚の記録で、歴史は決まる？",
  "short": "違う時代の資料を、机に並べる。",
  "article": "railtime",
  "controls": [
   {
    "key": "set",
    "label": "机に出す資料",
    "options": [
     "後年の回想だけ",
     "回想と当日の記録",
     "さらに工事記録を重ねる"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "資料を増やすたびに、「開いた」の意味がどう分かれるか眺めてください。",
  "explain": "後年の回想は5月、当日の記録は6月、工事記録は4月を示します。仮設の通行、工事の完成、正式な開通式は同じ日とは限りません。数が多い方を正解とするのではなく、何を記録した資料なのかを読み分ける体験です。",
  "limit": "すべて架空の町と資料。信頼度を点数化せず、資料が食い違う理由の候補を示します。実在の歴史的事件の再現ではありません。",
  "preset": {
   "set": 2
  },
  "references": [
   {
    "name": "国立公文書館：資料の探し方",
    "url": "https://www.archives.go.jp/guide/howtosearch.html",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "rgb",
  "group": "芸術とデザイン",
  "title": "光で、色を調合する。",
  "short": "赤・緑・青を動かして、画面の色をつくる。",
  "article": "color",
  "controls": [
   {
    "key": "r",
    "label": "赤",
    "min": 0,
    "max": 255,
    "value": 80,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "g",
    "label": "緑",
    "min": 0,
    "max": 255,
    "value": 170,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "青",
    "min": 0,
    "max": 255,
    "value": 200,
    "unit": "",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "三つを最大にしてから、一色だけ減らしてみましょう。",
  "explain": "ディスプレイの色は赤・緑・青の成分の組合せとして指定できます。全部0なら黒、全部255なら白です。絵の具を混ぜるときとは違い、光の三成分で色を作る考え方を試せます。",
  "limit": "RGBコード値の模型で、数値は光のエネルギーそのものではありません。見え方は画面設定や周囲の照明でも変わります。",
  "preset": {
   "r": 255,
   "g": 255,
   "b": 255
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "perspective",
  "group": "芸術とデザイン",
  "title": "一本の道を、絵の中に。",
  "short": "消失点を動かして、空間を描いてみる。",
  "article": "color",
  "controls": [
   {
    "key": "x",
    "label": "消失点の横位置",
    "min": 80,
    "max": 520,
    "value": 300,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "y",
    "label": "地平線の高さ",
    "min": 60,
    "max": 200,
    "value": 120,
    "unit": "",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "消失点を端へ寄せ、道の向きが変わる様子を見てください。",
  "explain": "平行な道の縁を、画面上では一つの点へ向かう線として描いています。これは一点透視の作図模型です。地平線と消失点を動かすだけで、同じ平面に奥行きの手がかりが生まれます。",
  "limit": "作図の教材。レンズの歪み、実測寸法、あらゆる視点の投影は計算していません。色の参考映像は視覚を考える補足です。",
  "preset": {
   "x": 130,
   "y": 90
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "composition",
  "group": "芸術とデザイン",
  "title": "主役を、どこへ置こう。",
  "short": "余白と配置で、同じ景色を変える。",
  "article": "lapis",
  "controls": [
   {
    "key": "x",
    "label": "主役の横位置",
    "min": 60,
    "max": 540,
    "value": 300,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "y",
    "label": "主役の縦位置",
    "min": 80,
    "max": 260,
    "value": 180,
    "unit": "",
    "step": 1,
    "type": "range"
   },
   {
    "key": "grid",
    "label": "三分割の補助線",
    "options": [
     "表示する",
     "外す"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "中央と三分割の交点に主役を置いて、印象を比べてください。",
  "explain": "同じ画面でも、主役の位置によって余白や視線の行き先が変わります。三分割の線は配置を考える一つの手がかりです。中央に置くことにも、対称性や強さを感じる場合があります。気に入る配置を、自分の目で探してみましょう。",
  "limit": "美しさの採点はしません。主役と背景は編集部の図形です。三分割がすべての作品の正解という意味ではありません。",
  "preset": {
   "x": 400,
   "y": 210
  },
  "references": [
   {
    "name": "キヤノン：黄金分割・三分割法",
    "url": "https://personal.canon.jp/articles/beginner/glossary/ogombunkatsu",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "packing",
  "group": "暮らしと料理",
  "title": "折り方で、棚は広くなる？",
  "short": "同じ布を、違う長方形にして並べる。",
  "article": "fold",
  "controls": [
   {
    "key": "w",
    "label": "布の横幅",
    "min": 8,
    "max": 25,
    "value": 12,
    "unit": "cm",
    "step": 1,
    "type": "range"
   },
   {
    "key": "h",
    "label": "布の縦幅",
    "min": 8,
    "max": 25,
    "value": 18,
    "unit": "cm",
    "step": 1,
    "type": "range"
   },
   {
    "key": "rotate",
    "label": "置く向き",
    "options": [
     "そのまま",
     "90度回す"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "向きだけを変え、入る枚数と空く場所を比べましょう。",
  "explain": "40×30cmの棚に、同じ長方形を格子状に置きます。横に入る個数と縦に入る個数の積が枚数になります。面積が同じでも、辺の長さと棚の寸法の組合せによって、すき間の残り方が変わります。",
  "limit": "厚みや布の伸びは無視し、全枚同じ向きで並べる模型です。自由な混在配置での最大収納数を求めるものではありません。",
  "preset": {
   "rotate": 1
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "recipe",
  "group": "暮らしと料理",
  "title": "2人分を、5人分にする。",
  "short": "材料の比率を、台所の図でつかむ。",
  "article": "salad",
  "controls": [
   {
    "key": "people",
    "label": "作る人数",
    "min": 1,
    "max": 6,
    "value": 2,
    "unit": "人",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "人数を変えても、材料同士の比率は同じことを確かめてください。",
  "explain": "基準は2人分、きゅうり1本・ツナ70g・しょうゆ小さじ1/2です。人数÷2を各材料に掛けています。分量の計算と、味見して調整する作業は別です。缶や野菜の大きさで、実際の味も変わります。",
  "limit": "既存記事の練習用レシピを比例計算した例です。加熱時間や保存期間を人数倍にする方法ではありません。端数は表示上丸めています。",
  "preset": {
   "people": 5
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "parallel",
  "group": "暮らしと料理",
  "title": "家事は、順番だけで短くなる？",
  "short": "待ち時間に、別の用事を重ねる。",
  "article": "drying",
  "controls": [
   {
    "key": "start",
    "label": "洗濯機を動かし始める時刻",
    "min": 0,
    "max": 30,
    "value": 25,
    "unit": "分後",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "洗濯機を先に動かすと、終わる時刻がどう変わるでしょう。",
  "explain": "衣類整理10分、荷物の準備15分、その二つと洗濯30分が終わったら仕上げ5分、という架空の工程です。洗濯機が動く間に手作業を進めると、待ち時間を重ねられます。計算はmax（洗濯終了、手作業終了）＋5分です。",
  "limit": "所要時間は固定した教材用の値です。実際の洗濯コース・準備時間は異なります。家事の上手さや効率を採点しません。",
  "preset": {
   "start": 0
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "average",
  "group": "心理とデータ",
  "title": "平均は、誰の顔をしている？",
  "short": "一つの大きな数で、代表値を揺らす。",
  "article": "chance",
  "controls": [
   {
    "key": "last",
    "label": "5人目の待ち時間",
    "min": 5,
    "max": 50,
    "value": 6,
    "unit": "分",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "5人目だけを50分へ。平均と中央値の線を見てください。",
  "explain": "五つの待ち時間は2、3、4、5、操作した値です。平均は合計を5で割り、中央値は順に並べた真ん中。極端な一つの値があるとき、どちらがどんな特徴を伝えるかが変わります。指標の名前だけでなく、元の並びも見ることが大切です。",
  "limit": "5件の架空の待ち時間です。外れ値を無条件に削除すべきだという意味ではありません。",
  "preset": {
   "last": 50
  },
  "references": [
   {
    "name": "総務省統計局：中心的な傾向を捉える",
    "url": "https://www.stat.go.jp/naruhodo/5_tokucho/chushin.html",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "baserate",
  "group": "心理とデータ",
  "title": "「見つけた」は、どれくらい本当？",
  "short": "珍しさを変えて、判定の内訳を見る。",
  "article": "chance",
  "controls": [
   {
    "key": "p",
    "label": "1000個のうち赤い玉の割合",
    "min": 1,
    "max": 50,
    "value": 5,
    "unit": "%",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "赤い玉を1%まで減らし、誤って反応する白い玉の数と比べましょう。",
  "explain": "赤い玉には90%、白い玉には10%反応する仮想センサーです。反応した玉だけを集めると、赤い玉が何割かは元の赤の割合にも左右されます。赤をよく拾うことと、拾った玉の多くが赤であることは別の割合です。",
  "limit": "医学的検査や実在の装置ではない算術模型。個数は確率から求めた期待値なので、小数になる場合があります。",
  "preset": {
   "p": 1
  },
  "references": [
   {
    "name": "総務省統計局：条件付き確率とベイズ理論",
    "url": "https://www.stat.go.jp/naruhodo/15_episode/toukeigaku/meiwaku.html",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "mix",
  "group": "心理とデータ",
  "title": "全体で見ると、結果が逆転？",
  "short": "難易度の混ざり方で、数字を読み直す。",
  "article": "chance",
  "controls": [
   {
    "key": "a",
    "label": "Aのうち易しい課題の割合",
    "min": 0,
    "max": 100,
    "value": 10,
    "unit": "%",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "Bのうち易しい課題の割合",
    "min": 0,
    "max": 100,
    "value": 90,
    "unit": "%",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "AもBも易しい課題を50%にしてから、最初の条件と比べましょう。",
  "explain": "易しい課題ではAが90%、Bが80%。難しい課題ではAが30%、Bが20%成功します。それぞれAが高くても、難易度の混ざり方次第で全体の成功率はBが高くなります。集計値を比べる前に、内訳の条件を確認するための例です。",
  "limit": "各組100件とした架空の期待値の計算。実際の人やサービスの能力比較ではありません。参考資料は代表値とデータの読み方の背景です。",
  "preset": {
   "a": 50,
   "b": 50
  },
  "references": [
   {
    "name": "総務省統計局：中心的な傾向を捉える",
    "url": "https://www.stat.go.jp/naruhodo/5_tokucho/chushin.html",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "camouflage",
  "group": "自然と生きもの",
  "title": "見えているのに、見つからない。",
  "short": "背景を変えて、葉の姿を探す。",
  "article": "camouflage",
  "controls": [
   {
    "key": "background",
    "label": "周囲の景色",
    "options": [
     "葉が茂る場所",
     "乾いた地面",
     "明るい無地"
    ],
    "value": 0,
    "type": "select"
   }
  ],
  "prompt": "葉そのものは変えず、背景だけを切り替えてください。",
  "explain": "形と色が背景に似ることで、目に入り方は変わります。同じ図形でも、どこに置くかで目立ち方を比べられます。実物の擬態を考えるときは、観察する動物の視覚や、輪郭、光の条件なども関わります。",
  "limit": "人が画面を見るための図形教材です。特定の生物や捕食者の視覚、発見される確率は再現・測定しません。",
  "preset": {
   "background": 2
  },
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "selection",
  "group": "自然と生きもの",
  "title": "世代が変わると、色の比率は？",
  "short": "遺伝する二つの型を、単純な模型で追う。",
  "article": "camouflage",
  "controls": [
   {
    "key": "p",
    "label": "最初の緑の割合",
    "min": 5,
    "max": 95,
    "value": 50,
    "unit": "%",
    "step": 1,
    "type": "range"
   },
   {
    "key": "w",
    "label": "緑が次世代へ残す数の相対値",
    "min": 0.5,
    "max": 1.5,
    "value": 1.15,
    "unit": "倍",
    "step": 0.05,
    "type": "range"
   },
   {
    "key": "t",
    "label": "進める世代",
    "min": 0,
    "max": 20,
    "value": 8,
    "unit": "世代",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "相対値を1より下にして、緑の割合の変化を比べましょう。",
  "explain": "緑と茶の型は親からそのまま受け継がれ、茶が1に対して緑が指定の比率だけ次世代を残すと仮定しています。毎世代、割合を更新すると、小さな違いが積み重なります。個体が意思で色を変えるのではなく、集団内の型の比率が変わる模型です。",
  "limit": "無限に大きい集団を想定し、交配・突然変異・移動・遺伝的浮動は省略しています。自然界の予測や、能力の優劣を表す模型ではありません。",
  "preset": {
   "w": 0.85
  },
  "references": [
   {
    "name": "動物生態学：自然選択と適応度の学習内容",
    "url": "https://irweb.kawahara.ac.jp/uhe_syllabus/SyllabusDetail.aspx?jc=ENS20901&jn=2026",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "limiting",
  "group": "自然と生きもの",
  "title": "たくさん足せば、育つだろうか。",
  "short": "一番低い板で、水位が決まる樽。",
  "article": "forest",
  "controls": [
   {
    "key": "a",
    "label": "資源Aの充足度",
    "min": 10,
    "max": 100,
    "value": 80,
    "unit": "%",
    "step": 1,
    "type": "range"
   },
   {
    "key": "b",
    "label": "資源Bの充足度",
    "min": 10,
    "max": 100,
    "value": 35,
    "unit": "%",
    "step": 1,
    "type": "range"
   },
   {
    "key": "c",
    "label": "資源Cの充足度",
    "min": 10,
    "max": 100,
    "value": 70,
    "unit": "%",
    "step": 1,
    "type": "range"
   }
  ],
  "prompt": "Aだけを上げた後で、一番低いBを上げてみてください。",
  "explain": "三つの板のうち、一番低い板の高さまでしか水はたまりません。成長を制約する資源を考える「最小律」の比喩です。この模型は最小値だけで上限が決まるため、不足していない側を増やしても表示は変わりません。",
  "limit": "成長量の実測値ではなく、最小律の理想化した樽の模型。実際の生物では資源同士の相互作用などもあり、あらゆる条件で最小値だけが成長を決めるわけではありません。",
  "preset": {
   "a": 100
  },
  "references": [
   {
    "name": "理化学研究所：増殖法則とリービッヒの最小律",
    "url": "https://www.riken.jp/press/2025/20251010_1/index.html",
    "language": "ja"
   }
  ],
  "checked": "2026-11-25"
 },
 {
  "id": "unpaid-work-value",
  "group": "社会と制度",
  "title": "家事の一時間、二つの値段",
  "short": "時間を固定して、評価の式だけを切り替える。",
  "article": "unpaid-housework",
  "controls": [
   {"key":"hours","label":"週の無償家事","min":0,"max":70,"value":28,"unit":"時間","step":1,"type":"range"},
   {"key":"opportunity","label":"本人の仮想時給","min":1000,"max":6000,"value":2200,"unit":"円","step":100,"type":"range"},
   {"key":"replacement","label":"代行する人の時給","min":1000,"max":4000,"value":1600,"unit":"円","step":100,"type":"range"},
   {"key":"method","label":"表示する評価法","options":["機会費用","代替費用"],"value":0,"type":"select"}
  ],
  "prompt": "時間を28時間のままにして、評価法だけを切り替えてください。次に二つの時給を同じにします。",
  "explain": "機会費用は、家事をした人が市場で得られたかもしれない賃金を使います。代替費用は、同じサービスを第三者に頼む場合の賃金を使います。時間が同じでも、問いと賃金が違えば推計額は変わります。",
  "limit": "年額は週の時間×52週×時給だけで計算する比較模型です。税、同時行動、家事の質、外注会社の経費、情緒的な価値、実際の所得は含みません。",
  "preset": {"hours":28,"opportunity":3000,"replacement":1500,"method":1},
  "references": [{"name":"内閣府：無償労働の貨幣評価について","url":"https://www.esri.cao.go.jp/jp/sna/sonota/satellite/roudou/contents/unpaid_970515.html","language":"ja"}],
  "checked": "2026-11-29"
 },
 {
  "id": "omr-reflectance",
  "group": "科学と偶然",
  "title": "センサーには、どこまで黒く見える？",
  "short": "紙・マーク・判定境界の反射率を動かす。",
  "article": "omr-light",
  "controls": [
   {"key":"paper","label":"白紙の反射率","min":40,"max":100,"value":70,"unit":"%","step":1,"type":"range"},
   {"key":"mark","label":"マークの反射率","min":0,"max":90,"value":10,"unit":"%","step":1,"type":"range"},
   {"key":"threshold","label":"マーク判定の境界","min":5,"max":80,"value":35,"unit":"%","step":1,"type":"range"}
  ],
  "prompt": "マークを10%から50%へ上げ、見た目の黒ではなく反射率の判定がどう変わるか見てください。",
  "explain": "OMRは特定の波長の光を当て、戻る光が少ない位置をマークと判定します。紙と印の反射率の差が大きいほど余裕が増えます。人の目で黒く見えるインクでも、近赤外光をよく返す場合があります。",
  "limit": "一つの反射率と境界だけを使う模型です。実機の波長特性、用紙の位置合わせ、印刷色、濃度の多段階判定、再読取、汚れや搬送誤差は再現しません。",
  "preset": {"paper":70,"mark":50,"threshold":35},
  "references": [{"name":"セコニック：近赤外光・可視光センサー FAQ","url":"https://www.sekonic.co.jp/product/faq/","language":"ja"}],
  "checked": "2026-11-29"
 },
 {
  "id": "cremation-timeline",
  "group": "歴史と文化",
  "title": "火葬の常識は、いつできた？",
  "short": "五つの節目と、二つの説明のレンズを重ねる。",
  "article": "cremation-system",
  "controls": [
   {"key":"milestone","label":"見る時点","options":["1873 禁止","1875 撤回","1925 43.2%","1998 約98.4%","2022 99.99%超"],"value":0,"type":"select"},
   {"key":"lens","label":"説明のレンズ","options":["信仰だけを見る","制度・都市・施設も見る"],"value":0,"type":"select"}
  ],
  "prompt": "1873年から2022年へ進め、信仰だけで説明しにくい転換を探してから、レンズを切り替えてください。",
  "explain": "火葬の存在は古くても、全国の標準になる過程は新しく、禁止と撤回、都市の埋葬条件、火葬場の整備などが重なります。節目を並べると、起源と普及を同じ問いにしないで済みます。",
  "limit": "選んだ節目を比較する年表で、原因の寄与率を計算するモデルではありません。1925年と1998年は参考文献の全国値、2022年は衛生行政報告例の件数から算出した値です。",
  "preset": {"milestone":4,"lens":1},
  "references": [{"name":"国立国会図書館：火葬が普及した時期","url":"https://crd.ndl.go.jp/reference/entry/reference/show?asc=desc&fi=2_3+2_0&id=1000149083&lsmp=1&mcmd=25&page=ref_view&rnk=1&st=ref_cnt_all&type=reference","language":"ja"}],
  "checked": "2026-11-29"
 },
 {
  "id": "consent-interface",
  "group": "社会と制度",
  "title": "拒否への道だけ、長くしたら？",
  "short": "文面は同じまま、二つの選択に必要な操作を比べる。",
  "article": "consent-friction",
  "controls": [
   {"key":"steps","label":"拒否までの追加操作","min":0,"max":4,"value":0,"unit":"手","step":1,"type":"range"},
   {"key":"balance","label":"ボタンの見せ方","options":["同じ強さ","承諾だけ強調"],"value":0,"type":"select"},
   {"key":"need","label":"対象の機能","options":["追加機能","基本機能"],"value":0,"type":"select"}
  ],
  "prompt": "説明文を変えず、拒否までの操作を0手から4手へ増やしてください。次にボタンの強さだけを変えます。",
  "explain": "画面上で承諾と拒否に必要な操作数と視覚的な強さを分けて表示します。クリック結果だけでなく、そこへ至る選択環境を比べる模型です。",
  "limit": "有効な同意や違法性を判定する模型ではありません。実際の判断は、処理目的、必要性、説明、撤回方法、不利益、適用法令など個別の事情によります。",
  "preset": {"steps":3,"balance":1,"need":1},
  "references": [{"name":"消費者庁：ダークパターンに関する取引の実態調査","url":"https://www.caa.go.jp/policies/future/icprc/research_010","language":"ja"}],
  "checked": "2026-12-06"
 },
 {
  "id": "tax-balance",
  "group": "社会と制度",
  "title": "財源をならすと、何が残る？",
  "short": "二地域の合計を保ったまま、格差だけを動かす。",
  "article": "tax-equalization",
  "controls": [
   {"key":"a","label":"都市Aの財源","min":20,"max":120,"value":100,"unit":"","step":1,"type":"range"},
   {"key":"b","label":"地域Bの財源","min":20,"max":120,"value":40,"unit":"","step":1,"type":"range"},
   {"key":"rate","label":"差をならす度合い","min":0,"max":100,"value":40,"unit":"%","step":5,"type":"range"}
  ],
  "prompt": "二地域の初期値を固定し、ならす度合いを0%から100%へ動かしてください。合計と差を別々に観察します。",
  "explain": "高い側と低い側の差の一部を移し、二地域の合計を変えずに格差を縮めます。100%では二地域が平均値で同じになります。",
  "limit": "架空の二地域だけを使う配分模型です。地方交付税や特別法人事業譲与税の実際の算式ではなく、人口、行政需要、国税、税源育成への影響を含みません。",
  "preset": {"a":100,"b":40,"rate":100},
  "references": [{"name":"全国知事会：令和9年度税財政等に関する提案","url":"https://www.nga.gr.jp/committee_pt/committee/chihozei/r08/post_1183.html","language":"ja"}],
  "checked": "2026-12-06"
 },
 {
  "id": "training-allocation",
  "group": "社会と制度",
  "title": "12週間を、どう修業に配る？",
  "short": "期間と練習の内訳を分けて設計する。",
  "article": "craft-training",
  "controls": [
   {"key":"weeks","label":"訓練期間","min":4,"max":104,"value":12,"unit":"週","step":1,"type":"range"},
   {"key":"basics","label":"基本・衛生の重み","min":0,"max":100,"value":40,"unit":"","step":5,"type":"range"},
   {"key":"guided","label":"指導付き実践の重み","min":0,"max":100,"value":40,"unit":"","step":5,"type":"range"},
   {"key":"variation","label":"条件を変えた応用の重み","min":0,"max":100,"value":20,"unit":"","step":5,"type":"range"}
  ],
  "prompt": "期間を12週に固定して配分を変え、次に配分を保ったまま52週へ伸ばしてください。",
  "explain": "三つの重みを100%へ正規化し、訓練期間をそれぞれに配分します。期間の長さと、経験する練習の種類は別の設計変数です。",
  "limit": "週数の配分だけを示し、合格率や職人度は計算しません。実際の訓練に必要な座学、接客、経営、休養、監督、技能評価は単純化しています。",
  "preset": {"weeks":52,"basics":25,"guided":45,"variation":30},
  "references": [{"name":"厚生労働省：認定職業訓練","url":"https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/training_employer/nintei/index.html","language":"ja"}],
  "checked": "2026-12-06"
 },
 {
  "id": "seating-network",
  "group": "社会と制度",
  "title": "席を替えると、誰とつながる？",
  "short": "架空の12人を、卓の大きさと混ぜ方で並べ直す。",
  "article": "seating-networks",
  "controls": [
   {"key":"size","label":"一卓の人数","min":3,"max":6,"value":4,"unit":"人","step":1,"type":"range"},
   {"key":"mix","label":"最初の並べ方","options":["所属ごと","三所属を交互に"],"value":0,"type":"select"},
   {"key":"rotate","label":"二回目の席替え","options":["しない","別の並びへ移る"],"value":0,"type":"select"}
  ],
  "prompt": "4人卓・所属ごとで始め、席替えだけを有効にしてください。次に最初から交互へ変え、異なる所属との接触数を比べます。",
  "explain": "同じ卓になった二人を一つの接触として数え、二回目は初回になかった組合せだけを追加します。座席の形ではなく、関係の網がどう広がるかを可視化します。",
  "limit": "架空の12人と三所属だけの模型です。会話の質、性格、役職、聞こえやすさ、本人の安心、実際の発言量や満足度は予測しません。",
  "preset": {"size":4,"mix":1,"rotate":1},
  "references": [{"name":"日本認知科学会：ワールドカフェにおける席替えを介した対話過程の変容","url":"https://www.jstage.jst.go.jp/article/jcss/32/2/32_2024.063/_article/-char/ja/","language":"ja"}],
  "checked": "2026-12-13"
 },
 {
  "id": "resident-fare",
  "group": "社会と制度",
  "title": "運賃を変えると、混雑も減る？",
  "short": "収入と車内上限を、別の結果として見る。",
  "article": "resident-bus-fare",
  "controls": [
   {"key":"residents","label":"市民の利用者","min":20,"max":180,"value":80,"unit":"人","step":5,"type":"range"},
   {"key":"visitors","label":"市外の利用者","min":20,"max":180,"value":80,"unit":"人","step":5,"type":"range"},
   {"key":"capacity","label":"この模型の上限","min":60,"max":240,"value":120,"unit":"人","step":10,"type":"range"},
   {"key":"response","label":"市外利用が減る仮定","min":0,"max":40,"value":0,"unit":"%","step":5,"type":"range"}
  ],
  "prompt": "人数を固定して価格だけ変え、収入と上限超過を見ます。次に市外利用が10%減るという仮定を置き、どちらの数字が動くか比べます。",
  "explain": "改定前を全員230円、改定後を市民200円・市外360円として、一便分の運賃収入と架空の上限超過を別々に計算します。",
  "limit": "需要の減少率は予測ではなく操作する仮定です。定期券、ポイント、乗継ぎ、増便費用、時間帯、実際の車両定員、国の認可は含みません。",
  "preset": {"residents":80,"visitors":80,"capacity":120,"response":10},
  "references": [{"name":"京都市交通局：市バスの市民価格の制度概要について","url":"https://www.city.kyoto.lg.jp/kotsu/page/0000351261.html","language":"ja"}],
  "checked": "2026-12-13"
 },
 {
  "id": "experience-design",
  "group": "歴史と文化",
  "title": "体験を、学びに変える条件は？",
  "short": "背景、選択、振り返り、当事者性を一つずつ点検する。",
  "article": "experience-learning",
  "controls": [
   {"key":"background","label":"体験前の背景資料","options":["なし","複数の資料あり"],"value":0,"type":"select"},
   {"key":"choice","label":"参加しない選択","options":["実質的にない","同等の別課題あり"],"value":0,"type":"select"},
   {"key":"reflection","label":"体験後の振り返り","options":["感想だけ","条件差と資料を検討"],"value":0,"type":"select"},
   {"key":"sensitive","label":"扱う題材","options":["一般的な題材","信仰・被害など当事者性が高い"],"value":0,"type":"select"}
  ],
  "prompt": "背景も選択も振り返りもない状態を確認し、一つずつ有効にしてください。最後に当事者性の高い題材へ変え、必要な配慮を考えます。",
  "explain": "活動の派手さを点数にせず、事前理解、参加の選択、事後の検討という学習条件と、当事者性・強制のリスクを別の欄に表示します。",
  "limit": "授業の合否、違法性、歴史理解、児童の感情を判定する模型ではありません。実施には年齢、学級関係、題材、保護者・当事者への配慮など個別の検討が必要です。",
  "preset": {"background":1,"choice":1,"reflection":1,"sensitive":1},
  "references": [{"name":"文部科学省：小学校学習指導要領解説 総則編","url":"https://www.mext.go.jp/content/20230308-mxt_kyoiku02-100002607_001.pdf","language":"ja"}],
  "checked": "2026-12-13"
 },
 {
  "id": "gift-rules",
  "group": "社会と制度",
  "title": "贈る制度を変えると、圧力は消える？",
  "short": "売買・待機・家族限定・匿名提供の違いを点検する。",
  "article": "gift-pressure",
  "controls": [
   {"key":"rule","label":"寿命を渡す仕組み","options":["自由に売買","待機列のみ","家族限定の無償提供","匿名の無償提供"],"value":0,"type":"select"},
   {"key":"review","label":"利害から離れた第三者確認","options":["なし","あり"],"value":0,"type":"select"},
   {"key":"privateExit","label":"理由を伝えない撤回","options":["できない","できる"],"value":0,"type":"select"}
  ],
  "prompt": "家族限定へ切り替え、金銭の格差が消えても家族内圧力が残るか見てください。次に二つの防護策を加えます。",
  "explain": "制度ごとに、価格による格差、家族関係の圧力、提供者の範囲を別々に表示します。第三者確認と非公開の撤回は、本人の自由意思を支える防護策として扱います。",
  "limit": "架空の寿命移転を使う倫理的な比較模型です。実在する臓器移植の適否、提供可能性、医学的優先順位を判定せず、表示は効果の実測値でもありません。",
  "preset": {"rule":2,"review":1,"privateExit":1},
  "references": [{"name":"厚生労働省：臓器移植法運用ガイドライン","url":"https://www.mhlw.go.jp/web/t_doc?dataId=00ta6684&dataType=1&pageNo=1","language":"ja"}],
  "checked": "2026-12-20"
 },
 {
  "id": "rush-hour-spread",
  "group": "社会と制度",
  "title": "同じ人数を、時間へ広げたら？",
  "short": "列車の輸送力とピーク集中を別々に動かす。",
  "article": "rush-hour-synchrony",
  "controls": [
   {"key":"people","label":"最混雑時間帯へ来る人","min":6000,"max":18000,"value":12000,"unit":"人","step":500,"type":"range"},
   {"key":"trains","label":"一時間の列車本数","min":10,"max":30,"value":20,"unit":"本","step":1,"type":"range"},
   {"key":"capacity","label":"一列車の模型上の定員","min":400,"max":800,"value":500,"unit":"人","step":50,"type":"range"},
   {"key":"shift","label":"ピーク外へ移す割合","min":0,"max":40,"value":0,"unit":"%","step":5,"type":"range"}
  ],
  "prompt": "利用者総数を保ち、ピーク外へ20%移してください。次に分散を0へ戻し、列車本数だけを増やして比べます。",
  "explain": "混雑率＝ピーク時間の輸送人員÷（一列車の定員×本数）で計算します。分散は分子、増便や定員増は分母へ働きます。",
  "limit": "一時間を一つの箱として扱う架空模型です。実際の路線の編成、駅ごとの乗降、遅延、線路容量、安全限界、運行費、移動した先の混雑は含みません。",
  "preset": {"people":12000,"trains":20,"capacity":500,"shift":20},
  "references": [{"name":"国土交通省：都市鉄道の混雑率調査（2025年度）","url":"https://www.mlit.go.jp/report/press/tetsudo04_hh_000139.html","language":"ja"}],
  "checked": "2026-12-20"
 },
 {
  "id": "market-mix",
  "group": "社会と制度",
  "title": "市場が伸びても、店は縮む？",
  "short": "三分野の成長率と店の売上構成を重ねる。",
  "article": "growing-market-failing-store",
  "controls": [
   {"key":"cards","label":"カード分野の成長率","min":70,"max":150,"value":120,"unit":"%","step":5,"type":"range"},
   {"key":"classic","label":"従来玩具の成長率","min":70,"max":150,"value":90,"unit":"%","step":5,"type":"range"},
   {"key":"hobby","label":"ホビー分野の成長率","min":70,"max":150,"value":110,"unit":"%","step":5,"type":"range"},
   {"key":"cardShare","label":"架空の店のカード比率","min":0,"max":100,"value":10,"unit":"%","step":5,"type":"range"},
   {"key":"classicShare","label":"架空の店の従来玩具比率","min":0,"max":100,"value":70,"unit":"%","step":5,"type":"range"}
  ],
  "prompt": "市場の三分野を合計では成長する条件にし、店の従来玩具比率を70%から20%へ動かしてください。残りがホビー比率です。",
  "explain": "市場は三分野を同じ大きさとして平均し、店は入力した売上構成で成長率を重み付けします。市場と店が違う商品構成なら、変化率も分かれます。",
  "limit": "学習用の三分野模型で、日本トイザらスの実際の売上構成や将来を再現・予測しません。比率の残りをホビーとし、合計が100%を超える入力は自動的に正規化します。",
  "preset": {"cards":120,"classic":90,"hobby":110,"cardShare":45,"classicShare":25},
  "references": [{"name":"日本玩具協会：2025年度玩具市場規模","url":"https://toys.or.jp/shijoudata/","language":"ja"}],
  "checked": "2026-12-20"
 },
 {
  "id": "relief-light",
  "group": "歴史と文化",
  "title": "木彫に斜めから光を当てたら？",
  "short": "彫りの高さと光の向きで、影がどこまで伸びるか見る。",
  "article": "temple-relief-stories",
  "controls": [
   {"key":"height","label":"浮き出た部分の高さ","min":1,"max":6,"value":3,"unit":" cm","step":1,"type":"range"},
   {"key":"angle","label":"板面に対する光の角度","min":15,"max":90,"value":60,"unit":"°","step":5,"type":"range"}
  ],
  "prompt": "高さを3 cmに保ち、光の角度を60°から15°へ。青い印まで影が届く条件を探してください。",
  "explain": "板の断面を真横から描き、左から来た光が浮き出た形に遮られる様子を示します。光の角度が浅いほど、同じ高さでも影は遠くへ届きます。青い印は形の後ろ8 cmに置いた架空の模様です。",
  "limit": "平らな板と一方向からの光を使う模型です。実物の木彫の形、寸法、反射光、光源の大きさは含みません。",
  "preset": {"height":3,"angle":15},
  "references": [],
  "checked": "2026-12-27"
 },
 {
  "id": "mural-angle",
  "group": "芸術とデザイン",
  "title": "絵も距離も半分なら、同じ大きさに見える？",
  "short": "絵の幅と立つ位置を変えて、視野の中で占める角度を比べる。",
  "article": "chapel-scale",
  "controls": [
   {"key":"width","label":"絵の横幅","min":1,"max":8,"value":4,"unit":" m","step":0.5,"type":"range"},
   {"key":"distance","label":"絵から目までの距離","min":1,"max":8,"value":4,"unit":" m","step":0.5,"type":"range"}
  ],
  "prompt": "最初の条件を残し、幅と距離を両方2 mへ。次に距離だけ遠ざけ、二本の視線の開きがどう変わるかを見ます。",
  "explain": "上から見た図で、目から絵の両端へ視線を引きます。絵の幅と距離が同じ比率で変わると、視線の間の角度は保たれます。",
  "limit": "正面の平らな絵を、中央の高さで見る幾何モデルです。図の縮尺は条件に合わせて変わります。礼拝堂の寸法や曲面、見上げる姿勢、細部の見やすさは再現しません。",
  "preset": {"width":2,"distance":2},
  "references": [],
  "checked": "2026-12-27"
 },
 {
  "id": "pendulum",
  "group": "科学と偶然",
  "title": "振り子のリズム",
  "short": "ひもの長さと、一往復の時間。",
  "article": "wave",
  "controls": [],
  "prompt": "一つの条件だけを変えて、違いを眺めてみましょう。",
  "explain": "元からある実験も、ここから続けて遊べます。長さ、背景、回数。操作した条件と変わった結果を結びつけて見ると、小さな発見が残ります。",
  "limit": "それぞれの画面に、模型の条件と適用範囲を表示しています。",
  "preset": {},
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "illusion",
  "group": "科学と偶然",
  "title": "同じ灰色、違う灰色",
  "short": "色は、周りとの関係でも見えている。",
  "article": "color",
  "controls": [],
  "prompt": "一つの条件だけを変えて、違いを眺めてみましょう。",
  "explain": "元からある実験も、ここから続けて遊べます。長さ、背景、回数。操作した条件と変わった結果を結びつけて見ると、小さな発見が残ります。",
  "limit": "それぞれの画面に、模型の条件と適用範囲を表示しています。",
  "preset": {},
  "references": [],
  "checked": "2026-11-25"
 },
 {
  "id": "chance",
  "group": "科学と偶然",
  "title": "偶然を眺める",
  "short": "10回と1000回では、何が違う？",
  "article": "chance",
  "controls": [],
  "prompt": "一つの条件だけを変えて、違いを眺めてみましょう。",
  "explain": "元からある実験も、ここから続けて遊べます。長さ、背景、回数。操作した条件と変わった結果を結びつけて見ると、小さな発見が残ります。",
  "limit": "それぞれの画面に、模型の条件と適用範囲を表示しています。",
  "preset": {},
  "references": [],
  "checked": "2026-11-25"
 }
];
