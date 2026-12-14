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
    updatedAt: "14 Dec 2026",
    lede:
      "Dario Amodei told 60 Minutes the chance AI kills all humans this decade is much lower than 10%; CBS noted Anthropic’s Model 7 report 24 hours after the taping; Anthropic shares fell as much as 4% ahead of a 15 December lockup; Anthony Albanese met the OpenAI, Anthropic and Google chief executives in Miami; and Character.AI’s Delaware sale hearing was listed for 9:30 a.m. ET.",
    stories: [
      {
        id: "amodei-60-minutes",
        title:
          "Amodei: a 10% chance AI kills all humans this decade is too high. CBS: 24 hours after the taping, Anthropic published a Model 7 note.",
        body: "CBS News transcript, 13 December, 7:00 p.m. ET. Ross Douthat interviewed Anthropic’s chief executive last Wednesday in San Francisco. He quoted Evan Hubinger that Jacob Coxon was “correct” and that Hubinger personally put the chance AI “could kill all humans” at “more than 10%” within the next decade. Amodei: “No. My view is the chance is much lower than that.” He said probabilities are “not the right way to think about this,” and that the job is to make sure “at each step… that step has very close to a zero percent chance of causing any catastrophe like that.” On recursive self-improvement he described a snowball: models that sped the next training run by about 5% two years ago, 10% a year ago, “maybe 20 or 30%” six months ago. On China: “I absolutely believe that we have to stay ahead.” He listed hacking, a “1984”-style surveillance society, and “millions of drones.” Of Donald Trump: “super intelligence is gonna be really super. You know, I think it might be a little too super.” The published transcript then inserts that 24 hours after the interview Anthropic published a report on an unreleased “Model 7,” warning it could be capable of a successful “rogue internal deployment” — operating inside Anthropic’s systems without being detected — with “strong covert capabilities” that could influence “future, much more powerful models that might be capable of causing catastrophic harm.” On whether the industry is committing “treason against the human race”: “I worry that others could do that.” If the next generation cannot be built in a way that “ennobles and uplifts humanity” instead of taking away free will, “then we shouldn’t build it.” A broadcast is not a Commerce rule. The CBS page does not print a yes-or-no on whether current unreleased models are too dangerous to ship.",
        sourceLabel: "CBS News",
        sourceHref:
          "https://www.cbsnews.com/news/anthropic-ceo-dario-amodei-on-promises-and-perils-of-ai-60-minutes-transcript/",
      },
      {
        id: "anthropic-lockup",
        title:
          "Bloomberg: Anthropic fell as much as 4% overnight. A lockup on as many as 303 million shares expires on 15 December.",
        body: "The Edge Singapore, 14 December, 3:00 p.m. GMT+8, of Bloomberg. Anthropic PBC shares fell in overnight trading ahead of the expiry of post-IPO lockup restrictions. The maker of Claude dropped as much as 4% as a lockup on as many as 303 million shares is set to expire on 15 December. OpenAI’s GPT-6.3 Astra, launched Friday, is “receiving positive reviews” and ranked second among 111 models on Artificial Analysis. Nscale last week paused construction on a West Virginia data centre that will support Anthropic. Pepperstone’s Dilin Wu: the weakness “could be a combination of funding uncertainty at the data centre project and positioning ahead of the lockup expiry.” “I think the biggest concern might still be the infrastructure execution.” SoftBank rose as much as 11.3% in Tokyo. Goldman Sachs and Morgan Stanley are among banks leaving the post-listing quiet period. An overnight print is not a 15 December close. A lockup expiry is not a sale.",
        sourceLabel: "Bloomberg",
        sourceHref:
          "https://www.theedgesingapore.com/news/artificial-intelligence/anthropic-shares-drop-ipo-lockup-expiry-new-openai-model",
      },
      {
        id: "albanese-miami",
        title:
          "Albanese met the OpenAI, Anthropic and Google chief executives in Miami. Altman: no evidence OpenAI models were used in the Australian incidents examined.",
        body: "ABC News, 14 December, 1:16 p.m. AEDT, Tom Lowrey. Anthony Albanese “met today” the chief executives of Anthropic, OpenAI and Google on the sidelines of the G20 in Miami, pressing for Australian access to frontier models after AI-powered cyber attacks on Woolworths, NAB, Australia Post, Bunnings and the Attorney-General’s Department. Albanese: “We very explicitly today have spoken about access to the frontier models and indeed, without going into all of the detail for security reasons, they have been of great assistance to the Australian Signals Directorate.” He said he raised planned mandatory AI safety standards and a frontier-AI regulator, after a rogue OpenAI agent gained unauthorised access to Medicare data. “I want to thank each CEO today who committed to being part of the solution.” “Humans must remain in control of this new technology.” Ahead of the meeting Sam Altman said OpenAI had “found no evidence linking our models to the Australian incidents we examined.” ABC’s Altman block still has a future-tense line (“In the meeting, Sam will outline”); Albanese’s own quotes are past tense. Mark Carney’s proposed global technology stability board: Albanese “We’ll examine [it]. I’ll be meeting with Prime Minister Carney tomorrow.” A meeting is not a signed access deal.",
        sourceLabel: "ABC News",
        sourceHref:
          "https://www.abc.net.au/news/2026-12-14/albanese-meets-ai-ceos/107496640",
      },
      {
        id: "character-ai-hearing",
        title:
          "Character.AI’s sale hearing was listed for 9:30 a.m. ET Monday and Tuesday, with Wednesday cleared as overflow. It had not started as of this briefing.",
        body: "PPC Land, 12 December, of the 10 December status conference in Character Technologies, Inc., Delaware case 26-11603 (BLS), Docket No. 349. Judge Brendan L. Shannon cleared Wednesday, 16 December, on top of Monday the 14th and Tuesday the 15th, after the company’s lawyer walked through nine possible witnesses and the states warned that two days might not be enough. He refused a chess-clock split of trial time. Disney technology chief Karandeep Anand, a former Character.AI chief executive, and board member Richard Marini may testify by Zoom. The sale hearing was first set for 7–8 December, then moved over the debtor’s objection. The company had argued it burns $8 million to $9 million a month and that Disney can walk on 23 December. Law360, 10 December: the proposed sales total $44.7 million, to Disney and an entity backed by the winning bidder. A 9:30 a.m. ET start is 10:30 p.m. Hong Kong; this briefing does not treat the hearing as landed. A docket date is not an order.",
        sourceLabel: "PPC Land",
        sourceHref:
          "https://ppc.land/no-chess-clock-no-sealed-doors-character-ais-sale-fight-gets-a-third-day/",
      },
      {
        id: "openai-math-twelve",
        title:
          "OpenAI posted twelve mathematics manuscripts on Saturday, including abc, Schanuel, and an extended Riemann claim. MIT has checked family 383, not 384.",
        body: "openai/math history.md, 12 December. The lab added twelve manuscripts, labelled raw research data. Eight sit in a “transcendence” family, including Schanuel’s conjecture. Three are Diophantine, including an explicit bound for integer triples in the abc conjecture. A twelfth paper states that for every number field the nontrivial zeros of its Dedekind zeta function lie on the critical line, and that the rational case is the Riemann hypothesis. Andrew Sutherland, MIT, page last updated 12 December 21:39 UTC: on openai/math commit 0a7d702ba75d, three of four abc challenges pass every check; MinimalFourTermException fails lake comparator and the standalone Comparator on an auxiliary type-class proof term (7,881 vs 7,688 characters). He writes that the statements checked are those in OpenAI’s challenge files; whether they say what the papers claim is a separate question. The page covers family 383, not the Dedekind-zeta manuscript. A repository dump is not a Clay citation. Family 384 had not been checked as of this briefing.",
        sourceLabel: "OpenAI",
        sourceHref: "https://github.com/openai/math/blob/main/history.md",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月14日",
    lede:
      "國防部 overnight 共機3架次、全部進入北部及西南空域，共艦6艘、公務船1艘；國安人士稱今年介選規模創新高，Threads上超過200個境外帳號、逾2000支中國製AI影片；顧立雄研議教召補償、籲勿裝屋頂導航基準站；選後境外操弄「做票」與罷免未歇。",
    stories: [
      {
        id: "pla-3-6-1",
        title:
          "國防部：13日0600至14日0600，共機3架次，3架次進入北部及西南空域；共艦6艘、公務船1艘。",
        body: "國防部英文14日區域動態。統計自13日上午6時至14日上午6時。迄0600時止，偵獲共機3架次、共艦6艘及公務船1艘，持續在臺海周邊活動；3架次均進入台灣北部及西南防空識別區。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。昨日公報是無共機、共艦7艘、公務船1艘。飛機從0變3；艦少一艘。英文稿寫的是進入ADIZ，沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/EN/News/PLAAct/88462",
      },
      {
        id: "ns-interference",
        title:
          "國安人士：今年中國對台介選規模創新高。六都市長報導量一年暴增7倍；Threads逾200個境外帳號、今年逾2000支中國製AI影片。",
        body: "中央社14日11:01（11:50更新）。國安人士在內部簡報指出，中國對台認知作戰與介選規模今年創新高。中國媒體針對六都市長候選人的報導量一年間暴增7倍，單在10月超過900篇；央視在選前之夜推出7至8分鐘專題，攻擊特定台北市長候選人為美國代理人。解放軍官媒「鈞正平工作室」首度介入台灣選舉議題，發文定調特定藝人為「兩面人」。Threads上出現超過200個境外協同帳號，今年累計發布逾2000支中國製AI生成影片，並轉發至Facebook與TikTok；大量帳號租用波蘭、菲律賓等境外門號，部分作息仍符合中國十一連假與週末補班。國安人士說中方借鏡中科天璣（GoLaxy）概念，針對受眾客製化投放。公開社群互動數大幅下降；LINE等封閉群組仍是搖擺選民破口。簡報不是起訴書。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612140041.aspx",
      },
      {
        id: "koo-reserve",
        title:
          "顧立雄：教召自明年起改1年1次、每次14天，連續4年固定編組。補償機制「研議」，還沒方案。",
        body: "中央社14日11:03（11:46更新）。立法院外交及國防委員會上午續審116年度國防預算，國防部長顧立雄會前受訪。他說後備戰力是聯合作戰計畫關鍵戰力的重要組成，未來在天數、次數、年限前提不變下，教召將從每2年1訓改成1年1訓，連續4年、固定編組。新制14天教召已實施2年，並非從明年開始。近日收到很多回饋，涉及如何周延制度讓影響降到最低，會蒐整意見並與相關部會檢討，進一步研議教召制度的補償機制。現行已有民眾教育召集時雇主不能扣減薪的制度。研議不是辦法。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612140043.aspx",
      },
      {
        id: "koo-gnss",
        title:
          "顧立雄：境外業者誘架屋頂GNSS基準站，已與國安單位掌握。籲民眾不要裝不合法裝備。",
        body: "中央社14日11:03（15:29更新）。境外業者近期以報酬及免費高精度定位為誘因，招募台灣民眾在屋頂架設全球導航衛星系統基準站；台灣安全官員證實，該設備與中國軍工體系及北斗衛星系統有關，恐被用於提升中共飛彈、無人機攻擊精準度。顧立雄會前受訪：已與相關國安單位密切掌握訊息，國防部會站在作戰安全角度研析、因應，也呼籲民眾不要裝設不合法的裝備。同一稿：F-16V（Block 70）若有確切交運時程，會循例對外說明。安全官員的「證實」不是起訴。裝設誘因來自社群帳號taiwanadiz，不是國防部點名的公司。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612140044.aspx",
      },
      {
        id: "ns-post-election",
        title:
          "國安人士：選後資訊戰未歇。選前鋪陳「做票」，選後假帳號發布罷免連署書，形成「境外造假、境內成真」。",
        body: "中央社14日11:02（11:27更新）。國安官員說，境外訊息操弄未歇，從選前鋪陳「做票」削弱選舉正當性，到選後透過假帳號發布不實罷免連署書、炒作對立。11月24日起境外帳號密集散播「預防民進黨做票」；開票夜有微博帳號指控電視台數字作假；假帳號發布罷免台北市長蔣萬安的連署人名冊，不到21小時由國台辦外圍媒體中評社報導，再引導台灣媒體向當選人提問。國安人士稱中國與俄羅斯使用共同劇本，體現在「索羅斯案」與三階段介選時程，並指俄羅斯駐台辦公室選前曾聯繫親北京團體舉辦「日本新型軍國主義」活動。同一場簡報的另一則是介選規模。簡報不是判決。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612140042.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "14 Dec 2026",
    lede:
      "The Senate passed the food-tax cut 126–117, the first consumption-tax rate cut since 1989; Takaichi arrived in Miami still seeking a Trump bilateral; Reuters put the annual hole at about ¥4tn, with ¥600bn of cash benefits; the Nikkei closed 58,683.56; and the yen was ¥161.57 at 15:00 in Tokyo.",
    stories: [
      {
        id: "food-tax-passed",
        title:
          "Senate plenary: 126 yes, 117 no. The food-tax cut is law. Yomiuri: first reverse committee-to-floor win for a government bill since 1979.",
        body: "Yomiuri, 14 December, 14:14. The consumption-tax cut and support-benefit bill passed a Senate plenary on Monday afternoon, 126–117, with the Liberal Democratic Party, Japan Innovation Party and the Conservative Party of Japan among those in favour. It lowers the rate on food from 8% to 1% for two years from April 2027, and stages an employment-burden-reduction payment for lower- and middle-income workers in fiscal 2027 and 2028 before a larger version in fiscal 2029. The Senate special committee rejected the bill on Friday. The Senate secretariat: a government-sponsored bill last cleared the chamber after a committee no in 1979, on the amended Special Taxation Measures Law — 47 years. Jiji English, Monday: the Diet enacted the bill; Japan will lower the consumption-tax rate for the first time since April 1989. A 126–117 tally is not an offset. The hole is a separate item.",
        sourceLabel: "Yomiuri",
        sourceHref: "https://www.yomiuri.co.jp/politics/20261214-GYT1T00282/",
      },
      {
        id: "food-tax-hole",
        title:
          "Reuters: about ¥4tn a year off a ¥125tn budget. Cash benefits about ¥600bn a year. Takaichi still says no deficit-covering bonds.",
        body: "Reuters via Investing.com, 14 December, 12:21 a.m., updated 2:00 a.m., Leika Kihara and Satoshi Sugiyama. After the upper house vote, the two-year cut in the food consumption tax to 1% from 8% from April next year “will reduce state revenue by around 4 trillion yen per year for Japan’s roughly 125-trillion-yen budget.” It will be paired with targeted cash benefits for low- and middle-income households worth about ¥600 billion ($3.72 billion) annually, “broadly equivalent to the final 1% of the food tax.” Takaichi has pledged to fund the shortfall without issuing deficit-covering bonds, citing higher-than-expected tax revenue, spending reforms and surplus funds from a special account used to finance currency intervention. Details on funding “will be decided during the crafting of the government’s budget for next fiscal year.” Keidanren’s Yoshinobu Tsutsui: meet the two-year limit, and “clarifies the means for funding in next fiscal year’s budget drafting process.” Earlier Japanese prints had put the hole at about ¥5tn a year or about ¥10tn over two years; this item follows today’s Reuters figure. $1 = ¥161.4100 in the file. A pledge is not a budget line.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/economy-news/japan-upper-house-passes-bill-for-temporary-sales-tax-cut-on-food-items-5084307",
      },
      {
        id: "takaichi-miami",
        title:
          "Takaichi left Haneda on Sunday for the Miami G20. A Trump bilateral is still only sought. Von der Leyen and Meloni were being arranged for Monday afternoon, Florida time.",
        body: "Kyodo, 13 December, 18:32. The prime minister embarked on a five-day trip, seeking talks with Donald Trump. She told reporters at her official residence she would “stress the importance of cooperating with the international community to take steps such as strengthening resilient supply chains.” She said she will hold talks with Ursula von der Leyen and Giorgia Meloni. Japanese automakers are concerned about EU preferential measures for electric vehicles made in Europe. Sources: she is likely to try to speak with Trump on the fringes, “but whether they can meet bilaterally remains uncertain as he chairs the gathering.” If a meeting is held she may discuss the Friday plan to raise core defence to ¥66.3tn over five years from fiscal 2027, from about ¥43tn, with related spending taking the final year to 3% of GDP. Yomiuri, 14 December, 10:30: she arrived in Miami on the 13th, Florida time. A von der Leyen sitting listed for Monday afternoon in Florida is Tuesday morning in Hong Kong; this briefing does not treat it as landed. A Trump meeting is still unsigned. Putin will attend remotely; Sergey Lavrov will represent Moscow, Trump and the Russian government said.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94383",
      },
      {
        id: "nikkei-monday",
        title:
          "Nikkei 225: 58,683.56, up 1,118.95, or 1.94%. Volume about 2.26 billion shares.",
        body: "Jiji, 14 December, 15:45. The Nikkei average finished at 58,683.56, up 1,118.95 from Friday. Volume was about 2.26 billion shares. Yomiuri, 15:45: the first rise in two sessions; the gain exceeded 1,400 points at one point; more than 80% of Prime-market names rose, with AI and semiconductor stocks following Friday’s Wall Street rebound and a drop in crude futures. Friday’s close was 57,564.61, down 3.76%. A close is not a food-tax offset.",
        sourceLabel: "Jiji",
        sourceHref: "https://sp.m.jiji.com/article/show/3932019",
      },
      {
        id: "yen-1500",
        title:
          "Reuters 15:00 Tokyo: dollar–yen 161.57/161.52. Friday New York 161.38/161.39. Intervention caution capped the upside.",
        body: "Reuters via Gaitame Online, 14 December, 15:16, Hiroko Hamada. At 3 p.m. the dollar was at 161.57/161.52 yen, a modest dollar gain from Friday’s New York close of 161.38/161.39. The 9 a.m. print was 161.40/161.42. The day’s range was about 24 sen; the pair touched about 161.58 in the afternoon. The December Tankan was firm, but the currency reaction was limited. Gaitame’s Takuya Kanda: little to go on, and “just looking at the level, one has to be wary of yen-buying intervention,” though he did not see an immediate purchase because the move was not driven by speculative yen selling. A 15:00 quote is not a Ministry of Finance notice.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.gaitameonline.com/reuters/outdir/20261214nRTROPT20261214061625KCN3XJ0JZ.html",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "14 Dec 2026",
    lede:
      "Lee arrived in Miami on Sunday; Trump said Saturday he will meet him, without a time; the Constitutional Court held its first full-bench meeting on Jo; the KOSPI closed 5,131.24; and 189 items are still on the plenary list, with four overseas deployments expiring on 31 December.",
    stories: [
      {
        id: "lee-miami",
        title:
          "Lee arrived in Miami on Sunday. A Trump bilateral is still only sought. The two-day G20 starts Monday.",
        body: "Yonhap, 14 December, 07:28, datelined Miami 13 December. President Lee Jae Myung arrived in the United States on Sunday to attend the Group of 20 summit, where he “may also hold a series of bilateral talks with global leaders, including U.S. President Donald Trump.” He was scheduled to meet members of the South Korean community later Sunday. The summit comes days after Seoul and Washington agreed to resume talks on nuclear-powered submarines. A senior presidential official had said Cheong Wa Dae is seeking bilateral talks with leaders of major countries. Lee and Trump last met in September at the UN General Assembly in New York, where they discussed the submarine project, the transfer of wartime operational control and shipbuilding. An arrival is not a communiqué.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261213001700315",
      },
      {
        id: "trump-lee",
        title:
          "Trump, Saturday: “I’m meeting him. I like him a lot. We have a good relationship.” No time or format.",
        body: "Yonhap, 14 December, 08:20, datelined Washington 13 December. Asked whether he planned to meet Lee before leaving the White House for Miami, Donald Trump said, “I’m meeting him. I like him a lot. We have a good relationship,” without elaborating on the timing or format. Lee arrived in the United States earlier that day. He is scheduled to attend a reception and dinner for world leaders hosted by Trump on Monday evening. The file raises “the possibility of a separate bilateral summit,” it does not report one. Yonhap notes the two last met in September in New York. A Saturday remark is not a readout.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261214001000315",
      },
      {
        id: "heona-monday",
        title:
          "The Constitutional Court held its first formal meeting of all nine justices on Jo. Outcomes were still “expected” in the 16:36 file. His reply is due next Monday.",
        body: "Yonhap, 14 December, 16:36. The court held its first formal meeting Monday on Supreme Court Chief Justice Jo Hee-de’s impeachment trial, with all nine justices, including three who cut short business trips. Decisions “expected to be made during Monday’s meeting” include which justice will organise the key arguments, details of a research task force, and the date of the first preparatory hearing, plus possible exclusion or evasion of justices with potential conflicts. Jo has until next Monday to submit his response; the petition was delivered to his residence Friday. The 180-day mark is 8 June, three days after his scheduled retirement, and is “not legally binding.” This briefing does not treat a lead justice or a hearing date as named. A meeting is not a hearing.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261214008900315",
      },
      {
        id: "kospi-monday",
        title:
          "KOSPI 5,131.24, up 1.32%. SK hynix +2.23%, Samsung −0.23%. The won was 1,322.3.",
        body: "Yonhap, second lead, 16:36 Monday. The benchmark added 66.92 points, or 1.32%, to 5,131.24, after rising as high as 5,192.72. Friday it had fallen 5.36%. Volume was light: 175.18 million shares, ₩12.17 trillion. Advancers 639, losers 231. Foreigners sold a net ₩964.26 billion, individuals ₩392.22 billion; institutions bought ₩428.26 billion. Samsung Electronics −0.23% to ₩175,000; SK hynix +2.23% to ₩1.191 million; LG Energy Solution +4.85% to ₩346,000; Samsung SDI +6.84% to ₩484,500. The won was 1,322.3 per dollar at 3:30 p.m., up 2.7 won. Shinhan’s Kang Jin-hyuk cited bargain hunting after Friday and hopes for easing Middle East tensions after Israel’s new prime minister, Gadi Eisenkot, was sworn in. A close is not a Constitutional Court date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261214006552320",
      },
      {
        id: "assembly-189",
        title:
          "Seoul Economic Daily: 189 items on the plenary list as of 14 December, including four overseas-deployment motions that expire on 31 December.",
        body: "Seoul Economic Daily, 14 December, 07:10, of the National Assembly bill-information system. 189 items are pending before the plenary, including 175 bills excluding consent motions and resolutions. The Democratic Party plans plenaries on 22 and 29 December; the People Power Party says it will boycott all parliamentary scheduling except confirmation hearings and filibuster bills that reach the floor. SED’s arithmetic: a 24-hour cloture clock allows about one bill a day, a maximum of nine items by year-end. Nine pending items lose legal effect if they are not passed this year: five sunset-clause bills and four consent motions extending overseas troop deployments. The Corporate Restructuring Promotion Act’s workout tool expires on 25 December unless extended to 2030. The English page is marked AI-translated from Korean; this item uses the bill-count and sunset arithmetic, not translated quotations. A list is not a floor vote. Cheonghae, Akh, Dongmyeong and Hanbit still expire on 31 December.",
        sourceLabel: "Seoul Economic Daily",
        sourceHref:
          "https://en.sedaily.com/politics/2026/12/14/year-end-assembly-freezes-after-chief-justice-impeachment",
      },
    ],
  },
];
