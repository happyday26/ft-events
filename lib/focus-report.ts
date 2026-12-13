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
    updatedAt: "13 Dec 2026",
    lede:
      "OpenAI posted twelve mathematics manuscripts on Saturday, including abc and an extended Riemann claim; MIT’s Andrew Sutherland checked the abc Lean files and passed three of four; the Wall Street Journal said OpenAI missed most November revenue targets; Daniela Amodei told The Atlantic export controls had not moved; and two former lab safety staff joined Encode to push California SB 27.",
    stories: [
      {
        id: "openai-math-twelve",
        title:
          "OpenAI posted twelve manuscripts on Saturday. The list includes abc, Schanuel, and the extended Riemann hypothesis for Dedekind zeta functions.",
        body: "openai/math history.md, 12 December. The lab added twelve manuscripts. Eight sit in a “transcendence” family built on arithmetic tensor geometry, including Schanuel’s conjecture, the Mumford–Tate conjecture for abelian varieties, algebraic independence of odd zeta values, Leopoldt and Gross–Kuz’min, and a p-adic Schanuel conjecture. Three are Diophantine: an explicit bound for integer triples in the abc conjecture, an effective Vojta truncated-height inequality with applications to strong Bombieri–Lang, and effective Zilber–Pink for mixed Shimura varieties. A twelfth paper states that for every number field the nontrivial zeros of its Dedekind zeta function lie on the critical line, and that the rational case is the Riemann hypothesis. The note records that on 7 December Levent Alpöge said he and a colleague had used Claude on several of the same problems and posted Lean statements only. OpenAI says it wanted to share its own approach. The files are labelled raw research data. A repository dump is not a Clay citation.",
        sourceLabel: "OpenAI",
        sourceHref: "https://github.com/openai/math/blob/main/history.md",
      },
      {
        id: "mit-abc",
        title:
          "MIT: ClassicalABC, EffectiveABC and SharpHigherABC pass every check. MinimalFourTermException fails Comparator. The statements are OpenAI’s, not the papers’.",
        body: "Andrew Sutherland, MIT, page last updated 12 December 21:39 UTC. Checks on openai/math commit 0a7d702ba75d, Lean v4.34.1, Mathlib d13f23b7: 1,189 modules, 248,201 lines of Lean, on a 192-core AWS machine, no network in the sandbox. Three of four abc challenges pass every check. MinimalFourTermException fails lake comparator (Lean v4.36.0) and the standalone Comparator v4.34.0 with “Const does not match between challenge and target”: an auxiliary type-class proof term differs (7,881 vs 7,688 characters); Sutherland says the statements agree and that, by proof irrelevance, the mismatch cannot change what the theorems say. The kernel, lean4lean and #print axioms pass for the whole build. He writes that the statements checked are those in OpenAI’s challenge files; whether they say what the papers claim is a separate question, not settled by these checks. The page covers family 383, not the Dedekind-zeta manuscript. A kernel pass is not a journal referee.",
        sourceLabel: "MIT",
        sourceHref: "https://math.mit.edu/~drew/abc/",
      },
      {
        id: "openai-revenue",
        title:
          "WSJ via TechCrunch: OpenAI missed most November revenue targets. Enterprise was 42% short. Corporate sales +1% month-on-month; consumer +6%.",
        body: "TechCrunch, 12 December, 9:27 a.m. PT, of the Wall Street Journal. OpenAI missed most of its November revenue targets, and growth slowed from the summer and early autumn. Enterprise-product sales missed the company’s target by 42%. Consumer subscriptions also fell short; spending from large advertisers did not grow as planned. Corporate customers grew a reported 1% month-over-month; the consumer business 6%. The Journal says spending among GitHub, Jane Street and OpenRouter fell sharply. An earlier Journal figure had annualised revenue hovering around $50bn at the end of November. TechCrunch lists price cuts and a lacklustre GPT-6.2 launch among the possible reasons, and quotes Sam Altman: “Clearly, there was stuff people didn’t like about 6.2.” The company is hoping GPT-6.3 Astra, shipped Friday, turns that around. The Journal’s sources are not named on the TechCrunch page. A miss against an internal target is not a filed quarter.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/",
      },
      {
        id: "daniela-export-controls",
        title:
          "Daniela Amodei: Anthropic’s view on export controls “hadn’t budged,” even after Nvidia’s $10bn IPO stake.",
        body: "Fortune, 12 December, 5:17 a.m. ET, of an Atlantic interview this week. Anthropic’s president said the company had been “on record, again, saying multiple times, we think export controls are a good policy.” “I don’t think our views on that have changed.” Fortune dates Nvidia’s $10bn purchase of Anthropic shares to a $26bn private placement alongside last month’s IPO, on top of an earlier commitment of up to $10bn tied to Anthropic buying $30bn of Azure compute. Colette Kress said in an August earnings call that Nvidia had invested or committed nearly $50bn in frontier AI companies. Dario Amodei’s January line comparing H200 sales to China with “selling nuclear weapons to North Korea” is Fortune’s recap, not a new quote. Huang, at a public hearing last week: “It is advantageous for the United States that the world builds their economy upon American technology.” An interview is not a Commerce rule.",
        sourceLabel: "Fortune",
        sourceHref:
          "https://fortune.com/2026/12/12/anthropic-daniela-amodei-nvidia-chips-china-jensen-huang/",
      },
      {
        id: "encode-sb27",
        title:
          "Gavin Weinberg and Jasmine Wang joined Encode. California SB 27 would let the state limit compute used for frontier R&D, including recursive self-improvement.",
        body: "TechCrunch, 12 December, 10:00 a.m. PT. Weinberg, formerly at Anthropic, resigned this week to join Encode; Wang, a former OpenAI safety employee who said she was fired under “suspicious circumstances,” has also joined. Encode is co-sponsoring California SB 27, the Keeping Human Control of AI Act: the state could limit compute for frontier research, including recursive self-improvement, and force a wait after a frontier model’s weights last changed before using it to advance development. The wait’s length is still being worked out. Weinberg told TechCrunch Claude led about 1% of Anthropic’s research in February and about 26% by August; a November METR report estimated AI was likely responsible for about 80% of a recent speedup, “highly uncertain.” OpenAI pointed to two training pauses and the delay of GPT-6.1 Astra. Amodei’s 14-day wait and January pretrain delay are restated, not new. A bill number is not a floor vote.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月13日",
    lede:
      "張嘉郡下午表態不提選舉無效之訴，雲林地院最慢14日通報中選會；張峻今天臉書宣布19日前起訴；國防部 overnight 無共機、共艦7艘、公務船1艘；證交所週五收36814.39、單週跌10.13%；賴清德拜託立院春節前審竣總預算、普發1萬。",
    stories: [
      {
        id: "yunlin-no-suit",
        title:
          "張嘉郡：尊重驗票，不提選舉無效。劉陣營自行統計仍差約173票。法院最慢14日通報中選會。",
        body: "自由時報12日16:16，雲林。張嘉郡委任律師稍早建議選舉無效之訴；她下午說尊重法院驗票結果，「也不會提出選舉無效」的訴訟，坦然接受敗選，「贏了就承擔，輸了就祝福」，希望爭議盡快落幕，未來與新任縣長劉建國一起打拚。中央社同日15:33（16:34更新）：雲林地院發言人王子榮說，14日將重新彙整每日筆錄與票數，最慢14日通報中選會，由中選會公布。民進黨組織推廣部主任劉厚承自行統計，雙方得票各有下修，差距仍維持約173票，精確數字仍待法院。律師葉慶元：用餘票消失超過100、溢領超過60、爭議票超過350。173票是陣營的。合議庭還沒認。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5670944",
      },
      {
        id: "hualien-facebook",
        title:
          "張峻今天臉書：19日前起訴。律師團昨稱追逾120票、影響逾2千人。法院仍最快14日公布。",
        body: "自由時報13日14:56。無黨籍花蓮縣長候選人張峻今天在臉書以「一張已經被作弊的考卷，再怎麼重新算分數，也只會得出作弊後的分數」形容驗票，宣布將在12月19日法定期限前提起選舉無效之訴，並呼籲檢調徹查。中央社12日15:17（16:35更新）：委任律師魏辰州初步統計追近超過120票，約為原357票的三分之一；選務違法瑕疵超過20所，影響選舉人數至少超過2000人，重新計票後差距「僅200多票」，最晚19日向法院遞狀。花蓮地院11日完成344所，預計週一合議庭確認後以新聞稿公布。花蓮縣選委會仍稱交由司法調查。120票、2000人都是律師的。合議庭還沒認。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5671491",
      },
      {
        id: "pla-0-7-1",
        title:
          "國防部：12日0600至13日0600，無共機；共艦7艘、公務船1艘。",
        body: "國防部英文13日區域動態。統計自12日上午6時至13日上午6時。迄0600時止，偵獲共艦7艘及公務船1艘，持續在臺海周邊活動；上述期間未偵獲共機，故無航跡圖。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。昨日公報是無共機、共艦7艘、公務船2艘。飛機仍是0；公務船少一艘。沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/en/News/PLAAct/88459",
      },
      {
        id: "twse-tax",
        title:
          "證交所：台股週五收36814.39，單週跌4149.07、約10.13%。藍營要壓力測試；綠營說不能拿一週斷全年。",
        body: "中央社12日15:36（16:08更新）。台灣證券交易所統計，11日收盤36814.39點，單週下跌4149.07點，跌幅約10.13%；上市公司總值120兆7040.14億元，較上週減13兆5576.87億元，約10.10%。國民黨團書記長許宇甄：明年度歲入歲出皆3兆9266億，證交稅6415億、占歲入16.3%，財政部以日均成交1兆1000億估算；近兩週集中市場日均從9545億降至6216億，單週減34.9%；若明年日均降至7000億，缺口將達2333億。民進黨團幹事長莊瑞雄：證交稅看成交金額不是指數，不能拿一週行情斷定明年數千億缺口；支持財政部做壓力測試，但不能一邊踩煞車、一邊開普發兩萬的支票。2333億是許的推算。財政部還沒改估。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612120107.aspx",
      },
      {
        id: "lai-cash",
        title:
          "賴清德：拜託立院不分黨派，春節前審竣116年度總預算，讓國人拿到AI紅利1萬元。",
        body: "自由時報12日12:44，中央社電。總統上午在台北出席第9屆宏道獎頒獎典禮，接受聯訪。他說，一些福國利民經費都編列在總預算案中，包括國防、經濟發展、教育、文化與交通建設，對國家進步、經濟發展與人民生活至關重要，拜託立法院不分黨派都能在春節前盡快審竣總預算案，讓國民在農曆春節前拿到人工智慧紅利新台幣1萬元。政院先前估若明年1月5日前三讀、1月20日公布，最快1月26日入帳。蔡其昌11日已稱依目前進度悲觀趕不及。拜託不是三讀。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5670717",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "13 Dec 2026",
    lede:
      "Takaichi set core defence spending at about ¥66.3tn over five years from fiscal 2027; she was due to leave Haneda on Sunday afternoon for the Miami G20; the Senate food-tax committee’s Friday no still stands, with a plenary vote agreed for Monday; the Lower House extended the session to 23 December; and the yen finished the week at ¥161.39 in New York.",
    stories: [
      {
        id: "defense-663",
        title:
          "Takaichi: core defence about ¥66.3tn over five years from fiscal 2027, up about 50% from ¥43tn. Related spending some ¥90tn. Fiscal 2031 about 3% of GDP.",
        body: "Kyodo, 12 December, 00:56. The prime minister told reporters Friday the next five-year core plan, from April 2027, would total about ¥66.3tn ($411bn), up about 50% from the current documents’ around ¥43tn over five fiscal years from April 2023. Defence and related expenditures would total some ¥90tn, with annual spending expected to reach about 3% of GDP in fiscal 2031 — short of the Trump administration’s 3.5% ask. She said the figures were added up from requirements, not a GDP target. About ¥2tn–¥3tn would go to long-term, low-interest loans for defence firms; around ¥20tn to “foundations of national security,” including public infrastructure and energy supply chains. In fiscal 2031 core spending would be around ¥13.5tn, with about ¥900bn potentially from tax measures, including corporate tax, to be considered by the end of next year. Ishin had wanted around ¥70tn; the government had considered less than ¥60tn. An announcement is not a Diet vote. Reuters printed 54% on the same ¥66.3tn/¥43tn pair; this item follows Kyodo’s “about 50 percent.”",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94320",
      },
      {
        id: "g20-haneda",
        title:
          "NHK: Takaichi was due to leave Haneda on Sunday afternoon for the Miami G20. A von der Leyen meeting is being arranged. A Trump bilateral is still only sought.",
        body: "NHK World, 13 December. The prime minister “will depart Tokyo’s Haneda Airport on Sunday afternoon for Miami.” Japanese and EU officials are arranging a sideline meeting with European Commission President Ursula von der Leyen on a proposed EU initiative that would favour electric vehicles made inside the bloc. Takaichi is expected to stress avoiding measures that disrupt trade or investment, and to seek treatment for Japanese-made vehicles comparable to those built in the EU. She is also considering a document on the talks. At the summit she is expected to outline Japan’s positions on energy, artificial intelligence and other issues. A departure schedule is not a readout. A Trump meeting was still only being sought in Saturday Japanese briefs; this page does not treat it as landed.",
        sourceLabel: "NHK",
        sourceHref:
          "https://www3.nhk.or.jp/nhkworld/news/20261213de90801/",
      },
      {
        id: "food-tax-monday",
        title:
          "The Senate special committee’s Friday no still stands. Nineteen ruling, twenty opposition. A plenary vote is agreed for Monday.",
        body: "Japan Times, 11 December. The bill would cut the consumption tax on food and non-alcoholic drinks from 8% to 1% for two years from April 2027, with income-linked cash for eligible workers, expanding in April 2029 when the rate returns to 8%. It cleared the Lower House last month. The committee is 19 ruling and 20 opposition. A government-sponsored bill last cleared the chamber after a committee no in 1979. DPP lawmaker Kiyoshi Ueda put the two-year cost at about ¥10tn; Takaichi said funding “can be done” without deficit-financing bonds, and left the details to the budget. To Komeito’s Ryuji Satomi she pledged faster work on people excluded from the cash plan, including non-working pensioners. Jiji: after dropping Friday and Saturday full-chamber votes, the two camps agreed a Senate plenary on Monday. A committee no is not a floor no. Monday had not printed a tally as of this briefing.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/11/japan/politics/tax-bill-voted-down-committee/",
      },
      {
        id: "diet-to-23",
        title:
          "The Lower House extended the session to 23 December. The 31-seat cut still has no Senate start date.",
        body: "Jiji, dated 12 December, filed 11 December. The House of Representatives decided at a Friday-night plenary to extend the current Diet session until 23 December, as the ruling bloc proposed. The session had been due to end Saturday; the coalition had given up on enacting the consumption-tax cut by that day. The same file: ruling and opposition agreed a Senate plenary vote on the food-tax bill on Monday, and the LDP–Ishin coalition still aims to pass a bill cutting Lower House proportional seats by 31, with “still no prospect for the start of Senate deliberations,” Ishin’s top priority. An extension is not a food-tax law.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/japan/politics/2026121200013/",
      },
      {
        id: "yen-week",
        title:
          "The yen fell 0.4% this week to ¥161.39 in New York midday Friday. Strategists flagged intervention risk. Saturday was closed.",
        body: "Japan Times, 12 December, Bloomberg. The yen was weakening for a sixth week out of seven, near levels that led to a joint Tokyo–Washington intervention earlier this year. It fell 0.4% on the week to ¥161.39 per dollar as of midday Friday in New York, and has weakened 2.9% in 2026. Evercore’s Marco Casiraghi, Krishna Guha and Gang Lyu: the BOJ is likely to signal more hikes, “whether this is enough to shore up the yen will be tested. Intervention is likely, but without obvious support from rate differentials.” Goldman’s Kamakshya Trivedi, Thursday: “We are at levels where in the past they have been sensitive.” Katayama Friday: “We won’t hesitate to take decisive action whenever necessary,” after a call with Bessent. The Nikkei 225’s last print was Friday’s 57,564.61, down 3.76%. A strategist note is not a purchase.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/12/markets/yen-levels-intervention-risk/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "13 Dec 2026",
    lede:
      "Lee was set to leave for the Miami G20 on Sunday; the Constitutional Court still meets Monday on Jo’s case; the Assembly is deadlocked, with four overseas deployments expiring on 31 December; a U.S. assistant secretary made an unannounced Friday stop in Seoul; and the KOSPI’s last print was Friday’s 5,064.32.",
    stories: [
      {
        id: "lee-g20",
        title:
          "Lee was set to depart Sunday for the Miami G20. A Trump bilateral is being pushed, not landed. Peru follows Wednesday.",
        body: "Yonhap, 13 December, 10:33. President Lee Jae Myung “was set to depart” for the United States on Sunday to attend the Group of 20 summit in Miami, with attention on whether he will hold talks with Donald Trump on the sidelines. A senior presidential official had said Cheong Wa Dae is pushing for bilateral talks with leaders of major countries. Lee and Trump last met in September at the UN General Assembly in New York, where they discussed nuclear-powered submarines, the transfer of wartime operational control and shipbuilding. After arriving in Miami on Sunday he is to attend the summit on Monday and Tuesday, deliver remarks during sessions, and attend a reception and dinner hosted by Trump. The theme is “Unleashing Prosperity, Delivering Real Results.” On Wednesday he begins a two-day official visit to Peru for talks with President Keiko Fujimori on defence industry and critical minerals. A departure schedule is not a communiqué.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261213000500315",
      },
      {
        id: "heona-monday",
        title:
          "Jo’s case is still 2026 Heona 1. The full bench meets Monday. The 180-day mark is midnight 8 June, and it is advisory.",
        body: "Yonhap, second lead, 16:52 Friday. Spokesperson Cheon Jae-hyun said the court would handle the case in a “swift” and “fair” manner. The Assembly submitted the resolution Thursday evening; the case was assigned by random electronic allocation, and the lead justice will not be named. Three justices were abroad, so the first formal meeting of all nine is Monday, to set a research team and a preparatory-hearing date. The Constitutional Court Act’s 180-day period is “advisory” and not legally binding; Cheon put the deadline at midnight 8 June. Removal needs six of nine. Officials were sent to Jo’s residence Friday morning with the petition and a request for a written response. After Thursday’s suspension, Justice Chun Dae-yup is acting chief justice. Some judicial officials, Yonhap notes, speculate that if proceedings run past Jo’s 5 June retirement the court may dismiss. Korean Yonhap on Sunday previewed Monday judges’ meetings at Seoul Central and elsewhere; those had not landed as of this briefing. A case number is not a hearing date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261211002652315",
      },
      {
        id: "assembly-deadlock",
        title:
          "PPP is boycotting all but confirmation hearings. Four overseas deployments, including Cheonghae, expire on 31 December. DP 161 of 299.",
        body: "Korea Herald, 13 December, 15:07, updated 17:03. After Thursday’s impeachment of Chief Justice Jo Hee-de, the People Power Party declared a boycott of all parliamentary activities except confirmation hearings for Cabinet nominees. The Democratic Party holds 161 of 299 occupied seats, enough for ordinary bills, short of the 180 needed to end a filibuster; under the National Assembly Act a cloture vote can come 24 hours after a motion, with three-fifths. The ruling party wants plenaries on 22 and 29 December. At least five extension bills expire this month, including the Corporate Restructuring Promotion Act on 25 December. Four overseas deployments through 2027 await consent and expire on 31 December: Cheonghae in the Gulf of Aden, Akh in the UAE, Dongmyeong in Lebanon and Hanbit in South Sudan. Cheonghae’s motion also expands the area south of Oman. The Korea–US Parliamentarians’ Union trip due Saturday–Thursday was called off after PPP members withdrew. A boycott is not a floor vote.",
        sourceLabel: "Korea Herald",
        sourceHref: "https://www.koreaherald.com/article/10967865",
      },
      {
        id: "noh-opcon",
        title:
          "John Noh was in Seoul on Friday, Yonhap’s sources said Saturday. OPCON is the likely subject. A ministerial is expected later this month.",
        body: "Yonhap, 12 December, 11:17. Informed sources said a senior U.S. defence official made an unannounced visit earlier this week. A government official said John Noh, assistant secretary of defence for Indo-Pacific security affairs, was in Seoul on Friday, without further details. Yonhap says he likely met Deputy Defence Minister for Policy Kim Hong-cheol to fine-tune alliance issues, primarily the OPCON transition. Seoul wants to wrap up negotiations and set a target year before Lee’s term ends in 2030; Washington has been cautious about accelerating the transfer on a political timeline, saying it should rest on assessments of capabilities under mutually agreed conditions. Defence Minister Kang Shin-chul is widely expected to travel to Washington later this month to meet Pete Hegseth. Noh and Kim reportedly met in Washington last month. A likely meeting is not a joint statement.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261212001000315",
      },
      {
        id: "kospi-friday",
        title:
          "KOSPI 5,064.32, down 5.36%. Samsung −5.89%, SK hynix −8.12%. The won was 1,327.7. Saturday and Sunday were closed.",
        body: "Yonhap, lead, 16:10 Friday. The benchmark fell 286.77 points, or 5.36%, to 5,064.32. It opened nearly 4% lower; the exchange suspended computer-aided trading for five minutes. Volume was light: 201.6 million shares, ₩14.3 trillion. Losers 763, winners 118. Foreigners and institutions sold a combined net ₩3.2 trillion; retail bought ₩2.4 trillion. Samsung Electronics −5.89% to ₩175,900; SK hynix −8.12% to ₩1.165 million; LG Energy Solution −2.94% to ₩330,000. The won was 1,327.7 per dollar at 3:30 p.m., down 6.5 won. Daishin cited AI-funding fears after Nscale paused a U.S. campus, and U.S. inflation. A close is not a Constitutional Court date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261211005851320",
      },
    ],
  },
];
