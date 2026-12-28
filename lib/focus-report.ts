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
    updatedAt: "28 Dec 2026",
    lede:
      "Anthropic turned off a Claude Desktop device-check after a GitHub teardown; Google started cryptanalysis guardrails on Gemini Carbon and Neon; Jensen Huang told a podcast Nvidia would be a frontier-model company and rent chips where end-use is in doubt; OpenAI merged eight manuscripts claiming the strong Birch–Swinnerton-Dyer formula; and some Chinese developers, including an Ant Group lab, adopted a “No Claude” licence.",
    stories: [
      {
        id: "anthropic-umber-finch",
        title:
          "Anthropic: Claude Desktop device-check was a reseller test; it is off",
        body: "Digital Trends, dated 27 December 11:12 p.m., reports that an X user, WildVariable01, posted a GitHub teardown of a Claude Desktop module named Umber Finch. In an offline Windows test the module ran 153 system queries and built a report of 136 fields — language, country, timezone, username, machine specs, antivirus, network setup, and how often keys were pressed or the mouse moved in Claude’s window over five seconds, not the keystrokes themselves. Anthropic has not confirmed the 136-field count; a live session captured by the developers showed the server asking for 26 checks. Addy Osmani, who works on Claude Code, said on Sunday it was “a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude,” that it “didn’t read your chats,” and that the test had been turned off. On 28 December he added that he had not been involved in the changes, had pushed to turn them off once he learned of them, and had asked the company to “hold a higher bar.” The company has not said how many accounts were tested or what happened to the data.",
        sourceLabel: "Digital Trends",
        sourceHref:
          "https://www.digitaltrends.com/computing/anthropic-quietly-spied-on-claude-desktop-accounts-to-hunt-resellers-and-now-its-in-damage-control-mode/",
      },
      {
        id: "google-cryptanalysis",
        title:
          "Google: Carbon and Neon now refuse work that would weaken widely used cryptography",
        body: "Google DeepMind, on 27 December, said it had started rolling out dedicated cryptanalysis safeguards on its latest Gemini models, presently Carbon and Neon. The models are not to be used to break widely used cryptographic schemes, weaken hardness assumptions, or reduce the gap between computational complexity classes in ways that affect cryptography. A Generative AI Prohibited Use Policy update will make that ban more explicit. The post cites a 2 December NSA, CISA and Office of the National Cyber Director advisory on post-quantum encryption; DeepMind says it joined seven other labs and internet companies in a pledge. Defensive work remains in bounds: porting code to post-quantum libraries, security reviews, textbook study, and generating or checking mathematical proofs, including AlphaProof Code on the Signal protocol. Guardrails “can occasionally result in unnecessary refusals.” TechCrunch, at 11:32 a.m. Pacific the same day, noted the earlier bitcoin sell-off after Anthropic and OpenAI said they had found weaknesses that “aren’t an immediate threat to the public.”",
        sourceLabel: "Google DeepMind",
        sourceHref:
          "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
      },
      {
        id: "nvidia-huang-frontier",
        title:
          "Huang: Nvidia will be a frontier-model company — and rent chips where questions remain",
        body: "Tom’s Hardware, on 27 December, reports Jensen Huang on the No Priors podcast: “Nvidia is going to be a frontier AI model company,” not only in language but in physical AI, robotics, biology and transportation. He named Cosmos, GR00T, Alpamayo and BioNeMo as already frontier, and Nemotron-4 as the language catch-up. He does not expect to beat Anthropic, Google, OpenAI or xAI at general-purpose LLMs soon; the plan is open foundation models close enough for partners — he named Cognition, Mistral and Perplexity — to fine-tune and beat proprietary models on specialised jobs. Mistral 5 Nano and Flash, jointly pre-trained on Nvidia’s DSX and released 17 December, are cited as an early fruit; Huang said Mistral 5 is based on Nemotron-4. On hardware: “Wherever there are questions, we will retain ownership of our technology through the entire supply chain. Rather than selling the product, we are essentially going to be renting the product.” Nvidia has hired intelligence-community veterans, plans a chief compliance officer reporting to the board, and will monitor some assets through disposal. Huang called that “one of the largest recurring revenues businesses in the world.”",
        sourceLabel: "Tom's Hardware",
        sourceHref:
          "https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-plans-to-become-a-frontier-model-company-will-rent-out-ai-hardware-and-monitor-chips-for-decades-jensen-huang-eyes-massive-recurring-revenue-while-rivaling-top-customers",
      },
      {
        id: "openai-bsd-strong",
        title:
          "OpenAI: eight manuscripts claim the strong BSD formula; checks are still running",
        body: "Pull request 11 on github.com/openai/math was merged at 07:10 UTC on 27 December (commit 0364b3e0), adding eight manuscripts dated 25 December and Lean formalizations as family 387. The main theorem, Paper VII Theorem 1.1, claims the full Birch–Swinnerton-Dyer formula for abelian varieties over number fields: at s=1 the order of vanishing of the Hasse–Weil L-function equals the Mordell–Weil rank, and the leading Taylor coefficient is the predicted arithmetic value. Paper V states the same for elliptic curves over ℚ. The Decoder, on 27 December, treated both the 19 December weaker-form claim and this stronger-form release as still needing independent review. Abhishek Saha, a London mathematician, called the six-day gap “the clearest sign yet of something RSI-like going on internally” — his view, not a lab finding. Andrew Sutherland at MIT, page last updated 17:27 UTC on 27 December, had 11 of 11 comparator exports up and 70 of 88 checks passed so far; two challenges had already passed all eight checks. Those machine checks, he notes, do not settle whether the Lean statements match the papers.",
        sourceLabel: "The Decoder",
        sourceHref:
          "https://the-decoder.com/openai-says-its-ai-has-now-solved-the-stronger-version-of-a-millennium-prize-problem/",
      },
      {
        id: "scmp-no-claude",
        title:
          "SCMP: Ant Group’s lab and other Chinese developers adopted a “No Claude” licence",
        body: "The South China Morning Post, at 4:59 p.m. Hong Kong time on 27 December, updated 5:24 p.m., reports that some Chinese technology developers, including an artificial intelligence research team at Ant Group, have moved to restrict Anthropic’s access to and use of their software, AI models and online content. The paper ties the moves to a backlash after Anthropic said it would restrict AI research using Claude. The MIT + No Claude licence, the deck says, denies Anthropic permission to use the licensed materials for purposes including model training and evaluation. Anthropic’s public response was not in the SCMP lede.",
        sourceLabel: "South China Morning Post",
        sourceHref:
          "https://www.scmp.com/tech/tech-war/article/3379446/some-chinese-developers-adopt-no-claude-licence-lock-anthropic-out-ai-models",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月28日",
    lede:
      "國防部28日未偵獲共機，列共艦6艘；盧秀燕第三站台南，仍未宣布參選，建議國民黨2028再提反廢死公投；黃國昌承諾「絕對不會在那張選票上」，籲藍白明年3月各推最強人選；新北檢搜索鄭正鈐國會辦公室，案由未明；蔡明彥稱宮廟不應配合統戰。",
    stories: [
      {
        id: "pla-28-dec",
        title: "國防部：未偵獲共機，共艦6艘",
        body: "國防部28日稿寫，自27日上午6時至28日上午6時，迄6時止偵獲共艦6艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。該期間未偵獲共機，故無航跡圖。英文稿同為6 PLAN ships、no PLA aircraft。稿未列越中線、防空識別區、公務船或空飄氣球。27日稿為未偵獲共機、共艦5艘、公務船3艘。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88580",
      },
      {
        id: "lu-tainan",
        title: "盧秀燕台南第三站：未宣布參選，建議2028再提反廢死公投",
        body: "中央社28日12時45分寫，前台中市長盧秀燕上午在立委謝龍介陪同下到台南市議會拜會國民黨團。會前她說死刑定讞政府就應有效執行，否則對被害者家屬是二度傷害，對司法威信也是重大打擊；民進黨長期推動廢死，造成社會觀感是保護壞人、傷害好人。被問2028藍白聯合執政，她主張在野黨合作，「分則兩害、合則兩利」，選舉時合作，有機會執政也可以聯合執政，基隆、苗栗效果很好。座談中市議員蔡育輝建議她當天宣布爭取代表國民黨參選總統。她回應感謝意見，台灣人年滿40歲符合資格者都可以參選總統。聽取意見後她說，國民黨曾提反廢死公投遭中選會阻擋，將建議2028年再度提案。她仍未宣布參選。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9966091",
      },
      {
        id: "huang-not-on-ballot",
        title: "黃國昌：為藍白合「絕對不會在那張選票上」，籲明年3月各推人選",
        body: "中央社28日15時45分寫，民眾黨主席黃國昌接受News98《菁彩12點》專訪，談2028布局。他說贊成盧秀燕近日主張，現在也可以公開說，他不只把總統門票捐出來，「為了促成藍白合，我黃國昌絕對不會在那張選票上」。他籲民眾黨與國民黨各找最棒的人，明年3月同時把總統人選提出來，並反問國民黨主席鄭麗文是否能做相同承諾。談及25日地方議會議長選舉，他說民進黨曾接觸，最低條件是讓民眾黨有副議長，若只為爭位子至少可爭取3席副議長；最終「國民黨把利益跟位置看得比什麼都更重要」，「彷彿真心換絕情」。",
        sourceLabel: "中央社",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5685904",
      },
      {
        id: "zheng-search",
        title: "新北檢搜索鄭正鈐國會辦公室，案由未明",
        body: "自由時報28日9時55分寫，國民黨立委鄭正鈐位於立法院青島一館的國會辦公室當日上午遭檢調搜索，全案由新北地檢署指揮，當時搜索仍在進行。立法院長韓國瑜辦公室說，院方依法及往例配合，基於偵查不公開並不清楚詳細案情。鄭正鈐去年6月曾遭「新竹雙罷」發言人林志潔等人告發，指接受中國資金、洩漏政府資訊及浮報助理費，高等檢察署、台北地檢署已分案，並列他字案被告。鄭辦公室當時否認中資介入。此次新北檢搜索是否涉及上述案件或另有案情，稿寫尚未明朗。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5685488",
      },
      {
        id: "cai-temples",
        title: "蔡明彥：宮廟不應配合統戰，反滲透法須補跨國鎮壓工具",
        body: "自由時報28日10時01分寫，國安局長蔡明彥出席立法院外交及國防委員會前受訪。針對統促黨疑透過廟宇志工、幹部拉攏宮廟的報導，他說宮廟是宗教與民俗信仰中心，活動應純粹宗教化，不應由特定黑道勢力滲透動員，甚至配合對岸可能的統戰活動。國安局會統合情報機關搜集違法事證，若有發現即移送司法。談反滲透法修法，他說中共跨國鎮壓危害主權與民主法治，須較完善法律工具；可能要補目前未規範的跟監、騷擾、數位騷擾，以及境外敵對勢力要求國人檢舉違反該國法律等。暴力、脅迫、恐嚇、傷害若在境外敵對勢力指使下，刑責是否加強會在修法過程討論。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5685494",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "28 Dec 2026",
    lede:
      "Education minister Yoshihiro Seki resigned over fundraisers; Japan hanged Satoshi Uematsu and Shozo Nishiyama; the Bank of Japan’s December opinions showed a board split on how soon to hike again; the Nikkei closed at 59,947.27, first finish under 60,000 since 17 December; and the yen hovered around 162.20 per dollar.",
    stories: [
      {
        id: "seki-resigns",
        title:
          "Seki resigned over fundraisers; Takagai took education",
        body: "Kyodo, at 14:56 on 28 December, says education minister Yoshihiro Seki resigned Monday after inviting bureaucrats to explain policy to business figures at fundraising parties. He is the second minister to leave Takaichi’s Cabinet since the September reshuffle; Kazuo Yana was effectively dismissed as farm minister in October. Lower House member Emiko Takagai was installed as replacement. Seki survived a Senate censure in November. Takaichi told reporters he had been “very determined” to resign so the controversy would not keep him from his duties; “I take my responsibility for appointing him seriously.” Seki told reporters at his ministry it would be inappropriate for the issue to “affect the schedule of the regular parliamentary session” in January, apologised, and still said there were “no legal violations.” The Japan Times added that he had admitted two such events this year, three in 2025 and five in 2024, with corporate guests paying up to ¥90,000, and that he had hosted parties inside Diet office facilities in 2020 and 2024 against Lower House rules. The food-tax offset is still unnamed.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95742",
      },
      {
        id: "uematsu-nishiyama",
        title:
          "Japan hanged Uematsu, the 2016 Sagamihara attacker, and Nishiyama",
        body: "Kyodo, at 14:36 on 28 December, says Japan hanged two death-row inmates on Monday. Satoshi Uematsu, 36, stabbed 19 residents to death at Tsukui Yamayuri En, a care home for people with intellectual disabilities in Sagamihara, Kanagawa, in July 2016, and injured 26. The sentence was finalised in 2020; he had been held at the Tokyo Detention House. He filed a third retrial request in early November without new evidence; the Supreme Court rejected the second in September. At trial he said disabled people who cannot communicate “create unhappiness in society.” Justice Minister Takashi Yamashita called it “a grave crime that shook society.” Shozo Nishiyama, 73, was hanged at a Hiroshima detention house for a 1992 murder-robbery in Fukuyama: he killed a woman and took her bank book while on parole, having been released in July 1989 after a 1973 murder-robbery in Yamaguchi. Takaichi’s Cabinet last carried out an execution in August, of Sunao Takami.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95747",
      },
      {
        id: "boj-opinions",
        title:
          "BOJ opinions: holding off the December hike would have been a “considerable risk”",
        body: "Reuters, via CNA at 08:17 a.m. on 28 December, updated 10:13 a.m., reports the Bank of Japan’s summary of opinions from the 17–18 December meeting. The board raised the unsecured overnight call rate to 1.5 per cent, a 31-year high. One member said yen moves were among the most important factors for domestic prices and should be watched even though policy does not target the exchange rate. Another said holding off a hike at that meeting “entails considerable risk,” given concern that depreciation could push prices further above target. Others warned of AI demand and Middle East shipping costs. Two members who dissented wanted to wait for consumption and for the economic effect of the recent market rout. One opinion said that if recovery momentum shifted, the BOJ might need to cut. The next meeting is 21–22 January. A Reuters poll, in the same file, had economists at 1.75 per cent by end-March 2027 and 2 per cent before 2028 — a poll, not a vote.",
        sourceLabel: "CNA / Reuters",
        sourceHref:
          "https://www.channelnewsasia.com/business/boj-debated-inflationary-impact-weak-yen-december-meeting-summary-shows-6738791",
      },
      {
        id: "nikkei-close",
        title:
          "Nikkei closed at 59,947.27, first finish under 60,000 since 17 December",
        body: "Nikkei Indexes lists the 28 December close at 59,947.27, after an open of 60,102.01, a high of 60,344.83 and a low of 59,787.45. Jiji, via Yahoo Finance at 15:31, printed the same close as 297.77 points, or 0.49 per cent, below Friday, with TOPIX up 5.61 at 3,916.57. Nikkei’s 15:37 wrap said the finish under 60,000 was the first since 17 December, and that selling in semiconductor shares followed President Trump’s Sunday remark that he would let a bill tightening AI-chip exports to China become law. Korean and Taiwanese stocks also weighed; futures buying capped the drop after an early fall of a little more than 400 points.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/data?list=daily&month=12&year=2026",
      },
      {
        id: "yen-intervention-watch",
        title:
          "Yen around 162.20 per dollar, on the weak side of this year’s intervention line",
        body: "Reuters, via Yahoo Finance at 12:32 a.m. Eastern on 28 December, put the yen little changed at 162.205 per dollar, “slightly on the weaker side of the 162 level that triggered official intervention earlier this year.” The yen is down about 3.2 per cent on the year. Traders priced an 85 per cent chance of a quarter-point Fed hike in January on CME FedWatch; the dollar index was 106.27, up 8.1 per cent in 2026. Mizuho told clients that yen-weakness expectations remaining after past interventions and BOJ hikes pointed to a need for growth strategy and trade-balance measures, not only FX tactics. Nikkei’s 10:26 a.m. Tokyo note had 161.92–94 at 10 a.m., a poke to about 162.04, and said the newly released BOJ opinions had had a limited immediate effect on the currency. A later Korean print of 162.40 was not used against this Reuters file.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://finance.yahoo.com/markets/currencies/articles/risk-sensitive-currencies-slide-chip-053234787.html",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "28 Dec 2026",
    lede:
      "Four ruling-bloc parties said they would not help end a filibuster if Cheonghae is called first; the KOSPI fell 2.05 per cent to 5,139.09; Realmeter put Lee at 31.6 per cent, the first weekly rise in five; Jo’s lawyers called the impeachment a quarrel with a judgment, a day before the first preparatory hearing; and Kim Jong-un attended a Constitution Day ceremony in Pyongyang.",
    stories: [
      {
        id: "four-parties-filibuster",
        title:
          "Four ruling-bloc parties: no cloture help if Cheonghae is called before the sunsets",
        body: "Yonhap at 11:13 says floor leaders of Rebuilding Korea, the Progressive Party, the Basic Income Party and the Social Democratic Party told a joint briefing that they will not vote to end a filibuster at Tuesday’s plenary if four overseas-deployment motions, including the Cheonghae extension, are taken ahead of the sunset bills. They called the Cheonghae revision, which would widen the operating area toward waters south of Oman, “a de facto backdoor troop dispatch” and said they cannot agree to send sailors who went to stop pirates closer to a war. Under the National Assembly Act, three-fifths of sitting members — 180 — can cut off a filibuster. The Democrats have 161 seats; Yonhap says they need the four parties. Rebuilding Korea’s Kim Jun-hyung said that if an extension is required it can be the original motion, without the area expansion. The PPP has said it will not filibuster the four deployment motions, whose terms expire on the 31st, and will filibuster the sunsets. The 29 December sitting had not opened as of this briefing.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261228063800001",
      },
      {
        id: "kospi-chip-bill",
        title:
          "KOSPI closed at 5,139.09, down 2.05 per cent, after Trump’s chip bill",
        body: "Yonhap’s 16:37 second lead says the KOSPI lost 107.34 points, or 2.05 per cent, to 5,139.09, snapping a two-day winning streak. The drop followed President Trump’s remark that he would let legislation tightening U.S. chip exports to China become law. Samsung Electronics fell 2.72 per cent to 178,700 won; SK hynix 3.74 per cent to 1.13 million won; Hyundai Motor 4.75 per cent to 311,000 won. LG Energy Solution rose 1.03 per cent; Samsung Biologics 2.66 per cent. Institutions bought a net 550 billion won, foreigners 1.7 trillion, individuals sold 2.16 trillion. Volume was 175.2 million shares, 12.8 trillion won; gainers led 619 to 243. Shinhan’s Kim Ki-baeck cited chip shares, U.S.–China trade tension and year-end selling to avoid major-shareholder capital-gains tax. The won was 1,335.8 per dollar at 3:30 p.m., from 1,334.1 at Friday’s close.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261228006152320",
      },
      {
        id: "realmeter-lee",
        title:
          "Realmeter: Lee 31.6 per cent, first weekly rise in five; PPP still ahead",
        body: "Yonhap at 08:59 says Realmeter put President Lee Jae Myung’s job approval at 31.6 per cent, up 2.3 points from the previous week, the first rise in five weeks. Negative views fell 2.4 points to 66.5 per cent; 1.9 per cent were unsure. Fieldwork was last Monday to Thursday among 2,020 adults nationwide; the margin of error is 2.2 points at 95 per cent confidence. Realmeter attributed the bounce in part to the plan to move the Bank of Korea and other public institutions out of the capital, and to falling Seoul apartment prices, despite student rallies against Chief Justice Jo Hee-de’s impeachment. A separate party poll of 1,015 adults on Wednesday and Thursday put the Democrats at 31.7 per cent and the PPP at 45.7 per cent, the seventh straight week the PPP has led beyond the 3.1-point margin.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261228001000315",
      },
      {
        id: "jo-preparatory-eve",
        title:
          "Jo’s counsel: the case is “disagreement with a specific ruling”; hearing is Tuesday",
        body: "Yonhap at 11:03 says Lee Jong-seok, a former Constitutional Court president now on Chief Justice Jo Hee-de’s legal team, told reporters that the impeachment’s essence, as Jo sees it, is “disagreement with a specific ruling.” He said the 2018 judicial-scandal prosecutions were a different kind of case and that calling sitting and former Supreme Court justices as witnesses for two or three hearings a week would be “indiscriminate.” The team still wants the petition dismissed before merits arguments, on judicial independence and abuse of impeachment power. On the martial-law omission count he said there is no legal duty for a chief justice to act, so evidence of what Jo did that day is pointless. The Court’s first preparatory hearing is 29 December; Jo is not required to attend and is not expected to. The Assembly has asked for 32 witnesses. Recusal of Chief Justice Kim Sang-hwan and Justice Oh Young-jun was argued in a brief, not filed as a formal motion.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261228067800004",
      },
      {
        id: "kim-constitution-day",
        title:
          "KCNA: Kim attended Constitution Day for a second year; SPA still uncalled",
        body: "Yonhap’s 11:23 lead says Kim Jong-un attended a flag-raising and oath-taking at the Mansudae Assembly Hall on Sunday, marking the constitution adopted on 27 December 1972 — his second consecutive year, after he became the first North Korean leader to attend in 2025. KCNA said those present, led by Kim, pledged “to firmly defend the Constitution of the Republic” and to build “a prosperous and powerful country.” The North’s latest constitutional revisions, in March, dropped reunification language under the two-state line and gave Kim command of nuclear forces. After the ceremony he met “meritorious persons from construction, sports and scientific research,” praised army construction commanders on regional development, and called construction a front for “national rejuvenation.” Unification ministry spokesman Yoon Min-ho told a regular briefing the event looked aimed at presenting a normal constitutional state and rallying loyalty; the ministry is watching for the Supreme People’s Assembly year-end session, previously announced for late December to discuss the budget and laws, which had not been called as of Monday.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261228000851315",
      },
    ],
  },
];
