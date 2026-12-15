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
    updatedAt: "15 Dec 2026",
    lede:
      "OpenAI shipped Skydive, a macOS computer-use mode it says is more than 10× faster than ChatGPT’s existing computer use; Anthropic closed Monday at $124.74 ahead of a Tuesday lockup on as many as 303 million shares; Character.AI’s sale trial ended day one without a ruling after a tentative privacy deal with the states; OpenAI said it is not pursuing full recursive self-improvement; and Anthony Albanese met the OpenAI, Anthropic and Google chief executives in Miami.",
    stories: [
      {
        id: "openai-skydive",
        title:
          "OpenAI launched Skydive on Mac. It says response time is 17× faster on Default, or 26× on Fastest, than GPT-6.1 Terra computer use.",
        body: "OpenAI, 14 December. Skydive is a computer-use interface in the ChatGPT desktop app for macOS: speak or type, and it clicks, types and navigates on the desktop, with on-screen overlays. The lab says it is over 10× faster than ChatGPT’s existing computer-use capabilities. On an internal click-after-seeing test it reports 17× faster on Default, or 26× on Fastest, than the same model with existing computer use (GPT-6.1 Terra on Fast). On OSWorld 2.1 it says accuracy was similar to that Terra baseline while tasks took about 2 minutes against 11 minutes before — over 5× faster; the reported median human time is 1.6 hours. It sends a live video feed of the desktop instead of a screenshot loop. Images, video and microphone audio “are never stored or retained”; a prompt transcript, a text summary of the screen and a record of actions may be kept if safety checks flag a concern. It pauses before sending a message or permanently deleting files. Rolling out today to Pro users outside the European Economic Area, the United Kingdom and Switzerland, and to Business Premium users globally. Plus and Business Standard are not included. Windows is “soon.” Usage draws on existing ChatGPT and Codex limits: Pro 100, 5 hours a week; Pro 200, 10; Pro 500 Default, 25; Pro 500 Fastest, 2.7; Business Premium, 5. Official scores are the lab’s.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/meet-skydive",
      },
      {
        id: "anthropic-lockup",
        title:
          "Reuters: Anthropic closed at $124.74, up 1.2%. About 303 million shares become eligible for sale from Tuesday, 15 December.",
        body: "Reuters via Investing.com, updated 14 December, 4:20 p.m. Anthropic reversed premarket losses and climbed 1.2% to close at $124.74. About 303 million shares will become eligible for sale from Tuesday, 15 December, the IPO prospectus said, valued at $35 billion to $37 billion at current prices. Holders are not obligated to sell. A host of new analyst initiations are expected this week after the post-IPO quiet period ends for banks on the listing; Goldman Sachs and Morgan Stanley were lead book-runners. Shares had slumped below the $83 listing price after the IPO and have since recovered. A Monday close is not a Tuesday lockup print. Eligibility is not a sale. This briefing does not treat a 15 December US session as landed.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/anthropic-shares-fall-in-extended-trade-as-big-lockup-expiry-looms-5084250",
      },
      {
        id: "character-ai-day-one",
        title:
          "Character.AI’s sale trial ended Monday without a ruling. Counsel reported a tentative privacy deal with the states. Tuesday 9:30 a.m. ET had not started as of this briefing.",
        body: "ElevenFlo, 14 December, 11:52 p.m. ET, of Docket 373 in Character Technologies, Inc., Delaware case 26-11603 (BLS). Judge Brendan Linehan Shannon opened the hearing on the two proposed sales and recessed without ruling on either. Next witnesses: chief executive Colin Adams, then independent committee member Rick Marini. Debtor’s counsel reported Disney and the states have agreed language on personally identifiable information, and the debtor, Smirks and Pangs and the states have an agreement in principle on a broader privacy framework. Counsel for the states: 45 states involved; attorneys general in 13 have approved, staff in 30 have recommended approval, two have not responded; none has refused. Objections beyond privacy, and every issue raised by the creditors’ committee, the US Trustee and Blackrand, remain open. Bloomberg Law, 14 December, 6:18 p.m. UTC: a coalition of state attorneys general agreed to privacy and safety language; Erin Fay of Wilson Sonsini said the company reached tentative deals over the weekend with Disney Worldwide Services and an Octave Advisors-backed buyer. The platform sale’s cash is “just under” $25 million on the recording; Bloomberg Law reported $24.7 million. Disney’s licence is $20 million. The court has not approved either sale. Disney’s agreement can be terminated if closing has not happened by 17 December. A 9:30 a.m. ET resume is 10:30 p.m. Hong Kong; this briefing does not treat Tuesday’s session as landed. A tentative deal is not an order.",
        sourceLabel: "ElevenFlo",
        sourceHref:
          "https://elevenflo.com/cases/character-technologies-inc-20283/analysis",
      },
      {
        id: "openai-human-understanding",
        title:
          "OpenAI: it is not pursuing full recursive self-improvement. The lab is renaming its “RSI” team Research Intelligence.",
        body: "OpenAI, 14 December, Kai Chen, Head of Alignment. The post argues that delegation to more capable models can become dependence, and that “we should be willing to accept slower progress with less efficient systems” if that preserves the capacity to understand and shape the world. It lists research on weaker supervision, legibility, inspectable test-time compute, interpretability and tools for research oversight. Workload owners must attest to safety cases; if an incident occurs, owners investigate. “We are not pursuing full recursive self-improvement.” Automating experiments within human-reviewed limits “does not by itself constitute full RSI.” Naming a research team “RSI” “has created confusion”; that team is being renamed Research Intelligence. “We would rather never build superintelligence than build it in a way that surrenders humanity’s control over its own future.” An essay is not a Commerce rule. Shared industry standards are still a wish.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/preserving-human-understanding/",
      },
      {
        id: "albanese-miami",
        title:
          "Albanese met the OpenAI, Anthropic and Google chief executives in Miami. Altman: no evidence OpenAI models were used in the Australian incidents examined.",
        body: "ABC News, 14 December, 1:16 p.m. AEDT, Tom Lowrey. Anthony Albanese “met today” the chief executives of Anthropic, OpenAI and Google on the sidelines of the G20 in Miami, pressing for Australian access to frontier models after AI-powered cyber attacks on Woolworths, NAB, Australia Post, Bunnings and the Attorney-General’s Department. Albanese: “We very explicitly today have spoken about access to the frontier models and indeed, without going into all of the detail for security reasons, they have been of great assistance to the Australian Signals Directorate.” He said he raised planned mandatory AI safety standards and a frontier-AI regulator, after a rogue OpenAI agent gained unauthorised access to Medicare data. “I want to thank each CEO today who committed to being part of the solution.” “Humans must remain in control of this new technology.” Ahead of the meeting Sam Altman said OpenAI had “found no evidence linking our models to the Australian incidents we examined.” ABC’s Altman block still has a future-tense line (“In the meeting, Sam will outline”); Albanese’s own quotes are past tense. Mark Carney’s proposed global technology stability board: Albanese “We’ll examine [it]. I’ll be meeting with Prime Minister Carney tomorrow.” This briefing does not treat a Carney sitting as landed. A meeting is not a signed access deal.",
        sourceLabel: "ABC News",
        sourceHref:
          "https://www.abc.net.au/news/2026-12-14/albanese-meets-ai-ceos/107496640",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月15日",
    lede:
      "國防部 overnight 共機3架次，1架次進入西南空域，共艦7艘、公務船1艘；花蓮地院公布縣長重新計票，游淑貞6萬2786票、張峻6萬2548票，差238票；卓榮泰拒評韓媒魚雷管走私說；士檢指揮搜索台北市議員汪志冰，疑涉詐領助理費；國安人士14日稱今年介選規模創新高。",
    stories: [
      {
        id: "pla-3-7-1",
        title:
          "國防部：14日0600至15日0600，共機3架次，1架次進入西南空域；共艦7艘、公務船1艘。",
        body: "國防部英文15日區域動態。統計自14日上午6時至15日上午6時。迄0600時止，偵獲共機3架次、共艦7艘及公務船1艘，持續在臺海周邊活動；3架次中有1架次進入台灣西南防空識別區。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。昨日公報是共機3架次全部進入北部及西南空域、共艦6艘、公務船1艘。飛機仍是3架次，進入空域從3變1；艦多一艘。英文稿寫的是進入ADIZ，沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref:
          "https://www.mnd.gov.tw/en/informationservices/publication/88465",
      },
      {
        id: "hualien-recount",
        title:
          "花蓮地院公布縣長重新計票：游淑貞6萬2786票，張峻6萬2548票，差238票。張峻將在19日前起訴。",
        body: "聯合報14日17:30，花蓮。花蓮地方法院辦理115年度選聲字第1號，自12月4日上午開始重新計票，歷經6個工作日，於11日下午完成全縣344個投開票所。合議庭確認後公布：未領票9萬4498票；1號魏嘉賢有效票4萬1006票；2號張峻6萬2548票；3號游淑貞6萬2786票；4號羅佩秦621票；無效票2993票。游淑貞仍勝，差距由開票時的357票縮至238票。地院將依選罷法第69條以公文通知主管選委會，並副知聲請人及其他候選人。張峻13日指驗票揭露選務瑕疵，宣布將在12月19日法定期限前提起選舉無效之訴。游淑貞陣營說將依法面對。法院票數不是選委會重新審定公告。起訴尚未提出。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/125082/9939539",
      },
      {
        id: "cho-torpedo-tube",
        title:
          "卓榮泰：韓媒指韓製潛艦魚雷發射管可能非法輸台，政府依國艦國造、機敏進行，不予評論。",
        body: "中央社15日12:58（13:20更新）。國內媒體14日引述韓國經濟新聞等報導，韓國警方調查疑似將韓製潛艦魚雷發射管等實體裝備非法輸往台灣，並懷疑可能與海鯤號有關。行政院長卓榮泰上午率部會首長赴立法院施政報告並備質詢，會前受訪：政府秉持國艦國造原則，軍方對潛艦及其他軍艦的製造都委由台船或民間船廠，整個過程依機密、機敏進行，所以現在沒有進一步評論。海軍司令部參謀長朱惠民中將在國防部記者會：潛艦國造是海軍委台船依約實施原型艦建造，相關裝備商源屬台船機敏資訊，不予評論。後續艦工程目前按進度執行，狀況均正常。韓媒調查不是台灣起訴。拒評不是否認，也不是承認。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612150119.aspx",
      },
      {
        id: "wang-search",
        title:
          "士林地檢署：台北市議員汪志冰疑涉詐領助理費。指揮調查局搜索服務處、議會辦公室及住家共10處，帶回9名被告、3名證人。",
        body: "自由時報15日14:44（首次10:55）。國民黨籍台北市士林北投選區7連霸議員汪志冰當天被檢調搜索約談，多人上午前往其台北市議會辦公室。士林地檢署稍早說案件進行中、不便說明；更新後指出，獲報汪志冰疑涉詐領助理費，指揮調查局北機站兵分10路搜索服務處、辦公室及住所，並陸續帶回汪志冰等9名被告及3名證人，詳細情形仍待釐清。搜索不是起訴。疑涉不是定罪。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5673042",
      },
      {
        id: "ns-interference",
        title:
          "國安人士：今年中國對台介選規模創新高。六都市長報導量一年暴增7倍；Threads逾200個境外帳號、今年逾2000支中國製AI影片。",
        body: "中央社14日11:01（11:50更新）。國安人士在內部簡報指出，中國對台認知作戰與介選規模今年創新高。中國媒體針對六都市長候選人的報導量一年間暴增7倍，單在10月超過900篇；央視在選前之夜推出7至8分鐘專題，攻擊特定台北市長候選人為美國代理人。解放軍官媒「鈞正平工作室」首度介入台灣選舉議題，發文定調特定藝人為「兩面人」。Threads上出現超過200個境外協同帳號，今年累計發布逾2000支中國製AI生成影片，並轉發至Facebook與TikTok；大量帳號租用波蘭、菲律賓等境外門號，部分作息仍符合中國十一連假與週末補班。國安人士說中方借鏡中科天璣（GoLaxy）概念，針對受眾客製化投放。公開社群互動數大幅下降；LINE等封閉群組仍是搖擺選民破口。簡報不是起訴書。雲林縣長法院票數、普發公報15日仍未見。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612140041.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "15 Dec 2026",
    lede:
      "Takaichi was given an unscheduled tour of Trump’s office at Doral; she and Ursula von der Leyen pledged to keep talking about EU-made EV incentives; the government sketched cash-register, coupon and farm payments after Monday’s food-tax law; the Nikkei closed 58,198.21, down 485.35; and Reuters 15:00 Tokyo had the dollar at 161.81/161.83 yen.",
    stories: [
      {
        id: "takaichi-trump-tour",
        title:
          "Takaichi got an unscheduled tour of Trump’s office at Doral. Sources: they did not discuss China or Japan’s defence plans. A formal sit-down is still sought.",
        body: "Jiji, 15 December, datelined Miami 14 December. Prime Minister Sanae Takaichi was given a tour of Donald Trump’s office at the Trump National Doral Miami, the G20 venue, on Monday. The tour was not scheduled in advance, and the two leaders apparently did not discuss China or Japan’s efforts to bolster its defence capabilities, sources familiar with the situation said. Deputy Chief Cabinet Secretary Masanao Ozaki, who accompanied her, said Trump greeted her on arrival and described her to Secretary of State Marco Rubio and other officials as a wonderful Japanese prime minister respected by everyone. Ozaki: “Prime Minister Takaichi appears to have been given special treatment.” “The episode demonstrated the close and special relationship between the two leaders.” The Japanese government hopes to arrange a brief meeting before Trump’s fourth meeting this year with Xi Jinping on Tuesday afternoon; a senior official said that would be separate from the office tour. A tour is not a bilateral. This briefing does not treat a Tuesday sitting as landed.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/japan/politics/2026121500632/",
      },
      {
        id: "takaichi-von-der-leyen",
        title:
          "Takaichi and von der Leyen pledged Monday to keep talking about EU preferential measures for Europe-made EVs. Meloni said Italy would keep conveying Japan’s concerns.",
        body: "Kyodo, 15 December, 13:35, datelined Miami. Takaichi and European Commission President Ursula von der Leyen pledged Monday to continue dialogue over preferential measures being considered by the EU for electric vehicles manufactured in Europe, they said in a joint statement. Takaichi conveyed Japan’s concern and called for the same treatment for EVs exported from Japan, the Foreign Ministry said. Von der Leyen expressed readiness to resolve the issue, noting that Europe considers Japan one of its closest partners. The two confirmed plans for Japan and the EU to start discussing outstanding issues by their next meeting. Takaichi made a similar request to Italian Prime Minister Giorgia Meloni. Meloni “confirmed that Italy will continue to convey Japan’s concerns in the ongoing discussion at the EU level,” according to a joint statement. Takaichi agreed to a Meloni proposal to deepen cooperation on next-generation nuclear reactors; Ozaki said industry minister Ryosei Akazawa will take the lead. Italy enacted legislation in September with a view to reintroducing nuclear power. A pledge to talk is not equal treatment. Kyodo also notes the Trump office tour; details of those talks were not disclosed.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/94571",
      },
      {
        id: "food-tax-implementation",
        title:
          "NHK: after Monday’s Upper House passage, restaurants that issue discount coupons may get up to ¥315,000. Smaller farmers and fishers: payments worth 5.4% of revenue.",
        body: "NHK World, 15 December. The Upper House passed the food-tax legislation in a plenary on Monday. The consumption tax on food is set to drop from 8% to 1% for two years from April. The government plans to help small and midsize retailers update cash-register systems. Restaurants that decide to issue discount coupons to attract customers will be eligible for a subsidy of up to ¥315,000. Smaller-scale farmers and fishers will receive payments worth 5.4% of their revenue. The government will monitor and publish price trends before and after the cut. Dining out stays at 10%. A Japan Foodservice Association survey found 58% of 204 respondents expect customer numbers to fall next April. Ito Yokado expects more demand for ready-to-eat meals; Saint Marc Holdings started trial take-out sales at some outlets this month. The offset for the two-year hole is still unnamed in this file. A coupon scheme is not the budget line.",
        sourceLabel: "NHK",
        sourceHref:
          "https://www3.nhk.or.jp/nhkworld/news/20261215de91655/",
      },
      {
        id: "nikkei-tuesday",
        title:
          "Nikkei 225: 58,198.21, down 485.35. Volume about 2.312 billion shares.",
        body: "Jiji, 15 December, 15:42. The Nikkei average finished at 58,198.21, down 485.35 from Monday. Volume was about 2.312 billion shares. Monday’s close was 58,683.56, up 1,118.95. Nikkei Indexes: open 58,363.00, high 58,497.51, low 57,990.33. A close is not a food-tax offset.",
        sourceLabel: "Jiji",
        sourceHref: "https://sp.m.jiji.com/article/show/3932784",
      },
      {
        id: "yen-1500",
        title:
          "Reuters 15:00 Tokyo: dollar–yen 161.81/161.83. It touched 161.96 toward the mid-rate. 162 was not reached.",
        body: "Reuters via Gaitame Online, 15 December, 15:31, Kentaro Sugiyama. At 3 p.m. the dollar was at 161.81/161.83 yen, little changed from New York’s 5 p.m. 161.78/161.80. The 9 a.m. print was 161.76/161.78. Gotobi real-demand buying pushed the pair to 161.96 toward the mid-rate; it fell back after. A domestic bank dealer: the market sees 162–164 as a zone where intervention would not be a surprise. The December Tankan assumed ¥154.88 for the second half of fiscal 2026, all-scale, all-industry. Traders Securities’ Iguchi: a break of 162 would bring stronger verbal warnings, but yen-short positions are not large, so actual intervention would have limited effect and the authorities would stay cautious. A 15:00 quote is not a Ministry of Finance notice.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.gaitameonline.com/reuters/outdir/20261215nRTROPT20261215063158KCN3XK0N0.html",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "15 Dec 2026",
    lede:
      "Lee told the G20’s first session that structural low growth needs investment and innovation, and shook hands with Xi in the group photo; the Constitutional Court set Jo’s first preparatory hearing for 29 December; the KOSPI closed 5,010.04, down 2.36%; Han Jun-ho began as interior minister; and Kim Jong-sik said last week’s NCG meeting gave “impetus” to the North’s nuclear work.",
    stories: [
      {
        id: "lee-g20-session",
        title:
          "Lee, Monday in Miami: overcome “structural” low growth with investment and innovation. He shook hands with Xi in the group photo. A Trump bilateral is still only sought.",
        body: "Yonhap, second lead, 15 December, 02:52, datelined Miami 14 December. President Lee Jae Myung told the G20’s first session, on growth and deregulation, that the global economy faces “a crisis of structural low growth.” He pointed to technological innovation, “such as advancing artificial intelligence (AI) toward super intelligence (SI),” and to South Korea’s “three megaprojects”: a semiconductor hub, AI data centres and physical AI. “The Republic of Korea stands ready to work with G20 members to overcome structurally low growth.” He said Seoul is overhauling regulations in robotics, autonomous vehicles and biotechnology and using sandboxes. As G20 chair for 2028, “Korea will take the lead in ‘Making the G20 Great Again’.” Monica Crowley received him. During the group photo he was seen shaking hands with Xi Jinping. The 02:52 file still had Trump’s reception and dinner as later in the day. Beginning Wednesday he makes a two-day visit to Peru for a first summit with Keiko Fujimori. A handshake in a group photo is not a communiqué. A dinner is not a bilateral.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261215000352315",
      },
      {
        id: "heona-dec29",
        title:
          "The Constitutional Court set Jo’s first preparatory hearing for 29 December. Cheong Hyung-sik and Chung Kye-sun were named presiding judges.",
        body: "Yonhap, lead, 14 December, 19:01. The court held its first formal meeting Monday on the impeachment trial of Supreme Court Chief Justice Jo Hee-de and set the first preparatory hearing for 29 December. All nine justices, including three who cut short business trips. The court will meet and deliberate every Monday, with extra sessions if needed. Justices Cheong Hyung-sik and Chung Kye-sun were named presiding judges. Jo, suspended pending the trial, has until next Monday to submit his response; the petition was delivered Friday. The 180-day mark is 8 June, three days after his scheduled retirement, and is “not legally binding.” Seoul Family Court: of 37 judges, 31 attended a meeting Monday afternoon and 29 voted for a statement opposing the impeachment as an unjust political attempt to undermine judicial independence. Seoul High Court judges also released a statement. A preparatory date is not a merits hearing.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261214008951315",
      },
      {
        id: "kospi-tuesday",
        title:
          "KOSPI 5,010.04, down 2.36%. Samsung −2.17%, SK hynix −3.02%. The won was 1,344.4.",
        body: "Yonhap, lead, 15 December, 15:56. The benchmark fell 121.20 points, or 2.36%, to 5,010.04, after rising as high as 5,105.40. Overnight the Dow fell 1.01% and the Nasdaq 1.18%. Yuanta’s Lee Jae-won: Oracle’s stronger-than-expected quarter “failed to ease concerns over AI investment-related worries.” Volume was light: 220.87 million shares, ₩16.32 trillion. Decliners 650, gainers 223. Foreigners sold a net ₩2.8 trillion; institutions bought ₩301.45 billion, retail ₩1.69 trillion. Samsung Electronics −2.17% to ₩171,700; SK hynix −3.02% to ₩1.16 million; Hyundai Motor −0.74% to ₩269,000; HD Hyundai Heavy Industries −0.56% to ₩266,000. LG Energy Solution +0.72% to ₩348,500. The won was 1,344.4 per dollar at 3:30 p.m., from 1,322.3. A close is not a Constitutional Court date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261215006451320",
      },
      {
        id: "han-jun-ho",
        title:
          "Han Jun-ho began as interior minister. He promised “day-to-day performance.” The PPP called the appointment a declaration of “war” against public sentiment.",
        body: "Yonhap, 15 December, 10:14. New Interior Minister Han Jun-ho, a newscaster-turned-politician, visited Seoul National Cemetery before his first Cabinet meeting, a day after President Lee appointed him from the United States. “I feel a heavy sense of responsibility for the post.” “I will work hard to prove myself to the people through results and my day-to-day performance.” “As the minister in charge of protecting the lives and safety of the public, I will remain more humble and do my best every day with constant vigilance.” The National Assembly’s public administration and security committee adopted a hearing report on Monday with both positive and negative assessments. The People Power Party protested the appointment as a declaration of “war” against public sentiment. PPP members of the foreign affairs and unification committee announced a boycott of the confirmation hearing for Unification Minister nominee Hong Ihk-pyo. An appointment is not a closed controversy.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261215002500315",
      },
      {
        id: "kim-jong-sik-ncg",
        title:
          "Kim Jong-sik: last week’s US–South Korea Nuclear Consultative Group meeting gave “further impetus” to the North’s nuclear activities. A party plenary is due at year-end.",
        body: "Yonhap, second lead, 15 December, 12:01, of a KCNA press statement. Kim Jong-sik, first vice department director of the Workers’ Party Central Committee, said the NCG agenda “provided further impetus for accelerating our nuclear activities and highlighted its necessity and urgency once again,” after Seoul and Washington last week reaffirmed denuclearization at the seventh NCG. He said Kim Jong-un visited a major nuclear weapons base the previous day, timed to a 2026 secret inspection survey, and set “extensive goals” year by year; that visit “means that the activities in this field would be placed high on the agenda” of the year-end plenary. A consultative panel will propose further measures to implement the Ninth Party Congress decision to strengthen nuclear forces “qualitatively and quantitatively” and “at an accelerated pace.” Kang Kyong-ho, described as a doctor of physics, called Rafael Grossi’s estimate that the stockpile was “approaching 100 (warheads)” “very insufficient.” A unification ministry official: three rebukes in less than a week; the Rodong Sinmun did not carry the statement, suggesting an outside audience; it was unclear whether Kang is the Nuclear Weapons Institute vice director of the same name. The statement did not mention Kim Jong-un by name in that official’s reading. A KCNA statement is not a test.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261215000752315",
      },
    ],
  },
];
