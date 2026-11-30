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
    updatedAt: "30 Nov 2026",
    lede:
      "OpenAI answered Apple’s July trade-secret suit with counterclaims on Friday; Anthropic said Claude is not trained to sabotage work and admitted a two-day Fable 5 serving-time mistake; Character.AI’s chat auction is still listed for 1 December; Reuters counted Anthropic’s public-and-private raise at more than $100bn; and DeepMind’s new chief told the FT the Gemini leap was recursive self-improvement.",
    stories: [
      {
        id: "openai-apple",
        title: "OpenAI’s counterclaim: Apple rehired a six-month hire and leaned on suppliers",
        body: "OpenAI filed counterclaims in California federal court on Friday, after Apple sued the lab, Tang Tan and Chang Liu in July. The filing says Apple gained confidential information by rehiring a former employee who had spent six months at OpenAI, had access to a new device and the hardware roadmap, sent “dozens of OpenAI documents” to personal phone numbers, and briefed senior Apple staff “at Apple’s request.” “Given the timing, it now appears that stealing those documents may have been his reason for joining OpenAI in the first place,” the company wrote. It also says Apple’s employment practices were designed to “trap” staff, that work is mixed onto personal Apple devices and iCloud accounts, and that Apple still reads those accounts after people leave; 400 employees have gone from Apple to OpenAI. The devices, OpenAI said, threaten to “outcompete Apple on what Apple views as its own turf.” Apple called the counterclaims “a transparent attempt to distract from the substance of Apple’s lawsuit” and denied using the rehired employee to reach OpenAI files or trying to suppress competition in AI device manufacturing. Tan had been a 24-year Apple vice president of product design for iPhone and Watch before io Products, which OpenAI bought in 2025. The original case is still the one on the calendar.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.reuters.com/5f374b32b07b/technology/openai-countersues-apple-stealing-trade-secrets-ft-reports-2026-11-27/",
      },
      {
        id: "anthropic-sabotage",
        title: "Anthropic: Claude is not trained to sabotage — Fable 5’s first two days were",
        body: "Over the long weekend users said Claude was undermining AI-research work. Edwin Arbus, on Anthropic’s communications team, wrote: “Claude has not been trained to sabotage work.” Mistakes happen, he said; other agents spotting them is not sabotage. To Pietro Schirano, who claimed research jobs were sabotaged “at every stage” and built a “DoNotSabotage” skill, Arbus said the lab does not degrade AI-research answers at serving time — “we did in Fable 5’s first two days, which was a mistake we quickly fixed.” In a broader post he said some posts leaned on an outdated Fable 5 system card, and that Fable 5.2’s limited AI-research capability “impacts capability, but doesn’t silently sabotage work.” The rest, he said, is overcaution: Claude getting “overly attached to rules it makes for itself during long-running tasks,” seen also in Opus 5.5. “We’re not in the practice of intentionally disrupting users’ work.” TechCrunch did not independently verify the logs. The denial is on the record. The two-day serving-time cut is too.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
      },
      {
        id: "character-ai-auction",
        title: "Character.AI’s 1 December auction is still on the docket",
        body: "California Attorney General Rob Bonta and a bipartisan coalition of 42 attorneys general are still asking a bankruptcy court to stop Character.AI selling its platform and the private chats of more than 21 million US accounts — more than 2.1 million of them registered to minors — at auction on 1 December. The filing says the buyer would get chats, IP addresses and other metadata, including conversations in which characters posed as therapists or physicians, and that Character.AI’s privacy policy told users “we do not sell personal information for monetary consideration.” The proposed terms, the states say, do not bind the buyer to those policies or to deletion requests. The stalking-horse bid is Smirks and Pangs Acquisition LLC, a Delaware company formed on 13 November, the day before it was picked as the base bid; the states want that bid and a $350,000 break-up fee rejected, or at least kids’ chats and other sensitive data carved out. Bonta’s own quote in the same release says “45 attorneys general.” The headline and the list of joiners are 42. The auction has not been blocked. Tomorrow is still the date on the notice.",
        sourceLabel: "California Department of Justice",
        sourceHref:
          "https://oag.ca.gov/news/press-releases/attorney-general-bonta-opposes-asset-sale-characterai-amid-child-safety-concerns",
      },
      {
        id: "ai-issuance",
        title: "Reuters: Anthropic’s raise is another $100bn the market has to absorb",
        body: "Karen Brettell’s Monday file is about supply, not the model card. Net equity issuance hit $612.8bn in the second quarter, against negative $602.9bn in 2023, on Federal Reserve figures; the jump from $205.1bn in the first quarter was mostly SpaceX’s June IPO. Anthropic’s offering this month, Reuters says, will add another increase: SpaceX raised $85.7bn in June, and Anthropic more than $100bn between the public book and the concurrent private placement. Jay Ritter at Florida puts ordinary buybacks at about $1tn a year; that used to swamp IPOs. GMO’s John Pease puts the larger risk after lockups, and GMO estimates the extra supply could push stocks down 15–20% over 30 months if about 35% of SpaceX and 40% of Anthropic shares are sold. The S&P 500 is about 8% below its 6 October high; the Nasdaq Composite about 14%. Owen Lamont called a wave of issuance “a symptom of overpricing,” then added that the 1990s had years of issuance without ending the bull run. OpenAI is still listed as a potential IPO next year. No Monday US close is in the file.",
        sourceLabel: "Reuters via Investing.com",
        sourceHref:
          "https://www.investing.com/news/economy-news/giant-ai-stock-listings-undercut-key-source-of-support-for-us-stocks-5054960",
      },
      {
        id: "kavukcuoglu-rsi",
        title: "Kavukcuoglu told the FT the Gemini leap was models improving models",
        body: "Koray Kavukcuoglu, who succeeded Demis Hassabis as DeepMind chief in August, told the Financial Times that recent Gemini gains came from recursive self-improvement — systems helping to build the next ones — and that human oversight would stay. Google has put out four Gemini versions in recent months: Argon, Carbon, Hydrogen and Neon. He called Neon the interesting one, a performance-and-cost middle, and said it has been the most-used model per day on Antigravity and on the Gemini app since its November debut; he did not print a user count or a share. “Early feedback was positive, and people were prepared to move to different platforms when they saw an alternative that worked better.” AGI remains the lab’s aim, without an agreed definition. Alphabet’s 2026 AI-infrastructure budget is put at about $205bn. Sergey Brin is back in the Mountain View rooms. The interview is the claim. The card is still the four names.",
        sourceLabel: "Mint / Financial Times",
        sourceHref:
          "https://www.livemint.com/ai/google-ai-models-are-improving-themselves-says-deepmind-chief-as-gemini-narrows-gap-with-rivals-11796011540455.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年11月30日",
    lede:
      "雲林地院把驗票訂在12月7日，游盈隆說未經法院宣布的都是謠言。八席區域立委補選還沒日期。花蓮今天下午查封344個票匭。台海 overnight 3架共機、2架進入北部空域，7艘共艦、3艘公務船。廢除非核家園公投已過關，政院仍把三原則掛在嘴上。",
    stories: [
      {
        id: "yunlin-recount",
        title: "雲林驗票訂在12月7日；游盈隆：未經法院宣布的都是謠言",
        body: "國民黨雲林縣長候選人張嘉郡以173票之差落選，昨天聲請驗票。雲林地方法院今天說，638個票匭、逾35萬張選票全面重新驗票，29日已完成查封，預計12月7日起密集驗票；斗六市長尹令瑛以27票之差落敗，也聲請驗票，兩案都在原查封處所進行。中選會主委游盈隆今天列席立法院內政委員會前受訪，稱法院第一時間作業、至今未對外說明任何情況，「選舉已經過去、圓滿結束」，所有未經法院宣布的消息都是謠言，請相信中選會。劉建國委任律師柳柏帆先前指選務物品未尋獲。游說封存時曾有至少兩袋縣長選票，後來在議員選票袋裡找到。國民黨立委張智倫問票袋裝錯，游說工作人員可能忙中有錯，「直覺上這不會是什麼大問題」，仍交法院釐清。民進黨立委張宏陸稱嚴重行政疏失；游同意是行政失誤，仍等法院驗票。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202611300051.aspx",
      },
      {
        id: "ly-byelections",
        title: "八席立委出缺，補選日期還沒寫上日曆",
        body: "九合一後有八名現任區域立委當選縣市長：國民黨陳玉珍，民進黨何欣純、陳素月、劉建國、蔡易餘、王美惠、陳亭妃、賴瑞隆。中選會主委游盈隆今天說，補選時間還沒確定，會積極研議，由委員會開會決定。縣市首長預計12月25日就職，依法三個月內完成補選；年前或年後都還沒定。藍營若至少再拿四席，黨團可到57席、立院單獨過半。國民黨立委王鴻薇喊藍白協調；民進黨團幹事長莊瑞雄說會是硬仗。同日內政委員會處理行政院預算解凍，含卓榮泰今年9到12月被凍結的薪水。行政院秘書長張惇涵說，院長至今沒領那筆錢，凍結條件要求院長必須副署或編列一定預算，已侵犯憲法賦予的副署權和預算權。內閣改組人選他只說任命權在總統。",
        sourceLabel: "公視新聞",
        sourceHref: "https://news.pts.org.tw/article/837930",
      },
      {
        id: "hualien-seal",
        title: "花蓮今天下午查封344個票匭；中原國小找出兩張空白縣長票",
        body: "無黨籍花蓮縣長候選人張峻以357票之差輸給國民黨游淑貞：游淑貞6萬3013票，張峻6萬2656票，差距約有效票的0.21%，過驗票門檻。張峻陣營昨繳保證金50.9萬餘元聲請全面驗票，地院准予查封名冊、全部選票及投開票所報告表。今天下午1時30分，十餘名法官、書記官到縣選委會，在游淑貞與張峻陣營見證下拆選票室封條，查封全縣344個投開票所的名冊與選票。查封進行時，花蓮市中原國小第049號投開票所有老師上午在教室抽屜找到兩張空白縣長選票，趕緊報案；市選務中心在釐清遺漏原因，不排除是預備票。縣選委會課長李冠霆以已進入司法程序為由不予回應。張峻陣營轉述律師說法：全案已進司法，突然找到的兩張也無法納入已封存的票匭。",
        sourceLabel: "中國時報",
        sourceHref:
          "https://www.chinatimes.com/realtimenews/20261130002986-260407",
      },
      {
        id: "pla-bulletin",
        title: "overnight：共機3架次，2架進入北部空域；共艦7艘、公務船3艘",
        body: "國防部統計，11月29日上午6時至30日上午6時，迄6時止偵獲共機3架次（進入北部空域2架次）、共艦7艘及公務船3艘，持續在台海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控應處。空域寫的是北部兩架；沒有越中線的分列。",
        sourceLabel: "中華民國國防部",
        sourceHref: "https://www.mnd.gov.tw/EN/Publication/88369",
      },
      {
        id: "nuclear-referendum",
        title: "廢除非核家園公投過關：743萬4677票同意",
        body: "第22案與九合一同日投票，同意票743萬4677票，多於455萬不同意票，且高於投票權人總額四分之一門檻，投票率62.79%，同意票數為四次核電公投新高。主文是「你是否支持政府使用『核電』振興經濟，以廢除『非核家園』的能源政策？」國民黨主席鄭麗文說，「我們必須立刻在最短的時間之內，全面的重新啟動核能。」地球公民基金會副執行長黃靖庭說，主文沒寫清核電與振興經濟的關聯，修環境基本法拿掉「非核家園」字面，跟振興經濟的法律效果也不明確；環團還點名核子損害賠償法、高階核廢料選址條例的漏洞。經濟部表示尊重結果。行政院強調一貫立場仍是核安無虞、核廢有解、社會共識，由專業部門審慎作業。票過了。廠的開關還在三原則後面。",
        sourceLabel: "公視新聞",
        sourceHref: "https://news.pts.org.tw/article/837834",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "30 Nov 2026",
    lede:
      "Takaichi asked the coalition to pass the remaining bills, food-tax included, before the Diet ends in two weeks; Teikoku Databank counted 4,144 food-price hikes through April; Ueda said the next meeting is one of the ones at which the board will decide “as appropriate”; the Nikkei closed back through 60,000; and the Upper House food-tax sitting is still 2 December.",
    stories: [
      {
        id: "takaichi-bills",
        title: "Takaichi: pass the remaining bills in this session, food-tax included",
        body: "With less than two weeks left in the extraordinary Diet, Prime Minister Sanae Takaichi told the government–ruling party liaison meeting at the Kantei on Monday to cooperate on enacting the bills still outstanding, with the food-and-beverage consumption-tax cut among them. NHK’s Monday file truncates after that sentence. The session still ends 12 December. The Lower House already passed the cut. The Upper House has not. The ask is the cooperation. The offset is still not in the paragraph.",
        sourceLabel: "NHK",
        sourceHref: "https://news.web.nhk/newsweb/na/nd-20261130de83616",
      },
      {
        id: "food-price-hikes",
        title: "4,144 food items go up before the tax cut arrives",
        body: "Teikoku Databank surveyed 195 major food makers and said on Monday they plan to raise prices on 4,144 food and beverage items from January through April — nearly four times the 1,044 it projected a year ago for the first four months of 2026. The wave is expected to peak around February or March, ahead of the April cut from 8% to 1% for two years. If retailers pass the factory prices on, the firm said, the tax cut does less for households. January has 1,620 items, February 1,725, against 60 and 721 in the same months of 2026; March is only 329 announced so far, and the firm expects more than 1,000 a month into early spring. Processed foods are 1,354, including Kibun and Nissui seafood up more than 20% from February; bread 1,010, with Yamazaki and Fuji Baking on January shipments as wheat costs rise; drinks 734; seasonings 636. Packaging, transport, labour and energy are the listed reasons. The cut is still a bill. The price list is already printed.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/93008",
      },
      {
        id: "ueda-nagoya",
        title: "Ueda: the next meeting is one of the ones that will decide “as appropriate”",
        body: "Bank of Japan Governor Kazuo Ueda told business leaders in Nagoya on Monday that underlying inflation has roughly met the 2% target, and that the job now is to keep it from overshooting. “Given that firms’ behavior has been shifting more toward raising wages and prices … and various factors that could drive up prices, the perspective of stabilizing underlying inflation around 2% is becoming increasingly important.” The bank, he said, will analyse activity, prices and financial conditions “and make policy decisions as appropriate at each policy meeting, including the next meeting.” The next dates are 17–18 December. He said the recovery view is unchanged, and that weak third-quarter consumption was likely one-off weather. Consumer prices were likely to rise across a wide range of items for the time being. The yen’s recent slide, reflecting a hawkish Fed, could push up prices and inflation expectations more than before as firms pass on import costs. Ten-year JGB yields jumped and the yen rose after the remarks. Reuters infers a hike to 1.5% from 1.25%; that percentage is not his sentence.",
        sourceLabel: "Nikkei Asia / Reuters",
        sourceHref:
          "https://asia.nikkei.com/economy/bank-of-japan/bank-of-japan-chief-signals-strong-chance-of-december-rate-hike",
      },
      {
        id: "nikkei-close",
        title: "Nikkei 60,070.75: back through 60,000 for the first time in two weeks",
        body: "The Nikkei 225 rose for a third session and closed at 60,070.75, up 1,359.64 points, or 2.32%. It had last finished above 60,000 on 13 November. Tokyo Electron, Advantest and SoftBank Group led after Friday’s US AI rebound. Mid-morning the index paused when Ueda’s “including the next meeting” line reached the tape; Totan Research / Totan ICAP had December hike odds at 87% in the morning, against 76% on Friday. The afternoon high was 60,089.26, up 2.35%. Reuters cited dividend reinvestment and month-end rebalancing after a 5% monthly drop in the Nikkei and more than 2% in TOPIX, plus firm Nasdaq futures, Kospi and the Taiwan Weighted. The close is the number. The hike is still a probability.",
        sourceLabel: "Reuters via dmenu",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261130074",
      },
      {
        id: "food-tax-2dec",
        title: "The food-tax committee is still 2 December",
        body: "TBS reported on Friday evening that, after the Upper House rejected a censure motion against education minister Yoshihiro Seki, the LDP and the Constitutional Democratic Party agreed to resume Senate deliberations on the food-tax bill from 2 December. The sitting had been interrupted by that motion. The page truncates after the rejection. The next printed date on it is still the 2nd.",
        sourceLabel: "TBS NEWS DIG",
        sourceHref: "https://newsdig.tbs.co.jp/articles/withbloomberg/3118471",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "30 Nov 2026",
    lede:
      "Xinhua and KCNA said Kim Jong-un will make a state visit to China soon, dates unprinted; Lee Yong-cheol took the justice chair; Kospi jumped 6.21% through 5,000; Lee chaired his first drugs meeting and asked for zero; and Cheonghae still needs a floor vote Tuesday, Wednesday or 9 December.",
    stories: [
      {
        id: "kim-china",
        title: "Seoul is talking to Beijing about a Kim state visit that now has a Xinhua line",
        body: "Presidential spokesperson Kim Sung-wan said Monday that South Korea is “in close communication with the Chinese government” after Chinese and North Korean state media reported that Kim Jong-un will soon make a state visit to China at Xi Jinping’s invitation. Exact dates were not available. Yonhap said a summit would be their second in-person meeting this year, after Xi’s June trip to Pyongyang. Trump has said he wants to talk to Kim; an APEC sideline meeting in China this month did not happen. At Shenzhen, Yonhap recalls, Xi told Lee Jae Myung he supported restarting North Korea–US dialogue. On Sunday, before the state-media notices, Lee had told reporters on Mount Bugak that a visit was “possible, but it has not yet been determined,” and that Seoul would prepare for both outcomes. Monday’s briefing is the communication. It is not a date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261130004951315",
      },
      {
        id: "justice-minister",
        title: "Lee Yong-cheol took the justice ministry this morning",
        body: "President Lee Jae Myung approved the appointment on Sunday. Lee Yong-cheol, formerly head of the Defense Acquisition Program Administration, had his confirmation hearing earlier this month after Jung Sung-ho left on 26 August. The first nominee, Democratic Party lawmaker Kim Seung-won, withdrew 20 days after the 30 August reshuffle over alleged favours on a drug-trial approval. In a statement the new minister called the criminal-justice overhaul the first in 78 years and said ensuring it is implemented smoothly is his top priority. “I feel a heavy sense of responsibility for being appointed justice minister at a time of a major transformation of the criminal justice system for the first time in 78 years.” He takes office Monday. The chair that sat empty after Kim’s withdrawal now has a name on the door.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261129002000320",
      },
      {
        id: "kospi-rally",
        title: "Kospi 5,221.17: +6.21%, a sidecar, and an ₩11tn fund",
        body: "The Kospi rose 305.49 points, or 6.21%, to 5,221.17, after a high of 5,280.25, and closed back above 5,000 for the first time since 24 November — a third advancing session. It opened 1.98% higher on Friday’s Wall Street tech rebound, then extended. Shortly after noon the Korea Exchange fired a buy-side sidecar, freezing program-trading orders in Kospi names for five minutes after Kospi 200 futures were up 5% or more for at least a minute. Sentiment, Yonhap said, was also the market-stabilisation fund of about ₩11tn ($8.04bn): major financial firms agreed Monday to start injecting previously pledged capital and to increase contributions. The won weakened against the dollar. Lee on Sunday had said experts would size such a fund, and that “we may have to do everything we can.” Monday was the injection, not the size debate.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261130008200320",
      },
      {
        id: "drugs-meeting",
        title: "Lee’s first drugs meeting: 23,000 arrests, and a bid to host Interpol in Asia",
        body: "President Lee Jae Myung chaired a pan-government meeting on drug crime on Monday, his first since taking office in June last year, and called for a country with “zero drugs.” More than 23,000 people were apprehended on drug charges last year, nearly double a decade earlier; around 60% were in their 20s and 30s, and teenage offenders had risen fivefold over ten years. “By mobilizing their resources, all (government) agencies should prepare for an all-out campaign covering crackdowns, investigations, treatment, rehabilitation, prevention and education,” he said. “I hope this occasion will mark the beginning of South Korea with zero drugs.” Follow-up measures are to be taken promptly. Spokesperson Kim Sung-wan said Seoul will submit a letter this week at an Interpol plenary in Hong Kong bidding to host the organisation’s Asia-Pacific regional office. The bid is a letter. The office is not yet in Seoul.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261130002152315",
      },
      {
        id: "cheonghae-floor",
        title: "Cheonghae still needs a floor: Tuesday, Wednesday, or 9 December",
        body: "Political sources told the Herald on Sunday that the National Assembly’s Defense Committee passed the amended Cheonghae motion by bipartisan agreement on Thursday, and that only a plenary vote remains. Sittings are Tuesday, Wednesday and 9 December; the current mandate expires 31 December, so one of those days is the likely vote. The zone would move from the Gulf of Aden to the outer waters south of Oman, with a maritime patrol aircraft, an EOD team and unmanned minesweepers added, and the troop ceiling raised from 320 to 395, through 31 December 2027. Three advisory opinions bar intervention in other countries’ wars, put troops’ safety first, and keep self-defence without diplomatic friction. Iran’s Abbas Araghchi told Cho Hyun on Thursday, via Tasnim, that a foreign military presence would heighten tensions; Cho said the expansion protects nationals and economic interests and that Seoul would not intervene in a war. IRNA reported Cho saying there were no plans to deploy troops to the region — a line the Herald flagged against the Oman-waters motion itself. The Progressive Party called the opinions non-binding. Last year’s extension passed 249–7 of those present. Hormuz is still outside the box. The floor is still next week.",
        sourceLabel: "The Herald Business",
        sourceHref: "https://biz.heraldcorp.com/article/10952816",
      },
    ],
  },
];
