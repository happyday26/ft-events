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
    updatedAt: "29 Dec 2026",
    lede:
      "Anthropic published a help-centre note on the Claude Desktop fraud test, said it was off, and is deleting the data; MIT’s Andrew Sutherland reported all 88 Lean checks on OpenAI’s strong BSD claims had passed, nine of them only after two author patches; Singapore charged Megaspeed over 576 Nvidia-chip servers; ANT closed Monday at $154.16; and OpenAI Developers said Codex Cloud can now build and preview iPhone apps without Xcode on the user’s Mac.",
    stories: [
      {
        id: "anthropic-umber-finch",
        title:
          "Anthropic: Desktop fraud test ran 15–27 Dec on under 10% of consumer accounts; it is off, data being deleted",
        body: "Claude Help Center, updated 29 December, says a December fraud-prevention test in Claude Desktop reached fewer than 10 per cent of Free, Pro, Max and Ultra accounts between 15 and 27 December, and never ran on Team, Enterprise, API, Claude Code in the terminal, third-party installs or Claude for Government. A personal plan on a work device could still have been included. Collected fields, hashed on the machine before sending except for one app-created public key hashed before storage, included machine IDs, hardware serial numbers, TPM public keys, processor, memory, graphics card, disk model, OS version, disk encryption, antivirus, connection type including VPN or proxy, timezone, language, country, remote or employer-managed setup, and whether certain disguise tools were present. The test “did not read your chats, documents, or anything you typed.” The code “was broader than the test required, and could have allowed for access to data that we did not collect.” Tests are off for everyone. Desktop version 20.3155.2 on the stable channel removes the inactive code; Linux apt users are told to upgrade. iOS and Android “also included code related to a similar test,” now off, with collected mobile data being deleted and the code due out in upcoming store updates. Data is being deleted except where legally required. Addy Osmani, on Claude Code, posted on 29 December that “we’re sorry,” that the check “was broader than it needed to be,” and that humans decided what shipped.",
        sourceLabel: "Claude Help Center",
        sourceHref:
          "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude",
      },
      {
        id: "openai-bsd-strong",
        title:
          "Sutherland: all 88 Lean checks on OpenAI’s strong BSD claims passed; nine needed author patches",
        body: "Andrew Sutherland’s MIT page, last updated 06:46 UTC on 29 December, reports that all 88 isolated-machine checks on openai/math commit 0364b3e06d1c (scope 387, eleven comparator challenges, Lean v4.34.1) exited 0. Two challenges — elliptic-curve RH over ℚ and monodromy independence — passed on the published commit. The other nine, including NumberFieldBSD (the full formula for abelian varieties over number fields) and StrongBSD (elliptic curves over ℚ), passed only after two patches the authors emailed on 28 December, after Lean’s kernel could not finish the published exports on machines with up to 1.5 TB of RAM. The patches change six solution files (31 lines added, 12 removed) and none of the challenge files. The page is explicit: the checks test OpenAI’s challenge statements; “whether they say what the scope document and the papers claim is a separate question.” Together the eleven challenges import 18,097 modules.",
        sourceLabel: "Andrew Sutherland, MIT",
        sourceHref: "https://math.mit.edu/~drew/full-bsd/",
      },
      {
        id: "megaspeed-singapore",
        title:
          "Singapore charged Megaspeed over 576 servers with Nvidia chips, adjourned to 22 Feb",
        body: "CNA, updated 5:30 p.m. on 28 December, says Megaspeed International was charged on Monday with two counts of conspiring with Aperia International to transfer 576 servers to Superphi between January and May 2024. The headline and the server split are in US dollars: 512 Dell H800s at US$142.8 million and 64 Asus H800s at US$19.04 million, US$161.8 million in all. The charges say the servers were benefits of criminal conduct by Aperia International and Aperia Cloud Services (II). Senior Counsel Sreenivasan Narayanan appeared; no other company representative was in court. He said a summons arrived by email on Christmas Eve with no charges attached; the DPP said Megaspeed had been told of the intended charges on 23 December. The case was adjourned to 22 February 2027. A convicted company faces a fine of up to S$1 million or twice the value of the proceeds, whichever is higher, on each charge. Police said five individuals and seven companies, including Megaspeed, have now been charged; investigations continue. The US export-control inquiry is a separate track.",
        sourceLabel: "CNA",
        sourceHref:
          "https://www.channelnewsasia.com/singapore/nvidia-megaspeed-charged-alleged-criminal-proceeds-6738441",
      },
      {
        id: "ant-monday-close",
        title:
          "ANT closed Monday at $154.16, down 1.84 per cent from Christmas Eve",
        body: "CNBC’s quote page lists Anthropic (NASDAQ: ANT) at a regular-session close of $154.16 on 28 December, down $2.89 or 1.84 per cent, on 83.0 million shares. Yahoo Finance’s history table for the same session prints an open of $157.69, a high of $157.79, a low of $152.41, the same close, and volume of 95.6 million. The 52-week high remains $161.87 on 24 December, when the stock closed at $157.05; the 52-week low is $73.85 on 25 November. US cash was shut on Saturday; this is the first print since Christmas Eve.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/quotes/ANT",
      },
      {
        id: "codex-iphone",
        title:
          "OpenAI Developers: Codex Cloud can build and preview iPhone apps without Xcode on the user’s Mac",
        body: "GIGAZINE, at 14:48 Japan time on 29 December, quotes an OpenAI Developers post on X dated 28 December: “You can now build and preview iPhone apps from your iPhone.” On desktop or mobile, a user describes an iOS app in Codex Cloud, works against a live preview beside the chat, and iterates; “No Xcode setup required.” Previews cover iPhone and iPad. ChatGPT Plus, Pro or Business users pick a cloud environment in Codex and start. The user does not need to supply a Mac. How Codex Cloud compiles remains unspecified on that post; GIGAZINE’s inference from an August Mac-mini purchase is not treated as a lab fact.",
        sourceLabel: "GIGAZINE",
        sourceHref:
          "https://gigazine.net/gsc_news/en/20261229-codex-iphone-app/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月29日",
    lede:
      "國防部29日偵獲共機7架次、5架次逾越中線，共艦6艘；鄭正鈐涉職務收賄，新北檢由100萬降為28萬交保；盧秀燕駁「禮讓說」，國民黨團稱將再提反廢死公投；卓榮泰保證農曆年前普發1萬；綠委催公教育兒津貼對齊勞工新制。",
    stories: [
      {
        id: "pla-29-dec",
        title: "國防部：共機7架次、5架次逾越中線，共艦6艘",
        body: "國防部29日稿寫，自28日上午6時至29日上午6時，迄6時止偵獲共機7架次（逾越中線進入北部、中部、西南及東部空域計5架次）、共艦6艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。英文稿同為7 sorties、5 of 7 crossed the median line into northern, central, southwestern and eastern ADIZ、6 PLAN ships。稿未列公務船或空飄氣球。28日稿為未偵獲共機、共艦6艘。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88951",
      },
      {
        id: "zheng-bail",
        title: "鄭正鈐涉職務收賄，新北檢由100萬降為28萬交保",
        body: "中央社29日電，國民黨立委鄭正鈐涉嫌收受廠商賄賂及不正利益，新北地檢署28日指揮搜索並漏夜複訊後，原諭知100萬元具保，因金額過高無法支付，改諭知28萬元；鄭姓助理20萬元。兩人均限制出境出海，交保後已離開。檢方新聞稿：黑金專組檢察官邱舒婕持新北地方法院搜索票，28日搜索住處、辦公處所及鄭姓助理住處等6處。據了解，陸軍後勤指揮部與兵工整備發展中心軍品採購案中，廠商履約爭議請託鄭召開協調會，協調破局，標案仍未通過驗收；民國110年2月至111年3月間，他涉嫌由廠商支付約7萬元飲宴、200萬元無息借款及100萬元不正利益。約詢21人。他走進偵查大樓時說「謝謝關心、大家辛苦了」。檢方認涉貪污治罪條例對於職務上之行為收受賄賂、不正利益，犯罪嫌疑重大。鄭辦公室另發聲明稱絕無不法、配合調查。",
        sourceLabel: "中央社",
        sourceHref:
          "https://tw.news.yahoo.com/%E9%84%AD%E6%AD%A3%E9%88%90%E6%B6%89%E6%94%B6%E8%B3%84%E9%81%AD%E7%B4%84%E8%AB%87-%E6%96%B0%E5%8C%97%E6%AA%A2%E5%BE%9E%E7%99%BE%E8%90%AC%E5%85%83%E9%99%8D%E7%82%BA28%E8%90%AC%E5%85%83%E4%BA%A4%E4%BF%9D-024509650.html",
      },
      {
        id: "lu-concession",
        title: "盧秀燕：陳學聖意見「不代表我」；國民黨團稱將再提反廢死公投",
        body: "TVBS 29日11時28分寫，前立委陳學聖稱若侯友宜或韓國瑜更強，盧秀燕「有禮讓的心」。盧28日晚在台中南屯水安宮發「光榮台灣」明信片，受訪說「陳學聖是我的好朋友，不過他有他的意見，不過他的意見不代表我的意見，謝謝。」她仍未宣布參選。針對國民黨團民調42.6%希望2028換黨執政，她說民心思變。中央社29日13時06分寫，黨團書記長許宇甄說，國民黨去年及今年6月都曾提反廢死公投，黨團支持盧28日在台南的建議，「會再提出」；她並盼明年3月中旬前完成總統提名。盧仍未宣布參選。",
        sourceLabel: "TVBS",
        sourceHref: "https://news.tvbs.com.tw/politics/4071976",
      },
      {
        id: "cho-cash",
        title: "卓榮泰：農曆年前「絕對可以」普發1萬；成長津貼等立院預算",
        body: "工商時報29日11時08分寫，行政院長卓榮泰出席與商業領袖座談會，稱普發一萬「正緊鑼密鼓地展開」，農曆春節年前「絕對可以順利地展開發放的工作」。0至18歲每月5,000元成長津貼，他說「只要立法院的預算適時審查完畢，我們的行政作業工作馬上接續完成」。他估今年經濟成長13.28%，明年6.5%；CPI今年估2.07%，明年1.96%。普發預算已先行動支，明年度總預算仍待立法院審查。",
        sourceLabel: "工商時報",
        sourceHref: "https://www.ctee.com.tw/news/20261229700832-430104",
      },
      {
        id: "public-leave",
        title: "綠委：勞工育兒新制元旦上路，催公教津貼對齊「6+3」",
        body: "中央社29日12時54分寫，民進黨立委張雅琳、范雲上午開記者會，籲朝野儘速完成公教人員保險法及公務人員任用法，讓公教育嬰留停津貼比照勞工。勞工新制元旦上路。張說11月13日已三讀性平工作法及就業保險法，12月9日排審公教兩法時朝野有高度共識，但國民黨立委翁曉玲堅持納入育孫留職停薪，部分條文未達成共識。修法重點包括育兒留停津貼對齊勞工「6+3」，以及適用年齡延長至孩子滿9歲前。范雲提案在一定額度內以「俸給總額」計算津貼，並稱育孫留停涉及公私部門差異及財政尚未試算。司法及法制委員會當天下午3時有朝野黨團協商。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612290105.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "29 Dec 2026",
    lede:
      "The Nikkei closed at 60,755.81, up 808.54; the yen was about 162.74 per dollar at 3 p.m. Tokyo; Emiko Takagai, the new education minister, pledged she had never held a fundraiser; the government cut the Cuba count to about 40 Japanese, all confirmed safe; and Kyodo said Takaichi is likely to miss her early-2027 constitutional-amendment timeline.",
    stories: [
      {
        id: "nikkei-close",
        title:
          "Nikkei closed at 60,755.81, up 808.54, back above 60,000",
        body: "Nikkei Indexes lists the 29 December close at 60,755.81, after an open of 60,295.21, a high of 60,755.81 at the close and a low of 60,290.57 at 10:04. That is 808.54 points, or 1.35 per cent, above Monday’s 59,947.27, the first finish under 60,000 since 17 December. Nikkei’s 15:39 wrap said semiconductor names such as Advantest and Tokyo Electron were bought after overnight US chip shares, overseas speculative buying continued in Nikkei futures, and the index finished on the day’s high. Risk aversion after US strikes on Cuba “did not spread,” it said, because supply-chain effects were seen as limited. Chunichi printed TOPIX at 3,956.62, up 40.05.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/data?list=daily&month=12&year=2026",
      },
      {
        id: "yen-162",
        title:
          "Yen around 162.74 per dollar at 3 p.m. Tokyo, little changed after Monday’s 162.91 poke",
        body: "Reuters, via dmenu at 15:27 on 29 December, put dollar-yen at 162.74/162.69 as of 3 p.m., almost unchanged from New York’s 5 p.m. 162.75/162.77. The 9 a.m. print was 162.58/162.60. The pair traded a 30-sen range; a dip to the mid-162s in the morning did not deepen. Monday’s dollar buying, which had started before the Cuba strikes were reported, had run its course. A later Reuters wrap, reprinted on Devdiscourse, said the yen had fallen to 162.91 on Monday, its weakest since 30 July and near levels that prompted intervention earlier this year. That wrap is not used against the 3 p.m. Tokyo fix.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261229043",
      },
      {
        id: "takagai-ethics",
        title:
          "Takagai: “I have never held a political fundraising party”",
        body: "The Japan Times, dated 29 December, reports Emiko Takagai, 63, at her inaugural news conference on Monday after taking education from Yoshihiro Seki. “I will engage in politics with a fair and upright attitude so as not to draw suspicion.” She added she had never held a fundraising party. She has been state minister of education and chair of the LDP education division, and said science, technology and innovation would “serve as a growth driver.” Asahi, the same afternoon, quoted her that “the law alone does not govern everything,” after Seki had said there were no legal violations, and that Takaichi had telephoned on the evening of 27 December telling her to keep Monday free. The food-tax offset is still unnamed.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/29/japan/politics/new-education-minister-clean-politics/",
      },
      {
        id: "cuba-japanese",
        title:
          "All about 40 Japanese in Cuba confirmed safe; Monday’s estimate had been about 50",
        body: "Jiji, on 29 December, says Prime Minister Takaichi posted on X that all of about 40 Japanese nationals in Cuba have been confirmed safe after the US strike. She thanked Cuban officials and others who helped, and asked Japanese there to keep taking precautions. Japan had set up a response headquarters at the embassy and a liaison office in MOFA’s Latin American and Caribbean Affairs Bureau. The first estimate on Monday was about 50, including embassy staff; the government later cut that to around 40. Foreign Minister Motegi said Tokyo would “continue to closely monitor the situation and do its utmost to protect Japanese nationals.” Takaichi on Monday had declined to comment on the legal basis of the US operation.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/japan/politics/2026122900387/",
      },
      {
        id: "constitution-timeline",
        title:
          "Kyodo: Takaichi looks set to miss her early-2027 constitutional-amendment timeline",
        body: "Kyodo, at 10:10 on 29 December, says the prime minister looks set to miss a self-imposed early-2027 goal of having an amendment proposal “in sight” by the LDP convention, now set for February 2027. She told the April convention that “the time (for change) has come.” The coalition wants Article 9 to state that Japan maintains defence forces, but the LDP and Japan Innovation differ on wording; JIP would delete the no-war-potential clause. The LDP clears two-thirds in the Lower House alone, not in the Senate even with JIP; the next Senate election is expected in 2028. A May Kyodo poll had 50 per cent for revising Article 9 and 48 per cent against. Analysts floated a “trial run” on Senate malapportionment or an emergency clause, with DPP leader Yuichiro Tamaki as a possible vote. Tokyo Metropolitan University’s Sota Kimura said “surprisingly little has changed under her leadership.” This is a Kyodo analysis, not a new Cabinet decision.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95822",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "29 Dec 2026",
    lede:
      "The Assembly extended Cheonghae to 31 December 2027 and widened its area toward waters south of Oman, 215–14–5; three sunset bills passed and the PPP began a filibuster on the remaining five; the Constitutional Court held Jo Hee-de’s first preparatory hearing; the KOSPI closed at 5,238.44, up 1.93 per cent; and KCNA said the 20x10 regional drive had met this year’s goals, with the SPA still unconfirmed.",
    stories: [
      {
        id: "cheonghae-passed",
        title:
          "Cheonghae extended one year and widened toward Oman, 215–14–5",
        body: "Aju Press, at 16:39 on 29 December, says the revised Cheonghae motion passed with 215 in favour, 14 against and five abstentions among 234 present. The deployment runs through 31 December 2027. The operating area expands from the Gulf of Aden off Somalia to waters south of Oman; a maritime patrol aircraft, an EOD team and unmanned mine-clearing equipment are added; the personnel ceiling rises from 320 to 395. Supplementary opinions tell the unit to stay out of wars between countries, put troops’ safety first, and keep to self-defence. Four smaller progressive parties voted no, calling it a backdoor dispatch. Yonhap’s 15:53 wrap names five Democratic abstentions — Woo Won-shik, Jeon Hyun-hee, Kim Yong-min, Kwon Hyang-yeop and Cha Ji-ho — and opposition speeches by Rebuilding Korea’s Kim Jun-hyung and the Progressive Party’s Yoon Jong-oh. The same sitting extended Hanbit, Dongmyeong and Akh by one year to the same date. Dongmyeong’s extension, Aju says, is to cover a 2027 withdrawal after UNIFIL’s mandate ends this year. The 29 December sitting had been treated as upcoming in yesterday’s briefing.",
        sourceLabel: "Aju Press",
        sourceHref: "https://www.ajupress.com/view/20261229163203521",
      },
      {
        id: "sunsets-filibuster",
        title:
          "Three sunset bills passed; PPP filibuster on the remaining five",
        body: "Yonhap at 15:53 says the same plenary passed three sunset revisions, all unanimously among those present: the Special Act on the Promotion of Youth Employment, extended three years to 31 December 2029 (the 3 per cent youth-hiring quota at public institutions and local public firms); the Depositor Protection Act, extending the mutual savings-bank restructuring special account by one year, with a 1.2–1.6 trillion won shortfall still expected; and the Restriction of Special Local Taxation Act, extending local-tax reliefs. The PPP had said it would filibuster every item in protest at the Jo impeachment, then exempted these seven of twelve for urgency and began unlimited debate on the other five. When that filibuster opened on a Local Tax Act revision, Democratic lawmakers walked out.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261229134800001",
      },
      {
        id: "jo-hearing",
        title:
          "Court told the Assembly to tighten six impeachment counts; Jo’s side to explain the martial-law meeting",
        body: "Yonhap’s 16:42 comprehensive says the first preparatory hearing opened at 3 p.m. in the Constitutional Court’s small courtroom. Neither Jo nor the Assembly’s impeachment commissioner attended; both legal teams did. Presiding justices Chung Hyung-sik and Chung Gye-sun ran it; Chung Gye-sun, reported as the assigned justice, went through all six counts and told the Assembly to clarify. On the 3 December 2024 martial-law omission she asked why only the chief justice, not the Constitutional Court or the National Election Commission, was said to have had a duty to speak. On Lee Jae Myung’s election-law appeal she asked whether the charge is a breach of specified neutrality clauses, and who ordered the record review. On Han Duck-soo’s insurrection appeal she said the comparison was to Lee’s case, not to similar detained-defendant special-counsel files. Jo’s side was told to set out the purpose, attendees and any minutes of the Court Administration emergency meeting that day, and why an internal rule letting a full-bench date be set at once was used on Lee’s case. Lee Jong-seok, for Jo, had already told reporters they would not seek recusal of Kim Sang-hwan or Oh Young-jun. English Yonhap’s 15:29 second lead still used future tense for the arguments; this wrap is the in-court file.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261229125251004",
      },
      {
        id: "kospi-rebound",
        title:
          "KOSPI closed at 5,238.44, up 1.93 per cent, after Monday’s 2.05 per cent drop",
        body: "Yonhap’s 16:40 second lead says the index rose 99.35 points, or 1.93 per cent, to 5,238.44. Shinhan’s Roh Dong-il cited bargain hunting in chips despite the Cuba strikes, the US chip-export bill and memory-competition talk. Volume was 182.9 million shares, 12.39 trillion won; gainers led 563 to 314. Institutions sold a net 414.5 billion won, foreigners 421.7 billion, individuals bought 938.6 billion. Samsung Electronics rose 1.34 per cent to 181,100 won; SK hynix 2.03 per cent to 1.16 million won. The won was 1,330.3 per dollar at 3:30 p.m., from 1,335.8 at Monday’s close. Three-year Treasury yields rose 4.1 basis points to 3.511 per cent; five-year 5.6 points to 3.593 per cent.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261229006152320",
      },
      {
        id: "nk-20x10",
        title:
          "KCNA: 20x10 regional drive met this year’s goals; SPA still unconfirmed",
        body: "Yonhap’s 11:21 lead says KCNA reported the Regional Development 20x10 Policy had met this year’s targets for a third year. Unveiled in January 2024, it is meant to put factories, hospitals and general service centres into 20 cities or counties a year for ten years. About 220 projects have been built in some 60 cities and counties since launch. Completion ceremonies ran Monday in Pyongwon, South Pyongan, and Hwangju, North Hwanghae; Kim inspected the Hwangju grain complex on 13 December. The North said late last month the Supreme People’s Assembly would meet in late December on the budget and laws. Observers in Seoul think the session may already have started, because deputies were in Pyongyang for Sunday’s Constitution Day; such sittings usually last two days, and state media typically reports the day after they open or after they end. No opening bulletin had been published as of this briefing.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261229001351315",
      },
    ],
  },
];
