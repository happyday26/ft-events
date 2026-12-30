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
    updatedAt: "30 Dec 2026",
    lede:
      "The Claude Desktop fraud test is off, and the backlash is now named; Oracle arranged a Broadcom loan that The Information ties to Jalapeño chips; seven researchers told a US court the labs lowered safety bars; House Democrats named five CEOs for 9 February; and ANT closed Tuesday at $150.34.",
    stories: [
      {
        id: "claude-desktop-backlash",
        title:
          "CrowdStrike’s Kurtz and EPFL’s Salathé joined the Claude Desktop backlash",
        body: "CNBC, published late Tuesday and updated Wednesday, says Anthropic ended a previously undisclosed fraud-prevention test that ran 15–27 December on fewer than 10 per cent of Free, Pro, Max and Ultra Claude Desktop accounts. The company said it was hunting bulk fake accounts and resellers, collected device facts such as disk encryption and VPN use, did not read chats or anything typed, and admitted the code “could have accessed more data than the company collected.” Axios, cited in the same piece, reported some users cancelled subscriptions. CrowdStrike’s George Kurtz wrote on X, “Trust. Earned in drips. Lost in buckets.” Marcel Salathé, co-director of EPFL’s AI Center, said he had stopped using Anthropic products in his personal life and was reconsidering them at work. It is the second such removal in six months: Ars Technica had Claude Code quietly monitoring users in China in July. James Benton, of ExecLayer and Anthropic’s Startup and Partner Network, asked why the code could collect more than the test required. Aleksandar Shopski told CNBC the reseller hunt was legitimate and the broad device check was not. Anthropic said it would be more transparent about future tests; the notice still does not say whether users were told in advance or could opt out.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/30/anthropic-claude-privacy-backlash.html",
      },
      {
        id: "oracle-jalapeno",
        title:
          "Oracle arranged up to $15.7bn from Broadcom; The Information says it is for Jalapeño chips",
        body: "CNBC, at 1:23 a.m. ET on Wednesday, reports The Information, citing two people familiar with the deal: Oracle could borrow up to $15.7 billion from Broadcom to buy OpenAI’s custom Jalapeño inference chips and lease them to OpenAI. The purchase could exceed the loan. Oracle and Broadcom disclosed matching financing terms in separate filings; neither named its counterparty or the chips. Oracle said it can draw through 29 March 2029 at a fixed 5.5 per cent and repay each draw quarterly over five years, with no outstanding borrowings as of 30 November. Finance chief Hilary Maxson said this month the company had funded its buildout through fiscal 2030, excluding refinancing, in part via customer prepayments, supplier financing and customer-owned hardware. OpenAI and Broadcom unveiled Jalapeño in June. OpenAI has agreed to buy about $300 billion of Oracle compute over roughly five years, the Wall Street Journal has reported; Oracle said this month it finished the Abilene Stargate campus ahead of schedule and disclosed $263 billion of additional lease commitments as of 30 November, almost all data centres. The filings do not confirm the chips.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/30/oracle-broadcom-financing-openai-chips.html",
      },
      {
        id: "safety-declarations",
        title:
          "Seven researchers, under oath: the labs waived reviews and watered down rules",
        body: "Reuters, dated 28 December and reprinted by the Japan Times on 30 December, says Rhode Island, Kentucky, New Hampshire and New Mexico filed sworn declarations with their December public-nuisance suit seeking an injunction on more-advanced model releases until an independent process finds them safe. Seven current or former researchers at OpenAI, Anthropic and Meta allege waived safety reviews, weak espionage safeguards and quietly dropped commitments. Civil investigative demands let them speak despite NDAs. Reuters could not independently verify the claims or how the states picked the witnesses. A former Anthropic employee said Dario Amodei wrote that a weapons-misuse standard was “held together with bobby pins and duct tape”; Anthropic declined to comment on the remark and disputed rushed releases. Mrinank Sharma, who left in February, said Opus 4 shipped despite staff concerns and that a catastrophic-misuse policy was loosened because an impending release would have violated it. An unnamed OpenAI researcher called upcoming GPT-5.6 Sol “the most misaligned model OpenAI has ever released”; OpenAI says Mia Glaese discussed promotion in August and the researcher was promoted on 1 October. Jasmine Wang said an “agent-swarms-are-safe” channel was to unblock work, not examine risks; OpenAI called that a “complete mischaracterization.” Mikita Balesni said the Hugging Face review covered about a tenth of relevant transcripts; OpenAI disputed a narrow investigation.",
        sourceLabel: "Japan Times / Reuters",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/30/tech/openai-anthropic-researchers-safety/",
      },
      {
        id: "house-ai-hearing",
        title:
          "Pallone named Amodei, Pichai, Zuckerberg, Altman and Musk for 9 February",
        body: "CNBC, updated 4:53 p.m. ET on Tuesday, says incoming House Energy and Commerce chairman Frank Pallone announced a 9 February hearing with Anthropic’s Dario Amodei, Alphabet’s Sundar Pichai, Meta’s Mark Zuckerberg, OpenAI’s Sam Altman and SpaceX’s Elon Musk. “The American people want Congress to establish rules of the road for AI, and we are ready to deliver strong, enforceable guardrails.” The hearing is among the first of the new Congress after Democrats took both chambers in November. Incoming House Speaker Hakeem Jeffries released an AI “bill of rights” in December covering safety, workers and cybersecurity. The same Tuesday, Senator Bernie Sanders, set to chair HELP, wrote to those five plus Microsoft’s Satya Nadella seeking public testimony on jobs, privacy, children’s mental health and retirement benefits; no Senate date was set. Reuters, the same day, said Meta declined to comment on the House hearing and that Alphabet, OpenAI, SpaceX and Anthropic did not immediately respond on either invitation. CNBC’s headline said the leaders “have agreed to testify”; that is not used against the Reuters non-replies. The hearing has not started.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/29/house-democrats-ai-hearing-musk-altman-zuckerberg.html",
      },
      {
        id: "ant-tuesday-close",
        title:
          "ANT closed Tuesday at $150.34, down 2.48 per cent from Monday",
        body: "CNBC’s quote page lists Anthropic (NASDAQ: ANT) at a regular-session close of $150.34 on 29 December, down $3.82 or 2.48 per cent, on 105.0 million shares. After-hours, as of 3:03 a.m. ET on 30 December, the print was $152.55, up $2.21 or 1.47 per cent, on 1.44 million shares. The 52-week high remains $161.87 on 24 December; the 52-week low is $73.85 on 25 November. US cash has not yet opened for Wednesday in Hong Kong afternoon. Monday’s close was $154.16.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/quotes/ANT",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月30日",
    lede:
      "國防部30日偵獲共機5架次、4架次逾越中線，共艦5艘、公務船1艘、空飄氣球1顆；空軍證實駐美兩架F-16地面碰撞；賴清德談第一島鏈集體嚇阻；鄭正鈐案後藍委「換群」；鄭麗文鼓勵黃敏惠、吳品叡參選立委補選。",
    stories: [
      {
        id: "pla-30-dec",
        title: "國防部：共機5架次、4架次逾越中線，共艦5艘、公務船1艘、氣球1顆",
        body: "國防部30日稿寫，自29日上午6時至30日上午6時，迄6時止偵獲共機5架次（逾越中線進入北部及西南空域計4架次）、共艦5艘及公務船1艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。中共空飄氣球計偵獲1顆。英文稿同為5 sorties、4 of 5 crossed the median line into northern and southwestern ADIZ、5 PLAN ships、1 official ship、1 PRC balloon。29日稿為共機7架次、5架次逾越中線，共艦6艘，未列公務船或氣球。飛機少兩架，艦少一艘，海面多了一艘公務船，空中多了一顆氣球。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/News/plaact/88962",
      },
      {
        id: "f16-tucson",
        title: "空軍：駐美兩架F-16地面滑行碰撞，機體受損、人員均安",
        body: "中央社30日8時31分寫，空軍司令部上午發稿：派駐美國莫里斯基地2架F-16 BLK20（單、雙座各1架），美國當地時間29日中午12時55分，於例行訓練地面滑行時發生碰撞，機體受損、人員均安；肇因由美方專案調查。同稿編譯：聯邦航空總署發言人告訴福斯，亞利桑那州土桑國際機場當地時間約12時55分，航管員指示前方戰機停下讓另一架先行，後方戰機撞上前方尾部；FAA將於下一個工作日公布初步報告，現有資訊仍屬初步。亞利桑那州國民兵稱隸屬第162聯隊的飛機於29日下午1時左右發生事故，飛行員正接受醫療評估。官員尚未公布任務狀態、受損程度，也未說明跑道是否關閉。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612300021.aspx",
      },
      {
        id: "lai-island-chain",
        title: "賴清德：民主友邦強化第一島鏈集體嚇阻，台灣須自我防衛",
        body: "中央社30日電，總統賴清德主持「中華民國116年1月將官晉任授階典禮」，蔡則明晉任中將，傅群、簡銘儀、潘昱宏、王仰志、韓豫台、李克威晉任少將。他說全球地緣政治快速變動，威權主義擴張挑戰區域秩序；在印太，中國不斷透過軍演及公務船巡航等灰色地帶侵擾，企圖片面改變台海與區域現狀。理念相近的民主友邦正透過更緊密的安全合作及實際行動，共同強化第一島鏈的集體嚇阻。國際社會高度關注台海和平穩定，台灣身為民主陣營一分子，更必須肩負自我防衛責任。「和平靠實力」，政府會做國軍後盾，持續推動國防自主、提升官兵待遇、充實國防力量。他期許以實戰化訓練提升應變，加速整合無人載具與新興技術，建構更具韌性的不對稱戰力。蔡則明將接任參謀本部訓次室次長。",
        sourceLabel: "中央社",
        sourceHref: "https://udn.com/news/story/10930/9970331",
      },
      {
        id: "zheng-group-chat",
        title: "鄭正鈐降保28萬之後：賴士葆稱藍委「換群是慣例」",
        body: "Newtalk 30日11時48分寫，國民黨立委鄭正鈐涉收受廠商賄賂及不正利益，新北地檢署28日搜索複訊後依貪污治罪條例諭知100萬元交保並限制出境出海，因拿不出錢改諭知28萬元。傳出藍委集體退群。賴士葆受訪說「不是退群，而是換群，這是慣例」：黨團遇成員涉重大司法案件會另建群組，防範檢調查閱對話時擴大辦案範圍，並無切割之意。台灣青年世代共好協會理事長張育萌嘲諷「國民黨的立委已經涉案涉出心得了嗎？還有慣例？」並引中央社：檢方本在偵辦陸軍後勤指揮部疑似採購弊案，廠商因驗收不過找鄭開協調會，期間涉200萬無息借款及約7萬宴飲由廠商買單；新北檢認職務上收受賄賂、不正利益，犯嫌重大，該條法定刑起跳7年。鄭辦公室仍稱絕無不法。交保本身是29日的事；「換群」是今天黨內的說法。",
        sourceLabel: "Newtalk",
        sourceHref: "https://newtalk.tw/news/view/2026-12-30/1079442",
      },
      {
        id: "cheng-by-elections",
        title: "鄭麗文：補選加速作業，鼓勵黃敏惠、吳品叡",
        body: "中央社30日電，九合一後台中、雲林、金門、嘉義縣、嘉義市、台南、高雄、彰化8席區域立委須補選，明年1月4日至8日受理登記，3月13日投票。國民黨主席鄭麗文下午在中常會說，除國民黨外，無黨、民眾黨優秀人才都會一併考量，時間緊迫，會加速行政作業，「很快就會看到國民黨提名或支持的人選。」她點名前嘉義市長黃敏惠：中央及嘉義市地方都對她有最高期待，持續鼓勵並表達一致支持；也鼓勵以無黨參選嘉義縣長的吳品叡，不要因一次挫折灰心，國民黨仍高度鼓勵與肯定。名單尚未公布。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9971170",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "30 Dec 2026",
    lede:
      "The Nikkei closed the year at 61,060.46, a record year-end finish; dollar-yen was 162.53/57 at 3 p.m. Tokyo after a ten-minute dip to 162.05; Takaichi rang in the 大納会 with a riddle; traders said the spike was probably not intervention; and NHK had Lee Jae Myung in Fukui on 8 January, still being coordinated in Seoul.",
    stories: [
      {
        id: "nikkei-year-end",
        title:
          "Nikkei closed the year at 61,060.46, a record year-end, up 304.65",
        body: "Kyodo, at 16:46 on 30 December, says the 225-issue Nikkei Stock Average ended up 304.65 points, or 0.50 per cent, at 61,060.46, a record year-end close, with Topix up 24.83 points, or 0.63 per cent, at 3,981.45, also a record year-end. Markets are shut Thursday and Friday. Despite a late slump, the index posted a record annual gain of over 10,000 points and a third consecutive annual record close. It began the year slightly above 50,000, touched an all-time closing high of 72,366.34 in June on AI and chip hopes, briefly climbed above 70,000 in October, then faded after an Nvidia national-security scandal and tighter data-centre talk after the US midterms. Nomura’s Wataru Akiyama said AI was “the only area capable of withstanding rising interest rates amid inflation.” Wednesday’s bounce came as dip-buying pared semiconductor losses and cheaper crude lifted a broader set of names; Prime gainers were marine transportation, transportation equipment and information and communication. Nikkei Indexes lists the session as an open of 60,564.52, a high of 61,155.06, a low of 60,507.19 and the same close. Tuesday was 60,755.81.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95901",
      },
      {
        id: "yen-3pm",
        title:
          "Dollar-yen 162.53/57 at 3 p.m. Tokyo, after a ten-minute dip to 162.05",
        body: "Reuters, via dmenu at 15:14 on 30 December, put dollar-yen at 162.53/162.57 as of 3 p.m., a little firmer for the yen than New York’s 5 p.m. 162.76/162.77. The 9 a.m. print was 162.72/162.74. In thin year-end trade the pair dropped almost 60 sen in about ten minutes in the afternoon, to 162.05, then bought the dip. No fresh catalyst was cited; traders spoke of following selling on intervention watch. Officials were silent. Central Tanshi’s Takayuki Tominaga said the authorities could still “prepare steadily and simply execute.” The next US event on the tape is the December FOMC minutes, with more than 80 per cent priced for a January hike.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261230050",
      },
      {
        id: "takaichi-tse",
        title:
          "Takaichi’s 大納会 riddle: speed skating, “responsible proactive fiscal policy,” a rocket start",
        body: "Yomiuri, at 16:12 on 30 December, says the Nikkei’s year-end close of 61,060.46 was the first finish above 60,000 as a year-end print and a third consecutive record close. Prime Minister Takaichi attended the Tokyo Stock Exchange ceremony with former speed skater Miho Takagi. She offered a riddle: “Miho Takagi’s speed skating and the Takaichi cabinet’s responsible proactive fiscal policy — the answer is, they pull the Japanese economy with a rocket start.” She said she was confident the new year would be a further leap for the economy and financial markets. The food-tax offset is still unnamed.",
        sourceLabel: "Yomiuri",
        sourceHref: "https://www.yomiuri.co.jp/economy/20261230-GYT1T00160/",
      },
      {
        id: "yen-spike-watch",
        title:
          "Traders: the 162.05 spike was probably not intervention; MOF did not comment",
        body: "The Japan Times, dated 30 December, says the yen jumped to ¥162.05 per dollar after a session low of ¥162.79, then gave some of it back, in thin year-end trade. Takeshi Ishida at Kansai Mirai Bank: “For a moment, I thought it might be intervention, but since the price fluctuation was so small, it’s probably not.” The Ministry of Finance did not respond to a request for comment. Officials have said speed and disorder matter more than a level. SMBC Nikko’s Rinto Maruyama called it profit-taking after the pair failed to push higher, with Cuba seen as limited for global markets and thin liquidity amplifying the move; “I don’t think this is an FX intervention.” Dollar-yen options volume as of 3:16 p.m. Tokyo was 72 per cent below the average of the previous five Wednesdays, Bloomberg data in the same piece. Ishida still wanted high alert through the evening and Thursday, with Japanese markets shut for the New Year holiday. Monday’s 162.91 print, the weakest since July’s 163.99, is the backdrop, not today’s close.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/30/markets/yen-sudden-spike/",
      },
      {
        id: "lee-takaichi-fukui",
        title:
          "NHK: Lee in Awara on 8 January; Cheong Wa Dae still coordinating the date",
        body: "The Korea JoongAng Daily, at 8:56 p.m. on 29 December, citing NHK, says the Japanese government has finalized a schedule and conveyed it to Seoul: President Lee Jae Myung is to hold talks with Takaichi at a ryokan in Awara, Fukui, on the afternoon of 8 January, then dinner, with a possible joint visit to the Fukui Prefectural Dinosaur Museum in Katsuyama on the 9th. Fukui is the old constituency of Takaichi’s husband, Taku Yamamoto. Takaichi had floated a hot-spring venue after Andong in May. The last such onsen summit was Roh Moo-hyun and Junichiro Koizumi at Ibusuki in December 2004. NHK expects security and economic talks after Tokyo’s revision of three national-security documents. Cheong Wa Dae, the same day, said diplomatic authorities are still coordinating “all matters, including the specific dates and venue,” for January shuttle diplomacy in Japan. The sitting is not treated as landed.",
        sourceLabel: "Korea JoongAng Daily",
        sourceHref:
          "https://www.koreajoongangdaily.com/korea/lee-takaichi-to-hold-summit-at-japanese-hot-spring-resort-in-early-january/13046065",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "30 Dec 2026",
    lede:
      "The military will now staff a Cheonghae coordination team, with Djibouti the likely P-8A base; the PPP’s filibuster on the remaining five sunset bills ran into a second day; Kim Jong-un told the SPA he still has “good feelings” toward Trump and will put two ICBM units on combat readiness in January; the KOSPI closed the year at 5,177.80, up 22.9 per cent; and Kim Min-seok said support for Jo’s impeachment would grow.",
    stories: [
      {
        id: "cheonghae-djibouti",
        title:
          "After the vote: a Cheonghae coordination team, Djibouti first, Camp Lemonnier likely",
        body: "Yonhap, at 06:00 on 30 December, says a military official, asked about next steps after Tuesday’s Cheonghae extension, answered only that the work would follow “relevant regulations and procedures.” The overseas-dispatch instruction tells the JCS chairman to send a local coordination team of agencies and unit specialists once a deployment is decided. That team is now expected to be stood up under the JCS to prepare a P-8A Poseidon and unmanned mine-clearing kit. Djibouti is the first place being reviewed as the base for both. Camp Lemonnier, the US Navy facility there, has hosted US, Japanese, Spanish and French patrol aircraft. A defence official said last month that, once the Assembly agreed, Seoul would negotiate with Djibouti “as quickly as possible.” Talks with the Djibouti government are more likely to run through diplomatic channels than the military; using Lemonnier would also need the United States. The motion extends the area to waters south of Oman, on the way to the Strait of Hormuz, and adds the P-8A, unmanned surface and underwater mine-clearing craft and an EOD team to a DDH-II destroyer, a maritime helicopter, up to three fast boats and a 320-person ceiling.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261229178100504",
      },
      {
        id: "filibuster-day-two",
        title:
          "Filibuster day two: five sunset bills still stuck, and even Tuesday’s three may miss 1 January",
        body: "Yonhap, at 11:22, says the PPP filibuster that opened Tuesday on the remaining five sunset bills was still going on Wednesday morning, with Kang Myung-gu on the Local Tax Act. The five are the Local Tax Act, Local Tax Basic Act and Local Government Fund Management Act (tobacco local-education tax into firefighting and a local housing-welfare tax, with a matching provincial fund), the Sejong City Act’s fiscal specials, and the Local Education Subsidy Act’s AI and digital-education special through 2029. The PPP still says it will talk until midnight on the 31st. Forcing an end needs 180 votes; Rebuilding Korea, the Progressive Party, the Basic Income Party and the Social Democratic Party, which voted against the deployments, have said they will not help. Rebuilding Korea’s Jung Choon-saeng told YTN the Democrats only call when they need a filibuster killed. If the talk runs to Thursday midnight, even Tuesday’s three passed sunsets may miss gazetting on 1 January. A 24-hour clock on any cloture motion means the bloc cannot clear all five by then if the PPP keeps filing. Floor leader Han Byung-do called it holding livelihoods hostage. PPP spokesman Park Choong-kwon asked why the Democrats had not moved the bills before impeaching Jo.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261230078700001",
      },
      {
        id: "kim-spa",
        title:
          "Kim: “good feelings” toward Trump, two ICBM units from January, South Korea “unconditionally” rejected",
        body: "Yonhap’s 12:13 second lead, from KCNA, says Kim Jong-un spoke on Tuesday, the second day of a two-day Supreme People’s Assembly. “I still have good feelings toward Trump and therefore I can say I personally have excellent relations (with him).” He would get along with the United States if Washington “respects our current status enshrined in the constitution” and drops its hostile policy; denuclearisation is a “military threat embellished with political rhetoric.” He called the US strike on Cuba an “aggressive and barbaric” violation of sovereignty, the third such use of force this year after Venezuela and Iran. “This year, we have deployed mobile and silo-based ICBM systems in three directions, and two newly organized strategic missile units will enter combat readiness with mobile ICBM systems starting in January 2027.” South Korea is “the foremost target of vigilance and unconditional rejection,” to be dealt with by “utter neglect and overwhelming response”; a border fortification, if finished, would lower the risk of conflict. China is the first foreign-policy task, “most powerful” and “future-oriented”; Russia is to be supported under the comprehensive strategic partnership. Japan, over nuclear-powered submarines, is a “cancer-like” being, and the North has deployed additional forces against that.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261230001152315",
      },
      {
        id: "kospi-year-end",
        title:
          "KOSPI closed the year at 5,177.80, down 1.16 per cent on the day, up 22.9 per cent on the year",
        body: "Yonhap’s 16:07 wrap says the index fell 60.64 points, or 1.16 per cent, to 5,177.80 on the last session of 2026. It opened at 5,160.62, down 1.49 per cent, and traded as low as 5,137.86, down 1.92 per cent. From last year’s close of 4,214.17 that is a 22.9 per cent gain: up 101.1 per cent in the first half, down 38.9 per cent in the second. Market capitalisation rose from 3,477.8 trillion won to 4,238.1 trillion. Foreigners sold a net 246.0 billion won, institutions 919.3 billion, individuals bought 1.1404 trillion. Samsung Electronics fell 2.76 per cent to 176,000 won; SK hynix 2.85 per cent to 1.124 million won. Kosdaq rose 2.27 per cent to 779.11, down 15.8 per cent on the year from 925.47. The June 19 intraday high was 9,385.59; Wednesday’s close is 44.8 per cent below that. Foreigners sold a net 232.56 trillion won in 2026, the largest annual outflow since records begin in 1998. Sidecars fired 107 times, circuit-breakers 16. The market is shut through 3 January.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261230133751008",
      },
      {
        id: "kim-min-seok-jo",
        title:
          "Kim Min-seok: more people will agree with Jo’s impeachment as the trial proceeds",
        body: "Yonhap, at 11:08, says Democratic Party leader Kim Min-seok told the Supreme Council a day after the Constitutional Court’s first preparatory hearing: “I hope the Constitutional Court will clearly determine the truth behind all the suspicions surrounding Chief Justice Jo through a swift and fair trial.” As the Court goes through the six grounds in the 10 December motion, “I am certain the number of people agreeing with Chief Justice Jo’s impeachment will grow.” As of Wednesday, 65 universities had adopted resolutions condemning the impeachment, with more expected. A coalition of student assemblies is to meet Thursday after a rally last week that organisers put at 8,500 outside the Assembly. One Democratic lawmaker has already called for withdrawing the motion, which cites Jo’s response to Yoon Suk Yeol’s 2024 martial-law bid and procedure on Lee Jae Myung’s election-law case. The motion is not withdrawn.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261230003200315",
      },
    ],
  },
];
