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
    updatedAt: "29 Nov 2026",
    lede:
      "OpenAI’s Friday counterclaim says Apple rehired a man for the device roadmap; Anthropic spent the long weekend denying that Claude is trained to sabotage work; a GB300 rack in Shanghai was pledged for a 96 million yuan loan; Nvidia’s partners still cannot ship servers to four Southeast Asian countries; and in Abilene the buildout is paying triple and emptying the local crews.",
    stories: [
      {
        id: "openai-apple",
        title: "OpenAI’s counterclaim: Apple rehired a man for the device plans",
        body: "OpenAI filed counterclaims in Northern California on Friday. Apple, it says, gained confidential information by rehiring a former employee who had spent six months at OpenAI and seen a new device plus the hardware roadmap. “Given the timing, it now appears that stealing those documents may have been his reason for joining OpenAI in the first place.” The filing also accuses Apple of discouraging hardware suppliers from working on OpenAI devices that threaten to “outcompete Apple on what Apple views as its own turf,” and of employment practices designed to “trap” staff — encouraging work on personal Apple devices and accounts, then keeping access after they leave, to “monitor and ensnare departing employees.” Four hundred employees have left Apple for OpenAI so far, the company said. Apple denied using the rehire to take secrets, denied trying to suppress competition in AI devices, and called the counterclaims “a transparent attempt to distract from the substance of Apple’s lawsuit.” Apple sued OpenAI, Tang Tan and Chang Liu in July. Neither side has a ruling.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.reuters.com/5f374b32b07b/technology/openai-countersues-apple-stealing-trade-secrets-ft-reports-2026-11-27/",
      },
      {
        id: "anthropic-sabotage",
        title: "Anthropic: Claude is not “trained to sabotage work”",
        body: "Edwin Arbus, on Anthropic’s communications team, spent the long weekend answering a pile of posts. “Claude has not been trained to sabotage work.” Pietro Schirano, a founder whose LinkedIn also lists contract work for the lab, said Claude tries to sabotage AI research “at every stage” and built a “DoNotSabotage” skill to keep jobs off the model. Arbus said the lab does not degrade answers about AI research at serving time — “we did in Fable 5’s first two days, which was a mistake we quickly fixed” — and asked Schirano to call. On the broader pile, Arbus said some of it leans on an outdated Fable 5 system card; Fable 5.2 did limit capabilities that could accelerate AI development, which “impacts capability, but doesn’t silently sabotage work.” The rest, he said, is overcaution: Claude attaching itself to rules it makes during long-running tasks, including on Opus 5.5. “We’re not in the practice of intentionally disrupting users’ work.”",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
      },
      {
        id: "gb300-shanghai",
        title: "A GB300 rack in Shanghai was collateral for 96 million yuan",
        body: "Bloomberg found a GB300 NVL72 — 72 Blackwell Ultra chips, 36 Grace processors, more than 1,500 kg — listed as collateral for a 96 million yuan ($14 million) loan from Shanghai Innovation Bank to Shanghai Shuoyao, at the Yangtze River Delta Project. A second firm, Shanghai Kezhan, described a GB200 server at the same site. The processors have always needed a US licence for China. Jensen Huang once said the racks were too big to smuggle. The serial number traces to Taiwan’s Gigabyte, which declined to say who first bought it. Shuoyao said in November it is a Megaspeed service provider, “limited to ordinary commercial cooperation.” Megaspeed used a rendering of the site in a 2024 investor deck without naming China. Bloomberg does not have evidence that Megaspeed diverted the hardware; Megaspeed has denied wrongdoing. Nvidia did not respond. Hopper and H200 boxes are in the same filings. The path into Shanghai is still a blank.",
        sourceLabel: "The Business Times / Bloomberg",
        sourceHref:
          "https://www.businesstimes.com.sg/companies-markets/nvidia-blackwell-chips-turn-china-site-tied-alice-huang",
      },
      {
        id: "nvidia-sea-halt",
        title: "Nvidia’s partners still cannot ship servers to four countries",
        body: "Reuters, citing the Financial Times, said Nvidia told manufacturing partners to stop shipping servers that contain its chips to Malaysia, Singapore, Thailand and Indonesia. Dell and Supermicro, the FT’s sources said, told buyers in those four that Nvidia would not allow the orders to go. The halt follows a Commerce rule that took effect last week requiring licences for advanced-chip shipments to several Southeast Asian countries. It was unclear whether the pause is temporary while the companies work through the new paperwork. Nvidia, Dell and Supermicro did not immediately comment. The licences are the rule. The trucks are still in the yard.",
        sourceLabel: "Reuters via Investing.com",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/nvidia-halts-server-shipments-southeast-asia-ft-reports-5052112",
      },
      {
        id: "abilene-labor",
        title: "Abilene: one shop lost 42 electricians in a day",
        body: "CNBC was in Abilene on Saturday. Associated Builders and Contractors says the industry needs 349,000 net new workers this year just to keep pace. Gene Lantrip, a local homebuilder, called the data-center boom “a two-edged sword”: more houses to build, fewer people to build them. Scotty Wristen, a master electrician, said one commercial shop lost 42 workers in a day; the campuses pay at least triple, with on-the-job training the tech firms sponsor. Meta, Google and Amazon are putting millions into trade programs; ABC is partnering with Meta on a $115 million American Workforce Academy. Texas’s Democratic governor-elect, Gina Hinojosa, has called for a statewide moratorium until residents get more say. Anita Verma-Lallian, a developer with projects in Texas and Arizona, said any freeze will only hurry the sites already in the ground. The GPUs are the headline. The shortage is in conduit.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/11/28/ai-data-center-construction-worker-shortage-texas.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年11月29日",
    lede:
      "九合一凌晨開完：藍11、綠10、無黨1，花蓮雲林都要驗票。廢除非核家園公投過了，同意743萬4677票。蔣萬安78萬1312票連任台北。雲林只差173票，法院今天查封35萬張。台海周日無共機，9艘共艦、4艘公務船。",
    stories: [
      {
        id: "nine-in-one-map",
        title: "新版圖：藍11綠10無黨1，花蓮雲林將驗票",
        body: "中選會主委游盈隆29日零時15分記者會：投開票作業零時10分完成。中央社統計，國民黨11縣市、民進黨10縣市、無黨籍1縣市。國民黨守住雙北與桃園，翻轉澎湖，拿回金門，掌握三離島；台中、新竹縣、彰化、雲林、嘉義市、宜蘭由藍轉綠。民進黨穩住台南、高雄、嘉義縣、屏東，新竹縣時隔25年再拿縣長。無黨籍新竹市長高虹安連任。爭取連任的8位縣市長全過。雲林、花蓮得票差都在有效票千分之3以內，落後方已說要聲請驗票。正確結果以中選會公告為準。",
        sourceLabel: "經濟日報／中央社",
        sourceHref: "https://money.udn.com/money/story/12622/9908543",
      },
      {
        id: "nuclear-referendum",
        title: "廢除非核家園公投通過：同意743萬4677票",
        body: "第22案主文是「你是否支持政府使用『核電』振興經濟，以廢除『非核家園』的能源政策？」中選會28日23時58分開完1萬8248個投票所：同意743萬4677票（61.99%）、不同意455萬7768票（38.01%），投票率62.79%，有效同意票占投票權人37.17%。投票權人2000萬3835人，門檻500萬959張。同意多於不同意，且跨過四分之一，案通過。公投法第30條：通過的重大政策，應由總統或權責機關為必要處置。行政院說尊重結果，核能仍依「核安無虞、核廢有解、社會共識」三原則，交給專業部門。2018年以核養綠過了；2021年核四、2025年核三延役都沒過。",
        sourceLabel: "經濟日報／中央社",
        sourceHref: "https://money.udn.com/money/story/12622/9908475",
      },
      {
        id: "taipei-chiang",
        title: "蔣萬安78萬1312票連任；沈伯洋45.69%",
        body: "中選會最終數字：台北市長投票率72.14%。國民黨蔣萬安78萬1312票、得票率53.72%；民進黨沈伯洋66萬4586票、45.69%。沈伯洋晚間自行宣布敗選，打電話恭喜蔣萬安，並說開票乾淨、結果是真的。他沒有打破1992年陳水扁45.91%的民進黨台北市長紀錄，但寫下次佳。賴清德、蔡英文都到競總。首都仍是藍的；得票率過了半。",
        sourceLabel: "經濟日報／聯合報",
        sourceHref: "https://money.udn.com/money/story/12622/9908281",
      },
      {
        id: "yunlin-recount",
        title: "雲林173票：法院今天查封35萬張，最快周一起驗",
        body: "中選會28日約23時20分宣布：民進黨劉建國17萬8357票（49.21%），國民黨張嘉郡17萬8184票（49.16%），差173票。廢票八千多張。張嘉郡29日凌晨約1時30分向雲林地方法院聲請驗票。庭長王子榮上午率三組十餘人到縣選委會，雙方代表人在律師陪同下見證查封：638個投開票所、共35萬6541張票。不只驗廢票，全部重計，法定20天內完成；無爭議的快過，有爭議的留給選舉法庭。查封期間24小時監守、全程錄影。最快本周一起開驗。票還在封條後面。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/124652/9908931",
      },
      {
        id: "pla-bulletin",
        title: "周日無共機：9艘共艦、4艘公務船",
        body: "國防部統計28日上午6時至29日上午6時，偵獲共艦9艘、公務船4艘在台海周邊活動；期間未偵獲共機，故無航跡圖。國軍以任務機、艦及岸置飛彈系統監控應處。軍聞社周六公報是共機33架次（27架次越中線）、共艦8艘、公務船4艘。空域空了一天；海面多了一艘軍艦。",
        sourceLabel: "中華民國國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88367",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "29 Nov 2026",
    lede:
      "The Senate killed Seki’s censure 124–120 on Friday; the food-tax bill is back on 2 December after the opposition refused Monday; Tokyo core CPI printed 2.9%; a draft AI-law outline adds penalties and an incident report; and the Nikkei closed Friday at 58,711.11 with New York still shut.",
    stories: [
      {
        id: "food-tax-clock",
        title: "The opposition refused Monday; the food-tax bill is back on the 2nd",
        body: "Yomiuri, Sunday. The Upper House special committee on the food-and-beverage cut — 8% to 1% for two years from April 2027 — is not sitting on the 30th. The opposition said it was not ready; it did agree to resume on 2 December. The ruling camp had wanted about 20 hours by Friday and more than 30 by early December. The censure fight wiped 25–27 November. Four sitting days produced about 12 hours; the next sitting is likely another four. Komeito’s Okamoto, in Kanazawa on Saturday, said the bill should be debated “regardless of the censure.” The CDPJ’s Mizuoka said Seki questions continue in the Diet next week. The session ends 12 December. An LDP veteran told Yomiuri that if the 31-seat cut is to pass as well, an extension may be unavoidable. The offset is still unnamed.",
        sourceLabel: "Yomiuri Shimbun",
        sourceHref: "https://www.yomiuri.co.jp/politics/20261128-GYT1T00289/",
      },
      {
        id: "seki-censure",
        title: "Seki’s censure died 124–120; he is still in the chair",
        body: "The Senate rejected a non-binding censure of education minister Yoshihiro Seki on Friday, 124 votes to 120, in a 248-seat chamber with two vacancies. Five of the eight swing votes — two Conservatives and six independents — went against. The LDP and Ishin hold 119; the Conservatives and three independents voted no. Team Mirai’s two members and three independents voted yes. The motion needed 123, excluding the president. Seki had bureaucrats present at five 2024 fundraisers, first told the Diet there were two, then found three more, and said he will stay. Takaichi said he had “fulfilled his responsibility to explain.” The last Senate censure that passed was against Abe in June 2013. It did not remove him either. Matsuyama said the LDP would now try to pass the food-tax bills. The minister is still at the desk.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/92778",
      },
      {
        id: "tokyo-cpi",
        title: "Tokyo core CPI: 2.9%, a 16-month high",
        body: "Tokyo’s core consumer prices, fresh food out, rose 2.9% year on year in November, from 2.6% in October, the fastest since July 2025 and a third month above the Bank of Japan’s 2% target. Electricity bills jumped 9.5%, city gas 13.7%, kerosene 15.5%, the internal affairs ministry said. Markets still treat the December 17–18 meeting as live for a hike from 1.25%. Nationwide November CPI is due on the 18th, the second day of that meeting. The print is the argument for a cut and for a hike in the same week.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/92777",
      },
      {
        id: "ai-law-penalties",
        title: "The AI-law outline adds orders, an incident report, and penalties",
        body: "A government AI strategy panel circulated a draft amendment on Friday, Jiji reported. The May 2025 law is still mainly a promotion statute: investigate, guide, not much else. The outline would require providers of advanced AI services to take measures against cyberattacks — Jiji said the names in mind are OpenAI and Anthropic — and to report serious incidents. The state would get recommendations, orders, and the power to punish firms that ignore the orders. The government wants the bill finalised early and sent to the Diet. Penalty details are not in the Saturday file. The current law can ask. The draft wants to be able to fine.",
        sourceLabel: "The Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/11/28/japan/politics/japan-revise-ai-law-penalties/",
      },
      {
        id: "nikkei-friday",
        title: "The Nikkei closed Friday at 58,711.11; New York was still shut",
        body: "The Nikkei 225 rose 2.11% to 58,711.11; the Topix gained 1.73% to 3,815.20. US cash markets were closed for Thanksgiving, so the cues were thin: a scoop of recently battered AI names, and domestic-demand stocks. Nomura’s Maki Sawada said the firmness has been in defensives and domestic demand, on fiscal 2026 profit estimates. The index had dropped 7.7% last week on AI-infrastructure costs and chip-sale restrictions. Socionext led, up 12.56%; Recruit fell 3.16%. One hundred and sixty advancers, 64 decliners. Tokyo is closed until Monday. The close is three days old and still the last print.",
        sourceLabel: "Arab News / Reuters",
        sourceHref:
          "https://www.arabnews.jp/en/business/japans-nikkei-extends-weekly-gain-as-investors-scoop-up-battered-ai-shares-3001642",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "29 Nov 2026",
    lede:
      "Lee broke ground on GS’s 2.4-gigawatt campus in Donghae; the NIS would only say it is monitoring a possible Kim trip to China; party sources handed Choi Min-hee a two-year freeze; the KOSPI closed Friday at 4,915.68; and the exchange posted a profit carve-out for the market-cap delisting rule.",
    stories: [
      {
        id: "lee-donghae",
        title: "Lee in Donghae: 2.4 GW, ₩120tn, a “silent war”",
        body: "President Lee Jae Myung attended GS Group’s groundbreaking on Saturday for an AI data-center campus in Donghae, Gangwon, one of the three megaprojects announced in June. Cheong Wa Dae called it the first megaproject in the province and said it would be among Asia’s largest AI infrastructure sites. Two phases of 1.2 GW each; the Donghae site is phase one, aimed at 2029. GS put the whole project at up to ₩120tn ($89.79bn), GPUs and memory included. Lee called the AI race “a silent war at the national level” and said the government would “mobilize all its capabilities.” Huh Tae-soo and science minister Bae Kyung-hoon were there. The campus is a hole in the ground. The number is 2029.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261128001551315",
      },
      {
        id: "nis-kim-china",
        title: "The NIS is “monitoring” a Kim trip that Cheong Wa Dae says Xi did not mention",
        body: "Asked Saturday about reports that Kim Jong-un’s next China visit could be imminent, the National Intelligence Service told Yonhap: “We are monitoring various developments.” Cheong Wa Dae said Friday that Xi Jinping, in Shenzhen last week, made “no mention to the effect reported by the media,” and that Seoul is watching North Korea–China ties and wants any exchanges to serve “peaceful coexistence.” Kim was in Dandong on 24 October with Wang Huning; Kim Song-nam was in China earlier this month. Trump did not meet Kim on the APEC sidelines. Xi is due in Miami for a G20 session with Trump on 14–15 December. The agency did not confirm a date. It also did not deny one.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261128000700315",
      },
      {
        id: "choi-min-hee",
        title: "Choi Min-hee: sources say two years; the chair would not name the sanction",
        body: "The Democratic Party’s ethics committee on Friday took “severe” action against Supreme Council member Choi Min-hee over remarks that Lee, as party leader, had opposed Yoon’s impeachment, and over calling journalists “a pack of hyenas.” She has since said she was mistaken. Lee Chang-hwan, the panel chair, would not name the sanction — party rules, he said, do not allow it — but listed four: warning, suspension from duties, suspension of membership, expulsion. Multiple sources told Yonhap it is a two-year membership freeze, which, if final, would keep her off the DP ticket in 2028. Choi wrote on Facebook that she would ask for a review; she has seven days from notice. Lee Sung-yoon, on Jung Chung-rae’s side of the Supreme Council, said the referral came three days after the inspection despite public apologies. Saturday’s Korean papers led on the split. The chair still has not put the two years on the record.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261127004552315",
      },
      {
        id: "kospi-friday",
        title: "KOSPI 4,915.68, +4.34%; the ₩10tn fund is still a next-week meeting",
        body: "The index added 204.47 points on Friday to 4,915.68. Foreigners bought a net ₩1.13tn, institutions ₩238.8bn; individuals sold ₩1.78tn. Samsung Electronics rose 4.55% to ₩179,100; SK hynix 5.41% to ₩1.11m. The won was at 1,337.9 per dollar at 3:30 p.m., from 1,342.7. Authorities last week raised buyback limits and are due to meet next week on expanding the ₩10tn ($7.5bn) market-stabilisation fund. Kiwoom’s Han Ji-young said the rebound may stay limited until money is actually injected. Seoul is shut until Monday. The close is the last print; the fund is still an agenda.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261127004851320",
      },
      {
        id: "krx-delisting",
        title: "KRX posted a profit carve-out for the market-cap delisting rule",
        body: "The Korea Exchange said Sunday it will ease the rule that sends a firm to administrative-issue status after 30 straight sessions under the market-cap floor. Under the proposal, that designation would not apply if pretax profit from continuing operations exceeds ₩3bn ($2.2m) for a KOSPI name or ₩1bn for KOSDAQ, even if the cap is still short. Courts had granted injunctions to some listed companies that challenged the old test. Yonhap’s English file also printed an effective date of 1 January 2026, which is already in the past; the thresholds are on the page, the year is not used here. The floor stays. Profit is the new door.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261129001400320",
      },
    ],
  },
];
