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
    updatedAt: "16 Dec 2026",
    lede:
      "Anthropic closed Tuesday lockup day at $129.22; Character.AI’s court left both sales open after a Tuesday order; OpenAI described a live-heap exploit method it calls dynamic weird machine programming; Anthropic, OpenAI and Meta said they disrupted a Moscow recruitment front that used Claude; and Nvidia shipped an 8-billion-parameter open-weight decision model.",
    stories: [
      {
        id: "anthropic-lockup-close",
        title:
          "MarketBeat: Anthropic closed Tuesday at $129.22, up $6.01, or 4.88%. Range $123.31–$131.84. Volume 172.30 million.",
        body: "MarketBeat, closing price 15 December, 4:00 p.m. Eastern. ANT finished $129.22, up $6.01, or 4.88%, on 172.30 million shares against an average 221.24 million. The day’s range was $123.31 to $131.84. Extended trading was $133.89, up $4.67, or 3.61%, as of 3:06 a.m. Eastern. Monday’s Reuters close was $124.74, with about 303 million shares eligible for sale from Tuesday under the IPO prospectus; holders were not obligated to sell. A close is not a tally of shares sold. Eligibility is not a sale. This briefing does not treat a Wednesday US session as landed.",
        sourceLabel: "MarketBeat",
        sourceHref: "https://www.marketbeat.com/stocks/NASDAQ/ANT/",
      },
      {
        id: "character-ai-dkt-375",
        title:
          "ElevenFlo: a Tuesday order left Character.AI’s Disney and Smirks and Pangs sales unapproved. Inadequate process or thin §332 privacy could block them.",
        body: "ElevenFlo, 15 December, 5:13 p.m. ET, of Docket 375 in Character Technologies, Inc., Delaware case 26-11603 (BLS). The court left approval of the proposed sales to Disney Worldwide Services and Smirks and Pangs open, warning that an inadequate process or insufficient privacy protections under Bankruptcy Code §332 could prevent approval. The analysis page is still the 14 December day-one wrap: Judge Brendan Linehan Shannon recessed without ruling; next witnesses were chief executive Colin Adams and independent committee member Rick Marini; Disney and the states had agreed PII language, and the debtor, Smirks and Pangs and the states had an agreement in principle on a broader privacy framework. The platform sale’s cash remains “just under” $25 million on the recording; Bloomberg Law reported $24.7 million. Disney’s licence is $20 million. Disney’s agreement can be terminated if closing has not happened by 17 December. The notice listed a three-day hearing through 16 December, 9:30 a.m. ET. Wednesday’s session is 10:30 p.m. Hong Kong; this briefing does not treat it as landed. An order leaving approval open is not an approval.",
        sourceLabel: "ElevenFlo",
        sourceHref:
          "https://elevenflo.com/feed/7cb079fd-c057-4162-9539-5378b6a0bebb",
      },
      {
        id: "openai-weird-machine",
        title:
          "OpenAI: GPT-6 Cyber reached code execution in every Rocky Linux NGINX HTTP/2 trial. A hardcoded exploit stopped in every run.",
        body: "OpenAI, 15 December, Dave Aitel. The post describes “dynamic weird machine programming”: a model customises the payload against live heap state instead of shipping one static exploit. Ikotas Labs shared an NGINX HTTP/2 bug found with Codex, plus a working remote-code-execution exploit. On a Rocky Linux test server under heavy load, the hardcoded follow-on exploit stopped in every observed run; an agentic exploit using GPT-6 Cyber reached code execution in every run under the same conditions, without being told it was Rocky Linux. The issue is CVE-2026-123007. F5 released NGINX Open Source 1.31.9 and 1.30.7. Lab tests are not in-the-wild use. The lab says it helped connect Ikotas with F5/NGINX’s security response team.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/dynamic-weird-machine-programming/",
      },
      {
        id: "anthropic-recruitment",
        title:
          "Anthropic: GTG-23003 used Claude as back office for a Moscow recruitment front. About 190 people entered the pipeline in September; at least 15 were recorded as arriving in Russia.",
        body: "Anthropic, 15 December. Automated systems flagged an account in September; it had been active about three and a half months. Threat intelligence found at least 12 accounts in a larger operation run by a team of at least 52 people at a Moscow-registered software company the lab assesses, with high confidence, as Skala Technologies LLC, a front for Russian Armed Forces recruitment. Targets were job seekers in low-income countries including Zimbabwe, the Democratic Republic of Congo and Ecuador. Offers were for noncombat work: about $15,000 once and about $2,500 a month. Records reviewed: the one-time payment was never intended in full; recruits were meant to be enlisted as frontline soldiers. About 190 people entered the pipeline in September; at least 61 were processed for visas; at least 15 were recorded as having arrived in Russia; one was recorded as enlisted. Claude built CRM software, recruiter scripts, multi-hop routes and the OneClickVisa app. OpenAI and Meta published parallel disruptions. A disruption report is not a court finding. Anthropic has not contacted the people targeted.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia",
      },
      {
        id: "nvidia-nemotron-decision",
        title:
          "Nvidia shipped Nemotron 3.5 Decision, an 8-billion-parameter open-weight model. TechCrunch: it is the lab’s first decision model, aimed at Jev.",
        body: "TechCrunch, 15 December, 1:34 p.m. PST, Julie Bort. Nvidia released Nemotron 3.5 Decision, an open-weight, customisable 8-billion-parameter model for high-speed, cheap replacements of large language models on simple, repeatable tasks. Decision models rose after TypeSafe AI, founded by a former OpenAI researcher, released Jev in September. As of November, decision models — mostly Jev — accounted for a quarter of requests on Vercel’s AI gateway. Nvidia’s model is on Hugging Face, can be post-trained, and is tuned for Nvidia hardware. Amazon has a small open-weight decision model; Microsoft and Google offer closed ones. Nvidia says CrowdStrike, Docusign, Factory, Harvey, Plurai, SAP, ServiceNow, Thoughtworks and Writer have used it. Those names are Nvidia’s. A product page is not an uptake print.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月16日",
    lede:
      "國防部 overnight 共機2架次均進入西南空域，共艦7艘、公務船1艘；士檢聲押禁見汪志冰與特助謝秀玲，初估逾1100萬，羈押庭下午2時30分；立委建議普發2357億先行動支，財長與主計總處要整體三讀；北檢起訴SHOPLINE相關三公司；藍白程序委員會通過18日、22日院會邀卓榮泰、游盈隆專案報告。",
    stories: [
      {
        id: "pla-2-7-1",
        title:
          "國防部：15日0600至16日0600，共機2架次，2架次均進入西南空域；共艦7艘、公務船1艘。",
        body: "國防部英文16日區域動態。統計自15日上午6時至16日上午6時。迄0600時止，偵獲共機2架次、共艦7艘及公務船1艘，持續在臺海周邊活動；2架次全部進入台灣西南防空識別區。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。昨日公報是共機3架次、1架次進入西南空域、共艦7艘、公務船1艘。飛機少一架次，進入空域從1變2；艦與公務船不變。英文稿寫的是進入ADIZ，沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/EN/News/PLAAct/88490",
      },
      {
        id: "wang-detention-ask",
        title:
          "士林地檢署聲押禁見汪志冰及特助謝秀玲，初估犯罪所得逾1100萬。士林地院預計下午2時30分開羈押庭。",
        body: "聯合報16日12:35。國民黨籍台北市議員汪志冰涉於2009年至2026年間藉兄長、助理及助理女兒等人頭詐領助理費。士檢指揮調查局昨兵分10路搜索服務處、議會辦公室、住家等處，查扣手機、電腦、帳冊及現金約400萬元，約談9名被告、3名證人。複訊後認定汪與謝姓助理涉貪污治罪條例第5條第1項第2款利用職務機會詐財罪、刑法第214條使公務員登載不實，犯嫌重大，含最輕本刑5年以上重罪，且有逃亡、勾串之虞，今早向法院聲押禁見；其餘被告3萬元至20萬元交保。檢方強調仍在偵查中，未經審判應推定無罪。聲押不是羈押裁定，也不是定罪。本簡報截稿未見法院裁定，不把下午開庭當已裁定。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/7321/9943450",
      },
      {
        id: "cash-advance-ask",
        title:
          "林德福建議依預算法第54條，普發2357億先行動支。莊翠雲要1月5日三讀、1月20日公布；主計總處要整體審議。",
        body: "NOWnews 16日11:54，立法院財政委員會。國民黨立委林德福質詢：116年度總預算卡關影響普發1萬，建議立法院同意「普發現金2,357億元」依預算法第54條先行動支、免予凍結，並稱115年度718億元新興計畫曾先行動支。財政部長莊翠雲：普發已納編116年度總預算，財政部按既定步驟籌備；政院期盼總預算1月5日前三讀、1月20日前由總統公布，讓民眾農曆春節前領到1萬元。主計總處官員：總預算是一個整體，希望一起審議通過比較好。林德福不滿官員未正面回答法規適用。建議不是院會同意。公報仍未見。先行動支不是已發放。",
        sourceLabel: "NOWnews",
        sourceHref: "https://www.nownews.com/news/6901214",
      },
      {
        id: "shopline-indictment",
        title:
          "北檢依兩岸條例起訴商線、先科技、喬富三家公司，以及前總經理葉力維、實際負責人徐向緯。",
        body: "中央社16日11:27。台北地檢署調查開店平台SHOPLINE疑為中資違法在台營運，依台灣地區與大陸地區人民關係條例起訴商線、先科技、喬富三家公司，以及三家公司前總經理葉力維、實際負責人徐向緯。另通緝藏匿境外的劉煦怡、黃浩昌、全球歡聚集團執行長李婷及美國籍Alexander Barrett Hartigan。檢方指李學凌與雷軍出資的廣州華多經可變權益實體層層轉為開曼JOYY、在那斯達克上市；劉、黃將商線股權轉售英屬維京群島紙上公司，營造僑外資外觀，112年完成負責人變更後由歡聚實質控制。李婷112年3月欽點葉力維為總經理，7月調派徐向緯為實際負責人。起訴不是判決。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612160089.aspx",
      },
      {
        id: "ly-election-report",
        title:
          "藍白在程序委員會以人數優勢通過民眾黨團草案，擬於18日、22日院會邀卓榮泰、游盈隆專案報告選務缺失。",
        body: "聯合報15日17:49，中央社台北15日電。立法院程序委員會排定18日、22日院會議程。民眾黨團提案，建請院會決議邀請行政院長卓榮泰、中選會主委游盈隆率相關部會首長列席，針對「115年地方公職人員選舉及全國性公民投票案第22案選務缺失、行政責任檢討及制度改革精進作為」專案報告並備質詢。游盈隆日前說沒有完美的選舉，只有趨近完美。朝野對院會議程無法共識，藍白人數優勢表決通過民眾黨團草案。另提案包括水質環評完成前暫停水庫型光電執照，以及成立曠世智能調查委員會，列入下次討論事項。程序委員會通過議程草案不是院會已聽報告。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/125082/9941842",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "16 Dec 2026",
    lede:
      "Takaichi held a 35-minute bilateral with Trump in Miami; the Nikkei closed 58,033.11, down 165.10; Reuters 15:00 Tokyo had the dollar at 161.97/162.01 yen; the Japan Times said a Friday BOJ rise to 1.5% was almost fully priced; and Kyodo’s Monday wrap still had the food-tax hole unnamed at about ¥10 trillion over two years.",
    stories: [
      {
        id: "takaichi-trump-bilateral",
        title:
          "Takaichi met Trump for about 35 minutes in Miami. She briefed him on the coming National Security Strategy and asked for help on Imai.",
        body: "Kyodo, 16 December, 10:52, datelined Miami. Prime Minister Sanae Takaichi held talks with Donald Trump on Tuesday afternoon on the G20 sidelines, briefing him on Japan’s plans to revise its key national security documents, the Foreign Ministry said. The sitting was about 35 minutes. She also sought Washington’s cooperation in securing the release of Hokkaido Shimbun reporter Yuki Imai, detained in Russia on espionage charges since October; his detention was extended by three months to 13 March just days before it was due to expire last Saturday. Takaichi, before leaving for Japan: “I asked President Trump for his cooperation, and he said he would address the issue firmly, so I believe I received a positive response and that he will genuinely help us.” Trump expressed full support for resolving the abductions of Japanese nationals by North Korea, the ministry said. The two exchanged views on Indo-Pacific affairs and confirmed they would coordinate closely. At the news conference Takaichi said Japan is scheduled to revise the three key national security documents “in the coming days,” and that the ruling bloc is “working out the final details” of how to treat the three nonnuclear principles. Attention is on whether the documents will mention an exception allowing nuclear weapons into Japan in emergencies. A briefing is not a published NSS. Final details are not a text. Jiji’s thinner wrap said the leaders aligned their views on China and that it was their first face-to-face since September.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94659",
      },
      {
        id: "nikkei-wednesday",
        title:
          "Nikkei 225: 58,033.11, down 165.10, or 0.28%. Official range: open 57,486.67, high 58,375.63, low 56,803.63.",
        body: "Reuters via dmenu, 16 December, 16:20. The Nikkei average finished at 58,033.11, down 165.10, or 0.28%. AI and semiconductor names recovered from a soft open after a report that Nvidia had provided Oracle with a $15.7 billion credit line, then faded into the close. Prime-market turnover stayed in the ¥7 trillion range. Nomura’s Sawada: the average PER is in the 14s against 16–18 in recent years. Nikkei Indexes table, updated 16 December: open 57,486.67, high 58,375.63, low 56,803.63, close 58,033.11. Tuesday’s close was 58,198.21. A close is not a BOJ vote.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261216098",
      },
      {
        id: "yen-1500",
        title:
          "Reuters 15:00 Tokyo: dollar–yen 161.97/162.01. It probed the 162s and stalled on intervention caution.",
        body: "Reuters via dmenu, 16 December, 15:23, Noriyuki Hirata. At 3 p.m. the dollar was at 161.97/162.01 yen, firmer than New York’s 5 p.m. 161.80/161.81. The 9 a.m. print was 161.78/161.82. The pair was quiet in the 161s until around noon, then firmed with Asian-hours 10-year yields, WTI and Nasdaq futures; it stretched into the low 162s and then stalled. Resona’s Iguchi: a weekend BOJ decision is already priced and would not be a yen-positive event in itself; with Christmas next week, overseas accounts are reluctant to lean, and even if the yen weakens further it is unlikely to become extreme while intervention timing is unknown. US November retail sales are due this evening Japan time. A 15:00 quote is not a Ministry of Finance notice. A weekend meeting is not a vote.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261216089",
      },
      {
        id: "boj-friday-preview",
        title:
          "Japan Times: the BOJ is set to raise the policy rate to 1.5% on Friday, a 31-year high. Totan ICAP: 98% as of Wednesday morning.",
        body: "The Japan Times, 16 December, Kazuaki Nagata. The public portion is a meeting preview: the Bank of Japan is set to raise the uncollateralized overnight call rate to 1.5% from 1.25% on Friday, which would be a 31-year high. If it happens, it would be the first time since 1989 that the bank has tightened three times in a year. Totan ICAP data: investors priced a 98% chance as of Wednesday morning. The market will watch statements and comments for the 2027 outlook. The rest of the page is paywalled. A priced hike is not a Policy Board vote. This briefing does not treat Friday as landed.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/16/economy/boj-dec-meeting-preview/",
      },
      {
        id: "food-tax-hole",
        title:
          "Kyodo: the two-year food-tax cut is still expected to cost about ¥10 trillion. Takaichi has not named the offset.",
        body: "Kyodo, 14 December, 23:30, Hiroki Noda. Legislation to cut the consumption tax on food for two years from next April is the first such reduction since the levy was introduced in 1989. The cut is expected to cost about ¥10 trillion over two years; fiscal 2025 tax revenue was about ¥84 trillion. Takaichi has yet to lay out funding sources and has pledged to restore 8% in April 2029. Katayama, after Monday’s passage: the government would seek to “steadily reduce the ratio of outstanding government debt to GDP”; annual bond issuance “could be kept at a level acceptable to financial markets.” Nomura’s Kiuchi: using surplus funds from the foreign-exchange special account, as Takaichi has suggested, would offer “only temporary relief.” NHK World’s 15 December implementation file still had register help, restaurant coupons up to ¥315,000 and 5.4% farm payments; the offset was unnamed there too. About ¥10 trillion over two years is Kyodo’s figure; earlier Jiji and NHK files have used about ¥5 trillion a year. This briefing prints Kyodo’s number and does not treat an offset as named.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94504",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "16 Dec 2026",
    lede:
      "Lee will meet Trump at Mar-a-Lago on Friday; he missed a G20 energy-and-tech speaking slot after Trump closed the session early; he held a bilateral with Xi on Tuesday; the Constitutional Court will hold its first full-bench deliberation on Jo’s impeachment on Thursday; and the KOSPI closed 5,039.69, up 0.59%.",
    stories: [
      {
        id: "lee-trump-friday",
        title:
          "Yonhap: Lee will meet Trump on Friday afternoon at Mar-a-Lago. Wi: subs, enrichment, reprocessing and OPCON are expected to lead.",
        body: "Yonhap, fourth lead, 16 December, 12:41, datelined Miami 15 December. Cheong Wa Dae said Tuesday that President Lee Jae Myung will hold a summit with Donald Trump on Friday afternoon US time at Mar-a-Lago Club, at Trump’s invitation. National Security Adviser Wi Sung-lac: a “meaningful opportunity to demonstrate deep trust” and to deliver more tangible results in the economy, security and other areas. Lee had been due to fly home after a two-day Peru visit starting Wednesday; he will return to Miami after Lima. Pending security issues are expected to include Seoul’s push for nuclear-powered submarines, greater rights to enrich uranium and reprocess spent fuel, and wartime operational control. Under the 123 Agreement, enrichment is only below 20% with written US consent; reprocessing also needs US approval. Working-level talks have made little progress since June. A presidential official: the summit may add momentum, with dialogue expected to resume early next year; tariff talks are “under way within the 15 percent range”; shipbuilding will be discussed; no golf preparations were under way. A briefing is not a communiqué. This briefing does not treat Friday as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216002355315",
      },
      {
        id: "lee-g20-missed-speech",
        title:
          "Lee attended Tuesday’s G20 energy-and-tech session but did not speak. Trump closed it before every leader had the floor.",
        body: "Yonhap, lead, 16 December, 08:02, datelined Miami 15 December. Lee attended the second-day G20 session. Trump, chairing energy and technology, proposed doing “something a little unusual” and invited leaders who wanted to make statements to speak, instead of giving each leader a turn as planned. He later closed the session before all leaders had been given an opportunity. Lee had been scheduled to deliver a statement and was unable to take the floor. On Monday he had told the first session that the global economy faces “a crisis of structural low growth.” A closing ceremony was still later that day. Peru from Wednesday, and a first summit with Keiko Fujimori, remained on the itinerary in this file. Missing a speaking slot is not a walkout. This briefing does not treat a Lima summit as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261215011252315",
      },
      {
        id: "lee-xi-bilateral",
        title:
          "Lee met Xi on Tuesday in Miami. Seong: Lee asked for a “constructive” Chinese role; Xi pledged “goodwill” efforts for regional peace.",
        body: "Yonhap, second lead, 16 December, 06:49, datelined Miami 15 December. Lee and Xi Jinping held bilateral talks on the G20 sidelines. Chief press secretary Seong Ghi-hong: Lee stressed peace and stability on the peninsula and in North East Asia as a condition for stable Seoul–Beijing relations, and called on China to continue making constructive efforts for peace on the peninsula. Xi pledged to make “goodwill” efforts to promote regional peace and stability despite growing global security uncertainties, and expressed hope the leaders would cooperate closely. The sitting came about two weeks after Xi’s summit with Kim Jong-un in Beijing. Lee noted “positive” developments since their Shenzhen meeting last month and pointed to next year’s 35th anniversary of diplomatic relations. Xi noted “progress” and said he is ready to elevate relations to a higher level. A handshake on Monday was not this sitting. A press-secretary readout is not a joint statement.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216000952315",
      },
      {
        id: "cc-thursday-deliberation",
        title:
          "Justice Kim Hyung-du: the Constitutional Court’s nine-member full bench will hold its first deliberation on Jo’s impeachment on Thursday.",
        body: "Yonhap, second lead, 16 December, 11:26. Kim Hyung-du told reporters the full bench will sit Thursday, the first such session since the impeachment trial process began last Thursday. “As the full bench will hold deliberations throughout the day tomorrow, we may discuss the progress in the (impeachment trial) proceedings.” The session is closed-door. Two justices, Chung Kye-sun and Cheong Hyung-sik, oversee preliminary proceedings and are gathering applications for evidence and witnesses. The court has 180 days, or until 8 June next year, three days after Jo’s scheduled retirement; the rule is not legally binding. Jo’s lawyers: they will examine whether the legislature abused its impeachment power. Yoon Sang-do, head of the Seoul Northern District Court, expressed an intention to resign on Monday, legal sources said. The first preparatory hearing remains 29 December. A full-bench discussion of progress is not a merits ruling. This briefing does not treat Thursday as landed.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216003852315",
      },
      {
        id: "kospi-wednesday",
        title:
          "KOSPI 5,039.69, up 0.59%. It had fallen as low as 4,862.12. Yonhap tied the rebound to a Xinhua semiconductor line from the Trump–Xi sitting.",
        body: "Yonhap, 16 December, 15:32. The benchmark rose 29.65 points, or 0.59%, to 5,039.69, after dropping as low as 4,862.12. The won was trading lower against the dollar. Investor sentiment was boosted, Yonhap said, after Xinhua reported that Trump and Xi “agreed to cooperate” in semiconductors for “mutual benefit and win-win outcomes” on the G20 sidelines. Tuesday’s close was 5,010.04, down 2.36%. The English page does not print Samsung, SK hynix or a won fix in the fetched text. A close is not a semiconductor deal. Xinhua’s line is not a White House fact sheet.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261216007300320",
      },
    ],
  },
];
