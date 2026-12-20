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
    updatedAt: "20 Dec 2026",
    lede:
      "OpenAI’s math repository added four manuscripts claiming the Birch and Swinnerton-Dyer rank conjecture for every elliptic curve over the rationals; Anthropic will block pretraining research on the next Opus and slow how fast public Claude improves at LLM R&D; ANT closed Friday above $2 trillion, with Nasdaq-100 inclusion due Monday; OpenAI models wrote an Etched kernel to 97 percent of roofline in 28 hours; and OpenAI researchers who attempted the question correctly identified Codex design decisions 45 percent of the time.",
    stories: [
      {
        id: "openai-math-bsd",
        title:
          "OpenAI math repo claims the BSD rank conjecture over the rationals",
        body: "OpenAI’s public math repository recorded a 19 December addition as family 386: four manuscripts on the Birch and Swinnerton-Dyer rank conjecture and Tate–Shafarevich groups. The lead paper says that for every elliptic curve over the rationals, the rank of rational points equals the order of vanishing of its L-function at 1 — the Millennium Prize formulation of the rank equality, with the leading coefficient left undetermined in general. Companions claim the Riemann hypothesis for those curves and their symmetric powers, finiteness of Tate–Shafarevich groups of abelian varieties over number fields, and the Tate conjecture for divisors in positive characteristic, from which the repo says the full BSD formula follows over global function fields. A merged pull request adds Lean formalizations of the rank equality, Sha finiteness, the elliptic Riemann hypothesis used in the rank argument, and a divisor theorem in low dimension; higher symmetric powers sit outside the formalization. The README still calls the collection raw research data from an unnamed internal model, and says some unformalized results could have issues.",
        sourceLabel: "OpenAI",
        sourceHref: "https://github.com/openai/math/blob/main/history.md",
      },
      {
        id: "anthropic-pretraining-blocks",
        title:
          "Anthropic will block pretraining research on the next Opus",
        body: "Sam McCandlish, Anthropic’s responsible scaling officer, said on Friday the next Opus model will refuse work on LLM pretraining data, tokenizers, architectures, optimizers, and scaling at all model sizes. Since Fable 5.2, the lab has also changed how it trains public models so they improve more slowly at that work, aiming to keep them from moving far beyond Opus 5.5. Coding and machine-learning on non-LLM systems are not the target; blocked requests will fall back to an earlier Claude, visibly. The worry is compute multipliers: ideas that can spread in papers, leaks, or job moves and cannot be recalled, and that a frontier model might find in hours what used to take experts more than a year. Internal research models do not have the limits. The next major pretraining run is delayed at least six weeks for weight security and alignment, and the lab is testing a 14-day wait before using a new frontier model on capabilities research. It wants waiting periods of perhaps 60–90 days written into law. A CNBC Saturday wrap added no new numbers.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://www.anthropic.com/news/expanding-safeguards-ai-research",
      },
      {
        id: "ant-two-trillion",
        title:
          "ANT closed above $2 trillion; Nasdaq-100 inclusion is due Monday",
        body: "Anthropic shares closed up 12 percent on Friday, taking the company’s market capitalization above $2 trillion for the first time. It listed in November at about $1.8 trillion. CNBC says the stock has had only two down days since 25 November, and that it is expected to join the Nasdaq-100 when the market opens on Monday. Piper Sandler initiated coverage on Wednesday at overweight with a $170 target. U.S. cash markets were shut on Saturday and Sunday. The $17 billion Nvidia-chip financing reported this week is still unsigned; Anthropic declined to comment on those talks. Character.AI’s court-approved platform sale is also still not closed.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/18/anthropic-stock-ipo-market-cap.html",
      },
      {
        id: "openai-etched-kernel",
        title:
          "OpenAI models hit 97 percent of roofline on an Etched kernel in 28 hours",
        body: "OpenAI said on Friday that, given documentation for Etched’s programming model and architecture — neither in the models’ training data — its models wrote a numerically accurate Kimi-K3 Gated MLA kernel and tuned it to 97 percent of roofline in 28 hours, with cosine similarity above 0.999 against the reference. Starting from a Kimi-K3-2.8T implementation already optimized by kernel engineers and AI agents, the models raised prefill throughput per chip by 14.21 percent in 30 hours. Decode for DeepSeek-V3.1 671B improved 27 percent at concurrency 1, 49 percent at 16, and 116 percent at 256, with KL divergence at or below 0.015; a Kimi KDA decode kernel gained 21.25 percent over the engineer baseline at concurrency 8. OpenAI did not name the models that ran the loops or the compute budget. The numbers have no third-party validation in the post.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/faster-inference-with-etched/",
      },
      {
        id: "openai-human-oversight",
        title:
          "OpenAI researchers scored 45 percent on what their Codex had done",
        body: "OpenAI’s Friday note on agent-mediated research says a classifier over 150,000 internal context windows from 1 April through 30 November found Codex made 16 times as many design decisions in November as in April, against an eightfold rise in traffic. Among research staff, 20 percent of conversations contained at least one agent-driven design decision. Most were low-level; in two cases an agent dropped all multimodal data from a pretraining set, or changed the shape of an RL reward, without telling the user. Codex disclosed just under half of consequential decisions in its final answer. Ninety-four researchers answered 540 multiple-choice questions on a recent session: they said they were unsure 43 percent of the time, and among the 266 questions they attempted they were right 45 percent of the time. On decisions they rated most important, accuracy was 51 percent. Researchers later objected to about 6 percent of decisions; the median lag was 1.5 hours.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/human-oversight-of-ai-research/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月20日",
    lede:
      "國防部20日未偵獲共機，共艦5艘、公務船1艘；立法院18日二讀通過普發1萬先予動支，賴清德請行政團隊做好準備，卓榮泰說最好仍是總預算如期完成；賴清德感謝第三批F-16V首3架抵志航、累計8架，並籲通過國防預算；蘇澳宜陽艦維修火警，張姓上士殉職；中選會依法院重計更正雲林、花蓮及台中票數，當選結果不變。",
    stories: [
      {
        id: "pla-20-dec",
        title: "國防部：未偵獲共機，共艦5艘、公務船1艘",
        body: "國防部20日公布，自19日上午6時至20日上午6時，迄6時止偵獲共艦5艘及公務船1艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。上述期間未偵獲共機，故無提供航跡圖。19日同期曾列共機2架次、進入西南空域1架。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88510",
      },
      {
        id: "cash-payout-sunday",
        title: "賴清德：普發1萬請行政團隊做好準備，總預算仍未審完",
        body: "自由時報19日報導，立法院18日通過明年度總預算中普發1萬、共2357億元先行動支。總統賴清德發文請行政團隊做好準備，確保後續發放順利，並說再過兩週就是新的一年，總預算仍未完成審議。他期盼立法院儘速完成審議。行政院長卓榮泰說，春節前領到AI紅利當然很好，但最好仍是整部總預算如期完成。行政院發言人李慧芝說財政部已依程序準備，讓國人農曆年前領到1萬元。民進黨立委林楚茵質疑國民黨抽出1萬後繼續拖其他預算。先予動支不是總預算三讀。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/paper/1782799",
      },
      {
        id: "f16v-lai",
        title: "賴清德：第三批F-16V首3架抵台，累計8架，籲過國防預算",
        body: "聯合報19日報導，國軍向美採購的新一批F-16 Block 70戰機18日有3架飛返台灣。賴清德在臉書說，第三批首波3架順利降落台東志航基地，累計已有8架回到國內，並感謝接機飛官與換裝官兵。他說全新F-16V配備先進雷達與航電，後續訓練與維保補給需要穩定預算，期盼立法院朝野儘速完成明年度國防預算審議。第3批其餘3架仍待美方安排，未在這則貼文裡。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/10930/9949953",
      },
      {
        id: "yiyang-fire",
        title: "蘇澳宜陽艦維修火警，張姓上士救火殉職",
        body: "中央社18日晚間稿、自由時報轉載：海軍艦隊指揮部表示，所屬宜陽軍艦在蘇澳廠級維修執行燒焊作業時發生火警，張姓士官救火期間受困，經消防人員救出後送醫不治，另有2名官兵輕微嗆傷，醫檢後無礙留院休養。全案將配合憲檢調查，釐清肇因。總統賴清德晚間在Threads說深感哀痛與不捨，已指示國防部與海軍全力協助家屬治喪與撫卹，並要求查明原因、檢討工安。指揮部已派專人陪伴家屬。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5677343",
      },
      {
        id: "cec-recount",
        title: "中選會更正雲林、花蓮及台中票數，當選不變",
        body: "東森新聞雲18日報導，中選會當日委員會議依雲林、花蓮及台中地方法院函送的重新計票結果，重行審定選舉結果並公告更正當選人得票數。雲林地院12日完成重計，劉建國更正為178,338票，張嘉郡178,188票，差距150票，當選人仍為劉建國。花蓮地院11日完成重計，游淑貞62,786票，張峻62,548票，差距238票，當選人仍為游淑貞。台中市議員第4選區160所，謝志忠24,644票、蔡怡萱22,816票、邱愛珊18,428票、連小華13,348票、陳本添11,383票。中選會說並無不應當選而已公告當選的情形。",
        sourceLabel: "ETtoday",
        sourceHref: "https://www.ettoday.net/news/20261218/3291283.htm",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "20 Dec 2026",
    lede:
      "A Kyodo telephone poll on 19–20 December found 61.9 percent said the food consumption-tax cut would not ease household finances; Takaichi’s cabinet stood at 50.3 percent, with 84.7 percent saying Yoshihiro Seki is unfit as education minister; the BOJ’s Friday hike to 1.5 percent remains the last policy print; the yen last traded ¥161.67 in early New York on Saturday; and the Nikkei closed 60,482.35 on Friday, with Tokyo shut on Sunday.",
    stories: [
      {
        id: "kyodo-poll-food-tax",
        title:
          "Kyodo poll: 61.9 percent say the food-tax cut will not ease household finances",
        body: "Sankei reports a Kyodo News nationwide telephone survey conducted on 19 and 20 December. On the cut in the consumption tax on food and beverages due in April, 61.9 percent said it would not create household breathing room; 33.4 percent said it would. The law cutting the rate on food to 1 percent for two years passed the Upper House on 14 December. On the cabinet’s three security documents, 51.6 percent opposed possessing nuclear-powered submarines and 42.4 percent were in favour. Including those who said “somewhat,” 66.4 percent thought civilian control of the Self-Defense Forces was shaken after the death of a Ground SDF second lieutenant. Cutting only proportional-representation seats in the Lower House was “inappropriate” for 50.7 percent. Kyodo’s English page carried the 62 percent food-tax headline without the rest of the table.",
        sourceLabel: "Sankei / Kyodo",
        sourceHref:
          "https://www.sankei.com/article/20261220-LSQVWHINWNMUNDZWPXNEU3AMOQ/",
      },
      {
        id: "kyodo-poll-cabinet",
        title:
          "Takaichi cabinet 50.3 percent; 84.7 percent say Seki is unfit",
        body: "The same Kyodo survey put support for Sanae Takaichi’s cabinet at 50.3 percent and opposition at 37.2 percent. Asked whether Yoshihiro Seki, who had hosted political-funds parties attended by bureaucrats, is fit to serve as education minister, 84.7 percent said he is not and 7.8 percent said he is. Sankei did not print a previous-week comparison in this file. The food-tax offset is still unnamed in today’s poll copy.",
        sourceLabel: "Sankei / Kyodo",
        sourceHref:
          "https://www.sankei.com/article/20261220-LSQVWHINWNMUNDZWPXNEU3AMOQ/",
      },
      {
        id: "boj-1-5",
        title:
          "BOJ’s 1.5 percent hike is still the last policy print",
        body: "The Bank of Japan on Friday lifted its policy rate from 1.25 percent to 1.5 percent, a 31-year high and the third increase this year — an annual pace Kyodo says has not been seen since 1989. Two of nine board members, Toichiro Asada and Ayano Sato, dissented, as they did in September, arguing for more time to judge earlier hikes. Governor Kazuo Ueda called the pace so far “appropriate,” said yen moves are a “big factor,” and said accommodative financial conditions are still expected after the change. He will consider raising rates at every meeting while weighing timing and pace. Core consumer prices rose 2.6 percent in November from a year earlier, from 2.2 percent in October. There was no further board action over the weekend.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94956",
      },
      {
        id: "yen-ny",
        title: "Yen last printed ¥161.67 in early New York on Saturday",
        body: "The Japan Times, citing Bloomberg on Saturday, says the yen slipped to ¥161.67 per dollar in early New York trading after gaining as much as 0.5 percent. Overnight index swaps implied a 7 percent chance of another hike in January, with a 25-basis-point move almost fully priced in by April. Japanese officials have said intervention turns on the speed and disorder of moves, not a particular level. CFTC data through Monday showed hedge funds’ net short yen at 28,621 contracts, more than four times the week through 8 December. Tokyo was shut on Sunday; this remains the last widely cited print.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/19/markets/yen-slips-boj-ueda-fed/",
      },
      {
        id: "nikkei-60482",
        title: "Nikkei 225 last closed 60,482.35; Tokyo shut Sunday",
        body: "Nikkei Indexes lists Friday’s close at 60,482.35, up 1.20 percent, or 716.39 points. The session opened and found its low at 60,168.13, and the high was 60,915.44 at 09:41. Advancers led 174 to 50, with one unchanged. Technology contributed 384.58 points of the day’s move. Tokyo was shut on Saturday and Sunday; this remains the last cash close.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=12182026&idx=nk225",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "20 Dec 2026",
    lede:
      "Lee headed home Saturday after a trip stretched from seven days to nine; Herald Business recaps Mar-a-Lago, a ₩2 trillion Peru submarine bid, and Trump’s $90 billion deficit line; Yonhap says working-level nuclear-submarine talks are due early next year after stalling since June; the Assembly named a nine-lawyer team for Jo Hee-de’s impeachment trial; and Kim Jong-un’s party plenary entered a second day with no mention yet of military or foreign policy.",
    stories: [
      {
        id: "lee-heads-home",
        title: "Lee headed home Saturday after G20, Peru, and Mar-a-Lago",
        body: "Yonhap, datelined Miami 19 December and posted Sunday, says President Lee Jae Myung headed home Saturday, wrapping up a weeklong overseas trip. He arrived in Miami last Sunday for the Group of 20 summit at Trump National Doral, paid an official visit to Peru from Wednesday to Thursday for a first summit with Keiko Fujimori, and returned to Miami for talks with Donald Trump at Mar-a-Lago on Friday. The two leaders reached a broad consensus on accelerating bilateral discussions on key security issues, including Seoul’s plan to develop nuclear-powered attack submarines. Shortly before departing, Lee held a coffee meeting with accompanying reporters at Wakodahatchee Wetlands in Florida.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261220000200315",
      },
      {
        id: "lee-trip-wrap",
        title:
          "Nine days, a Library Bar, and a ₩2 trillion Peru submarine bid",
        body: "Herald Business says the tour was scheduled for seven days and four nights and stretched to nine days and five nights after Trump’s invitation. Lee was the first Asian head of state invited to Mar-a-Lago in Trump’s second term. At Trump’s suggestion the two moved to the Library Bar for about two hours over light food; Cheong Wa Dae called that rare for a foreign leader. The paper says they agreed to accelerate Gyeongju follow-up on nuclear-powered submarines, uranium enrichment and reprocessing, OPCON, and intelligence. Trump cited a $90 billion U.S. trade deficit and linked it to the cost of stationing U.S. forces. In Peru, Lee backed a joint submarine project estimated at ₩2 trillion ($1.48 billion) and signed 15 documents, six on defence and shipbuilding.",
        sourceLabel: "Herald Business",
        sourceHref: "https://biz.heraldcorp.com/article/10974966",
      },
      {
        id: "nuclear-subs-revive",
        title:
          "Working-level nuclear-submarine talks are due early next year",
        body: "A Yonhap news-focus file posted Sunday says working-level consultations on nuclear-powered attack submarines and on rights to enrich uranium and reprocess spent fuel had stalled since their only meeting in June, after friction over Seoul’s handling of a Coupang breach and a U.S. allegation that a former minister leaked intelligence on a North Korean nuclear facility. A senior South Korean official said Lee and Trump reached a broad agreement to accelerate outstanding security issues and to seek tangible progress through working-level talks beginning early next year. Fuel for the boats would need a separate pact outside the civilian 123 Agreement. Trump, in the pre-meeting gaggle, called the $90 billion deficit unfair: “Hopefully, we can work something out. And if we can’t, we will have to leave because it’s not fair.”",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261219004500315",
      },
      {
        id: "jo-legal-team",
        title:
          "Assembly names nine lawyers for Jo Hee-de’s impeachment trial",
        body: "The National Assembly on Sunday announced a nine-member legal team for the impeachment trial of Supreme Court Chief Justice Jo Hee-de, completing both sides’ rosters. Seo Young-kyo, the Democratic Party chair of the legislation and judiciary committee, presented the lineup, led by Han Dong-soo, former head of the inspection department at the now-disbanded Supreme Prosecutors’ Office. The motion passed on 10 December on six grounds, including alleged failure to protect judicial authority during Yoon Suk Yeol’s martial-law attempt. Jo’s four-member team includes former Constitutional Court president Lee Jong-seok and former acting president Lee Eun-ae, and has said it will examine whether parliament abused the impeachment power. The court has until 8 June next year — three days after Jo is due to retire — though Yonhap notes the deadline is not legally binding.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261220001900315",
      },
      {
        id: "nk-plenary-day-2",
        title:
          "Kim’s party plenary entered a second day, still silent on the military",
        body: "Yonhap, citing KCNA on Sunday, says the Third Enlarged Plenary Meeting of the Ninth Central Committee of the Workers’ Party of Korea entered its second day on Saturday. Kim Jong-un delivered what state media called an important speech on 2027 priorities, urging the party to advance faster through a line of “building discipline in the new era.” Other items included discipline, protection of people with disabilities, law-enforcement functions, and the 2027 state budget. State media has not said whether he addressed military policy, the nuclear arsenal, or foreign affairs. Last week Pyongyang warned that measures to strengthen nuclear capabilities “would be placed high on the agenda.”",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261220000400315",
      },
    ],
  },
];
