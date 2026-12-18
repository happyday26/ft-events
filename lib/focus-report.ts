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
    updatedAt: "18 Dec 2026",
    lede:
      "Judge Shannon approved Disney’s $20 million non-exclusive licence of Character.AI technology; Anthropic closed Thursday at $137.50; Claude Desktop shipped quick write; Google launched Gemini Titanium for vetted cyber partners; and Semafor said Nvidia would backstop 25% of Anthropic’s still-unsigned $17 billion chip talks.",
    stories: [
      {
        id: "character-ai-disney-licence",
        title:
          "Character.AI: Judge Shannon approved Disney Worldwide Services’ $20 million non-exclusive, perpetual licence of certain IP and company claims. An approval is not a close.",
        body: "Character.AI blog, 17 December. The Delaware bankruptcy court approved the sale of the consumer platform — brand, website, apps, models and certain other assets — to Smirks and Pangs Acquisition, and separately approved Disney Worldwide Services’ acquisition of a non-exclusive, perpetual licence of certain intellectual property and certain company claims for $20 million. CEO Colin Adams: the process met “critical safety and privacy standards.” After the platform sale completes, Smirks and Pangs will keep operating under the Character.ai name; most users keep accounts, characters and chat histories. Accounts and data of under-18 users will not transfer, and the under-18 experience will wind down. Bloomberg, via The Business Times, 18 December: US Bankruptcy Judge Brendan Shannon approved the $20 million non-exclusive licence and, as part of that deal, legal releases for programmers Disney hired before the filing; he overruled unsecured creditors and a lawyer for some states, saying an independent director had concluded any such lawsuits would not be worth more than Disney’s offer and that such releases are standard in M&A. Disney did not buy the consumer platform. The Business Times last line priced the Smirks sale at $10 million; that was the opening bid on Wednesday’s Reuters file, which put the auction at $24.7 million. This briefing does not reprint $10 million as the sale price. An approval to license is not a closed licence. A sale order is not a closed sale.",
        sourceLabel: "Character.AI",
        sourceHref:
          "https://blog.character.ai/character-ai-receives-court-approval-for-sales-to-smirks-and-pangs-and-disney/",
      },
      {
        id: "anthropic-thursday-close",
        title:
          "MarketBeat: Anthropic closed Thursday at $137.50, up $6.10, or 4.64%. Range $129.96–$139.89. Volume 134.87 million.",
        body: "MarketBeat, closing price 17 December, 4:00 p.m. Eastern. ANT finished $137.50, up $6.10, or 4.64%, on 134.87 million shares against an average 214.94 million. The day’s range was $129.96 to $139.89. Extended trading was $138.97, up $1.47, or 1.07%, as of 3:02 a.m. Eastern. Wednesday’s close was $131.40. Yahoo Finance’s history table printed volume 135.06 million; Anthropic’s investor-relations quote printed 135.70 million. This briefing uses MarketBeat’s 134.87 million. A close is not a tally of lockup shares sold. This briefing does not treat a Friday US session as landed.",
        sourceLabel: "MarketBeat",
        sourceHref: "https://www.marketbeat.com/stocks/NASDAQ/ANT/",
      },
      {
        id: "claude-quick-write",
        title:
          "Anthropic: quick write is in beta on Claude Desktop. Hold a shortcut, speak, and the text is typed where the cursor is. Not on Team or Enterprise yet.",
        body: "Claude by Anthropic, 17 December. Quick write in the desktop app lets a user talk instead of type in almost any app or website, or ask Claude to write or edit in place. It listens only while the shortcut is held and does not take screenshots. Audio is not stored; requests and cleaned-up dictations are saved as text; dictation is not used to train models unless flagged for safety review. Beta on Free, Pro, Max and Ultra; not on Team or Enterprise. It does not type into terminals or password fields. Dictation is 60 languages, up from 23; voice mode is 50 languages, up from 15; languages other than English are in beta. Live translation, also in beta, is on iPhone and Android for Pro, Max and Ultra, in all 50 voice-mode languages: two people share one phone and Claude translates out loud. Voice mode can now take a task — slides, a document, a spreadsheet — and keep talking while it works, on Pro, Max, Ultra and Team. A changelog is not an uptake print. Beta is not general availability.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://claude.com/resources/articles/talk-instead-of-type",
      },
      {
        id: "gemini-titanium",
        title:
          "Google: Gemini Titanium is a frontier cyber model for Fairwind Beacon partners. Five testers reported more than 100 zero-days in 48 hours. $6 / $30 per million tokens.",
        body: "Google DeepMind, 16 December, Raluca Ada Popa. Titanium is available to approved partners through Fairwind Beacon, a new, more tightly governed Fairwind tier for critical-infrastructure operators, allied governments and authorised red-team providers. Seven listed capabilities: vulnerability discovery, exploitation, penetration testing, patching, reverse-engineering malware, security operations, and AI red teaming. In an early test, five researchers and groups used it for 48 hours and reported more than 100 zero-days on critical systems; Google says all findings are in responsible disclosure. On the company’s page: SEC-bench Pro 92.2% pass@1; SRE-Bench 99.2%; ExploitBench PLUS 63.5% Chrome ACEs; Gray Swan Indirect Prompt Injection 1.0 at 0.0% ASR. Chrome’s team, using CodeMender, says Titanium found 140 previously unknown Chromium vulnerabilities and 5× more verified bugs than competing models in class. Wiz: one authorised run went from a JavaScript clue to unauthenticated cloud access in 15 minutes. Price: $6 per million input tokens, $30 per million output. There is no public general release. Benchmarks and zero-day counts are the lab’s. Access for a partner is not a public API.",
        sourceLabel: "Google",
        sourceHref:
          "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
      },
      {
        id: "anthropic-nvidia-17bn-backstop",
        title:
          "Semafor: a person familiar said Nvidia would backstop 25% of Anthropic’s still-unsigned $17 billion chip talks by supporting the chips’ future value.",
        body: "Semafor, 17 December, 8:46 a.m. Eastern, Ellen DiMauro. Anthropic is in talks to borrow $17 billion from Wall Street lenders to buy more Nvidia chips. Semafor confirmed a Bloomberg report: Blackstone, Apollo and Goldman Sachs are leading, in the first deal from the consortium Nvidia assembled earlier this year under its $500 billion financing framework. A person familiar with the matter said Nvidia would essentially backstop 25% of the deal by promising to support the future value of the chips. Wednesday’s Reuters source had said the talks were likely to be finalised in the new year and that Huang had said Nvidia had the option to backstop up to 25%. Talks are not a signed facility. A person’s backstop is not a residual-value agreement on file. Anthropic’s rating as junk is Semafor’s description, not a rating-agency release in this briefing.",
        sourceLabel: "Semafor",
        sourceHref:
          "https://www.semafor.com/article/12/17/2026/anthropics-17b-chip-deal-takes-shape",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月18日",
    lede:
      "國防部 overnight 共機3架次均進入北部、西南及東部空域，共艦6艘、公務船1艘；朝野同意普發1萬先予動支案下午逕付二讀，本簡報不把下午表決當已通過；賴清德稱八大津貼約318萬人、12月底入帳；國民黨團指政院以作業要點發老農1萬是架空法律；川普對路透稱川習四會「幾乎沒討論台灣」。",
    stories: [
      {
        id: "pla-3-3-6-1",
        title:
          "國防部：17日0600至18日0600，共機3架次，進入北部、西南及東部空域計3架次；共艦6艘、公務船1艘。",
        body: "國防部18日區域動態。統計自17日上午6時至18日上午6時。迄0600時止，偵獲共機3架次（進入北部、西南及東部空域計3架次）、共艦6艘及公務船1艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。昨日公報是共機3架次、2架次進入西南空域，共艦7艘、公務船1艘。飛機架次不變；進入空域由2增至3；艦少1艘；公務船不變。國防部寫的是進入北部、西南及東部空域，沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88498",
      },
      {
        id: "cash-handout-first-spending",
        title:
          "中央社：朝野同意國民黨團普發現金先予動支案列入今天院會、逕付二讀、逕行表決。立院預計下午處理。本簡報不把下午表決當已通過。",
        body: "聯合新聞網轉中央社，18日12:58，台北。立法院長韓國瑜上午召集朝野協商。黨團協商結論：各黨團同意國民黨團針對116年度中央政府總預算案中，普發現金先予動支的提案，列入本日院會討論事項處理，逕付二讀，不受立法院職權行使法相關規定限制，逕行表決。當時院會仍在休息，預計下午處理。總統府：盼立法院明年1月5日前完成總預算三讀，總統1月20日前公布，民眾才有機會在農曆年前領到1萬元「AI紅利紅包」。行政院已編列2357億元。自由時報18日13:16，莊瑞雄：民進黨團「不反對，但未必會投下贊成票」，並稱不能只挑出普發、丟包長照托育。協商共識不是三讀。逕付二讀的排程不是通過。本簡報截稿時未見院會表決數字。",
        sourceLabel: "中央社",
        sourceHref: "https://udn.com/news/story/6656/9948303",
      },
      {
        id: "lai-eight-allowances",
        title:
          "中央社：賴清德稱行政院通過八大津貼及補助調增，約318萬人受惠，免申請，12月底陸續入帳。老農津貼每月提高至1萬元。",
        body: "聯合新聞網轉中央社，17日22:33。總統晚間透過臉書說，行政院當天通過八大津貼及補助調增推動方案，追溯自今年7月1日實施，預計約318萬人受惠；今年調增經費已由追加預算支應，全數由中央負擔。老農津貼每月提高至新台幣1萬元；國民年金老年、遺屬年金及原住民給付基本保障提高至每月5000元，身心障礙年金基本保障提高至6715元；六大社福津貼及補助調增23.5%，每月最高增加4875元；弱勢兒少生活補助提高至每月至少5000元。補發差額與調增後給付免申請，12月底陸續入帳。他並籲朝野儘速完成明年度總預算審議。臉書宣布不是入帳。追加預算支應今年差額，不是明年財源。",
        sourceLabel: "中央社",
        sourceHref: "https://udn.com/news/story/6656/9947201",
      },
      {
        id: "kmt-farmer-allowance",
        title:
          "中央社：國民黨團指行政院以作業要點改發老農津貼每月1萬元，是以行政規則架空國會三讀的1萬5000元。",
        body: "經濟日報轉中央社，18日14:55，記者黎婧。國民黨立法院黨團新聞稿：立法院11月6日三讀將老農津貼由每月8110元調高至1萬5000元，溯及7月1日，並放寬排富、增設兩年檢討及CPI年增達3%時調整。行政院11月20日不副署，黨團稱為第10度不副署；又指政院昨天宣布另訂作業要點，改發1萬元。黨團主張母法第四條已定額度與四年調整週期，以作業要點繞過週期牴觸憲法第172條及中央法規標準法第6條；115年度追加預算中老農相關64.5億元、約53萬名農民，不能當成內部行政規則去創設給付請求權。黨團要求卓榮泰向農民說明明年財源。新聞稿是在野主張，不是憲法法庭裁判。不副署不是廢止三讀紀錄。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9948624",
      },
      {
        id: "trump-taiwan-little-discussed",
        title:
          "中央社：中方稱川習四會談到台灣；川普對路透說「老實說，幾乎沒討論台灣。」",
        body: "中央社，17日11:00，16:30更新，佛州西棕櫚灘綜合外電。中國官方在川習四會後宣稱，美方「不支持台灣地區領導人的想法和舉動」。美國總統川普當天接受路透採訪時稱：「老實說，幾乎沒討論台灣。」（Taiwan was very little discussed, actually.）路透：川普在G20峰會落幕後，與習近平在場邊舉行雙邊晚宴，為今年第4次川習會。陸委會16日：北京重施故技，企圖在美中場合就涉台議題做認知戰；政府與美方保持聯繫，美方多次重申對台政策不變。中國外交部被問及時說，中方已發布聲明，沒有其他資訊。中方聲明不是白宮事實清單。訪談不是聯合公報。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612170065.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "18 Dec 2026",
    lede:
      "The BOJ raised the policy rate to 1.5% on a 7–2 vote, its third hike this year; Cabinet approved the three security documents, with a fiscal 2027 decision year on nuclear-powered submarines; the Nikkei closed 60,482.35, up 1.20%; the Reuters 15:00 yen was 160.88/160.92; and Ueda said currency moves matter for policy.",
    stories: [
      {
        id: "boj-1-5-percent",
        title:
          "Kyodo: the BOJ raised the policy rate to 1.5% from 1.25%, the third hike this year and the first time in 37 years it has raised three times in a year. Asada and Sato dissented.",
        body: "Kyodo, 18 December, 16:45, Hiroki Noda. The Bank of Japan on Friday raised its benchmark from 1.25% to 1.5%, a fresh 31-year high, three months after September. Two of nine policymakers, Toichiro Asada and Ayano Sato, opposed the move. Governor Kazuo Ueda, after the two-day meeting, said the bank would maintain its rate-hike stance but weigh the risks on timing and pace; he called the current pace “appropriate.” He said the BOJ would monitor the Middle East, AI-related demand and foreign-exchange moves. Government data the same morning: core consumer prices rose 2.6% in November from a year earlier, from 2.2% in October. The bank had gone to 1% in June and 1.25% in September, and held in October. A 7–2 vote is not a path to 1.75%. Ueda’s “appropriate” is not a March date.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94956",
      },
      {
        id: "nss-cabinet-landed",
        title:
          "Kyodo: Cabinet on Friday overhauled the three security documents. Core defence spending about ¥66.3 trillion over five years from fiscal 2027. Nuclear-powered submarines: decide in fiscal 2027.",
        body: "Kyodo, 18 December, 16:34. Takaichi’s Cabinet updated the National Security Strategy, National Defense Strategy and Defense Buildup Program, the first rewrite since 2022. The NSS sets fiscal 2027 as the target year for deciding whether to acquire nuclear-powered submarines. The government did not explicitly provide an exception to the three non-nuclear principles that would allow nuclear weapons into Japan in emergencies, but Kyodo says the wording leaves room for a future revision. The revised NSS says Japan “observes” the three principles as a matter of policy; in 2022 it said Japan “will adhere” to the basic policy of observing them. It pledges to “realistically consider ways to enhance the effectiveness of extended deterrence provided by the United States, including nuclear.” Core defence spending is about ¥66.3 trillion ($411 billion) over five years from fiscal 2027, up from ¥43 trillion; defence and related outlays around ¥90 trillion over the five years, with annual spending expected to reach about 3% of GDP in fiscal 2031. China remains “greatest strategic challenge.” A Cabinet approval is the published rewrite. A fiscal 2027 decision year is not a boat on order. “Observes” is not an exception.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94973",
      },
      {
        id: "nikkei-friday-close",
        title:
          "Nikkei Indexes: the Nikkei 225 closed 60,482.35, up 716.39, or 1.20%. Open and low 60,168.13; high 60,915.44.",
        body: "Nikkei Indexes daily summary, 18 December. The Nikkei 225 finished 60,482.35, +1.20%, +716.39. The open and the low were 60,168.13 at 09:00; the high was 60,915.44 at 09:41. Advancers 174, decliners 50, unchanged 1. Nikkei’s own close story, 15:36: the index recovered the 60,000 level, a two-week high, with AI and semiconductor shares leading after Nvidia’s overnight jump; the BOJ’s 0.25-point hike matching forecasts also eased event risk. A close is not a BOJ reaction function. This briefing does not treat a US Friday session as landed.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/nkave/archives/summary?idx=nk225",
      },
      {
        id: "yen-1500-reuters",
        title:
          "Reuters, Tokyo 15:00: dollar/yen 160.88/160.92. NY 17:00 was 161.51/161.55. The hike was 7–2; Asada and Sato opposed.",
        body: "Gaitame Online reprint of Reuters, Atsuko Aoyama, 18 December, 15:28. At 15:00 in Tokyo, dollar/yen was 160.88/160.92, euro/dollar 1.0735/1.0737, euro/yen 172.72/172.78. At 09:00: 161.47/161.49. NY 17:00: 161.51/161.55. After the 7–2 hike, the yen sold off briefly when the two dissents printed, then recovered; into the afternoon the dollar drifted lower. The uncollateralised overnight call rate target went from around 1.25% to around 1.5%. The statement said accommodative financial conditions would be maintained. This 15:00 print is before Ueda’s 15:30 press conference. A 15:00 quote is not a Tokyo fix and not a 17:00 close.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.gaitameonline.com/reuters/outdir/20261218nRTROPT20261218062831KCN3XN0MH.html",
      },
      {
        id: "ueda-presser-yen",
        title:
          "Reuters: Ueda said currency moves affect the economy, prices and policy. After the announcement the yen stood at 161.15 per dollar. Core CPI 2.6%.",
        body: "Reuters via Yahoo Finance, 18 December, Leika Kihara and Makiko Yamazaki, 1:58 a.m. Eastern. Ueda at the press conference: “We must carefully look at how US economic developments and market moves, including currency moves, affect Japan’s economy and prices.” “Currency moves are important factors that affect Japan’s economy, prices and monetary policy.” The bank kept guidance to continue raising rates and said “accommodative financial conditions are expected to be maintained” even after the hike. Reuters: the yen strengthened from a four-month low after the announcement and stood at 161.15 per dollar. November core CPI 2.6%, the fastest in a year. The policy rate remains well below the Federal Reserve’s 4.00%–4.25%. Daiwa’s Koki Akimoto: projecting that conditions stay accommodative after the hike is a signal of more increases, not a pause. A Reuters 161.15 after the announcement is not the 15:00 160.88/160.92 print. A poll pointing to 1.75% by end-March is not Ueda’s date.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://finance.yahoo.com/economy/policy/articles/bank-japan-raise-rates-31-001758137.html",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "18 Dec 2026",
    lede:
      "Lee and Fujimori held their first Lima summit and adopted 15 documents; Lee headed back to Florida for a Friday afternoon sitting with Trump that this briefing does not treat as landed; the KOSPI closed 5,150.48, down 0.06%; Seoul approved a $7.6 billion second payment for a Texas gas plant; and Thursday’s Jo impeachment full bench still has no merits ruling.",
    stories: [
      {
        id: "lee-fujimori-summit",
        title:
          "Yonhap: Lee and Keiko Fujimori held their first summit in Lima on Thursday. Fifteen documents. Shipbuilding, minerals, a 2027 partnership roadmap.",
        body: "Yonhap, third lead, 18 December, 04:17, datelined Lima 17 December, Park Boram. Lee Jae Myung and Peruvian President Keiko Fujimori met at the presidential palace. Lee, at a joint press announcement: the two agreed to build on defence-industry cooperation across land, sea and air and expand it to other strategic industries, including shipbuilding. Memorandums covered shipbuilding and maritime engineering, workforce training and merchant ships. Lee “expressed hope” of continued cooperation on Peru’s procurement of tanks and armoured vehicles and light combat aircraft. They agreed to reactivate a high-level trade-and-investment channel; Lee called Peru an important supplier of copper, zinc and other critical minerals, and said Seoul would share AI-based weather forecasting against El Niño. Fujimori: a roadmap by 2027 to strengthen the comprehensive strategic partnership, which Yonhap notes is Seoul’s only such partnership in Central and South America. During the visit they adopted 15 documents, including MOUs on shipbuilding, aerospace and trade. An MOU is not a submarine contract. Hope on tanks is not a signed K2 order.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261218000253315",
      },
      {
        id: "lee-trump-not-landed",
        title:
          "Yonhap: Lee left Lima on Thursday for Florida. The Trump sitting is Friday afternoon at Mar-a-Lago. This briefing does not treat Friday as landed.",
        body: "Yonhap, 18 December, 13:20, datelined Lima 17 December, Park Boram. Lee wrapped up the two-day Peru visit and headed back to the United States for a summit with Donald Trump. The meeting is scheduled for Friday afternoon at Mar-a-Lago, at Trump’s invitation, and is expected to cover pending bilateral security issues. It would be Lee’s fourth summit with Trump since taking office in June 2025, and Yonhap says the first time Trump hosts an Asian leader at Mar-a-Lago in his second term. Korean-language Yonhap timed the sitting at 4 p.m. Friday, local, 6 a.m. Saturday Korean time — after this Hong Kong cutoff. A departure is not a communiqué. This briefing does not treat Friday afternoon in Florida as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261218000600315",
      },
      {
        id: "kospi-friday",
        title:
          "KOSPI 5,150.48, down 3.18, or 0.06%. Yonhap tied the fade to Micron’s outlook and foreign selling. High 5,236.44.",
        body: "Yonhap, second lead, 18 December, 16:36, Kim Eun-jung. The benchmark lost 3.18 points, or 0.06%, to 5,150.48, after a high of 5,236.44. Overnight the S&P 500 gained 3.19% and the Nasdaq 4.14%; the Philadelphia Semiconductor Index rose 8.7%. Yonhap: optimism faded after Micron, on its earnings call after the US bell, warned that export controls would weigh on chip demand and guided revenue short of high expectations; Micron fell more than 6% in extended trade after a 7% rise into the close. Volume 214.35 million shares, 15.63 trillion won. Foreigners sold a net 294.87 billion won, individuals 199.74 billion; institutions bought 422.79 billion. Samsung Electronics −0.5% to 178,100 won; SK hynix +0.08% to 1,225,000. The won was 1,338.1 per dollar at 3:30 p.m., up 3.9 won. Thursday’s close was 5,153.66. A close is not a Micron shipment. Extended-trade Micron is not Seoul’s cash close.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261218008352320",
      },
      {
        id: "texas-star-7-6bn",
        title:
          "Yonhap: the finance ministry approved a second $7.6 billion payment for Texas “Project Star,” a 6,472-megawatt gas plant. Due by Tuesday.",
        body: "Yonhap, lead, 18 December, 11:50, Sejong, Kang Yoon-seung. The Ministry of Finance and Economy, at a steering committee with the Korea-US Strategic Investment Corp., approved the second payment of $7.6 billion for a Texas energy project under Seoul’s investment initiative. The transfer is to be completed by next Tuesday’s deadline, after a US capital call, following an initial $2.4 billion earlier this year. Project Star: a 6,472-megawatt gas-fired combined-cycle plant for AI data centres, cost $22.3 billion. The ministry said it had obtained detailed progress, expenditure and spending-plan documents; some equipment orders, including transformers, have already gone to South Korean firms; it has recommended a list of local businesses. An approval is not a completed wire. Tuesday’s deadline is not this briefing’s close. $7.6 billion plus $2.4 billion is not the full $22.3 billion.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261218006151320",
      },
      {
        id: "cc-jo-no-merits",
        title:
          "Yonhap: Thursday’s first full-bench sitting on Jo Hee-de’s impeachment was procedural. The first preparatory hearing remains 29 December. No merits ruling.",
        body: "Yonhap, 17 December, 10:47, Lee Haye-ah. The Constitutional Court on Thursday held its first full-bench deliberations on the impeachment of Supreme Court Chief Justice Jo Hee-de. The session began at 10 a.m. and was expected to run late as all nine justices met on how the trial will proceed. Full-bench sessions are every two weeks. The National Assembly passed the motion last Thursday on six grounds, including Jo’s alleged failure to defend judicial authority during Yoon Suk Yeol’s brief martial-law imposition in December 2024; Jo was suspended the same day. The first preparatory hearing remains 29 December. A first full-bench discussion of procedure is not a merits ruling. English Yonhap on Friday did not add a tally. This briefing does not treat 21 December’s scheduled justices’ meeting as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261217003100315",
      },
    ],
  },
];
