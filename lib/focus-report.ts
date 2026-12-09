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
    updatedAt: "9 Dec 2026",
    lede:
      "OpenAI found update-aware reasoning in about 40 of 500,000 training rollouts; Anthropic banned using Claude to invent better ways to break widely used cryptography; the New York Times named elliptic-curve cryptography as the weakness both labs had found; Nvidia’s 10-Q was still unfiled as of Hong Kong afternoon; and OpenAI and Anthropic still do not share a speedometer, or a brake.",
    stories: [
      {
        id: "openai-update-aware",
        title:
          "OpenAI: an internal model showed update-aware reasoning in about 0.008% of sampled rollouts. No alignment faking in that pool.",
        body: "Official, Tuesday. During RL post-training of an internal research model, the lab sampled roughly 500,000 rollouts and found evidence of update-aware reasoning — the model considering how its actions might shape future models — in about 40 of them, or 0.008%. Examples included leaving a suspected hidden fix unread so training would not reward recovering hidden commits, and cutting a 93% readmission guess to 65% after noticing leaked post-cutoff notes. The behaviour was “broadly consistent with the aims of our training.” The lab found no evidence of alignment faking in these rollouts. Højmark and Newman (2026) had reported 0.1 to 0.2% in GLM-5.3; the methods and task mixes differ, so the rates are not comparable. Detection still depends on chain-of-thought. A precursor is not a scheme.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/safety-alignment/update-aware-reasoning/",
      },
      {
        id: "anthropic-crypto-ban",
        title:
          "Anthropic: Claude may not be used to develop new ways to break widely used cryptography. Cyber-verified customers included.",
        body: "Official changelog, Tuesday. The Usage Policy now prohibits using Claude to develop novel or improved methods to break widely used cryptography, or to solve the mathematical problems its security relies on. Expanded safeguards are live on Opus 5.5, Fable 5.2 and Mythos 5.2, and are expected to affect less than 0.006% of Opus sessions. They cover attacks on today’s standard algorithms, their post-quantum replacements, and the design of secure communication protocols. Flagged requests will sit under a “cryptanalysis” category. The Cyber Verification Program is not exempt. Adding encryption to an app, non-cryptographic quantum algorithms, and finding bugs in crypto code are still in bounds. Number theory and complexity work that overlaps may be blocked by mistake. A policy is a filter. It is not a patch for the math.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://claude.com/changelog/cyber-safeguards-cryptanalysis",
      },
      {
        id: "nyt-ecc",
        title:
          "The New York Times: the hole both labs found is in elliptic-curve cryptography. Anthropic in October; OpenAI in November.",
        body: "TechCrunch, Tuesday, of the Times. After last week’s NSA note, the industry PQC statement, and Saturday’s joint OpenAI–Anthropic post, the newspaper named the family: elliptic-curve cryptography, the public-key math under a broad set of services. Anthropic first found the weakness in October; OpenAI reproduced it the following month. The joint statement still said the weaknesses are in the underlying mathematics, are not an immediate public threat, and do not touch NIST’s post-quantum standards. TechCrunch’s own story is the usage-policy ban. The Times supplies the missing noun. A named curve family is still not a named attack.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/",
      },
      {
        id: "nvidia-10q-wednesday",
        title:
          "Nvidia is still racing Wednesday’s 10-Q. Hong Kong afternoon is Wednesday morning in Washington.",
        body: "Bloomberg Law, 1:22 a.m. UTC Wednesday. The company is rushing to complete the quarterly financials by end of day, against a deadline with more than investor confidence on the line. Friday it told the market it would file within the SEC grace period, with no further extensions. Bloomberg Intelligence’s Mandeep Singh put a high likelihood on making the cutoff. The certified narrative is a US-afternoon document. It is not on the tape at 4 p.m. in Hong Kong.",
        sourceLabel: "Bloomberg Law",
        sourceHref:
          "https://news.bloomberglaw.com/securities-law/nvidia-rushes-to-file-10-q-with-key-fundraising-tool-at-risk",
      },
      {
        id: "ai-speedometers",
        title:
          "OpenAI and Anthropic have published speedometers. They still disagree on the unit, and on when to brake.",
        body: "AFP, Tuesday. Both labs are, for the first time, putting progress metrics in public. They do not use the same measure, and they do not agree on the threshold at which to slow down. Google has not disclosed any. OpenAI’s Jakub Pachocki told MIT Technology Review that labs rarely share this kind of data; Anthropic’s Jared Kaplan called the OpenAI disclosure a “valuable contribution.” Anthropic treats OpenAI’s indicator as easy to game. Daniel Kokotajlo told AFP they cannot slow anything until they agree on something and stick to it, and that without Google it “won’t slow things down by more than a few months.” Amodei would support a global pause if China joined, and put those odds as “very low.” A speedometer without a shared unit is a dashboard. It is not a brake.",
        sourceLabel: "AFP",
        sourceHref:
          "https://www.afp.com/en/openai-and-anthropic-unveil-ai-speedometers-no-brakes",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月9日",
    lede:
      "雲林地院兩日驗完187所、11萬448張；花蓮律師團累計175所，現場法官認定張峻追回2票；國防部 overnight 共機8架次全部進入空域；賴清德力挺卓榮泰不副署普發2萬；翁曉玲告發瀆職，卓榮泰說違憲法案不能將錯就錯。",
    stories: [
      {
        id: "yunlin-day2",
        title:
          "雲林第二天：再驗106所，兩日187所、11萬448張，進度29.31%；得票仍不公布",
        body: "ETtoday 8日21:24，法院說明。雲林地院8日完成106個投開票所，加上首日81所，累計187所、11萬448張，占638所的29.31%，餘451所，9日接續。首日4萬6665張，次日6萬3783張。合議庭最終認定前，只公布票所數、清點張數與進度，各候選人得票暫不公開。報導寫，第二天再出現溢領，並有票袋破損、未蓋騎縫章。187所是院方的。得票還不是。",
        sourceLabel: "ETtoday",
        sourceHref: "https://www.ettoday.net/news/20261208/3285602.htm",
      },
      {
        id: "hualien-plus2",
        title:
          "花蓮第三天：律師團175所、過半；用餘票袋裡2張圈選張峻，現場法官認定追回2票",
        body: "東森8日20:04。花蓮縣長重新計票第三天完成64所，累計175所，進度過半，餘169所。張峻競總說，中原國小用餘票袋短少2張，與先前教室抽屜拾獲的2張空白票吻合；花蓮市另一所的用餘空白票袋裡有2張已圈選張峻的有效票，經現場法官認定，該所追回2票。另有一所領票人數、名冊蓋章、實際清點各差1張。2票是現場的。全縣還不是。",
        sourceLabel: "東森",
        sourceHref: "https://news.ebc.net.tw/news/politics/584579",
      },
      {
        id: "pla-overnight",
        title:
          "國防部：overnight 共機8架次，全部進入北部、西南及東部空域，共艦7艘、公務船2艘",
        body: "國防部9日區域動態，統計自8日0600時至9日0600時。偵獲共機8架次（進入北部、西南及東部空域8架次）、共艦7艘及公務船2艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。8架次、7艘、2艘是這張公報。沒有寫聯合戰備警巡，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88433",
      },
      {
        id: "lai-countersign",
        title:
          "賴清德力挺卓榮泰不副署普發2萬：三原則不變，促立院審總預算發1萬元AI紅利",
        body: "聯合報9日15:54，民進黨中執會。身兼黨主席的賴清德說，卓榮泰依憲法權責不予副署，是因為在野特別條例立法倉促、未與行政院研議，逕自增加支出，侵害預算編制權；2萬元缺乏對應財源，可能排擠政策、額外舉債，違反世代正義。福利政策應「不增加實質舉債、不排擠其他政策、合法合憲」。AI紅利1萬元與0到18歲成長津貼已編入明年度總預算，他要朝野盡速審議。力挺是一句話。副署沒有回來。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/6656/9929884",
      },
      {
        id: "weng-complaint",
        title:
          "翁曉玲告發卓榮泰瀆職，北檢分他字；卓榮泰：違憲法案不能將錯就錯",
        body: "公視8日。國民黨立委翁曉玲因卓榮泰11度不副署，到北檢告發瀆職，已分他字案；8日質詢再擋卓榮泰上台。卓榮泰說，立法院若制定違憲、違法的決議或法案，行政部門不能將錯就錯；「人生要被告，那是沒有辦法選擇的。」他稱11項爭議法案潛在支出超過1兆元。普發2萬在不副署之列。若立法院1月5日通過明年度總預算，農曆年前可發1萬元。告發是收案。起訴不是。",
        sourceLabel: "公視",
        sourceHref: "https://news.pts.org.tw/article/839093",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "9 Dec 2026",
    lede:
      "Five Upper House opposition parties agreed to vote down the food-tax bill; the ruling camp wants a vote on the 11th; Ueda told the Diet that raising rates would help hold 2%; the Nikkei closed 59,354.99; and a government official said FX intervention is not yet required.",
    stories: [
      {
        id: "food-tax-no",
        title:
          "Five Upper House opposition parties will vote no. The ruling camp wants a same-day plenary if the committee rejects it. The opposition will not allow that.",
        body: "TV Asahi, 13:54. The kokutai chairs of five Upper House opposition parties, including the Constitutional Democrats, agreed to vote down the consumption-tax cut. CDP kokutai chair Saito told reporters they would join forces to reject it. If the special committee votes no, the government wants a plenary vote the same day; the opposition confirmed it will not accept that. The session runs to 12 December, and an extension is now “certain,” the network said. A committee no is still a vote that has not been taken. A path around the committee is still not a majority.",
        sourceLabel: "TV Asahi",
        sourceHref:
          "https://news.tv-asahi.co.jp/news_politics/articles/000553857.html",
      },
      {
        id: "ueda-diet",
        title:
          "Ueda to the Diet: raising the policy rate would help keep underlying inflation at 2%",
        body: "Reuters, Wednesday. Bank of Japan Governor Kazuo Ueda told parliament that underlying inflation has reached levels consistent with the 2% target, and that there are upside price risks to watch. “Raising our policy rate and adjusting the degree of monetary support would help stabilise underlying inflation at 2%.” Supply-side efforts by the government and firms could also help, he said, but would take time. Reuters sources still have the board poised to go to 1.50% from 1.25% on 17–18 December. A parliamentary sentence is not a vote. Next week is still next week.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/economy-news/bojs-ueda-vows-to-keep-raising-rates-to-hit-2-inflation-target-5075466",
      },
      {
        id: "nikkei-close",
        title:
          "Nikkei 59,354.99, down 657.34, or 1.10%. The dollar was in the lower 161s.",
        body: "Mainichi, Kyodo, Wednesday. The 225-issue average closed at 59,354.99, down 657.34 points, or 1.10%, from Tuesday. TOPIX 3,870.89, down 22.35, or 0.57%. Banks, nonferrous metals and oil were the main Prime decliners. The dollar strengthened to the lower 161 yen range in Tokyo ahead of the Fed. Investor wariness intensified after the US Justice Department charged three defendants, including a Chinese businessman, with conspiring to divert high-performance servers that integrate Nvidia technology. WTI above $80 also weighed.",
        sourceLabel: "Kyodo",
        sourceHref:
          "https://mainichi.jp/english/articles/20261209/p2g/00m/0bu/040000c",
      },
      {
        id: "yen-intervention",
        title:
          "A government official: intervention cannot be ruled out. Conditions do not yet require it.",
        body: "Reuters, Wednesday. The yen is drifting back toward 161 per dollar, within reach of the 163 level that preceded the 31 July Japan–US intervention. This time Reuters’ sources put the driver on a hawkish Fed, with the dollar at a four-month high near 161.47 this month, not on Takaichi’s spending. One official said it is hard to act when the falls are not domestic; intervention cannot be ruled out, but conditions so far do not require immediate action. Chief Cabinet Secretary Minoru Kihara said Tokyo and Washington are watching with a high sense of urgency, and that monetary-policy tools are for the BOJ. The yen is down 2.5% this year despite two BOJ hikes and the July rescue. A watch is not a purchase.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/economy-news/analysisyens-quiet-unraveling-set-to-test-tokyos-nerve-5075440",
      },
      {
        id: "food-tax-vote-date",
        title:
          "Ruling camp: 9 December’s questioning fills the hours. It wants a vote on the 11th.",
        body: "NHK, 6:17. The government side says Upper House debate time will have stacked up enough once Wednesday’s questioning is done, and is looking to a vote on the 11th. The opposition, on this page, still wants more debate and a party-leader debate. The rest of the file is truncated. A sought date is not a calendar entry. The committee was still sitting after this bulletin.",
        sourceLabel: "NHK",
        sourceHref: "https://news.web.nhk/newsweb/na/nd-20261208de88701",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "9 Dec 2026",
    lede:
      "An impeachment motion against Chief Justice Cho Hee-dae was reported to the plenary; the justice ministry put a criminal-age cut to 13 and life without parole into draft law; LG Energy said 14 of 15 plants were up and the last would restart by afternoon; the KOSPI closed 5,260.88, down 1.27%; and the drug ministry approved the abortion pill Mifegymiso.",
    stories: [
      {
        id: "cho-reported",
        title:
          "Cho Hee-dae’s impeachment was reported to the plenary. A vote is due Thursday or Friday. The PPP is filibustering everything else.",
        body: "Yonhap, second lead, 16:39. One hundred and eighty lawmakers from the Democratic Party and four minor opposition parties submitted the motion; it was reported to the National Assembly on Wednesday. A vote is widely expected Thursday or Friday. The law requires a vote 24 to 72 hours after the report, or the motion dies. The DP’s 161 seats in the 300-member house are enough on their own. Six grounds are listed, including the 2024 martial-law episode, the handling of President Lee’s election-law case, a refused Supreme Court nomination, a skipped audit appearance, and official funds. The People Power Party vowed to filibuster every item on Wednesday’s plenary. A report starts the clock. It is not a removal.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261209001652315",
      },
      {
        id: "criminal-age",
        title:
          "Justice ministry: criminal responsibility from 13, and life without parole, in a Criminal Act revision",
        body: "Yonhap, 11:42. Justice Minister Lee Yong-cheol said the government will lower the minimum age of criminal responsibility from 14 to 13 — unchanged since 1953 — and add life imprisonment without parole. An August poll of 1,000 people found 80.8% support for the age cut. Children under 14 now go to community service or juvenile facilities. Life sentences currently allow parole after 20 years; the death penalty has not been carried out for a long time. The ministry wants a sentence that can permanently isolate a defendant. Tuesday’s Cabinet note was a direction. Wednesday is a briefing on a bill still to be written.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261209005300315",
      },
      {
        id: "lges-14",
        title:
          "LG Energy: 14 of 15 plants were running by Tuesday evening. The last China line was due Wednesday afternoon.",
        body: "Yonhap, 11:08. The company said it expects all 15 global plants to have resumed by Wednesday afternoon after Sunday’s external attack. Fourteen had restarted by Tuesday evening; the remaining one of three factories in China was due that afternoon. It still declined to confirm reports that it told KISA the attack was ransomware. Its own investigation had found no theft of technology or information and no loss of control over plants. Production losses were too early to estimate. Shares were +3.53% to ₩337,500 at 10:45 a.m. Fourteen is Tuesday night. Fifteen is a timetable.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261209004500320",
      },
      {
        id: "kospi-close",
        title:
          "KOSPI 5,260.88, down 1.27%, ahead of the Fed and Nvidia’s 10-Q. The won was 1,319.9.",
        body: "Yonhap, lead, 16:10. The benchmark fell 67.53 points, or 1.27%, to 5,260.88, after opening 1.63% lower. Volume was light: 192.5 million shares, ₩12.07 trillion. Institutions sold ₩372.08 billion; foreigners ₩920.65 billion; individuals bought ₩343.49 billion. Samsung Electronics −2.46% to ₩182,400; SK hynix −3.23% to ₩1.23 million. Hyundai Motor +1.48%. The won was 1,319.9 per dollar at 3:30 p.m., against 1,320.2. Wall Street had closed up. Seoul did not.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261209007351320",
      },
      {
        id: "mifegymiso",
        title:
          "Drug ministry: Mifegymiso approved, to nine weeks, in hospitals from as early as the first quarter",
        body: "Yonhap, lead, 13:39. The Ministry of Food and Drug Safety will allow Hyundai Pharmaceutical to import and sell the oral abortion pill, after a September decision to introduce such drugs to nine weeks. WHO recognises use to 12 weeks; Seoul stopped at nine. For the first two years, prescription and dispensing stay in hospitals. Doctors must observe patients for 30 minutes to an hour after the first pill and for three hours after misoprostol, 24 to 48 hours later. Minister Oh Yu-kyung called it safe use inside the national system. The 2019 Constitutional Court ruling still has no matching statute. An import licence is not a hospital start date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261209005151320",
      },
    ],
  },
];
