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
    updatedAt: "5 Dec 2026",
    lede:
      "Nvidia told the SEC it will miss its 10-Q, and that tone-at-the-top controls can no longer be relied on; the Journal’s $50bn OpenAI print, still unnamed, sold chips and the Kospi; Kaplan answered Pachocki with a loss curve that does not count RL; California got ChatGPT Enterprise with no seat fee; and Daiichi Life was told it may point Mythos at 36.5 million policies from February.",
    stories: [
      {
        id: "nvidia-nt10q",
        title: "Nvidia missed the 10-Q; the board’s Huang probe is now in the filing",
        body: "Colette Kress signed a Form 12b-25 on Friday for the quarter ended 25 October. It is the first late quarterly report since September 2006, CNBC notes; the company intends to file within the five-day extension, which runs to Wednesday. The independent directors began an investigation on 8 November, after media reports, into Jensen Huang’s relationship with a former executive of Megaspeed International and whether it broke US law or Nvidia’s code; the same probe covers relationships with Nvidia employees, Ajay Puri’s relationship with a former Super Micro sales leader, and export-control rules. Management, the notice says, “failed to set an appropriate tone at the top” and did not self-report conflicts. Those material weaknesses did not misstate published accounts, but the January 25 ICFR conclusion, PwC’s opinion on it, and later disclosure-control conclusions “should no longer be relied upon.” Nvidia is also re-evaluating controlled shipments in Taiwan and its testimony this week. Shares tumbled almost 8% on Friday and slipped about 1% after hours. On Tuesday Kress had told UBS the 10-Q was “pretty much almost completed.” The extension is five days. The probe is not.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/04/nvidia-says-quarterly-earnings-filing-will-be-delayed.html",
      },
      {
        id: "openai-q4",
        title: "OpenAI’s $50bn run-rate is the same as September — and almost 20% light",
        body: "The Wall Street Journal, citing people familiar, said the company ended November at about $50bn of annualised revenue, roughly unchanged from the end of the third quarter and nearly 20% below its internal fourth-quarter target. Reuters could not verify the figures; OpenAI did not answer Reuters after hours. CNBC, updating Friday, printed a spokesperson: 1.2 billion people use ChatGPT every week, enterprise run-rate “doubled in Q3,” and advertising is “scaling rapidly.” A separate person told CNBC the broader trend lines remain strong and that internal targets can move. The Journal blamed a lacklustre GPT-6.2 debut. Ads launched in February hit a $1bn annualised run-rate in 200 days and recently $3bn, CNBC says. The Nasdaq fell 2.37%; CoreWeave −12.23%, AMD −8.01%, Nvidia −7.81%. Anthropic, listed last month, gained 4.1%. The print is still unnamed. The tape treated it as a number.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html",
      },
      {
        id: "kaplan-pacing",
        title: "Kaplan published a loss curve — and said loss is the wrong speed limit",
        body: "Anthropic’s chief scientist answered Jakub Pachocki’s November post in kind on Friday. The two labs’ pretraining-loss charts cannot be compared in height, only in shape; their best released models have stayed within about ten AECI points of each other. Claude 3.5, 3.6 and 3.7 Sonnet have near-identical losses and AECI scores of 130, 133 and 140. Loss, Kaplan writes, ignores reinforcement learning, is easy to game, and a loss cap would push labs into more RL, “a more dangerous path.” Most Claude models released this year, including frontier ones, were trained with less than 1e26 FLOPs. He wants shared measures so labs do not cross a limit until they can monitor the model, and says recursive self-improvement without human oversight must be avoided. Loss is still better than raw compute. It is not, on this page, a bargain they have signed.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier",
      },
      {
        id: "openai-california",
        title: "California’s public servants get ChatGPT Enterprise with no seat fee",
        body: "OpenAI for Government posted the statewide agreement on Friday. Eligible California state and local agencies can use ChatGPT Enterprise with no monthly platform fee per user and a 50% discount on usage, with no minimum seat count or spend. The copy is OneGov 2.0 language: faster applications, fewer administrative hours, Minnesota translators and a North Carolina treasurer search as examples. Felipe Millon, who runs federal civilian and state-and-local, said the point is to “make taxpayer dollars go further.” Agencies request a quote, file Form 20A, and may join a 10 December webinar. The fee is off. The prompt is not a mandate. A county can start with one job and stop.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/expanding-ai-access-california-government/",
      },
      {
        id: "daiichi-mythos",
        title: "Daiichi Life may point Mythos at 36.5 million policies from February",
        body: "Nikkei, via Reuters and CNA, said Daiichi Life Group will start using Anthropic’s Claude Mythos as early as February 2027 on systems that hold addresses, emails and medical records for about 36.5 million domestic customers, to find weaknesses before a breach. It would be the first Japanese insurer publicly known to have approval for the cybersecurity model. Trend Micro, in the same file, put Japan’s reported cyber incidents at a monthly record of 233 in October, more than double the September 2024 peak; an Aflac Japan attack this year exposed names and addresses of about 4.4 million people. Neither Daiichi Life nor Anthropic is quoted. The model is a permission. The policies are still on the insurer’s disks.",
        sourceLabel: "CNA / Reuters",
        sourceHref:
          "https://www.channelnewsasia.com/business/japans-daiichi-life-deploy-anthropics-mythos-cyber-defence-nikkei-reports-6605761",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月5日",
    lede:
      "卓榮泰不副署普發2萬，中央社今天更新稿寫成第11度；國防部06:00公報是23架次、18架越中線、9艘共艦、1艘公務船；花蓮首日驗完52票匭，法院還沒公布票數；雲林2本名冊找到，還缺1袋用餘票，7日才開驗；國庫署說1萬元還沒開始發，官網也還沒有。",
    stories: [
      {
        id: "cash-no-sign",
        title: "卓榮泰不副署普發2萬：第11度，歲計賸餘857億對上4700億",
        body: "中央社4日稿、5日10:07更新。立法院三讀「全民共享經濟成果及穩定民生特別條例」欲普發2萬元；行政院發言人李慧芝說，案有侵害預算編製權、舉債違反代際正義、立法程序倉促三個問題，卓榮泰依憲法第37條決定不予副署。所需經費超過4700億，可運用歲計賸餘僅857億，勢必舉債；未經委員會審查，兩次朝野協商無共識，未逐條討論即三讀。自去年底財劃法起算，這是政院第11度不副署。政院仍把「AI紅利普發1萬」放在116年度總預算，盼立法院明年1月5日前審完、總統1月20日公布，農曆年前領到不用舉債的1萬。2萬的咨文還在院長這一筆；1萬還在委員會。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612040101.aspx",
      },
      {
        id: "pla-bulletin",
        title: "共機23架次、18架越中線；9艘共艦、1艘公務船",
        body: "國防部英文公報：12月4日（五）上午6時至5日（六）上午6時，偵獲共機23架次、共艦9艘、公務船1艘；23架次中有18架次逾越中線，進入北部、中部、西南及東部空域。國軍以任務機、艦及岸置飛彈系統監控應處。4日傍晚另有一則「聯合戰備警巡」稿：自14:17起19架次出海、15架次越中線。昨日06:00是11架次、10架越中線、7艘共艦、1艘公務船。空域從11加到23；海面多了兩艘艦。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/EN/Publication/88399",
      },
      {
        id: "hualien-recount",
        title: "花蓮首日驗完52票匭：兩處投票比領票多1張，法院未公布",
        body: "聯合報4日20:32。無黨籍張峻以357票之差敗給國民黨游淑貞，聲請重新計票。花蓮地院會同雙方律師、選務人員在縣選委會封存處開驗，首日驗完52箱，含新城、秀林及部分鳳林。張峻律師魏辰州說，至少2個投開票所投票數比名冊已領票數多1張，原因還不清楚。中午兩陣營曾說張峻多6票、游淑貞多2票，其後決定暫不公布，以免干擾法院；張峻競總仍稱差距有拉近。周六、日不驗，下周才進花蓮市、吉安。344個票匭、近17萬張、2642張無效票，依法20天。增減以法院公告為準；法院下午說還在討論要不要發稿。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/125082/9921027",
      },
      {
        id: "yunlin-rolls",
        title: "雲林2本名冊在通知書袋裡；還缺1袋用餘票，7日開驗",
        body: "公視4日14:07。張嘉郡以173票之差敗給劉建國，雲林地院訂12月7日重新計票。3日在縣選委會啟封5個投開票所，找回2袋縣長用餘票，名冊仍缺。4日上午雙方律師再到斗六市公所，庭長王子榮說，在選舉人通知書袋裡找到2本名冊，紙色相近，研判選務人員包在一起；剩下1袋用餘票仍未尋獲。縣長、議員與公投票封在縣選委會，市長以下封在市公所。電腦、影印機與人力已排。7日要對的是名冊；缺的那一袋還在別的袋子裡——或者不在。",
        sourceLabel: "公視",
        sourceHref: "https://news.pts.org.tw/article/838573",
      },
      {
        id: "cash-scam",
        title: "國庫署：普發1萬尚未開始發放，官網也還沒公布",
        body: "中央社4日，經濟日報轉載。財政部國庫署說，普發現金「尚未開始發放」，時程須等116年度總預算完成法定程序，由行政院指定發放日。資格與方式原則比照112、114年：戶籍國民、無戶籍而有居留許可、永久居留外國人、陸港澳及外籍配偶、因公派駐人員及具我國籍眷屬；領取規劃登記入帳、ATM、郵局、直接入帳、造冊五種。署裡提醒，正式啟動後只有一個官方網站，目前尚未公布。已有人用普發名義詐騙。未公布前勿點不明連結；可疑請打165。2萬還在不副署；1萬連網址都沒有。",
        sourceLabel: "中央社 / 經濟日報",
        sourceHref: "https://money.udn.com/money/story/5612/9919836",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "5 Dec 2026",
    lede:
      "Takaichi is to take a ¥100,000 income-linked successor to the Upper House on Monday; the two-year food-tax cut is still a ¥4.3tn annual hole with no named offset; Bessent and Katayama left the yen at ¥161.17; the Nikkei gave back 2.70% to 59,944.73; and the 2027–28 bridge payments are a 1% remainder, not a tax.",
    stories: [
      {
        id: "household-support",
        title: "After the food-tax cut: up to ¥100,000 a worker, from fiscal 2029",
        body: "Jiji, in the Japan Times on Saturday, said sources on Friday described an income-linked benefit to be fully introduced in fiscal 2029, after the two-year food-tax cut ends. The cap is about ¥100,000 per worker plus about ¥40,000 per child; a two-earner household with two children could take about ¥280,000. The upper income line is around ¥4.8 million, raised from a first sketch of ¥1–3.5 million / 20 million workers, then about ¥4.5 million / 30 million, after opposition demands to cover more than half of workers. The floor is about ¥560,000. More than 30 million people would qualify; the bill is likely to exceed ¥2.5 trillion. For fiscal 2027 and 2028, while food is at 1%, the government would pay about ¥600 billion a year — the remaining 1% of the food rate — capped at about ¥25,000 a person and ¥5,000 a child. Takaichi is expected to explain the design on Monday at the Upper House special committee that has the tax-cut bill. The programme is a successor. It is not yet a cabinet number.",
        sourceLabel: "The Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/05/japan/japan-100000-yen-annually-tax-cut/",
      },
      {
        id: "food-tax-hole",
        title: "The cut itself is still ¥4.3tn a year, and the offset is still blank",
        body: "Reuters, writing from Tokyo on Saturday of a Nikkei report, put the two-year food-tax cut — 8% to 1% from April 2027 — at about ¥4.3 trillion of revenue forgone each year. The 2029 successor would cost ¥2.5tn to nearly ¥3tn ($15.7bn–$18.8bn), cover about 34 million workers, or 60% of the workforce, and start at around ¥560,000 of income, tapering to about ¥4.8 million. Advance payments in fiscal 2027–28 would be up to ¥25,000 a worker and ¥5,000 a child, financed, Reuters said, by roughly ¥60 billion linked to the remaining 1 percentage point. The Prime Minister’s Office could not be reached. The cut is still the bill in the Upper House. The named tax or spending offset that would fill ¥4.3tn has not appeared in this file. Earlier cabinet talk of about ¥10 trillion over two years is not in today’s Reuters copy.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/economy-news/japan-eyes-household-support-programme-of-up-to-188-billion-a-year-nikkei-says-5068524",
      },
      {
        id: "yen-bessent",
        title: "After Bessent–Katayama, the yen printed ¥161.17",
        body: "Bloomberg, in the Japan Times on Saturday, said the yen fell as much as 0.2% to ¥161.17 per dollar on Friday after the Treasury secretary and the finance minister spoke. They agreed to keep a high sense of urgency and to coordinate on markets, including foreign exchange, and did not signal a concrete step. Rinto Maruyama at SMBC Nikko called the talks “somewhat underwhelming”: the statements “essentially just reiterated that both governments remain highly vigilant.” The yen had already gone through ¥160 this week on US data and bets on further Fed tightening; the Bank of Japan is preparing to consider a hike this month. Thursday’s 25-minute call is now a Friday print. The urgency is in the communiqué. The yen is not.",
        sourceLabel: "The Japan Times / Bloomberg",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/05/markets/yen-risks-us-japan-talks/",
      },
      {
        id: "nikkei-close",
        title: "The Nikkei gave back 2.70% to 59,944.73, first close under 60,000 this week",
        body: "Jiji: the Nikkei 225 ended Friday at 59,944.73, down 1,665.17 points, or 2.70%, the first close below 60,000 since 27 November. It had been through 62,000 in the morning on AI-related buying after Thursday’s Wall Street rise, then sold off after reports that OpenAI was short of its revenue targets; the average briefly lost more than 1,800 points. TOPIX closed at 3,916.37, down 69.08, or 1.73%. Some domestic-demand names caught a rotation out of AI. The official table matches: open 61,662.66, high 62,157.84, low 59,748.54. Six up-days had added a bit more than ¥4,500. Friday gave 1,665 of it back. Tokyo is shut until Monday. The OpenAI print is still a Journal exclusive.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/business/markets/2026120404215/",
      },
      {
        id: "upper-house-monday",
        title: "Monday’s Upper House committee is where Takaichi has to show the successor",
        body: "The same Jiji file in the Japan Times dates the explanation to Monday, at the Senate special committee that already has the food-tax bill. The Lower House has passed the two-year cut; the upper chamber is the remaining clock in a session that runs to 12 December. The 2029 benefit is still “sources said Friday,” with the Prime Minister’s Office silent in the Reuters copy. The committee can ask where ¥4.3tn comes from, whether restaurants stay at 10%, and whether ¥100,000 in 2029 is a substitute for 1% food or an extra bill. She has a design. She does not yet have a vote.",
        sourceLabel: "The Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/05/japan/japan-100000-yen-annually-tax-cut/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "5 Dec 2026",
    lede:
      "Trump said he would meet Kim “pretty soon,” without a date; the Seoul High Court cut Yoon’s drone term from 30 years to 23; the Kospi dropped 5.01% to 5,241.55 on the OpenAI print; KCNA had Kim home on a private train at dawn Friday; and Lee, in a written message, said even a needle-eye of North–South space should be widened.",
    stories: [
      {
        id: "trump-kim",
        title: "Trump: a Kim meeting “pretty soon” — still not a date",
        body: "Yonhap’s Saturday lead, from Washington and Seoul, has Donald Trump answering a White House question on Friday that mentioned the Kim–Xi summit. “We’ll be meeting. Yeah.” He did not name the other party. In a Fox News interview the same day he did: “I have a great relationship, as you know, with Kim Jong-un. I met with him twice. We’ll be meeting pretty soon, you know, at some point.” He said he speaks to Xi about it, that “they don’t want him to have nuclear weapons,” and that “they’re a lot closer than we are.” Last month he told NBC a meeting would come “at some point.” Marco Rubio said Wednesday the president is “not desperate” but willing. They met three times in the first term — Singapore, Hanoi, the DMZ — and left the weapons in place. “Pretty soon” is still a tense, not a city.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261205000251315",
      },
      {
        id: "yoon-drones",
        title: "Yoon’s drone sentence is 23 years, not 30; the insurrection case is separate",
        body: "The Seoul High Court on Friday cut the 30-year terms for Yoon Suk Yeol and former defence minister Kim Yong-hyun to 23 years, Yonhap’s second lead says, on charges of ordering drone flights into the North to provoke a pretext for the December 2024 martial-law declaration. Yeo In-hyung, the former Defence Counterintelligence Command chief, went from 15 years to 10; Kim Yong-dae, who ran the drone command, from three years suspended for five to two and a half months suspended for four. The bench kept the benefiting-the-enemy conviction but narrowed it: military interests must actually be undermined, not merely put at risk. It said Yoon approved the operation “for political gains” and that the point was to use inter-Korean tension. A Seoul district court has already given him life for insurrection; that case is on another docket. Lee visited the joint SCIA–police team the same day and told them to finish the facts “so that no one ever dares to contemplate an insurrection.” Counsel said they would appeal. The 23 years is not the last word.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261204006952315",
      },
      {
        id: "kospi-openai",
        title: "The Kospi dropped 5.01% to 5,241.55, and the sidecar fired at 14:43",
        body: "Yonhap: the index fell 276.72 points, or 5.01%, ending a six-session run from 26 November. It opened 1.83% higher, touched 5,682.55, turned down around 11:43 a.m. after the Journal’s OpenAI-revenue story, and kept falling. The bourse hung a sell-side sidecar at 2:43 p.m., pausing program trades in Kospi names for five minutes. Foreigners sold a net ₩957.9bn, individuals ₩443.4bn; institutions bought ₩463.1bn. Samsung Electronics −6.07% to ₩188,800; SK hynix −6.28% to ₩1.25m; Doosan Enerbility −9.51%. The won was ₩1,322.7 at 3:30 p.m., down ₩1.4. Three-year Treasurys yielded 3.741%, down 2.5bp. Seo Sang-young at Mirae Asset said the worry was data-centre returns; profit-taking after the rally did the rest. Monday is the next print. Friday’s close is the one that broke the streak.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261204005352320",
      },
      {
        id: "kim-home",
        title: "KCNA: Kim came home at dawn Friday on the private train",
        body: "Yonhap’s Friday lead, from KCNA: Kim Jong-un arrived in the North early Friday after leaving Tianjin on Thursday, the seventh trip to China since he took office and the first state visit by a North Korean leader in 44 years, since Kim Il-sung in 1982. Wang Huning saw him off at the Tianjin station. Kim thanked Xi for “special care and sincere hospitality,” toured a smart dairy plant and Tianjin Port, and had met Xi in Beijing on Tuesday with a 21-gun salute. KCNA called the visit a “historic event” that put “DPRK–China relations with socialism as the core onto a new higher stage.” Public accounts of the Beijing talks still omit denuclearisation. The train is back. The nuclear line is not in the communiqué.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261204000453315",
      },
      {
        id: "lee-peace",
        title: "Lee: keep even a small spark, including a US–North Korea talk",
        body: "The president’s written message to the Korean Council for Reconciliation and Cooperation’s 28th-anniversary event, read by Vice Unification Minister Kim Nam-jung on Friday, said inter-Korean relations are not easy, but Seoul will “do its best to keep even small sparks of peace alive, including the possibility of North Korea–US dialogue.” North and South “must never remain in hostility and confrontation.” The government would “not miss even the narrowest gap — like the eye of a needle — between the South and the North” and would widen it “to pave a broad road.” He restated a three-part blueprint: inclusive, stable, responsible coexistence. Trump’s “pretty soon” landed the next morning in Washington. Lee’s sentence is still a written toast, not a channel that has reopened.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261204116600001",
      },
    ],
  },
];
