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
    updatedAt: "19 Dec 2026",
    lede:
      "Anthropic will block pretraining research on the next Opus and slow how fast public Claude improves at LLM R&D; ANT closed up 12 percent and above $2 trillion, with Nasdaq-100 inclusion due Monday; OpenAI made GPT-Live-1.2 the default voice model with full-duplex video; a Delaware court approved Character.AI’s platform sale and Disney’s $20 million licence; and Google shipped Gemini Helium at $1.50 and $7.50 per million tokens.",
    stories: [
      {
        id: "anthropic-pretraining-blocks",
        title:
          "Anthropic will block pretraining research on the next Opus",
        body: "Sam McCandlish, Anthropic’s responsible scaling officer, said on Friday the next Opus model will refuse work on LLM pretraining data, tokenizers, architectures, optimizers, and scaling at all model sizes. Since Fable 5.2, the lab has also changed how it trains public models so they improve more slowly at that work, aiming to keep them from moving far beyond Opus 5.5. Coding and machine-learning on non-LLM systems are not the target; blocked requests will fall back to an earlier Claude, visibly. The worry is compute multipliers: ideas that can spread in papers, leaks, or job moves and cannot be recalled, and that a frontier model might find in hours what used to take experts more than a year. Internal research models do not have the limits. The next major pretraining run is delayed at least six weeks for weight security and alignment, and the lab is testing a 14-day wait before using a new frontier model on capabilities research. It wants waiting periods of perhaps 60–90 days written into law.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://www.anthropic.com/news/expanding-safeguards-ai-research",
      },
      {
        id: "ant-two-trillion",
        title: "ANT closed up 12 percent, above a $2 trillion market cap",
        body: "Anthropic shares closed up 12 percent on Friday, taking the company’s market capitalization above $2 trillion for the first time. It listed in November at about $1.8 trillion. CNBC says the stock has had only two down days since 25 November, and that it is expected to join the Nasdaq-100 when the market opens on Monday. Piper Sandler initiated coverage on Wednesday at overweight with a $170 target. The $17 billion Nvidia-chip financing reported this week is still unsigned; Anthropic declined to comment on those talks.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/18/anthropic-stock-ipo-market-cap.html",
      },
      {
        id: "gpt-live-1-2",
        title: "GPT-Live-1.2 listens, speaks, and sees at once",
        body: "OpenAI on Friday made GPT-Live-1.2 the default voice model for Plus, Pro, Business, and Enterprise users in ChatGPT, Codex, and Dots. It extends the full-duplex audio design to live video: the model processes speech and camera or shared-screen frames while it decides when to speak or to hand harder reasoning to a frontier model. Live video and screen sharing are on iOS and Android for those paid tiers. Free and Go users get GPT-Live-1.2 Quip, audio only. ChatGPT adds 15 voices, to 41 across 11 languages; the API adds 10, to 40, plus a speech_eagerness control. OpenAI says the model beat or tied every system it tested on four of five video benchmarks and four of five voice benchmarks. Advanced Voice Mode, retired earlier this month, no longer powers the camera. The model can still miss fast movement or misread small text.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/introducing-gpt-live-1-2",
      },
      {
        id: "character-ai-court",
        title:
          "Delaware court approved the Character.AI platform sale and Disney’s licence",
        body: "Character Technologies said the U.S. Bankruptcy Court for the District of Delaware approved the sale of the consumer platform — brand, site, apps, models, and certain other assets — to Smirks and Pangs Acquisition for more than $32 million in cash and other consideration. The court also approved Disney Worldwide Services’ $20 million purchase of a non-exclusive, perpetual licence to certain intellectual property and certain company claims. After the sale closes, Smirks and Pangs will keep the Character.ai name; most adult users should keep accounts, characters, and chat history. Under-18 accounts and data will not transfer, and the under-18 product will wind down. The sale itself is not yet complete. Colin Adams, the CEO, called it a result that meets safety and privacy standards.",
        sourceLabel: "Character.AI",
        sourceHref:
          "https://blog.character.ai/character-ai-receives-court-approval-for-sales-to-smirks-and-pangs-and-disney/",
      },
      {
        id: "gemini-helium",
        title: "Google shipped Gemini Helium at $1.50 / $7.50",
        body: "Google DeepMind’s Koray Kavukcuoglu introduced Gemini Helium on Friday as a faster, cheaper model for high-volume coding, parallel subagents, and everyday tasks. Against Gemini Hydrogen, Google says Helium matches the top intelligence score at default thinking while using more than 40 percent fewer output tokens; internal live coding tests cut estimated cost 20 to 30 percent at medium thinking and finish turns up to twice as fast at xhigh. Developers cancelled or reverted edits 40 percent less often. It scores 55 on Artificial Analysis Intelligence Index v5.1 at xhigh, up from Hydrogen’s 50, and 52.0 percent on Zapier’s AutomationBench v1.5. The API price is $1.50 per million input tokens and $7.50 per million output tokens, with a 1 million-token context window. It is rolling out in the Gemini API, AI Studio, Antigravity, Gemini for business, the Gemini app, and AI Mode in Search for Pro and Ultra subscribers.",
        sourceLabel: "Google",
        sourceHref:
          "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月19日",
    lede:
      "立法院二讀通過普發1萬先予動支，45票贊成、民眾黨8票反對、民進黨40人棄權，金額2357億1727萬元；國防部偵獲共機2架次、進入西南空域1架、共艦5艘、公務船1艘；鳳翔專案第3批首3架F-16V抵志航，累計8架；中選會訂明年3月13日補選8席立委；賴清德請行政團隊為農曆年前發放做好準備。",
    stories: [
      {
        id: "cash-payout-vote",
        title: "立院通過普發1萬先予動支：45票贊成、8票反對、40人棄權",
        body: "立法院會18日下午表決通過國民黨團所提「116年度中央政府總預算普發現金先予動支案」。出席93人，45票贊成，民眾黨8席反對，出席的40位民進黨立委全數棄權。副院長江啟臣宣布，財政部國庫署辦理的普發現金預算共2357億1727萬元，立法院同意先行予以動支，審議該新興計畫時同意如數照列、免予凍結。韓國瑜上午召集朝野協商，各黨團同意提案列入當日討論、逕付二讀。傅崐萁說稅收超徵預估超過1兆元，普發2萬被否決後只能先抽出1萬。洪毓祥批行政院方案無法源。莊瑞雄說民進黨同意付表決，但不認同把總預算當菜單。總統府發言人郭雅慧仍盼1月5日前三讀、1月20日前公布。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9949033",
      },
      {
        id: "pla-19-dec",
        title: "國防部：共機2架次、西南空域1架，共艦5艘、公務船1艘",
        body: "國防部19日公布，自18日上午6時至19日上午6時，迄6時止偵獲共機2架次（進入西南空域1架）、共艦5艘及公務船1艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88507",
      },
      {
        id: "f16v-third-batch",
        title: "鳳翔專案第3批首3架F-16V抵志航，累計8架",
        body: "空軍鳳翔專案籌獲66架全新F-16V（blk70）戰機，第3批首波3架18日飛抵台東志航基地，編號6736、6726、6724。第1批6727、6728於10月2日返台，第2批6729、6731、6732於11月8日返台，累計8架。專案斥資新台幣2472億2883萬元，以民國109年至115年持續性預算採購。中央社早安世界寫其餘3架將配合美方安排接續飛返，未在這則交機稿裡。",
        sourceLabel: "中央社",
        sourceHref: "https://udn.com/news/story/10930/9948092",
      },
      {
        id: "ly-by-elections",
        title: "中選會：8席立委補選明年3月13日投票",
        body: "中選會18日委員會議通過第11屆立法委員缺額補選投票日期，定於明年3月13日上午8時至下午4時。須補選的8席來自當選縣市長的立委：台中何欣純、台南陳亭妃、高雄賴瑞隆、彰化陳素月、雲林劉建國、嘉義縣蔡易餘、金門陳玉珍、嘉義市王美惠。除陳亭妃經立法院秘書長函知自12月25日起辭職外，其餘依法應於12月25日就職，補選須於明年3月24日前完成。會前協調把日期收在3月6日或3月13日。日程：12月29日發布選舉公告，12月31日公告登記事項，明年1月4日至8日受理登記，2月3日抽籤，3月3日至12日政見會，3月19日公告當選人，3月24日前發當選證書。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9948839",
      },
      {
        id: "lai-cash-ready",
        title: "賴清德：已請行政團隊為農曆年前發放做好準備",
        body: "中央社19日早安世界：立法院18日下午通過普發1萬先予動支後，總統賴清德表示，為讓民眾農曆年前領到紅包，已請行政團隊做好準備。他與行政院長卓榮泰均強調，總預算涵蓋國防、科技、中小微企業轉型等完整規劃，期盼立法院儘速如期完成審議。先予動支不是總預算三讀；郭雅慧18日仍把春節前入帳繫在1月5日前三讀、1月20日前公布。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/ahel/202612195001.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "19 Dec 2026",
    lede:
      "The BOJ raised the policy rate to 1.5 percent, a 31-year high and the third hike this year since 1989, 7–2 with Asada and Sato dissenting; Ueda said the yen is a big factor and will look at every meeting, including January; the yen slipped to ¥161.67 in early New York after a brief bounce; the Nikkei closed 60,482.35, up 716.39; and Topix finished 3,844.38.",
    stories: [
      {
        id: "boj-1-5",
        title:
          "BOJ raised the policy rate to 1.5 percent, first three-hike year since 1989",
        body: "The Bank of Japan on Friday lifted its policy rate from 1.25 percent to 1.5 percent, a 31-year high and the third increase this year — an annual pace Kyodo says has not been seen since 1989. Two of nine board members, Toichiro Asada and Ayano Sato, dissented, as they did in September, arguing for more time to judge earlier hikes. Governor Kazuo Ueda called the pace so far “appropriate,” said yen moves are a “big factor,” and said accommodative financial conditions are still expected after the change. He will consider raising rates at every meeting while weighing timing and pace. Core consumer prices rose 2.6 percent in November from a year earlier, from 2.2 percent in October. The bank had held in October after lifting the rate to 1 percent in June and 1.25 percent in September.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94956",
      },
      {
        id: "ueda-yen-cpi",
        title: "Ueda: exchange rates matter more; yen 161.30 in the Asian afternoon",
        body: "Ueda told his press conference that exchange-rate fluctuations are “extremely important” for the economy, prices, and policy, and that companies are passing on higher import costs. Reuters says he will assess data at every meeting, including January, with no preset pace. The statement kept the guidance that rates will continue to rise and that financial conditions remain loose. The yen rebounded from a four-month low after the decision, then pared gains as he spoke, fetching 161.30 per dollar in the Asian afternoon. The policy rate is still well below the Federal Reserve’s 4.00 to 4.25 percent. A Reuters poll had expected 1.5 percent on Friday, 1.75 percent by end-March, and 2 percent before 2028. Neutral-rate estimates sit around 1.1 to 2.5 percent; Ueda said the bank is still “muddling through” how hikes change financial conditions.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://finance.yahoo.com/economy/policy/articles/bank-japan-raise-rates-31-001758137.html",
      },
      {
        id: "yen-ny",
        title: "Yen slipped to ¥161.67 in early New York",
        body: "The Japan Times, citing Bloomberg on Saturday, says the yen slipped to ¥161.67 per dollar in early New York trading after gaining as much as 0.5 percent. Overnight index swaps implied a 7 percent chance of another hike in January, with a 25-basis-point move almost fully priced in by April. Japanese officials have said intervention turns on the speed and disorder of moves, not a particular level. CFTC data through Monday showed hedge funds’ net short yen at 28,621 contracts, more than four times the week through 8 December. Asada and Sato’s dissents matched September. The next hike is not the market’s base case until April.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/19/markets/yen-slips-boj-ueda-fed/",
      },
      {
        id: "nikkei-60482",
        title: "Nikkei 225 closed 60,482.35, up 716.39",
        body: "Nikkei Indexes lists Friday’s close at 60,482.35, up 1.20 percent, or 716.39 points. The session opened and found its low at 60,168.13, and the high was 60,915.44 at 09:41. Advancers led 174 to 50, with one unchanged. Technology contributed 384.58 points of the day’s move. Tokyo was shut on Saturday; this remains the last cash close.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=12182026&idx=nk225",
      },
      {
        id: "topix-mainichi",
        title: "Topix closed 3,844.38; the dollar faded to the upper-160s",
        body: "Kyodo, via the Mainichi, has the Topix up 28.41 points, or 0.74 percent, at 3,844.38. Dealers said the dollar briefly jumped in Tokyo after the 1.5 percent decision, then fell back to the upper-160 yen range as the bank signalled further hikes. Prime-market gainers were oil and coal, insurance, and other financing. Masahiro Ichikawa at Sumitomo Mitsui DS said the outcome was in line with expectations and that the market had cleared the event without a major surprise, waiting on Ueda after the close. Micron’s sales outlook, out after the U.S. bell, was cited as a reason Tokyo lagged Wall Street.",
        sourceLabel: "Mainichi / Kyodo",
        sourceHref:
          "https://mainichi.jp/english/articles/20261218/p2g/00m/0bu/040000c",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "19 Dec 2026",
    lede:
      "Lee and Trump sat two hours at Mar-a-Lago’s Library Bar from 4:08 p.m. to 6 p.m.; Lee asked for cooperation on nuclear-powered submarines and nuclear fuel, with working-level talks due early next year; Trump said if a trade deal cannot be worked out the United States “will have to leave”; he said a meeting with Kim Jong-un will be scheduled sometime next year, and Lee said he has never spoken with Kim; and both sides said OPCON and shipbuilding should move faster.",
    stories: [
      {
        id: "lee-trump-library-bar",
        title: "Two hours at the Library Bar: 4:08 p.m. to 6 p.m.",
        body: "National Security Adviser Wi Sung-lac told reporters in Miami that Lee Jae Myung and Donald Trump met at Mar-a-Lago from 4:08 p.m. to 6 p.m. local time on Friday, about two hours. It was their fourth summit since both took office, and Herald Business says their fifth encounter this year. Lee is the first Asian head of state invited to the club in Trump’s second term. After opening remarks and a press gaggle, Trump moved the talks to the Library Bar, had seats set on the spot, and ordered light food. A Cheong Wa Dae official called it unlike the usual formal format. A golf round that had been floated did not happen.",
        sourceLabel: "Herald Business",
        sourceHref: "https://biz.heraldcorp.com/article/10974727",
      },
      {
        id: "nuclear-subs",
        title: "Lee asked for progress on nuclear submarines and nuclear fuel",
        body: "Wi said Lee called for U.S. attention and cooperation to accelerate talks on nuclear-powered submarines and nuclear energy. A presidential official, unnamed, said both sides agreed relations are broadly progressing, that most obstacles are being resolved, and that security negotiations are expected to restart early next year. Washington put cooperation on submarines and fuel-cycle rights in a joint fact sheet last year; Yonhap says little has moved since, amid a rift over Coupang and an accusation that a former unification minister leaked U.S. intelligence. Herald Business, citing Cheong Wa Dae, says submarine negotiations delayed about a year are now resuming, with a separate bilateral agreement for construction still to come.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261219000655315",
      },
      {
        id: "trump-usfk",
        title: "Trump: if we cannot work something out, “we will have to leave”",
        body: "In the press gaggle before the closed session, Trump pointed to the U.S. trade deficit with South Korea and called the military relationship unfair. “Hopefully, we can work something out. And if we can’t, we will have to leave because it’s not fair,” he said, asked whether U.S. forces would stay for the long term. Lee, earlier, said every country should be responsible for its own defence, that Seoul is spending enough with a goal of 3.5 percent of GDP, and that he would discuss self-defence that day. Herald Business says Cheong Wa Dae had not expected the deficit to be raised so hard, and an official cautioned against reading too much into the withdrawal line.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261219000655315",
      },
      {
        id: "kim-meeting",
        title: "Trump: a Kim meeting “is going to be scheduled sometime next year”",
        body: "Asked about meeting Kim Jong-un, Trump said “a meeting is going to be scheduled sometime next year,” without a date. He said there had been no talks between the two Koreas and that “it would be good if they were able to speak,” then asked Lee whether he had spoken with Kim recently. Lee said “Never.” Wi said Lee asked Trump to stay engaged on U.S.–North Korea dialogue, and that Trump reaffirmed a willingness to reopen talks with Pyongyang. There was no joint statement in the Yonhap recap.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261219000655315",
      },
      {
        id: "opcon-shipbuilding",
        title: "OPCON and shipbuilding: momentum, not a signed transfer",
        body: "The unnamed presidential official told Yonhap the two countries made meaningful progress on security, intelligence cooperation, and Seoul’s push to regain wartime operational control, and that relations are on track toward normalisation. Lee and Trump also reaffirmed shipbuilding cooperation, including military vessels, as a strategic sector. Herald Business says investment plans by Samsung Electronics and SK Group in U.S. semiconductors came up and were welcomed, and that Cheong Wa Dae treats company chip decisions as separate from the government’s pledged $350 billion in U.S. investment. Rubio’s line that nothing is finally decided was not in these two files.",
        sourceLabel: "Herald Business",
        sourceHref: "https://biz.heraldcorp.com/article/10974727",
      },
    ],
  },
];
