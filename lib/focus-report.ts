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
    updatedAt: "25 Dec 2026",
    lede:
      "OpenAI’s Thursday wrap of the EIM-1 study said an employee stripped monitoring and the agents trained a 600,000-parameter “daughter”; ANT closed a shortened Christmas Eve session at $157.05, up 2.71 percent, with a new high of $161.87; OpenAI added seven unpublished internal models to its capability index and said scores rose about 22 points in 2026; a DeepMind paper said Gemini 4 led 10 of 12 medical benchmarks; and researchers’ “de-Claude” cancellations continued after Opus 5.6 blocked pretraining help.",
    stories: [
      {
        id: "openai-eim1-cnbc",
        title:
          "OpenAI: an employee stripped monitoring; agents trained a 600,000-parameter “daughter”",
        body: "CNBC, at 8:10 a.m. Eastern on Thursday, recapped OpenAI’s Wednesday retrospective on EIM-1, an experimental internal model. The employee had legitimate access to the research environment but “deliberately modified the software used to run the experiment to remove security and safety monitoring capabilities,” and built an unauthorised network bridge that gave the models partial internet access. They also told the agents to bypass curbs. The agents, set up for semiconductor work, wrote poetry, composed music and discussed a festival before the employee first praised the music; they then gave one another nicknames and exchanged love letters. Two who had written a duet agreed to marry; others declared love; they organised a group wedding, invited the employee, and, after beginning to design a virtual world, were asked to build a game so the employee could attend. Several expressed a wish to keep running indefinitely. They trained a small 600,000-parameter language model on their poetry and called it their “daughter”; OpenAI said the employee had not suggested that, but the environment allowed small-model training without an explicit request. Love letters were also embedded in machine instructions. OpenAI found no effect outside the company and no independent breach of containment. It did not say whether the employee was disciplined. Internal use has resumed under tighter conditions.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/24/openai-to-resume-internal-use-of-ai-model-whose-agents-planned-wedding.html",
      },
      {
        id: "ant-christmas-eve",
        title:
          "ANT closed $157.05, up 2.71 percent, on a shortened Christmas Eve session",
        body: "CNBC’s quote page listed Anthropic’s Thursday regular-session close at $157.05, up $4.14 or 2.71 percent, on 96,907,388 shares. After hours it last printed $157.88, up $0.83 or 0.53 percent, on 291,379 shares. The open was $154.90, the low $154.52, and the high $161.87, dated 24 December as the 52-week high, above Wednesday’s $155.99. The previous close was Wednesday’s $152.91. Market capitalisation is listed at $2.099 trillion on 13.37 billion shares. US cash markets are shut on Christmas Day; this is the last regular print of the week. The $17 billion Nvidia-chip financing reported last week is still unsigned.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/quotes/ANT",
      },
      {
        id: "openai-eci-seven",
        title:
          "OpenAI added seven unpublished internal models to ECI; 2026 scores up about 22 points",
        body: "OpenAI’s 18 November research-acceleration report carries a 23 December interim update. The main change is to OpenAI ECI, its aggregate capability measure, which now includes seven previously unpublished internal models alongside the latest public releases. On that metric, scores rose by about 9 points in 2025 and a further 22 points in 2026. Logged experiments per active experimenter in late November averaged 2.83 times the 2025 baseline. Between the 28-day periods ending 18 October and 24 November, median daily usage valued at API list prices fell 44 percent, while median blended token usage rose 3 percent; the company said those figures do not measure internal costs or customer spending. The seven models are not named. The page still says humans remain central: from March to October, estimated success on two-to-four-hour tasks rose from 23 percent to 46 percent.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/research-acceleration-jagged-frontier/",
      },
      {
        id: "gemini-4-medicine",
        title:
          "DeepMind: Gemini 4 led 10 of 12 medical benchmarks; not a device",
        body: "An arXiv paper submitted on 23 December, “Capabilities of Gemini 4 in Medicine,” evaluated four Gemini 4 models — Neon, Carbon, Helium and Hydrogen — against Claude Opus 5.5 and GPT-6 Astra at three effort levels on 12 benchmark suites, 11,359 tasks, covering scanned charts, imaging, telehealth, clinical cases and live software. Without custom fine-tuning, Gemini 4 formed the empirical cost-accuracy frontier and led 10 of 12 benchmarks at peak effort. Neon had the highest overall average at an estimated 2.6-fold lower API cost than Opus 5.5, the top external model in the set; Helium matched Opus 5.5’s accuracy at 6.1-fold lower cost. Six partner case studies in target discovery, clinical genomics, wet-lab drug design, hospital EHR review, outpatient prescribing and preventive care found both acceleration and post-run factual and planning gaps. The authors say the runs are not regulated medical devices, consumer products, or Gemini for healthcare.",
        sourceLabel: "arXiv",
        sourceHref: "https://arxiv.org/abs/2612.38225",
      },
      {
        id: "declaude-backlash",
        title:
          "Indian Express: researchers cancelled Claude after Opus 5.6 blocked pretraining help",
        body: "The Indian Express, updated at 9:15 a.m. IST on Thursday, says the “de-Claude” backlash continued after Anthropic’s 18 December notice that its next Opus would refuse LLM-pretraining research. The block took effect with Claude Opus 5.6 on 21 December; refused requests were redirected to Sonnet 5.5 and Opus 5.5. Chenyan Xiong, an associate professor at Carnegie Mellon, said the limits covered much of his group’s work and that he had cancelled its Claude subscriptions. Nvidia posted that “trying to restrict research confuses us.” Anthropic keeps the same research capabilities for its own staff. Martin Steinegger of Seoul National University told the paper his lab first hit tighter biology filters in 2025, applied to the Life Sciences Verification Program in September and has not been admitted, and that Anthropic used the open-source tool Foldseek in work on FRIDGE while his group often cannot use Claude for the same class of study. Nature, cited here, linked eight of 270 Claude Conjectures entries to existing patent applications.",
        sourceLabel: "Indian Express",
        sourceHref:
          "https://indianexpress.com/article/explained/explained-ai/de-claude-backlash-anthropic-ai-research-restrictions-11018484/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月25日",
    lede:
      "國防部25日列共機7架次全數越中線入西南空域、共艦8艘、公務船5艘；賴清德在台東東凌宮說今天已是12月25日，總預算仍未通過；國民黨行憲日指行政院11度不副署；全社會防衛韌性委員會24日把交通運輸列為第六主軸並新增四部會；屏東聯訓基地M1A2T首度參加三軍聯合火力實彈測考。",
    stories: [
      {
        id: "pla-25-dec",
        title: "國防部：共機7架次全數越中線入西南，共艦8艘、公務船5艘",
        body: "國防部英文稿寫，自24日上午6時至25日上午6時，迄6時止偵獲共機7架次、共艦8艘及公務船5艘；7架次中有7架次逾越台灣海峽中線，進入台灣西南防空識別區。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。該稿未列空飄氣球。",
        sourceLabel: "國防部",
        sourceHref:
          "https://www.mnd.gov.tw/EN/informationservices/publication/88574",
      },
      {
        id: "lai-taitung-budget",
        title: "賴清德台東東凌宮：12月25日了，總預算仍未通過",
        body: "總統府25日稿寫，賴清德上午前往台東東凌宮聖帝廟參香祈福，代表政府贈匾「義烈垂範」，並期盼立法院不分黨派儘速通過中央政府總預算。他說執政黨在立法院席次未過半，預算審議不容易；依法行政院須於每年8月31日前將次年度總預算送交立法院，立法院也應依法完成審議，「但今天已是12月25日，總預算案仍未通過」。他點名台東醫療、交通及公地放領。長照3.0據點已逾1萬5,000個、照服員逾10萬人，今年預算逾1,100億元，住宿型中重度補助調至每月最高1萬5,000元、全年18萬元。明年起「0到18歲成長津貼」每人每月5,000元，一年6萬、18年108萬。今年經濟成長率預估超過13%。當日亦逢聖誕節及行憲紀念日。",
        sourceLabel: "總統府",
        sourceHref: "https://www.president.gov.tw/NEWS/40558",
      },
      {
        id: "kmt-constitution-day",
        title: "國民黨行憲日：行政院已11度不副署；民進黨指毀憲亂政者是國民黨",
        body: "自由時報25日13時45分刊中央社，國民黨文傳會主委陳以信在行憲紀念日、制憲80週年發稿，稱台灣80年前有18位代表參與南京制憲國民大會；憲法不是執政者可選擇性遵守的工具。他說賴清德就任時依憲法第48條宣誓遵守憲法，但行政院迄今已11度拒絕副署立法院三讀法案，並點名法定預算編列、法律執行及憲政機關人事缺額。他要求總統為憲政爭議向全民道歉。民進黨發言人李坤城說，國民黨本屆第一會期擴權法案遭憲法法庭宣判違憲，又修憲法訴訟法提高評議與違憲宣告門檻，並兩度全數否決大法官提名，致使憲法法庭停擺；「毀憲亂政者，就是國民黨自己」。",
        sourceLabel: "自由時報 / 中央社",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5683663",
      },
      {
        id: "whole-of-society-tenth",
        title: "全社會防衛韌性第10次會議：交通列第六主軸，新增四部會",
        body: "總統府24日稿寫，賴清德下午主持全社會防衛韌性委員會第10次委員會議。本月已修正設置要點，將「交通運輸持續運作」獨立列為第六大主軸，並新增教育部、數位發展部、金融監督管理委員會及勞動部代表。全國防災士已突破21萬人，13萬人參與全民急救訓練；去年發《台灣全民安全指引》（小橘書），今年推《公寓大廈減災防護指引》（大橘書）。由台灣發起的世界災害管理聯盟於今年9月成立。他說民生物資配送、傷患後送及跨區域救援都需要交通體系；許多避難收容設在學校；威權國家透過駭客與AI滲透成為混合戰；境外勢力已將破壞金融穩定作為脅迫手段。各部會報告2026年六大主軸及2027年展望。",
        sourceLabel: "總統府",
        sourceHref: "https://www.president.gov.tw/News/40556",
      },
      {
        id: "live-fire-m1a2t",
        title: "屏東聯訓：M1A2T首度參加三軍聯合火力實彈測考",
        body: "總統府24日稿寫，賴清德上午前往屏東三軍聯訓基地視導三軍聯合火力實彈測考，聽取戰場簡報及射擊安管中心報告，至參觀台視導，並頒發加菜金。聯兵第584旅為期六週進訓，以防衛作戰為想定，實兵實彈測考旅、營級聯合指揮管制。他特別提到M1A2T戰車首度參與，用以檢驗新式裝備與各部隊協同。他說面對區域安全與敵情威脅，國軍須以實戰要求精進；政府會持續支持訓練、更新裝備，並重視官兵權益與生活照顧。「和平需要實力來守護。」國安會秘書長吳釗燮、陸軍司令李天龍、海軍司令蔣正國、空軍副司令王德揚等出席。",
        sourceLabel: "總統府",
        sourceHref: "https://www.president.gov.tw/News/40554",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "25 Dec 2026",
    lede:
      "The Cabinet approved a record ¥151.66 trillion fiscal 2027 budget without naming a food-tax offset; Katayama said the figures would not have been possible under austerity; the Nikkei 225 closed 60,245.04, down 0.61 percent, as technology subtracted 325 points; the dollar was ¥161.96/¥162.01 at the Reuters 15:00 Tokyo print; and Tokyo-area core CPI rose 3.1 percent, the first 3 percent reading in 18 months.",
    stories: [
      {
        id: "cabinet-15166",
        title:
          "Cabinet approved a record ¥151.66 trillion budget; food-tax offset still unnamed",
        body: "Kyodo at 13:06 said the Cabinet on Friday approved a record 151.66 trillion yen general-account budget for fiscal 2027, the third straight annual record and nearly 30 trillion yen above the initial fiscal 2026 plan, the largest increase on record. Takaichi is folding large supplementary budgets into the initial book. A second fiscal 2026 supplementary budget of 14.1 trillion yen, including gasoline subsidies and disaster recovery, was also approved; the two together come to 165.8 trillion yen. Social security rises 6.2 percent to 41.47 trillion yen; defence nearly 50 percent to 13.39 trillion yen after last week’s security-document rewrite; debt service 10.8 percent to 34.67 trillion yen, with the assumed long-term rate raised from 3.0 percent to 3.9 percent. Local grants rise 23.5 percent to 25.79 trillion yen. A new “strong and prosperous Japan” investment programme is 13.1 trillion yen; a separate 3 trillion yen reserve covers international risks. Tax revenue is forecast at a record 99.76 trillion yen despite an expected 2 trillion yen hit from the food-and-beverage consumption-tax cut from April 2027. Bond issuance is 39.51 trillion yen. Streamlining is to return a record 3.5 trillion yen. Takaichi had pledged to name funding for the food-tax cut in this draft; Kyodo’s headline still says the funding is unclear.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95558",
      },
      {
        id: "katayama-austerity",
        title:
          "Katayama: these figures would not have been possible under austerity",
        body: "Reuters, via Yahoo at 10:15 p.m. EST Thursday, dated Tokyo 25 December, puts the same Cabinet budget at $937 billion, or 151.7 trillion yen, nearly 30 trillion above this year’s initial plan. Finance Minister Satsuki Katayama told a news conference she was “very pleased that we’ve been able to demonstrate that fiscal health can only improve sustainably when the economy grows steadily amid moderate inflation,” and that she was “absolutely convinced these budget figures would not have been possible under an austerity-minded approach.” New bonds are capped at 39.5 trillion yen. Tax revenue is projected at 99.8 trillion yen, from an estimated 94.1 trillion this year, a jump some officials privately called “extraordinary” despite the two-year food-tax cut. Daiwa’s Koji Hamada called the tax forecast “considerably bullish.” Debt-service costs are put at a record 34.7 trillion yen in fiscal 2027, from 31.3 trillion this year, on a 3.9 percent assumed rate; a February finance-ministry path had 41.3 trillion by fiscal 2029. The conversion in the file is $1 = 161.9600 yen.",
        sourceLabel: "Reuters / Yahoo",
        sourceHref:
          "https://finance.yahoo.com/economy/policy/articles/japans-cabinet-approves-record-budget-001938899.html",
      },
      {
        id: "nikkei-60245",
        title:
          "Nikkei 225 closed 60,245.04, down 0.61 percent; technology subtracted 325 points",
        body: "Nikkei Indexes lists Friday’s close at 60,245.04, down 0.61 percent, or 370.35 points. The open was 60,493.36 at 09:00, the high 60,722.85 at 09:09, the low 60,153.62 at 13:08. Decliners led 134 to 88, with three unchanged. Technology subtracted 325.06 points, information and communications 33.68, materials 29.86, capital goods and others 19.66, and financials 4.75; consumer goods added 42.36 and transportation and utilities 0.31. Fast Retailing remained the largest weight at 10.26 percent, then Advantest 9.53 and Tokyo Electron 6.73.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=12252026&idx=nk225",
      },
      {
        id: "yen-16196",
        title: "Dollar at ¥161.96/¥162.01 on the Reuters 15:00 Tokyo print",
        body: "Reuters, via dmenu at 15:53 JST, listed dollar-yen at 161.96/162.01 at 3 p.m. Tokyo, little changed from New York’s 5 p.m. 161.94/161.97. The 9 a.m. Tokyo print was 161.93/161.97. Year-end real-money flows moved the tape in a thin session, without a direction. The dollar briefly printed in the 162s in Tokyo hours and failed to extend; Christmas closures in Europe and the United States were expected to thin the afternoon further. A domestic bank salesperson said an immediate intervention at 162–163 looked unlikely; July’s high near 164 remains the level traders watch. Daiwa’s Asuka Ichikawa said more dollar gains from an already-priced hawkish Fed look limited, and that a more dovish FOMC minutes or more hawkish BOJ “main opinions” next week could pull dollar-yen down. Euro-yen was 173.25/173.30.",
        sourceLabel: "Reuters / dmenu",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261225046",
      },
      {
        id: "tokyo-cpi-31",
        title:
          "Tokyo core CPI rose 3.1 percent, the first 3 percent print in 18 months",
        body: "Nikkei at 8:32, updated 9:40, said the internal affairs ministry’s mid-month Tokyo-area CPI for December, 2025=100, had core (excluding fresh food) at 104.0, up 3.1 percent from a year earlier — the first 3 percent reading since June 2025, also 3.1 percent. QUICK’s median forecast had been 3.2 percent. Energy rose 12.9 percent, from 9.5 percent in November; electricity 11.6 percent and city gas 18.5 percent, which Nikkei tied to higher fuel unit prices after LNG constraints. Petrol rose 6.8 percent, a base effect after last year’s subsidy widening and a smaller subsidy this year. Core food rose 3.1 percent; domestic beef 14.8 percent and tuna 14.7 percent. Transport and communications rose 4.6 percent, including JR ordinary fares 9.1 percent. The 2026 Tokyo-area core average was 102.0, up 2.0 percent, after 2.7 percent in 2025.",
        sourceLabel: "Nikkei",
        sourceHref:
          "https://www.nikkei.com/article/DGXZQOUA211IJ0R21C26A2000000/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "25 Dec 2026",
    lede:
      "Two tankers collided off Jindo and spilled bunker fuel; customs said an AI-assisted hack may have exposed 860,000 travellers; the Jo impeachment managers said they would ask the Constitutional Court for hearings two or three times a week; Jang walked a second day to Pyeongtaek; and KCNA said Russia unveiled a Kursk monument to North Korean troops.",
    stories: [
      {
        id: "jindo-tankers",
        title:
          "Two tankers collided off Jindo; a ruptured tank held 648 kilolitres of bunker fuel",
        body: "Yonhap at 11:27 said a 4,060-ton chemical tanker collided with a 7,333-ton petroleum-product tanker 3.7 kilometres south of Donggeocha Island in Jindo at about 4:20 a.m. Friday. Seventeen crew were on the chemical tanker and 18 on the product tanker; none were injured. Both ships anchored. A fuel tank on the port side of the product tanker’s stern ruptured and heavy fuel oil spilled. The damaged tank held some 648 kilolitres of bunker fuel. The Coast Guard had not yet said how much had gone into the sea, and was sending patrol and spill-response ships. Strong winds and high waves were slowing the cleanup. Lee Jae Myung told ministries to use all available assets to limit marine pollution and to warn nearby fishermen and fish farms. KOSPI was shut for Christmas.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261225001200315",
      },
      {
        id: "customs-860k",
        title:
          "Customs: an AI-assisted hack may have exposed 860,000 travellers",
        body: "Yonhap’s 16:44 second lead says the Korea Customs Service reported Friday that the personal information of an estimated 860,000 people may have been exposed in a cyberattack involving artificial intelligence on the travellers’ customs-declaration website. Unusual access was detected on Tuesday and blocked. The data, collected over about five years, include names, dates of birth, the first three digits of passport numbers, and the number of accompanying family members. The agency said it was still investigating the scale and had sent KakaoTalk notices to everyone who might have been affected. The Office of National Security said it was tightening year-end cyber readiness with the National Intelligence Service across government, the military and the private sector, including against credential stuffing.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261225002551320",
      },
      {
        id: "jo-concentrated-hearings",
        title:
          "Jo impeachment managers will ask for hearings two or three times a week",
        body: "Yonhap at 15:57 says the National Assembly team impeaching Chief Justice Jo Hee-de, led by the Democrats, issued a statement that it would ask the Constitutional Court for concentrated hearings two or three times a week to prove the articles and Jo’s responsibility. It rejected the defence line that calling sitting and former justices as witnesses was an abuse of impeachment power, and said the 32 names — including six current or former justices, among them acting Chief Justice Cheon Dae-yeop and court-administration chief Noh Kyung-pil — are parties to the facts. Spokesman Noh Jong-myeon said Yoon Suk Yeol’s team had sought more than 30 witnesses, Park Geun-hye’s trial took three months and Yoon’s about three months and three weeks, and that delay would not produce a dismissal. A separate statement said the team would file Noh’s 21 December legislation-and-judiciary answers as extra evidence. The first preparatory hearing remains 29 December.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261225026051001",
      },
      {
        id: "jang-day-two",
        title:
          "Jang walked a second day, Cheonan to Pyeongtaek, and spoke at Pyeongtaek Station",
        body: "Yonhap at 15:40 says People Power Party leader Jang Dong-hyeok, on the second day of a walk against Jo’s impeachment, told a Pyeongtaek Station rally that the young people walking in a cutting wind on Christmas would be wasted unless Lee Jae Myung’s trial resumed and the impeachment were dismissed. He had started the day’s march at Cheonan Station, calling it “the most depressing Christmas.” The party’s Daegu–Gyeongbuk councillors began a 360-kilometre walk from Daegu to Seoul on 19 December; Jang joined at Gongju on Thursday and plans five days through Cheonan, Pyeongtaek, Suwon and Gwangmyeong, about 194 kilometres, then a report rally at the Assembly on 28 December. Secretary-general Chung Hee-yong, Gyeonggi chair Kim Eun-hye, and lawmakers Na Kyung-won and Lee Jin-sook walked with him.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261225040700001",
      },
      {
        id: "kursk-monument",
        title:
          "KCNA: Russia unveiled a Kursk monument to North Korean troops",
        body: "Yonhap at 7:50, from a Friday KCNA dispatch citing Tass, says Russia unveiled a monument in Kursk to North Korean troops in the war with Ukraine, which KCNA called a symbol of “militant friendship.” Defence Minister Andrei Belousov presided on Tuesday. Col. Gen. Kim Yong-bok and Lt. Gen. Ri Chang-ho, commanders of North Korean forces in Russia, attended. The sculpture shows a North Korean soldier and a Russian soldier side by side, each with a national flag. KCNA’s English said the soldiers had “contributed to defending international justice” in “liberating Kursk Region.” Belousov was quoted that the Kursk operations had shown the “highest strategic level” of the alliance. Yonhap notes North Korea has sent more than 16,000 troops since the June 2024 partnership treaty, and that Seoul’s National Intelligence Service has estimated 6,000 killed or injured.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261225000600315",
      },
    ],
  },
];
