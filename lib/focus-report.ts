export interface FocusStory {
  id: string;
  title: string;
  body: string;
  sourceLabel: string;
  sourceHref: string;
}

export interface FocusBriefing {
  id: string;
  topic: string;
  lang?: string;
  updatedAt: string;
  lede: string;
  stories: FocusStory[];
}

export const FOCUS_BRIEFINGS: FocusBriefing[] = [
  {
    id: "ai",
    topic: "Artificial intelligence",
    updatedAt: "1 Dec 2026",
    lede:
      "Amodei delayed the next pretrain to January and posted a 14-day wait before a new frontier model can help build the next one; Altman and Brockman answered with limits and no government; the lattice papers are theoretical; ANT closed back above $100; and Character.AI’s chat auction is still due tonight, New York time.",
    stories: [
      {
        id: "amodei-pace-2",
        title: "Amodei delayed the next pretrain to January, and posted a 14-day RSI wait",
        body: "Dario Amodei’s Monday essay is the first long policy note since Anthropic listed. He wants five items in law: risk assessments on training as well as release, mandatory testing with a power to block, embedded evaluators with employee-like access, a 60-to-90-day wait before a new frontier model can be used to improve the next one, and capability thresholds that can stop a run. Internally he is running a 14-day wait as an experiment — much shorter than the statute he is asking for — and delayed pretraining of the next model by at least six weeks, from November to January, to raise alignment and weight-security standards. That delay, he wrote, was not a response to an incident. Smaller internal research is still on. The 60-day rod is a bill. The 14-day rod is a lab.",
        sourceLabel: "Dario Amodei",
        sourceHref: "https://darioamodei.com/post/we-must-pace-the-frontier-part-2",
      },
      {
        id: "openai-control",
        title: "Altman and Brockman want limits, and named no one to enforce them",
        body: "A few hours later Sam Altman and Greg Brockman posted “People must remain in control of the future.” Two principles: evolving caps on how smart superintelligence becomes relative to people, and a requirement to show “sufficient safeguards” before crossing each capability threshold. Perplexity, “our closest approximation of model IQ,” is the suggested yardstick; the first gate should be monitorability. They would rather never build superintelligence than build it in a way that surrenders control, and they want other labs to say the same. September’s pause of training and evaluation of the most capable models is cited as having come “at a real competitive cost.” The post does not name a regulator, a number, or a penalty. Amodei asked Congress. This one asked the industry.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/people-must-remain-in-control-of-the-future",
      },
      {
        id: "anthropic-lattice",
        title: "The lattice papers are theoretical; ML-KEM is not treated as broken",
        body: "Anthropic said on Monday it had released theoretical papers on lattice cryptography, the family behind NIST’s post-quantum standards ML-KEM and ML-DSA. The headline result is a quantum algorithm that, in theory, solves certain module-lattice problems faster than previously known methods. “The results do not have practical, real-world consequences for today’s security systems,” the company wrote; it tested whether the method could be extended into a practical threat and said it could not. The work still needs a quantum computer. Scott Aaronson told the Guardian the finding was plausible, that more could follow, and that RSA is still untouched. The standards stay. The confidence interval moved.",
        sourceLabel: "The Guardian",
        sourceHref:
          "https://www.theguardian.com/technology/2026/nov/30/anthropic-to-announce-it-has-cracked-encryption-designed-to-protect-against-quantum-computers",
      },
      {
        id: "ant-above-100",
        title: "ANT closed back above $100 for the first time since the debut",
        body: "Anthropic shares closed up nearly 16% on Monday, CNBC said, putting the stock back above $100 for the first time since the 19 November listing. The piece is the same file as Amodei’s five principles and the January delay. The first week of trading had been volatile; this is the first close above the round number since the open. CNBC did not print a dollar close beside “above $100.” The essay is the policy. The tape is the receipt.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/11/30/anthropic-delays-ai-model-pretraining-january.html",
      },
      {
        id: "character-ai-auction",
        title: "Character.AI’s chat auction is still due tonight; 42 attorneys general asked the court to stop it",
        body: "Fortune, dated Monday, says the bankrupt chatbot company still intends to auction its platform and the private chats of more than 21 million US accounts on Tuesday, including 2.1 million registered to minors, with IP addresses, location-related metadata, and internal risk scores. Smirks and Pangs Acquisition LLC, a Delaware company formed on 13 November, is the stalking-horse bid at $10 million cash plus assumed liabilities and a $350,000 breakup fee. The proposed contract, Fortune says, does not require the buyer to keep the privacy policy or limit resale. A bipartisan coalition of 42 attorneys general asked the court to reject the terms and, at minimum, carve out children’s chats. California’s Rob Bonta said Character.AI had told users it did not sell personal information. The auction is listed for 10:00 Eastern. In Hong Kong this afternoon that is still tonight. It is not treated here as sold or blocked.",
        sourceLabel: "Fortune",
        sourceHref:
          "https://fortune.com/2026/11/30/character-ai-auction-chats-2-1-million-minors-42-attorneys-general/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月1日",
    lede:
      "台海6架共機、4架越中線，7艘共艦、1艘公務船。卓榮泰用三條件看普發2萬的4700億，12月5日前要不要覆議。雲林12月7日驗票。花蓮12月4日。國防部說選後沒有特殊徵候。",
    stories: [
      {
        id: "pla-bulletin",
        title: "6架4越中線，7艘共艦、1艘公務船",
        body: "國防部統計11月30日上午6時至12月1日上午6時，偵獲共機6架次，其中4架次逾越中線進入北部、中部、西南及東部空域，另有共艦7艘、公務船1艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。六架裡四架過線；艦七、公務船一。海面還在。空域又畫過中線。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88384",
      },
      {
        id: "cash-2wan",
        title: "卓榮泰：普發2萬的4700億，三條件要同時在",
        body: "立法院11月20日三讀《全民共享經濟成果及穩定民生特別條例》，26日咨請總統公布。行政院若認窒礙難行，最遲12月5日決定是否移請覆議；不提覆議，則12月6日決定是否副署。卓榮泰今天赴立法院施政報告前受訪，說昨天秘書長張惇涵已經答過：不舉債、合法合憲、不排擠其他政務，三個條件必須同時存在，普發2萬這4700億從哪裡來，要用這三條做全面檢討。他沒有承諾發，也沒有宣布覆議。期限在週五；錢的句子還是條件句。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5659062",
      },
      {
        id: "yunlin-recount",
        title: "雲林12月7日驗票；游盈隆說未經法院宣布的都是謠言",
        body: "國民黨張嘉郡以173票之差落選雲林縣長，29日聲請驗票。雲林地院說638個票匭、逾35萬張選票將全面重驗，29日完成查封，預計12月7日起密集驗票；斗六市長尹令瑛以27票之差落敗，同一處所接著驗。中選會主委游盈隆30日在立法院說，未經法院對外宣布的訊息都是謠言，要相信中選會。封存過程中至少兩袋縣長選票後來在議員選票袋裡尋獲；他說工作人員可能忙中有錯，「直覺上這不會是什麼大問題」，但仍應交由法院釐清。中選會禁止先整票再唱票。票在法院；數字還沒動。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202611300051.aspx",
      },
      {
        id: "hualien-recount",
        title: "花蓮12月4日重計；差距357票，法院已封344箱",
        body: "國民黨游淑貞以357票、約0.21%險勝無黨籍張峻。花蓮地院30日下午1時30分由選舉法庭三名法官會同雙方律師與選務人員，到縣選委會查封344箱選舉人名冊、縣長有效票、無效票、用餘票及報告表，現場確認原封條完整後啟封再由法院貼封，當晚6時完成，存放處所上鎖、24小時錄影，雙方在封條簽名。法院說查封是保全，不是認定效力；依選罷法第69條，是否有效要在重計時逐張認定。預計12月4日起在原存放處密集重計。游淑貞6萬3013票、37.66%；張峻6萬2656票、37.45%。票封了。4日才唱。",
        sourceLabel: "中國時報",
        sourceHref:
          "https://www.chinatimes.com/realtimenews/20261201001120-260407",
      },
      {
        id: "coast-guard-east",
        title: "選後海警到台東外海；國防部說沒有特殊徵候",
        body: "中國海警局11月30日下午1時稱朱家尖艦編隊在台灣以東海域「常態化執法巡查」。海巡署掌握虎獅艦、三門艦當天下午1時分別在綠島東方186浬、蘭嶼東方53浬，由吉安艦監控。陸委會批評這是自6月以來用日菲海域劃界談判當藉口，形塑對台灣海域有管轄權的假象。國防部情研中心副主任潘俊光上校今天說，國軍持續掌握台海到第一島鏈周邊共軍活動，與友盟保持聯繫，目前沒有發現特殊徵候或異常情資。路透上月寫福建大埕灣民船搭約800公尺浮橋；軍聞處長喬福駿少將說國防部確實掌握，會納入戰備訓練與應處參據。海警出了稿。軍演沒寫進徵候。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/Taipei/breakingnews/5659207",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "1 Dec 2026",
    lede:
      "The Lower House passed the 31-seat cut; the food-tax committee sits again tomorrow after a week of silence; the Nikkei closed 60,355.85; the yen was 159.85 at 3 p.m.; and Mainichi’s weekend poll still had no named offset.",
    stories: [
      {
        id: "seat-cut-lower-house",
        title: "The 31-seat cut passed the Lower House; the Senate clock is now the problem",
        body: "The Lower House on Tuesday passed the bill to cut 31 proportional-representation seats, from 176 to 145, and to merge the Chugoku and Shikoku blocks. The LDP has a two-thirds majority there; Ishin and the Democratic Party for the People are on the bill, which Japan Times says is enough to clear the Senate once it is put to a vote. It is not clear when the upper chamber will take it up. The opposition wants the food-tax cut first. The session ends 12 December. Ishin co-leader Fumitake Fujita called the Lower House vote a long-held goal and said the Senate schedule was very tight; he would not say whether the Diet should be extended. District seats stay at 289. The stamp is in the first chamber. The calendar is in the second.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/01/japan/politics/seat-cut-bill-passes-lower-house/",
      },
      {
        id: "food-tax-resume",
        title: "The food-tax committee sits again tomorrow, after a week off for Seki’s party",
        body: "LDP upper-house floor chief Yoshihiko Isozaki and CDPJ counterpart Yoshitaka Saito agreed on Sunday to resume the Senate special committee on the food-tax and benefit bill on 2 December, with four hours of questioning. Deliberation had been halted since 25 November over education minister Seki’s political-funds party. The opposition wants more than 30 hours before a vote; Yomiuri counts about 12 so far. The ruling camp still wants the bill through by the 12 December close and will ask the opposition to cooperate. The two-year cut still has no named offset on this page. The committee is back. The hole is not.",
        sourceLabel: "The Yomiuri Shimbun",
        sourceHref: "https://www.yomiuri.co.jp/politics/20261130-GYT1T00315/",
      },
      {
        id: "nikkei-close",
        title: "The Nikkei closed 60,355.85, a fourth day up, 0.47%",
        body: "The Nikkei 225 finished Tuesday at 60,355.85, up 285.10 yen or 0.47%, a fourth straight session, Nikkei said. US AI and semiconductor names overnight, dividend reinvestment, and futures buying did the work; the index was up more than 400 yen at one point before the heat capped it. After three days and more than 3,000 yen back through 60,000, some longer-term money was already waiting to sell. SoftBank Group was among the names bid. The 60,000 handle held. The fourth day was smaller than the three that put it there.",
        sourceLabel: "Nikkei",
        sourceHref:
          "https://www.nikkei.com/article/DGXZQOFL0157X0R01C26A2000000/",
      },
      {
        id: "yen-159",
        title: "The yen was 159.85 at 3 p.m.; 160 is still the allergy",
        body: "Reuters in Tokyo had dollar-yen at 159.85/159.87 at 15:00, after 159.61/159.63 at 09:00 and 159.59/159.61 at New York’s 17:00. It printed a two-week high and a spike to 159.94 after 15:00, the highest since 19 November. State Street’s Norihiro Wakabayashi in Tokyo said the market is “allergic” to 160 because of intervention risk; the dollar has been bid elsewhere and still sideways against the yen. Some voices said even a print through 160 would not stick, with year-end and the next policy meetings limiting fresh positions. 160 was approached. It was not a close.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261201093?fm=latestnews",
      },
      {
        id: "mainichi-poll",
        title: "Mainichi: 43% for the food-tax cut, 37% against — and 45% of the noes still want a named offset",
        body: "A Mainichi nationwide poll on 28–29 November, published in English on Tuesday, found 43% supported the food-and-drink tax bill, 37% opposed, and 20% unsure. Support was about half among voters under 50 and 32% among those 70 or older; opposition in that oldest group was 49%. Of those who opposed, 45% picked “no funding source identified,” 28% the two-year limit, 8% an inadequate benefit, 18% other. Forty-six percent said they understood why four LDP lawmakers, including Shigeru Ishiba and Yuko Obuchi, walked out of the Lower House vote; 30% did not. The same poll had 43% for cutting 31 proportional seats, 18% against, 39% undecided. The offset is still the largest reason to say no. It is still unnamed.",
        sourceLabel: "The Mainichi",
        sourceHref:
          "https://mainichi.jp/english/articles/20261130/p2a/00m/0na/015000c",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "1 Dec 2026",
    lede:
      "The new justice minister used his first cabinet to push life without parole; the Kospi closed 5,284.58, a fourth day; Kim Jong-un will visit China “soon,” still undated; Cheonghae is still a plenary, not a vote; and the minister again left dropping the president’s indictments to prosecutors.",
    stories: [
      {
        id: "lee-life-sentence",
        title: "Lee: life without parole, and build the prisons to hold it",
        body: "Justice Minister Lee Yong-cheol sat his first cabinet on Tuesday and said the new investigation-prosecution split must not be allowed to regress because of early inconvenience. He told the room the ministry would push life imprisonment without parole — current life terms can be paroled after 20 years — and closer monitoring of high-risk offenders. President Lee Jae Myung said prison capacity is already short, so new facilities have to be built faster. Kim Ji-yong of the serious-crimes investigation office, police chief Kim Jong-cheol, and acting Prosecutor General Lee Jung-hyun sat in; the opposition has called that unusual. The sentence is a bill. The beds are a construction timetable.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261201090200004",
      },
      {
        id: "kospi-close",
        title: "The Kospi closed 5,284.58, up 1.21%, a fourth day",
        body: "The Kospi closed 5,284.58, up 63.41 points or 1.21%, a fourth session and a 12.5% climb since 26 November. It opened 5,275.40 and printed a high of 5,393.06, up 3.29%, before giving some of it back. Foreigners bought a net ₩933.1 billion for a third day; individuals sold ₩1.3336 trillion; institutions sold ₩457.9 billion. The won was ₩1,326.1 at 15:30, up ₩1.3. Samsung Electronics finished ₩193,200, up 0.78%; SK hynix ₩1.26 million, up 1.86%. Talk of the stock-market stabilisation fund and overnight US tech did the morning. The afternoon was lighter. The fourth day still finished green.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261201144051008",
      },
      {
        id: "kim-china",
        title: "Kim Jong-un will visit China “soon”; neither capital named a day",
        body: "Chinese and North Korean state media said Monday that Kim Jong-un will soon make a state visit at Xi Jinping’s invitation. A spokesperson for the International Department of the Chinese Communist Party’s Central Committee announced it, Xinhua reported, without a date or city. KCNA used the same “soon.” It would be his second trip to China in just over a month; he made a one-day visit to Dandong on 24 October, crossing the new Amnok River bridge. The invitation is on the record. The itinerary is not.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261130003752315",
      },
      {
        id: "cheonghae-plenary",
        title: "Cheonghae is still a plenary: Tuesday, Wednesday, or 9 December",
        body: "The Herald Business, dated Sunday, said the Defense Committee had passed the amended motion on Thursday and that only a full Assembly vote remained. Plenary sittings were listed for Tuesday, Wednesday, and 9 December; the current mandate expires 31 December. The zone would run from the Gulf of Aden to waters south of Oman, with a maritime patrol aircraft, an EOD team, unmanned minesweeping gear, and a troop ceiling of 395, up 75, through 31 December 2027. Three advisory opinions — no intervention in another country’s war, troops’ safety first, self-defence and no diplomatic friction — are attached and, the Progressive Party said, not legally binding. No Tuesday tally appeared in English or Korean wires by this afternoon. The committee stamp is last week’s. The floor is still a date.",
        sourceLabel: "The Herald Business",
        sourceHref: "https://biz.heraldcorp.com/article/10952816",
      },
      {
        id: "lee-indictments",
        title: "The new justice minister again left dropping the president’s indictments to prosecutors",
        body: "Lee Yong-cheol, on his first day Monday, told reporters that cancelling indictments against President Lee Jae Myung would be handled by prosecutors “in accordance with the law and principles,” and that as minister he would not “rashly exercise” a power of instruction the public would find hard to accept. The People Power Party suspects the special-counsel law on alleged fabricated indictments could be used to order the cases dropped. The president’s trials, including Seongnam development and remittances to the North from his time as mayor and Gyeonggi governor, have been suspended since he took office in June 2025; the Constitution exempts a sitting president except for insurrection or treason. The hearing line was the same. The first day did not move it.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261130004700315",
      },
    ],
  },
];
