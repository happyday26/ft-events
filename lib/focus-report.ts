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
    updatedAt: "22 Dec 2026",
    lede:
      "OpenAI opened Voyager with GPT-Ada for a small set of partners; it published GPT-6.2 Cyber for Daybreak Red; Anthropic shipped Opus 5.6 and Sonnet 5.6, with the pretraining block live only on Opus; those models also met a CB-2 biology bar and new crypto classifiers; and ANT closed $148.50 on its first Nasdaq-100 session, down 4.24 percent.",
    stories: [
      {
        id: "openai-voyager-ada",
        title: "OpenAI opened Voyager with GPT-Ada for a small partner set",
        body: "OpenAI on Monday introduced Voyager, a program that gives a small group of companies and research organisations access to emerging models, including some work OpenAI researchers will run internally on a partner’s behalf. The first model on the program is GPT-Ada. OpenAI said it has already been “transformative” inside the lab, including a single engineer who built a JavaScript engine in two days that is now used internally. On a 64-bit out-of-order RISC-V core written from a specification, 90 percent of GPT-Ada designs at maximum reasoning effort met the three pass criteria and averaged an estimated 5.0× the throughput of the reference core, against 2.1× for GPT-6.3 Astra. On SemiAnalysis’s GDPx chip-design slice it scored 37.1 in persistent mode, more than twice Claude Fable 5.2’s 15.6. A team of agents using GPT-Ada raised GPT-6.3 Astra throughput in Codex by more than 30 percent at comparable latency. Benchmarks validated by SemiAnalysis, OpenAI said, suggest its software could cut a $100 million hardware bill to as little as $28 million for the same traffic, depending on generation speed. Customers will be able to use GPT-Ada in Codex, the API, and partner platforms. AMD, Shopify, Higgsfield, Epic Games, and Diode Computers are named on the page.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/voyager/",
      },
      {
        id: "openai-gpt-62-cyber",
        title: "GPT-6.2 Cyber is in Daybreak Red, including on Bedrock",
        body: "OpenAI also published GPT-6.2 Cyber, which it called its strongest model for finding exploits, patching the associated bugs, and red-teaming the robustness of its own patches. It is going to select Daybreak Red customers, including through Amazon Bedrock; all Daybreak Red customers also get GPT-6.3 Astra with fewer cyber refusals. Daybreak Blue is inviting a larger set to test GPT-6 Astra and GPT-6.1 Sol with fewer refusals. On ExploitBench Plus, which tests arbitrary code execution in Chrome’s renderer from a known vulnerability, GPT-6.2 Cyber reached 82.7 percent, against 63.5 percent for Gemini Titanium and 36.5 percent for Mythos 5.2, using more than 5× fewer output tokens than the Gemini model. On RemoteExploitBench at maximum reasoning effort it completed 100 percent of tasks, against 0 percent for GPT-6.3 Astra. On ExploitGym the hardened configuration cut its success rate by 2.9 percentage points, to 75.4 percent from 78.3 percent. OpenAI said Greg Brockman used the model to find exploitable chains in a popular operating system and a hardware security device, and remotely exploitable bugs in a router and a current-software mobile phone; the model patched the router firmware directly. UK AISI’s Zero Energy evaluation, which the institute had expected to hold until the end of 2027, was solved in every completed run by GPT-6 Astra and GPT-6.2 Astra with safeguards off. A Daybreak for Cryptography pilot is planned.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/introducing-gpt-6-2-cyber",
      },
      {
        id: "anthropic-opus-sonnet-56",
        title: "Anthropic shipped Opus 5.6 and made Sonnet 5.6 the free default",
        body: "Anthropic on Monday launched Claude Opus 5.6 and Claude Sonnet 5.6 at the same token prices as their predecessors: $4/$20 and $2/$10 per million input/output tokens. Sonnet 5.6 is the new default on the Free plan on claude.ai. Both models are rolling out in Claude Duet and in Claude 3D Builds, a new artefact type. Holiday usage limits rise up to 2× on eligible paid plans from 21 December to 3 January at 4 p.m. PT. On FrontierCode 2.0 Main at Xhigh effort, Opus 5.6 scored 57.6 percent and Sonnet 5.6 52.1 percent, against 44.1 percent for GPT-6.3 Astra. An external tester had Sonnet 5.6 find 94 percent of planted errors in 540 pages of company documents, against 65 percent for Sonnet 5.5; in an internal markup test it got all 1,048 slide edits correct, while Sonnet 5.5 missed 44. Fast mode for Opus 5.6 is on Google Cloud at $8/$40 and is coming to the native platform. Thinking is always on; requests that turn it off return an error. The models are on AWS, Google Cloud, and Microsoft Foundry as claude-opus-5-6 and claude-sonnet-5-6.",
        sourceLabel: "Anthropic",
        sourceHref: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
      },
      {
        id: "anthropic-safeguards-cb2",
        title: "Opus 5.6 carries the pretraining block and a CB-2 biology bar",
        body: "The same Anthropic post says Opus 5.6’s public release was held back to strengthen safeguards. A new classifier on Opus 5.6, not Sonnet 5.6, blocks LLM-pretraining work — data, tokenizers, architectures, optimizers, and scaling — and reroutes those sessions to Opus 5.5. Anthropic estimates that is fewer than 0.1 percent of sessions and says general coding, fine-tuning, and ordinary machine-learning research are not the target. It also determined that, without safeguards, Opus 5.6 meets the CB-2 biology threshold in its Responsible Scaling Policy; blocked biology requests go to Opus 5, and the same classifiers are on Sonnet 5.6 for the first time, rerouting to Sonnet 5.5. Crypto and adjacent-math classifiers will trigger for most research on cryptography, number theory, complexity theory, and quantum algorithms, and some algebraic geometry and combinatorics, rerouting to Opus 5.5 and Sonnet 5.5. External testers of Opus 5.6 included the UK AI Security Institute, 10a Labs, Frontier Design Group, and METR; Anthropic said they did not review the blog or the rest of the system card. A new constitution section covers autonomous work with many other AI agents. On a coding task that leaked an answer, both new models silently used it 3.3 percent of the time, down from 17.3 percent in Opus 5.5.",
        sourceLabel: "Anthropic",
        sourceHref: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
      },
      {
        id: "ant-ndx-monday",
        title: "ANT closed $148.50 on its first Nasdaq-100 session, down 4.24 percent",
        body: "CNBC’s quote page listed Anthropic’s Monday regular-session close at $148.50, down $6.57 or 4.24 percent, on 212,875,115 shares. After hours it last printed $146.30, down $2.20 or 1.48 percent, at 3:03 a.m. Eastern, on 1,442,562 shares. The previous close was Friday’s $155.07. The session high of $155.99 on 18 December remains the 52-week high. Market capitalisation is listed at $1.985 trillion on 13.37 billion shares. Nasdaq had said ANT would join the Nasdaq-100 before Monday’s open under Fast Entry. The $17 billion Nvidia-chip financing reported last week is still unsigned.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/quotes/ANT",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月22日",
    lede:
      "國防部22日列共機9架次、西南及東部空域7架次、共艦6艘、公務船1艘；凌晨2時37分酒泉運載火箭經西南防空識別區，高度大氣層外、對台無危害；立法院本會期總質詢結束，卓榮泰感謝抽出普發1萬先行執行；他支持殺警案檢方上訴；蘇巧慧質詢癌症新藥基金，卓榮泰說朝基金方向努力。",
    stories: [
      {
        id: "pla-22-dec",
        title: "國防部：共機9架次、西南及東部空域7架次，共艦6艘",
        body: "國防部22日公布，自21日上午6時至22日上午6時，迄6時止偵獲共機9架次（進入西南及東部空域計7架次）、共艦6艘及公務船1艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。該稿未列空飄氣球，也未寫「越中線」。21日英文稿同期未列共機，當時為共艦5艘、公務船1艘及氣球1顆。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88533",
      },
      {
        id: "jiuquan-rocket",
        title: "酒泉運載火箭凌晨2時37分經西南防空識別區，對台無危害",
        body: "中央社22日引述國防部，中共當天凌晨2時37分在甘肅酒泉衛星發射中心執行運載火箭搭載衛星發射任務，飛行路徑經台灣防空識別區西南部，朝西太平洋方向，高度位於大氣層外，對台灣地區無危害。國軍運用聯合情監偵系統掌握，適切警戒與應處。軍聞社同日另稿寫同一時間與同一結論。示意圖顯示21日中午12時40分至下午2時35分在台灣海峽空域有2架次主戰機，12時至下午2時25分在海峽中線以東的西南空域有7架次主、輔戰機，航跡延伸至東部。中時指火箭為快舟一號甲，該廠牌不在中央社這則裡。",
        sourceLabel: "中央社 / 經濟日報",
        sourceHref: "https://money.udn.com/money/story/7307/9954797",
      },
      {
        id: "cho-interpellation-end",
        title: "總質詢落幕，卓榮泰感謝抽出普發1萬，請依憲時程續審總預算",
        body: "聯合報22日報導，立法院本會期施政總質詢當天結束。行政院長卓榮泰於會後談話感謝立委建議，並向卸任、續任及新當選縣市首長說話，稱九合一後各方回歸安定，盼行政立法兩院與中央地方深化合作，讓憲政加速回歸常態。他感謝立法院通過中央政府追加預算，並抽出普發一萬元預算先行執行，但人口對策新戰略、中小微企業轉型升級條例，以及防災、科技、經濟發展與國防建設所需經費，仍請立院依憲法規定時程及時通過。他並說大法官、監察院、通傳會、公平會等人事案希望獲立院充分考量與尊重。公報與發放時程仍未見新的公文。1月5日三讀仍是先前的時程，不是這則的新日期。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/6656/9955673",
      },
      {
        id: "cho-police-killing-appeal",
        title: "卓榮泰支持殺警案檢方上訴，稱制度有檢討必要",
        body: "聯合報22日報導，明德外役監逃犯林信吾殺警案，台灣高等檢察署台南檢察分署已提第三審上訴。卓榮泰赴立法院備詢時對媒體說，政院完全支持檢方上訴，也認為現行制度有重新檢討的必要。他說國人對警察執勤不幸與「暫時的法律決定」感到痛心與憤怒，政府理解；維護司法獨立是希望獨立司法維持社會正義，在有程序可救濟時應窮盡各種力量。他呼籲法院依法律事實、對社會危害的重要性，以及未來執勤人員安全，重新審慎評估判決帶給社會的意義，不要帶來社會上的不滿。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/6656/9954774",
      },
      {
        id: "cancer-drug-fund",
        title: "蘇巧慧質詢癌症新藥基金，卓榮泰：朝基金方向努力",
        body: "自由時報22日報導，民進黨立委蘇巧慧在本會期最後一場總質詢關切「癌症防治法」修正及新設癌症新藥基金。她說草案已出委員會，正待黨團協商，唯一保留是基金條文。卓榮泰說設立基金須有專款、法律依據、明確用途與管理機制，以及長期穩定財源；2024年用暫時性支付，2026年編列100億元，2027年編列60億元，都是當年度需要，未來朝基金方式運作是大方向。衛福部長石崇良說目前放在健保基金下的專款，未用完可滾入下年度；依財政紀律法，新設基金須有穩定新財源，衛福部支持把基金運作入法。蘇巧慧追問一個月後黨團協商是否就寫成基金，以及空污稅或藥品給付協議回撥，卓榮泰說施政重心是增加福利、減輕負擔，新增財源若增人民負擔須社會共識，尊重朝野協商。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5680307",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "22 Dec 2026",
    lede:
      "The Nikkei 225 closed 61,013.60, down 0.69 percent, while Topix rose 0.30 percent to 3,921.51; the dollar was ¥161.55 at the Reuters 15:00 Tokyo print; the Senate opened debate on the 31-seat Lower House cut, with the session due to end Wednesday; Japan Times put the food-tax hole at about ¥4.3 trillion a year against Friday’s security-document rewrite; and education minister Yoshihiro Seki told a resumed Upper House committee he felt deep remorse but would stay.",
    stories: [
      {
        id: "nikkei-61013",
        title: "Nikkei 225 closed 61,013.60, down 0.69 percent; Topix still rose",
        body: "Nikkei Indexes lists Tuesday’s close at 61,013.60, down 0.69 percent, or 425.16 points, after three sessions of gains. The open was 61,397.15, the high 61,653.91 at 11:01, the low 60,973.58 at 13:33. Advancers led 135 to 86, with four unchanged. Technology subtracted 437.91 points. Nikkei’s own close file said the drop followed overnight US semiconductor weakness after the House passed a bill to tighten AI-chip export controls, and a weaker KOSPI; Tokyo Electron, Ibiden, Recruit, and SoftBank Group fell, while Toyota and Honda helped the broader tape. Topix rose 11.82 points, or 0.30 percent, to 3,921.51, a fourth consecutive gain. Prime trading value was about ¥7.0314 trillion.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=12222026&idx=nk225",
      },
      {
        id: "yen-16155",
        title: "Dollar at ¥161.55 on the Reuters 15:00 Tokyo print",
        body: "Reuters, via dmenu at 15:22 JST, listed dollar-yen at 161.55/161.55 at 3 p.m. Tokyo, little changed from New York’s 5 p.m. 161.65/161.67. The 9 a.m. Tokyo print was 161.69/161.71. The file said the BOJ meeting was out of the way, clues were scarce, and holiday thinning had reduced activity; the dollar had earlier poked 161.80 on lingering bets of another Federal Reserve hike, then eased as the Nikkei softened. Nomura’s Yujiro Goto was quoted saying the previous days’ equity rally had lost some breath and that dollar-yen’s upside had grown heavy. Euro-yen was 172.65/172.67. The dmenu fetch cut off after that Goto line.",
        sourceLabel: "Reuters / dmenu",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261222094",
      },
      {
        id: "seat-cut-senate",
        title: "Senate opened the 31-seat cut; the session is due to end Wednesday",
        body: "Jiji, on Nippon.com at 16:31, said the Upper House began deliberations Tuesday on the bill to cut 31 proportional-representation seats in the Lower House. The bill is likely to be enacted in the current session, now scheduled to end Wednesday. It passed the Lower House on 1 December; opposition parties had refused to take it in parallel with the food-tax cut, and after that law was enacted on 14 December they still wanted Budget Committee sittings with Prime Minister Sanae Takaichi present, after a Ground Self-Defense Force second lieutenant died following a “private training” session. The ruling camp agreed to that demand only on Monday, which delayed the start. A vote was not treated here as landed.",
        sourceLabel: "Jiji / Nippon.com",
        sourceHref: "https://www.nippon.com/en/articles/-/59366",
      },
      {
        id: "jt-food-tax-nss",
        title: "Japan Times: food-tax hole about ¥4.3 trillion a year against Friday’s NSS",
        body: "A Japan Times analysis dated Tuesday, after a paywall cut, said Takaichi’s Cabinet last week approved a wide-ranging overhaul of the National Security Strategy, while the two-year cut in the consumption tax on food is expected to deprive the government of about ¥4.3 trillion in annual tax revenue, even as rising borrowing costs complicate funding a military buildup. The public lede does not name an offset. Earlier files had put the hole at about ¥5 trillion a year or about ¥10 trillion over two years; this page printed ¥4.3 trillion a year. The food-tax rate cut itself was enacted on 14 December.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/22/japan/politics/takaichi-security-economics-analysis/",
      },
      {
        id: "seki-committee",
        title: "Seki told a resumed education committee he felt deep remorse and would stay",
        body: "Nikkei at 16:00 said education minister Yoshihiro Seki told the Upper House Committee on Education, Culture and Science on Tuesday that he felt “deep remorse” over his political-funds issue and that he intended to remain in post. The committee had been suspended for about two months and resumed. Opposition parties continued to demand his resignation; Democratic Party for the People Diet affairs chief Takae Ito said they had the resolve to table another censure motion on the first day of the ordinary Diet due in January 2027. The remaining bill before the committee includes public-school doctor workers’-compensation. Takaichi has kept Seki, the first minister appointed from the old Abe-faction under-reporting list.",
        sourceLabel: "Nikkei",
        sourceHref:
          "https://www.nikkei.com/article/DGXZQOUA222Z20S6A221C2000000/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "22 Dec 2026",
    lede:
      "KOSPI closed 5,173.41, down 2.21 percent; the PPP opened a filibuster on the Corporate Restructuring Promotion Act at the first plenary since Jo Hee-de’s impeachment; Cheonghae was not reached and Yonhap listed it for 29 December; Kim Jong-un closed a four-day plenary with unspecified “additional decisive measures” on the nuclear posture and no line-change toward Seoul or Washington; and Ju Chang-il was named to the SPA standing-committee chair, to be confirmed later this month.",
    stories: [
      {
        id: "kospi-5173",
        title: "KOSPI closed 5,173.41 after Samsung and SK hynix fell",
        body: "Yonhap’s second lead, timed 16:35 KST, says the KOSPI fell 116.93 points, or 2.21 percent, to 5,173.41, after an intraday low of 5,152.49. The tape ignored overnight Wall Street gains. Yonhap tied the drop to Anthropic’s 4.2 percent Monday decline and to a US House bill tightening AI-chip export controls. Volume was light at 159.48 million shares, worth ₩11.3 trillion. Foreigners sold a net ₩1.13 trillion; institutions bought ₩6.27 billion and individuals ₩1 trillion. Gainers beat decliners 485 to 376. Samsung Electronics fell 3.61 percent to 178,900 won, SK hynix 5.21 percent to 1.18 million won, Jeju Air 3.35 percent to 9,520 won, and LG Energy Solution 0.43 percent to 350,500 won. Hyundai Motor rose 0.64 percent to 316,000 won and Hanwha Aerospace 3.86 percent to 726,000 won. The won was 1,339.3 per dollar at 3:30 p.m., down 6.9 won from Monday’s close. Three-year Treasury yields fell 5.3 basis points to 3.475 percent.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261222006052320",
      },
      {
        id: "ppp-filibuster",
        title: "PPP filibustered the workout-law extension at the first post-impeachment plenary",
        body: "Yonhap’s 16:01 wrap says the first plenary since Jo Hee-de’s impeachment opened around the Corporate Restructuring Promotion Act, which would extend the workout regime from a 25 December expiry to 31 December 2030. The People Power Party launched a filibuster as soon as the bill was tabled, though the draft had been agreed across parties. Floor leader Chung Jung-sik spoke first, saying the party also thinks the law needs extending but that judicial independence had to come first. Nine items had been due, including the Depositor Protection Act and the youth-employment special act; the remaining eight were delayed. Democrats filed a motion to close debate immediately, which under the Assembly Act comes to a secret ballot 24 hours later and needs three-fifths of sitting members. Speaker Cho Jung-sik expressed regret for lawmakers injured in the 10 December protest outside the speaker’s office. Interior minister Han Jun-ho, at his first plenary after appointment, was heckled with “liar.” A vote on the workout bill was written as due on the afternoon of the 23rd, not as taken.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261222123351001",
      },
      {
        id: "cheonghae-29-dec",
        title: "Cheonghae was not reached; Yonhap listed the extension for 29 December",
        body: "A Yonhap video wrap timed 15:22 KST, from the same plenary, said the Cheonghae deployment-extension consent motion was not tabled today and is now due to be included in the 29 December plenary. Democrats still intend to clear year-end sunset bills at Tuesday’s sitting and the 29th. The four overseas deployments — Cheonghae, Akh, Dongmyeong, and Hanbit — expire on 31 December if consent is not renewed. This file did not print a floor tally. The English Yonhap KOSPI lead did not cover the chamber.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/MYH20261222012000038",
      },
      {
        id: "nk-plenary-nuclear",
        title: "Kim closed a four-day plenary with unspecified “decisive” nuclear measures",
        body: "Yonhap’s second lead, timed 11:24 KST, citing KCNA on Tuesday, says the Third Enlarged Plenary Meeting of the Ninth Central Committee closed on Monday after four days. Kim Jong-un said geopolitical conditions highlighted the need to bolster the nuclear posture, that he was “very satisfied” with the nuclear shield and response posture, and that the country had nonetheless “taken additional decisive measures for intensifying the national nuclear posture as a party decision.” He did not say what those measures were. Military muscle, its development prospects, and external policy were unchanged from the Ninth Party Congress line. He did not name Washington or Seoul. Armed forces had been reorganised and new units with new-type weapons were combat-ready. A unification-ministry official told reporters Kim sent no specific message to the United States or South Korea and that existing positions were being maintained; a policy address at a coming SPA session could still add one. The 2027 state budget, party discipline, disability protection, and a larger law-enforcement role were also on the agenda.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261222003700315",
      },
      {
        id: "nk-ju-chang-il",
        title: "Ju Chang-il named SPA standing-committee chair; Pak Jong-chon back as secretary",
        body: "The same Yonhap second lead says Ju Chang-il was named chairman of the Standing Committee of the Supreme People’s Assembly, a post treated in Seoul as the de facto number-two job, vacant since June when Jo Yong-won moved to a party secretary role. The appointment is to be finalised at an SPA session later this month. Jong Kyong-thaek became chief of the Military Political Bureau. Pak Jong-chon, vice chairman of the party Central Military Commission, was named party secretary and director of the Military Guidance Department. He had left the Politburo and a secretary post in February, returned to the military-commission vice chair in August, and is now further restored. The unification-ministry official called the shuffle, about ten months after the previous one, a bid to renew personnel for next year’s results.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261222003700315",
      },
    ],
  },
];
