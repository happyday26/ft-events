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
    updatedAt: "17 Dec 2026",
    lede:
      "A Delaware judge allowed Character.AI to sell its app to Smirks and Pangs for $24.7 million; Anthropic closed Wednesday at $131.40; a Reuters source said the lab is in talks for about $17 billion of Nvidia-chip financing; former researchers filed sworn statements against OpenAI and Anthropic; and Google shipped Gemini Live 1 and Live Duplex 1.",
    stories: [
      {
        id: "character-ai-smirks-approved",
        title:
          "Reuters: Judge Shannon allowed Character.AI to sell its app and chatbot business to Smirks and Pangs for $24.7 million. He did not rule on Disney’s $20 million licence.",
        body: "Reuters, 16 December, Dietrich Knauth, Wilmington. US Bankruptcy Judge Brendan Shannon on Wednesday allowed Character.AI to sell its app and chatbot business for $24.7 million, overruling an objection from Blackrand, a bidder backed by Hong Kong businessman Justin Sun that offered $40 million. Shannon said the company made a reasonable decision to exclude that bid rather than pursue a transaction that could be delayed or blocked by a US law on selling Americans’ personal data to Chinese businesses. Character.AI selected Smirks and Pangs, a new company backed by venture fund Octave, at a 2 December auction; competition pushed its initial $10 million offer up. The company filed in October, was losing more than $8 million a month, and “is not in a position to continue operating, growing or expanding its business, or indeed, to even keep it alive,” Shannon said. A court-appointed privacy watchdog recently said more work is needed so children’s accounts and chat records are not included; Shannon said the buyer and the debtor can keep addressing those concerns before the sale is finalised. He did not rule on the separate $20 million licence to Disney, saying he intended to do so later this week after further argument from Character.AI and state attorneys general. An approval to sell is not a closed sale. A licence still unsigned is not a Disney close. This briefing does not treat a Thursday US session as landed.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/characterai-gets-court-approval-to-sell-its-business-for-25-million-5091285",
      },
      {
        id: "anthropic-wednesday-close",
        title:
          "MarketBeat: Anthropic closed Wednesday at $131.40, up $2.18, or 1.69%. Range $125.36–$134.57. Volume 142.51 million.",
        body: "MarketBeat, closing price 16 December, 4:00 p.m. Eastern. ANT finished $131.40, up $2.18, or 1.69%, on 142.51 million shares against an average 218.72 million. The day’s range was $125.36 to $134.57. Extended trading was $134.84, up $3.44, or 2.61%, as of 3:04 a.m. Eastern. Tuesday’s close was $129.22. A close is not a tally of lockup shares sold. This briefing does not treat a Thursday US session as landed.",
        sourceLabel: "MarketBeat",
        sourceHref: "https://www.marketbeat.com/stocks/NASDAQ/ANT/",
      },
      {
        id: "anthropic-nvidia-17bn",
        title:
          "Reuters: a source said Anthropic is in talks to raise about $17 billion to buy Nvidia chips under the chipmaker’s $500 billion platform.",
        body: "Reuters, 16 December, Saeed Azhar, updated 6:00 p.m. A source familiar with the matter said Anthropic is in talks to raise about $17 billion to buy chips from Nvidia as part of the $500 billion financing platform Nvidia announced in August with six firms including Goldman Sachs, Apollo Global Management and Blackstone. The lenders in the talks include those three; the deal is likely to be finalised in the new year, the source said. Jensen Huang has said Nvidia had the option to backstop up to 25% of the deals. Anthropic declined to comment; Nvidia, Goldman, Apollo and Blackstone did not immediately respond. Nvidia was among seven companies that bought $26 billion of shares in a private placement alongside the IPO, taking about $10 billion. Anthropic has disclosed about $895.4 billion in future commitments, substantially all for computing and AI infrastructure. In October, Bank of America, Blackstone, Citigroup and Morgan Stanley agreed to provide $63 billion for Broadcom chips and networking. Talks are not a signed facility. A source is not a term sheet.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/goldman-apollo-in-talks-for-anthropics-17-billion-chip-financing-bloomberg-news-reports-5090601",
      },
      {
        id: "researchers-sworn-statements",
        title:
          "TechCrunch: former OpenAI and Anthropic researchers filed sworn statements alleging safety standards were bent to stay competitive.",
        body: "TechCrunch, 16 December, 4:21 p.m. PST, Rebecca Bellan. The statements were filed Wednesday in a lawsuit by four state attorneys general seeking to halt frontier development until independent experts verify safety. OpenAI did not respond before publication. Anthropic pointed to a previous statement agreeing that AI needs strong government oversight but disagreeing with this lawsuit; it did not address the sworn statements. Mrinank Sharma, a former Anthropic researcher, said the lab revised its safety policy a little more than a week before Claude Opus 4 launched in May 2025, removing sophisticated insiders, including those compromised by nation-states, from the threats it had to defend against. He cited an internal message from Dario Amodei that security was being held together with “bobby pins and duct tape,” and said the launch “felt like the decision was made on ‘vibes’.” Jasmine Wang, fired from OpenAI in October, said launch teams approved their own safety cases. Tomek Korbak, also fired in October, said researchers were often tasked with retroactively justifying launches, including framing GPT-5.6 Sol misalignment and GPT-6 Astra chain-of-thought monitorability more positively for system cards. Allegations in a filing are not findings. The suit is not a halt order.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/",
      },
      {
        id: "gemini-live-duplex",
        title:
          "Google: Gemini Live Duplex 1 can see, listen and talk at once. Live 1 is the production voice-agent model, 70+ languages and 2,000+ voices.",
        body: "Google DeepMind, 16 December, Slav Petrov and Tara Sainath. Gemini Live 1 and Gemini Live Duplex 1 share a Gemini 4 Live foundation. Duplex 1 is the lab’s first full-duplex model, primarily optimised for English, also 2,000+ voices; it keeps watching live video while it speaks. Live 1 is the production-grade real-time dialogue model for voice agents, 70+ languages and 2,000+ voices. Google says Duplex 1 debuts at No. 1 on the Artificial Analysis Speech-to-Speech Index and Live 1 at No. 3; Duplex 1 leads Full-Duplex-Bench v1.5 with an 88.4% average; Live 1 lifts Sierra Tau-Bench 3.0 Voice task completion to 88.0% from 79.2%. Both are in Google AI Studio and the Live Interactions API today; Live 1 is on Gemini Live on mobile. Implicit context caching is a 95% discount on cached input tokens. Every audio stream carries a SynthID watermark. A model card is not an uptake print. Rankings on the company’s page are the lab’s.",
        sourceLabel: "Google",
        sourceHref:
          "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月17日",
    lede:
      "國防部 overnight 共機3架次、2架次進入西南空域，共艦7艘、公務船1艘；士林地院裁定汪志冰與特助謝秀鈴收押禁見；斗六市長驗票差距由27票縮至8票，黃尤美仍勝、尹令瑛認敗；張峻向花蓮地院提選舉無效及當選無效之訴；北檢起訴SHOPLINE相關三公司。",
    stories: [
      {
        id: "pla-3-2-7-1",
        title:
          "國防部：16日0600至17日0600，共機3架次，2架次進入西南空域；共艦7艘、公務船1艘。",
        body: "國防部英文17日區域動態。統計自16日上午6時至17日上午6時。迄0600時止，偵獲共機3架次、共艦7艘及公務船1艘，持續在臺海周邊活動；3架次中有2架次進入台灣西南防空識別區。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。昨日公報是共機2架次均進入西南空域、共艦7艘、公務船1艘。飛機多一架次；進入空域仍是2；艦與公務船不變。英文稿寫的是進入ADIZ，沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/en/news/plaact/88496",
      },
      {
        id: "wang-detained",
        title:
          "士林地方法院下午裁定汪志冰及其特助謝秀鈴收押禁見。檢方指人頭詐領助理費約1100萬餘元。",
        body: "自由時報16日16:54，記者翁靖祐。國民黨籍台北市議員汪志冰涉以親友當人頭浮報助理費，時間長達17年，詐領約1100萬餘元。士林地檢署15日指揮調查局搜索住處、服務處及市議會研究室，帶回汪等9名被告及3名證人，現場查扣現金約400萬元以及手機、電腦、帳冊。檢方認汪涉貪污罪嫌重大，且有逃亡、串證之虞，聲押禁見汪及其特助謝秀鈴。士林地院16日下午2時30分開聲押庭，認定兩人涉犯罪嫌重大，且有逃亡、串證之虞，其他手段均不足以確保後續審判能順利進行，裁定收押禁見。收押不是定罪。未經審判應推定無罪。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5674721",
      },
      {
        id: "douliu-8-votes",
        title:
          "斗六市長驗票：黃尤美與尹令瑛差距由中選會公告的27票縮至8票，結果未翻轉。尹令瑛認敗。",
        body: "東森新聞16日19:12。11月28日中選會公告國民黨黃尤美2萬1979票、民進黨尹令瑛2萬1952票，差27票。尹令瑛向雲林地方法院聲請重新計票。法院16日上午8時30分啟動，動員約60人，雙方陣營各派14人到場，下午3時55分結束，確認差距縮為8票，黃尤美仍當選。尹令瑛在臉書寫「八票之差，雖敗猶榮」，稱尊重司法、信任選票；晚間6時13分再說「目前並無任何從政計畫」。驗票縮小差距不是改判當選人。中選會正式確認票數仍待法院彙送。",
        sourceLabel: "東森新聞",
        sourceHref: "https://news.ebc.net.tw/news/politics/585894",
      },
      {
        id: "zhang-jun-lawsuit",
        title:
          "張峻委任律師房彥輝向花蓮地方法院提起選舉無效及當選無效之訴。驗票後游淑貞仍以238票勝出。",
        body: "自由時報17日09:59，記者王錦義。花蓮縣長選舉重新計票後，國民黨游淑貞與無黨籍議長張峻差距縮至238票；縣選委會16日頒發第20屆當選證書給游淑貞。張峻委任律師房彥輝17日上午向花蓮地方法院提起選舉無效及當選無效之訴，依據公職人員選舉罷免法第118條及第120條，涉及選務機關辦理選務違法，以及當選人票數不實。律師舉例：諸多投開票所依法應密封的票袋、名冊袋，在拆封選票時已被開封；選民蓋手印領票卻無證明人核章。張峻稱這是請法院查真相。起訴不是判決。選舉無效之訴不是改選。游淑貞已領證書，不把訴訟當當選撤銷。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/Hualien/breakingnews/5675301",
      },
      {
        id: "shopline-indictment",
        title:
          "北檢依兩岸條例起訴商線、先科技、喬富三家公司，以及前總經理葉力維、實際負責人徐向緯。",
        body: "中央社16日11:27，22:13更新。台北地檢署調查開店平台SHOPLINE疑為中資違法在台營運，依台灣地區與大陸地區人民關係條例起訴商線、先科技、喬富三家公司，以及三家公司前總經理葉力維、實際負責人徐向緯。另通緝藏匿境外的劉煦怡、黃浩昌、全球歡聚集團執行長李婷及美國籍Alexander Barrett Hartigan。檢方指李學凌與雷軍出資的廣州華多經可變權益實體層層轉為開曼JOYY、在那斯達克上市；劉、黃將商線股權轉售英屬維京群島紙上公司，營造僑外資外觀，112年完成負責人變更後由歡聚實質控制。李婷112年3月欽點葉力維為總經理，7月調派徐向緯為實際負責人。起訴不是判決。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612160089.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "17 Dec 2026",
    lede:
      "The Nikkei closed 59,765.96, up 1,732.85; Reuters 15:00 Tokyo had the dollar at 162.10/162.14 yen; the ruling coalition approved revisions to the three security documents; Mainichi printed the draft’s non-nuclear and nuclear-submarine lines; and Kyodo still had Cabinet approval as early as Friday.",
    stories: [
      {
        id: "nikkei-thursday",
        title:
          "Nikkei 225: 59,765.96, up 1,732.85, or 2.99%. Official range: open 58,525.82, high 59,765.96, low 58,485.15.",
        body: "Nikkei Indexes daily summary, 17 December. The average finished at 59,765.96, up 1,732.85, or 2.99%, at the close, which was also the session high. Open 58,525.82, low 58,485.15. Advancers 165, decliners 58, unchanged 2. Wednesday’s close was 58,033.11. A close is not a BOJ vote.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/nkave/archives/summary?idx=nk225",
      },
      {
        id: "yen-1500-thursday",
        title:
          "Reuters 15:00 Tokyo: dollar–yen 162.10/162.14. It poked 162.29 in the morning and stalled on intervention caution.",
        body: "Reuters via dmenu, 17 December, 15:19, Kentaro Sugiyama. At 3 p.m. the dollar was at 162.10/162.14 yen, a shade softer than New York’s 5 p.m. 162.22/162.23. The 9 a.m. print was 162.13/162.17. It rose to 162.29 in the morning, eased to 162 even around the Tokyo fixing, then chopped in the low 162s. Traders were sitting out Friday’s BOJ decision and Ueda briefing. SMBC Nikko’s Maruyama: the basic flow is still dollar-long; leveraged funds and asset managers have started to lean yen-short; approaching 163 could bring intervention, which is not the same as intervention that sticks. The file also said the government was aligning on about ¥40 trillion of new JGBs to cover a FY2027 general-account shortfall; the market treated that as in line with expectations. A 15:00 quote is not a Ministry of Finance notice. A Friday meeting is not a vote.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261217088",
      },
      {
        id: "nss-coalition-thursday",
        title:
          "Japan Times: the ruling coalition on Thursday approved changes to the three key security documents. Cabinet approval could come as soon as this week.",
        body: "The Japan Times, 17 December, Kenji Yoshida. Japan’s ruling coalition on Thursday approved changes to the country’s three key security documents, paving the way for Cabinet approval as soon as this week. The overhaul comes a year ahead of schedule. A central aim is what officials call deterrence by denial — convincing a potential adversary an attack would fail. The Defense Ministry has outlined plans to expand drones and other unmanned systems, bolster long-range standoff missile capabilities, and use artificial intelligence to help commanders make quicker decisions. Coalition approval is not a Cabinet decision. This briefing does not treat Friday as landed.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/17/japan/politics/security-documents-preview/",
      },
      {
        id: "nss-draft-mainichi",
        title:
          "Mainichi: the draft keeps the three non-nuclear principles, drops an explicit introduction exception, and says Japan will consider nuclear-powered submarines and promptly reach a conclusion.",
        body: "The Mainichi, 17 December, Shuhei Endo and Nozomu Takeuchi. The government is making arrangements for Cabinet approval as early as 18 December. By 16 December it had given the LDP and Nippon Ishin draft revisions. On the three non-nuclear principles the draft says Japan will continue to “uphold” them and does not explicitly include exceptions to not allowing nuclear weapons into Japan. In exchange, a new National Security Strategy line pledges to “pursue practical efforts to further strengthen the effectiveness of extended deterrence,” with US nuclear deterrence in mind. The draft also says “US extended deterrence, centered on nuclear deterrence, is indispensable to preventing the outbreak of conflicts,” including “the utilization of Japan’s defense capabilities” through high-level consultations. Sources: the LDP and Ishin plan a separate forum on the three principles. On submarines, the draft says Japan will “consider the introduction of submarines that use nuclear energy for propulsion (nuclear-powered submarines) and promptly reach a conclusion.” Takaichi in Miami on 15 December (16 December Japan time) declined to elaborate: the ruling parties were “still working out the final details.” A draft is not the published NSS. Cabinet on the 18th is not treated as landed.",
        sourceLabel: "The Mainichi",
        sourceHref:
          "https://mainichi.jp/english/articles/20261217/p2a/00m/0na/021000c",
      },
      {
        id: "nss-cabinet-friday",
        title:
          "Kyodo: a senior official said Cabinet approval of the three documents could come as early as Friday. A VLS submarine is aimed by the end of fiscal 2036.",
        body: "Kyodo, 16 December, 21:19. A senior official said the government is making final arrangements to get Cabinet approval for its updated long-term security strategy, defense strategy and defense buildup program as early as Friday. The documents were last adopted in late 2022; Takaichi pledged to move the rewrite up to this year. On nuclear submarines, the government draft calls for a “swift conclusion after considering the introduction of a submarine that uses nuclear power.” On the three non-nuclear principles, the draft does not explicitly mention an exception that would allow nuclear weapons into the country in emergencies, and adds a pledge to strengthen the effectiveness of US nuclear deterrence. The ruling parties have also agreed to establish a forum to discuss the non-nuclear principles. Under the envisioned buildup plan, the government will aim to start operating one submarine equipped with a vertical missile launch system hopefully by the end of fiscal 2036; the focus will be whether it is nuclear-powered or a conventional diesel vessel. A senior official’s calendar is not a Cabinet decision. This briefing does not treat Friday as landed.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94775",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "17 Dec 2026",
    lede:
      "The Constitutional Court held its first full-bench sitting on Jo’s impeachment; the KOSPI closed 5,153.66, up 2.26%; Lee still meets Trump at Mar-a-Lago on Friday; Kang and Hegseth pointed OPCON talks to an early-2027 SCM; and Lee arrived in Lima for a first summit with Fujimori.",
    stories: [
      {
        id: "cc-thursday-held",
        title:
          "Yonhap: the Constitutional Court’s nine-member full bench sat Thursday on Jo Hee-de’s impeachment. It began at 10 a.m. and was expected to run late.",
        body: "Yonhap, 17 December, 10:47, Lee Haye-ah. The Constitutional Court on Thursday held its first full-bench deliberations on the impeachment trial of Supreme Court Chief Justice Jo Hee-de. The session began at 10 a.m. and was expected to run late into the day as all nine justices met to deliberate on how the trial will proceed. Full-bench sessions are held every two weeks to exchange views on legal principles and points of contention. The National Assembly passed the motion last Thursday on six grounds, including Jo’s alleged failure to defend judicial authority during Yoon Suk Yeol’s brief martial-law imposition in December 2024; Jo was suspended the same day. The first preparatory hearing remains 29 December. The Supreme Court held a separate regular session Thursday, with acting Chief Justice Chun Dae-yup expected to lead discussions on the scope of his authority and full-bench trials in Jo’s absence; six items were on the official agenda, including court personnel and next year’s allowances. A first full-bench discussion of procedure is not a merits ruling. This briefing does not treat a late-day outcome as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261217003100315",
      },
      {
        id: "kospi-thursday",
        title:
          "KOSPI 5,153.66, up 113.97, or 2.26%. Yonhap tied the move to Apple–Micron, Anthropic–Nvidia talks, and a Chinese readout of Trump–Xi semiconductors.",
        body: "Yonhap, 17 December, 15:34. The benchmark rose 113.97 points, or 2.26%, to 5,153.66. The won was trading higher against the dollar. Overnight Wall Street rose after Apple said it will commit $8.5 billion to purchase American-made semiconductors from Micron. Anthropic is also in talks for $17 billion in financing to buy Nvidia chips, Yonhap said, citing foreign reports. A Trump–Xi sitting on the G20 sidelines further boosted sentiment; China’s foreign ministry said the two agreed to “cooperate” in semiconductors for “mutual benefits.” Daishin Securities’ Lee Kyoung-min: positive AI and semiconductor factors helped, but the rise was limited as investors waited for Micron earnings. Wednesday’s close was 5,039.69. A close is not a semiconductor deal. A Chinese ministry line is not a White House fact sheet.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261217006700320",
      },
      {
        id: "lee-trump-friday",
        title:
          "Yonhap: Lee will meet Trump on Friday afternoon at Mar-a-Lago. Wi: subs, enrichment, reprocessing and OPCON are expected to lead.",
        body: "Yonhap, fourth lead, 16 December, 12:41, datelined Miami 15 December. Cheong Wa Dae said Tuesday that President Lee Jae Myung will hold a summit with Donald Trump on Friday afternoon US time at Mar-a-Lago Club, at Trump’s invitation. National Security Adviser Wi Sung-lac: a “meaningful opportunity to demonstrate deep trust.” Pending security issues are expected to include Seoul’s push for nuclear-powered submarines, greater rights to enrich uranium and reprocess spent fuel, and wartime operational control. Under the 123 Agreement, enrichment is only below 20% with written US consent; reprocessing also needs US approval. Working-level talks have made little progress since June. A presidential official: the summit may add momentum, with dialogue expected to resume early next year; tariff talks are “under way within the 15 percent range”; shipbuilding will be discussed; no golf preparations were under way. A briefing is not a communiqué. This briefing does not treat Friday as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216002355315",
      },
      {
        id: "opcon-scm-2027",
        title:
          "Yonhap: Kang and Hegseth, in a Wednesday joint statement, looked ahead to announcing an OPCON target year at the 58th SCM in the United States in early 2027.",
        body: "Yonhap, lead, 17 December, 01:23, datelined Washington 16 December. South Korean Defense Minister Kang Shin-chul and US Defense Secretary Pete Hegseth expressed hopes for advancing wartime operational-control talks at their annual Security Consultative Meeting early next year, according to a joint statement released Wednesday, a day after they met at the Pentagon. The ministry said the two looked forward to the 58th SCM, to be held in the United States in early 2027, to advance alliance modernisation, including the announcement of the target year for OPCON transition. They discussed the peninsula and the regional environment and affirmed a shared commitment that the alliance remain capable of addressing today’s threats. Lee’s administration wants the handover before the five-year term ends in 2030. Kang, in Tuesday opening remarks: a “historic moment” for a leap forward. Hegseth, on X: he looks forward to hosting the SCM “at an early date.” Kang was also due in Hawaii to see Indo-Pacific Command’s Adm. Samuel Paparo. A joint statement looking forward is not a target year. An SCM in early 2027 is not this week’s sitting.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216011451315",
      },
      {
        id: "lee-lima-arrival",
        title:
          "Yonhap: Lee arrived in Lima on Wednesday for a two-day visit. A first summit with Keiko Fujimori was due Thursday; a naval dockyard was also on the card.",
        body: "Yonhap, 17 December, 04:56, datelined Lima 16 December. Lee Jae Myung arrived in Lima on Wednesday for a two-day official visit to Peru. Later Wednesday he was scheduled to meet members of the Korean community. On Thursday he was due to hold his first summit with President Keiko Fujimori since she took office in July, and to visit a naval dockyard. A presidential official: Seoul will further develop the comprehensive strategic partnership established in 2012. In an El Comercio interview published Wednesday, Lee called the defense industry a key area — armored vehicles, joint submarine development and aerospace — and said Peru is South Korea’s largest defense-export destination in Central and South America. He also underscored Peruvian copper, silver and zinc. After Peru he will return to Miami for Friday’s Trump sitting. An arrival is not a communiqué. This briefing does not treat Thursday’s Lima summit as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216011000315",
      },
    ],
  },
];
