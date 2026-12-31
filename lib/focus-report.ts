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
    updatedAt: "31 Dec 2026",
    lede:
      "Google said an attacker copied Gemini 4 Hydrogen and Carbon code from a Christmas test environment; the Claude Desktop backlash now includes iOS and Android; Opus 5.6 dropped default zero-data-retention for businesses; OpenAI’s hardware chief would not rule out a fab; and ANT closed Wednesday at $153.37.",
    stories: [
      {
        id: "gemini-code-theft",
        title:
          "Google: Gemini 4 Hydrogen and Carbon code copied from a Christmas test environment",
        body: "Heather Adkins, Google’s vice president of security engineering, and Chris Betz, Google Cloud’s CISO, wrote on 29 December that on the 24th and 25th an attacker exploited a vulnerability involving an employee credential, entered a standalone cloud testing environment hosting Gemini models, and obtained copies of code from versions of Gemini 4 Hydrogen and Gemini 4 Carbon. Security teams blocked the access. There are no signs of model tampering, insider involvement, or unauthorized access to customer, user or training data, and no indication that unreleased next-generation models were reached. Products and operations continue to operate normally. The company is working with law enforcement to identify the attacker. CNBC, updated 4:08 p.m. ET on Tuesday, says Alphabet reported the incident to the SEC as a material cybersecurity incident; the filing did not quantify a financial impact. Alphabet fell 1.6 per cent on Tuesday. The post does not say how much code was taken, or whether model weights were included.",
        sourceLabel: "Google",
        sourceHref:
          "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/",
      },
      {
        id: "claude-desktop-backlash",
        title:
          "Anthropic ended a similar test on iOS and Android; Benton asked why the code was so broad",
        body: "CNBC, updated 5:31 a.m. ET on Wednesday, says Anthropic ended a previously undisclosed fraud-prevention test that ran 15–27 December on fewer than 10 per cent of Free, Pro, Max and Ultra Claude Desktop accounts. The company said it was hunting bulk fake accounts and resellers, collected device facts such as disk encryption and VPN use, did not read chats or anything typed, and admitted the code could have accessed more than it collected. It is deleting the data except where legally required. It also said it had ended a similar test on iOS and Android and would remove that code in a future update. The notice still does not say whether users were told in advance or could opt out. James Benton, of ExecLayer and Anthropic’s Startup and Partner Network, wrote: “Telling me afterward what you didn’t collect doesn’t address why you had the capability to collect it in the first place.” CrowdStrike’s George Kurtz: “Trust. Earned in drips. Lost in buckets.” OpenAI’s Thibault Sottiaux joked that his company had “thought about shipping some spyware.” It is the second such removal in six months, after Claude Code in China in July.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/30/anthropic-claude-privacy-backlash.html",
      },
      {
        id: "opus-zdr",
        title:
          "Opus 5.6: zero data retention is no longer the default for businesses",
        body: "The Next Web, at 5:31 p.m. GMT on 30 December, of The Information on Tuesday: for Claude Opus 5.6, companies that had a zero-data-retention promise now need a new approval. Without it, Anthropic or the cloud provider must keep prompts and outputs for 30 days, or direct requests return an error. The rule arrived with the model on 21 December and covers Anthropic’s own platform, Amazon, Google and Microsoft. Free, Pro, Max and Ultra plans are unchanged. Day.ai’s Christopher O’Donnell told The Information he cannot offer Opus 5.6 to all of the hundreds of clients he promised zero storage. Anthropic’s changelog, dated 21 December and updated on the 22nd, still says Opus 5.6 is available with ZDR for enterprise customers, that companies without an account team can apply through a Verification Portal, and that “not every applicant is approved,” The Next Web quotes from the documentation. Customers can stay on Opus 5.5, or try Enterprise Frontier Safeguards, still in beta and not for patient health records. OpenAI has offered ZDR on its most advanced models since August, The Next Web notes, also only to customers it accepts.",
        sourceLabel: "The Next Web",
        sourceHref:
          "https://thenextweb.com/news/anthropic-opus-5-6-data-retention-business-customers",
      },
      {
        id: "openai-ho-vertical",
        title:
          "Ho: he would not rule out OpenAI building a fab — “full full full vertical”",
        body: "Semafor, at 11:25 a.m. EST on 30 December, interviews Richard Ho, OpenAI’s vice president of hardware. Cooling, chip networking and rack design “can be optimized a lot better now with our models.” An Ohio data centre, reportedly with 8 gigawatts of IT compute, is planned for 2028 and would house Jalapeño accelerators designed with the company’s models. OpenAI is using models to ask whether it has enough connectors, rack screws and lasers. “If you were to give it full freedom across the entire stack, what could it do? That’s an interesting question,” Ho said. “I haven’t done that.” Near term the job is more compute, including helping outside firms; he would not rule out working with Nvidia or even Google. On a company fab: “Definitely wouldn’t put it out of the question. You know, go full full full vertical, right?” The interview does not announce a plant, a site, or a date.",
        sourceLabel: "Semafor",
        sourceHref:
          "https://www.semafor.com/article/12/30/2026/openais-chip-guru-considers-going-full-vertical",
      },
      {
        id: "ant-wednesday-close",
        title:
          "ANT closed Wednesday at $153.37, up 2.02 per cent from Tuesday",
        body: "CNBC’s quote page lists Anthropic (NASDAQ: ANT) at a regular-session close of $153.37 on 30 December, up $3.03 or 2.02 per cent, on 96.9 million shares. After-hours, as of 3:02 a.m. ET on 31 December, the print was $154.42, up $1.05 or 0.68 per cent, on 1.24 million shares. The 52-week high remains $161.87 on 24 December; the 52-week low is $73.85 on 25 November. Tuesday’s close was $150.34. US cash has not yet opened for Thursday in Hong Kong afternoon. New Year’s Eve sessions, if they run, are not treated as landed.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/quotes/ANT",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月31日",
    lede:
      "國防部31日偵獲共機1架次進入西南空域、共艦7艘、公務船5艘、空飄氣球2顆；川普簽署「豪豬法案」；賴清德臉書催總預算；民進黨林楚茵要藍白說何時審完；駐美兩架F-16地面碰撞後確認起火、兩名飛行員無傷。",
    stories: [
      {
        id: "pla-31-dec",
        title: "國防部：共機1架次進西南空域，共艦7艘、公務船5艘、氣球2顆",
        body: "國防部31日稿，自30日上午6時至31日上午6時，迄6時止偵獲共機1架次（進入西南空域計1架次）、共艦7艘及公務船5艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。中共空飄氣球計偵獲2顆。英文稿同為1 sortie、1 of 1 entered southwestern ADIZ、7 PLAN ships、5 official ships、2 PRC balloons。青年日報同稿。軍聞社加寫氣球在基隆西北空域。30日稿為共機5架次、4架次逾越中線進入北部及西南空域，共艦5艘、公務船1艘、氣球1顆。飛機少四架，艦多兩艘，公務船多四艘，氣球多一顆。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/News/plaact/88965",
      },
      {
        id: "porcupine-act",
        title: "川普簽署「豪豬法案」：對台軍售比照北約+，認證改15天",
        body: "中央社31日5時52分華盛頓專電，11時40分更新：白宮30日聲明，總統川普已簽署103項法案、否決3項，其中包括S. 1744，全名Providing Our Regional Companions Upgraded Protection in Nefarious Environments Act，簡稱「豪豬法案」（PORCUPINE Act）。眾議院16日在本屆國會休會前口頭表決通過，參院版已於去年底通過，川普在2026年結束前簽署成法。重點包括：取消外國或相關機構對台移轉美國售出的防衛項目、服務或特定裝備時須經美國總統同意的規定；超過一定金額，出口許可與對台移轉的國會認證改為15天，與北約主要盟友相同。台灣在《武器出口管制法》下比照日本、韓國、以色列、澳洲及紐西蘭，享有北約+待遇，並促進北約及北約+國家以第三方移轉美製防衛資源給台灣。法案本身不是一筆新軍售。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612310016.aspx",
      },
      {
        id: "lai-budget-facebook",
        title: "賴清德臉書：盡速審完總預算，普發一萬拚農曆年前",
        body: "中央社31日電，總統賴清德透過臉書發文。新的一年，政府將持續透過加薪、減稅、育兒支持及健康照顧，讓不同年齡、不同人生階段的國人獲得更多支持，經濟成長的果實由全民共享。他感謝行政院長卓榮泰及行政團隊。日前立法院已同意普發現金新台幣1萬元先行動支，政府正積極準備，希望國人農曆年前領到這個紅包。在今年最後一天，他期盼立法院儘速完成明年度總預算審議，讓0到18歲兒少成長津貼、各項民生福利，以及國防與科技建設都能如期推動。展望2027年，政府會持續照顧人民、強化國家。總預算仍未三讀。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9972965",
      },
      {
        id: "lin-budget-delay",
        title: "林楚茵：116年度總預算還沒審完，藍白該說何時審完",
        body: "中央社31日15時46分，民進黨發言人林楚茵說，明天邁入新年度，116年度中央政府總預算案仍未完成審議；行政院已公布明年度惠民措施，部分時程將因總預算未過而受影響。國民黨、民眾黨掌握國會多數，應向民眾清楚交代打算何時審完。公民監督國會聯盟昨日票選2026年立法院年度代表字，「拖」得42.52%；「115年度總預算送審351天才三讀」居年度十大新聞之首。今年總預算8月14日才三讀，史上最晚。立法院雖已於12月18日同意普發現金1萬元先行動支，「政府照顧人民的工作豈止於普發現金」：0至18歲兒少成長津貼每人每月5,000元，預估306.6萬名兒少；軍公教通案調薪4%，約73萬人；撥補勞保基金1,300億元、健保基金600億元。她要藍白記取延宕教訓。三讀日期仍未寫上。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9973363",
      },
      {
        id: "f16-tucson-fire",
        title: "Fox：土桑兩架F-16地面碰撞後起火，兩名飛行員無傷",
        body: "Fox News 30日晚間7時17分（台灣31日上午）寫，台灣空軍司令部星期三證實，亞利桑那州土桑國際機場地面碰撞起火的兩架F-16 Block 20屬台灣，派駐莫里斯基地，單、雙座各一，美國當地時間29日12時55分例行訓練滑行時相撞，機體受損、人員均安，肇因由美方調查。亞利桑那州緊急與軍事事務部稱起飛前碰撞，飛機起火後由消防撲滅並移走，兩名飛行員無受傷報告。聯邦航空總署初步說法仍是航管員指示前機停下讓另一架先行，後機撞上前機尾部。第162聯隊是外籍F-16飛行員主要訓練單位。官員尚未公布任務狀態與受損程度；Fox寫公眾說法尚未對上亞利桑那「兩名飛行員」與台灣單、雙座編制，也未確認駕駛是否為外籍飛行員。機場營運已恢復。",
        sourceLabel: "Fox News",
        sourceHref:
          "https://www.foxnews.com/us/taiwan-confirms-f16s-caught-fire-arizona-ground-crash-belong-air-force",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "31 Dec 2026",
    lede:
      "The Nikkei closed the year at 61,060.46, a record year-end finish; Takaichi said the rally feeds tax revenue; Asahi counted a 21,302-point high-low gap; dollar-yen was 162.45–48 at 5 p.m.; and Reuters put the year’s yen loss at about 3.55 per cent.",
    stories: [
      {
        id: "nikkei-year-end",
        title:
          "Nikkei closed the year at 61,060.46, a record year-end, up 304.65",
        body: "Kyodo, updated 18:01 on 30 December, says the 225-issue Nikkei Stock Average ended up 304.65 points, or 0.50 per cent, at 61,060.46, a record year-end close, with Topix up 24.83 points, or 0.63 per cent, at 3,981.45, also a record year-end. Markets are shut Thursday and Friday. Despite a late slump, the index posted a record annual gain of over 10,000 points and a third consecutive annual record close. It began the year slightly above 50,000, touched an all-time closing high of 72,366.34 in June, briefly climbed above 70,000 in October, then faded after an Nvidia national-security scandal and tighter data-centre talk after the US midterms. Nomura’s Wataru Akiyama said AI was “the only area capable of withstanding rising interest rates amid inflation.” Wednesday’s bounce came as dip-buying pared semiconductor losses and cheaper crude lifted a broader set of names; Prime gainers were marine transportation, transportation equipment and information and communication. The 10-year JGB yield ended at 2.770 per cent, down 0.010 point.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95901",
      },
      {
        id: "takaichi-tax-revenue",
        title:
          "Takaichi: the stock rally is a tax-revenue story, from 45,769 to 61,060",
        body: "The Japan Times, dated 31 December, of Bloomberg, says Takaichi told the Tokyo Stock Exchange’s year-end ceremony that “the robust performance of corporate earnings and the stock market leads to a natural increase in tax revenue, which in turn allows for greater budgetary allocations — thereby extending the benefits to a much wider range of people.” She noted the Nikkei 225 ended the year at 61,060, up from 45,769 when she was elected to lead her party in October 2025, and said her policy agenda had helped support the advance. The food-tax offset is still unnamed.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/31/markets/takaichi-stock-gain-economy/",
      },
      {
        id: "asahi-volatility",
        title:
          "Asahi: a 21,302-point high-low gap, Hormuz at 51,063, June close 72,366",
        body: "Asahi, at 17:54 JST on 30 December, says the Nikkei ended the year above 60,000 for the first time, at 61,060.46, up 304.65 or 0.5 per cent on the day and 10,720 points, or 21.29 per cent, on the year, beating last year’s 10,444-point rise. Topix’s 3,981.45 was a second consecutive record year-end. The gap between the highest and lowest closing levels in 2026 was a record 21,302 points, up from 21,274 the previous year, the second straight year that gap set a record. The index opened 2026 at 50,995, topped 58,000 after the February Lower House landslide, then fell to a closing low of 51,063 on 31 March after US-Israeli strikes on Iran and the effective closure of the Strait of Hormuz. It hit an all-time closing high of 72,366 on 25 June on AI data-centre names, then reversed over the summer. “It was a year of extraordinary gains in the first half, followed by a reversal in the second,” an unnamed analyst at a major securities firm said. Takaichi’s tax-revenue line is in the same piece.",
        sourceLabel: "Asahi Shimbun",
        sourceHref: "https://www.asahi.com/ajw/articles/17173361",
      },
      {
        id: "yen-5pm",
        title:
          "Dollar-yen 162.45–48 at 5 p.m. Tokyo; 10-year JGB 2.770 per cent",
        body: "Kyodo’s 30 December market wrap puts the dollar at 162.45–48 yen at 5 p.m., against 162.71–81 in New York and 162.68–69 in Tokyo at 5 p.m. Tuesday. It traded mostly in the upper 162s and briefly weakened to the lower 162s in thin year-end trade. The euro was $1.0626–0627 and 172.64–68 yen. The 10-year JGB yield ended at 2.770 per cent, down 0.010 point, “amid directionless trading with few market participants.” Officials were silent on intervention. Japanese markets are shut through Friday.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/95901",
      },
      {
        id: "yen-year-loss",
        title:
          "Reuters: the yen lost about 3.55 per cent in 2026; 10-year JGBs peaked at 3.115 per cent",
        body: "RTÉ’s 30 December Reuters file, updated 10:56, says the yen lost about 3.55 per cent in 2026, touching a 40-year low of 163.99 in July that prompted record intervention. It last traded at 162.435 per dollar, with traders on guard in thin year-end trade. The 10-year JGB yield has soared more than 70 basis points this year to 2.775 per cent, its highest year-end level since 1995, and peaked at 3.115 per cent, a level not seen since 1996. The two-year yield climbed more than 70 basis points to 1.92 per cent, its biggest annual rise and highest year-end since 1994, LSEG data in the same piece. Nomura’s Maki Sawada: “There is a sense of caution among investors about whether AI development and infrastructure expansion will continue at the same pace as before.” Kioxia surged 151 per cent and at one point was Japan’s most valuable listed company. Deutsche Bank’s Shoki Omori expects the Bank of Japan to end its hike cycle at 1.75 per cent in March; that is his forecast, not a vote. Kyodo’s Wednesday 10-year close was 2.770 per cent; the 2.775 per cent print is Reuters’ year-end figure, not used against Kyodo’s close.",
        sourceLabel: "RTÉ / Reuters",
        sourceHref:
          "https://www.rte.ie/news/business/2026/1230/1604306-japans-nikkei-completes-20-annual-surge-as-yen-tumbles/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "31 Dec 2026",
    lede:
      "Lee told aides that if the five sunset bills are not passed today the harm falls on the public; the floor leaders left the Speaker’s office with no deal; the filibuster entered a third day, with ₩1.5tn of tobacco education tax in the gap; Realmeter had 63.8 per cent against Jo’s impeachment; and the won was 1,325.9 per dollar, up about 8.5 per cent on the year.",
    stories: [
      {
        id: "lee-sunset-bills",
        title:
          "Lee: if the sunset bills are not passed today, “all the resulting harm will be borne by our people”",
        body: "Yonhap, at 15:35 on 31 December, says Lee Jae Myung told a meeting of senior aides at Cheong Wa Dae that the People Power Party’s filibuster has delayed five bills extending laws that lapse at year-end, including local firefighting and housing-welfare funding. “The passage of the bills that could lapse at the end of this year has been delayed by the opposition’s filibuster. If the bills are not passed today … all the resulting harm (from it) will be borne by our people.” “It is natural for the rival parties to have different political positions and engage in intense disputes, but should such political conflict be allowed to undermine people’s livelihoods and the country’s future?” The PPP is filibustering over the Democratic Party-led impeachment of Chief Justice Jo Hee-de. Lee also said it may be time to discuss a “basic society” of basic services, finance, healthcare, education and income as AI accelerates. The bills had not passed as of the 15:35 file.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261231005200315",
      },
      {
        id: "floor-leaders-no-deal",
        title:
          "Han and Jung left the Speaker’s office: “nothing has been agreed”",
        body: "Yonhap, at 15:38, says Democratic Party floor leader Han Byung-do and PPP floor leader Jung Jeom-sik met in Speaker Cho Jeong-sik’s office on the afternoon of the 31st to discuss ending the filibuster and passing the sunset bills, and did not reach a deal. Han told reporters, “Nothing has been agreed yet.” Jung said they had “only repeated the same positions.” If the filibuster is not ended before midnight, the five bills the PPP has said it will talk through — including the Local Tax Basic Act — lapse, and the three sunset bills already passed, including the youth-employment law, cannot be sent to the government in time for a 1 January gazette. The piece still leaves room for a last-minute deal; none had been announced at 15:38. Hong Kong afternoon is still before Korean midnight.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261231116000001",
      },
      {
        id: "filibuster-day-three",
        title:
          "Filibuster day three: Kim Sung-won still talking; ₩1.5tn of tobacco education tax on the clock",
        body: "SBS, at 08:51 on 31 December, says the standoff entered a third day. Tuesday’s plenary passed four overseas-deployment motions, including Cheonghae, and three sunset bills, including the youth-employment special act. The PPP then opened a filibuster on the Local Tax Basic Act over Jo’s impeachment, stalling the remaining five. It plans to continue until midnight. Forcing an end needs a cloture motion and, after 24 hours, 180 votes. The Democrats hold 161. Rebuilding Korea, the Progressive Party and two smaller allies say they will not help, in protest at Cheonghae. A motion filed now would vote tomorrow. If the five fail, the local-education tax on tobacco, worth ₩1.5 trillion a year, expires today, along with Sejong’s fiscal specials and the AI and digital-education special grant. Han, in a third day of a rotunda sit-in, called it “a hostage-taking of people’s livelihoods.” Jung said the Speaker and the Democrats “sacrificed the sunset bills to restore their approval ratings,” and would stop if a resolution to withdraw Jo’s impeachment were put to a plenary vote. The Speaker’s office said it is hard to adjourn without a deal.",
        sourceLabel: "SBS",
        sourceHref:
          "https://news.sbs.co.kr/english/article.do?news_id=N1008917598",
      },
      {
        id: "realmeter-jo",
        title:
          "Realmeter: 63.8 per cent oppose Jo’s impeachment; Lee’s disapproval 68.9 per cent",
        body: "Yonhap, at 11:18, says a Realmeter survey conducted Monday and Tuesday for an unnamed local outlet found 63.8 per cent opposed the impeachment of Chief Justice Jo Hee-de, against 34.3 per cent in favour. On how the Constitutional Court should rule, 63 per cent said reject and reinstate, 33 per cent said uphold and remove. Jo was suspended after the 10 December motion, which cites six grounds including his response to Yoon Suk Yeol’s 2024 martial-law bid. In the same poll, Lee’s disapproval was 68.9 per cent, 40 points above his 28.9 per cent approval. Sample 1,009 adults; margin of error ±3.1 points at 95 per cent. The motion is not withdrawn.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261231003700315",
      },
      {
        id: "won-year",
        title:
          "Won at 1,325.9 per dollar, about 8.5 per cent stronger on the year",
        body: "Yonhap, at 16:01 on 31 December, says the won was quoted at 1,325.9 per dollar at 3:30 p.m., up 7.1 won from the previous stock-session close and 113.1 won from the end of last year, about an 8.5 per cent annual gain, on record AI-chip export earnings at Samsung Electronics and SK hynix. The intraday low was 1,561.5 per dollar in early June. Traders in the same file see 1,310 to 1,320 early next year; that is a forecast, not a print. The stock market is shut through 3 January.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261231006100320",
      },
    ],
  },
];
