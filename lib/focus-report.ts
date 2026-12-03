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
    updatedAt: "3 Dec 2026",
    lede:
      "Character.AI named Smirks and Pangs after the 1 December auction and still needs a Delaware judge; OpenAI put dots on Plus worldwide; AWS ran Claude on a customer floor for the first time; ANT closed at $111.78; and Salesforce got Marketing Cloud into ChatGPT plus a seat at Daybreak.",
    stories: [
      {
        id: "character-ai-auction",
        title: "Smirks and Pangs won the platform; Disney took a licence; the judge is next week",
        body: "Character.AI said Wednesday that Smirks and Pangs Acquisition LLC is the successful bidder for the consumer platform — brand, website, mobile apps, AI models and other assets — at “over $32 million in cash and other valuable consideration.” Disney Worldwide Services, the stalking-horse bidder, won a non-exclusive, perpetual licence of certain intellectual property and certain claims for $20 million. Immersive Holdings LLC is the backup if the platform deal does not close. Colin Adams called the process thorough and competitive and said community safety “has remained a priority.” The company says this is “not a sale of user data to a data buyer”: adult accounts, characters and chat histories move with the platform; no under-18 accounts or their data go to Smirks and Pangs. Both sales still need the Delaware bankruptcy court. Hearings are 7 and 8 December; close is expected on or about 31 December.",
        sourceLabel: "Character.AI",
        sourceHref:
          "https://blog.character.ai/character-ai-announces-successful-completion-of-section-363-sales-auction/",
      },
      {
        id: "openai-dots-plus",
        title: "Dots are on ChatGPT Plus worldwide — Enterprise is free until 13 January",
        body: "OpenAI’s Wednesday post puts dots, the proactive assistants first shipped in September, on ChatGPT Plus worldwide and widens them across plans in the EEA, the UK and Switzerland. They are now global on Plus, Pro, Business Standard and Business Premium, and on by default in Enterprise. The cloud computer can fill a login from a 1Password vault or ChatGPT’s password manager; with approval it can check out through ChatGPT Wallet, built with American Express, Chase, Mastercard and Visa. Wallet keeps the card number from both the dot and the merchant, and is Plus and Pro in the United States. A dot is reachable in ChatGPT or Slack, by call in ChatGPT or Apple CarPlay, and by iMessage or RCS for eligible Pro users; an email address is “soon.” Enterprise can try at no extra charge through 13 January 2027; billing starts 14 January. Codex and ChatGPT Work threads a dot starts still count against existing allowances.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/",
      },
      {
        id: "aws-claude-onprem",
        title: "Claude is on-premises in an AWS AI Factory for the first time",
        body: "Amazon said Wednesday that AWS AI Factories now deliver Claude through Amazon Bedrock with inference on accelerators in the customer’s own data centre — the first time Claude has been available on-premises that way. AWS supplies and operates the kit; the customer supplies space and power. Nitro v7 is described as Zero Operator Access for Trainium and Nvidia GPUs; Bedrock also claims Zero Operator Access at inference; neither AWS nor the model provider trains on customer content. Opus, Sonnet, Haiku and Fable are named. Claude Managed Agents for Amazon Bedrock is in preview: Amazon runs the agent and stores memory, tools and code stay in the customer account, and Anthropic does not see the data. Akbank, Forlex and Petrobras are listed as exploring the factories, not as signed production deals. The pitch is sovereignty. The contract is still a factory.",
        sourceLabel: "Amazon",
        sourceHref:
          "https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents",
      },
      {
        id: "ant-close",
        title: "ANT closed at $111.78 — a dollar above the debut open, not a new high",
        body: "Yahoo Finance’s tape for Wednesday is a close of $111.78, up $1.02 or 0.92%, on 130.5 million shares. The session opened at $106.90, traded $106.31 to $114.77, and finished a dollar above Tuesday’s $110.76. The 19 November debut open was $111.50; the first close was $97.17. The stock is back near that open after the Thanksgiving-week slide under $83. Overnight prints are not a close. There was no new S-1 price talk in the tape.",
        sourceLabel: "Yahoo Finance",
        sourceHref: "https://finance.yahoo.com/quote/ANT/history/",
      },
      {
        id: "openai-salesforce",
        title: "Salesforce put Marketing Cloud in ChatGPT and joined Daybreak",
        body: "The same Wednesday, OpenAI said the Salesforce plugin in ChatGPT is in beta with Marketing Cloud and Revenue Cloud workflows on top of new Sales Cloud skills, and that dots can be assigned Salesforce work in ChatGPT or Slack. Salesforce will make ChatGPT Enterprise and Codex available to all of its developers and knowledge workers. Slack Voice, powered by GPT-Live, is to let people talk to Slackbot; Fin Voice already uses GPT-Live; Qualified is building a Piper that can join live sales calls. Salesforce will join OpenAI’s Daybreak programme as a partner and customer, and its professional-services teams will use Daybreak on client orgs. Workspace admins still gate the plugin and write actions; Salesforce still applies the connected account’s permissions. The plugin is beta. Daybreak is a seat, not a published finding.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/expanding-our-salesforce-partnership/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月3日",
    lede:
      "李慧芝把普發兩萬念成八百五十七對四千七百，覆議還是五日、副署還是六日；台海七架共機六架越中線、七艘共艦、一艘公務船；卓榮泰要中選會查花蓮雲林的行政疏失；蕭光偉替林佳龍謝謝國務院點名海警；賴清德昨天仍在催一月二十日的總預算。",
    stories: [
      {
        id: "cash-giveaway",
        title: "李慧芝：手上只有857塊，怎麼花到4700塊",
        body: "立法院11月20日在國民黨人數優勢下三讀《全民共享經濟成果及穩定民生特別條例》。行政院發言人李慧芝今天在院會後重申三原則：不需舉債、不排擠其他政務正常運作、合法合憲。普發兩萬要4700億，今年可動用歲計賸餘857億。「如果手上只有857塊錢，要怎麼花到4700塊錢」。她說明年度總預算已編普發一萬、不用實質舉債，希望立法院1月5日審完、總統1月20日公告，民眾農曆年前領到一萬。覆議最晚12月5日；若未提，6日須決定是否副署。秘書長張惇涵11月30日說，立法院11月26日把咨文送到總統府與行政院，當時還沒滿十天。十天還沒滿完；副署也還沒寫。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9917838",
      },
      {
        id: "pla-bulletin",
        title: "7架共機、6架越中線，7艘共艦、1艘公務船",
        body: "國防部統計12月2日上午6時至3日上午6時，偵獲共機7架次（逾越中線進入北部、中部及西南空域計6架次）、共艦7艘及公務船1艘，持續在台海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。艦比前日少一艘，公務船仍是一艘，空域不是空的。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88392",
      },
      {
        id: "cho-recounts",
        title: "卓榮泰：選票錯置、名冊遺失，請中選會查行政疏失",
        body: "行政院長卓榮泰今天在院會說，九合一整體順利，花蓮縣、雲林縣和其他幾處仍有司法程序。無論是選票錯置或名冊遺失，都要請中選會督促地方選委會，在司法程序之外深入了解是否有行政疏失，未來如何加強選務勤務教育，避免同樣錯誤，讓民主選舉的信任度打折扣。發言人李慧芝會後轉述。他恭喜當選人、慰勉落選者，要中央與地方迅速接軌。票還沒驗完；行政疏失還沒有調查結論。",
        sourceLabel: "三立新聞網",
        sourceHref: "https://www.setn.com/news/1948905",
      },
      {
        id: "coast-guard",
        title: "國務院點名海警「蓄意脅迫」；林佳龍致謝",
        body: "美國國務院一名發言人1日以背景方式回覆中央社：持續關切中國海警在台灣以東區域活動，北京行動是蓄意脅迫並破壞穩定，敦促停止對台施壓、與台灣民選當局有意義對話。中國海警此前稱「朱家尖艦編隊」在「中國台灣島以東海域」常態化執法巡查。外交部發言人蕭光偉今天說，林佳龍就美方對台灣安全、台海和平穩定及國際海洋秩序的支持表達肯定與感謝。他說中國公務船屢次侵擾東部海域及太平島周邊、干擾自由航行商船；兩岸互不隸屬，中國無權在台灣專屬經濟海域對自由航行船隻採取違法行動。呼籲中方停止升高威脅與片面改變現狀。謝謝寫了；船還在海上。",
        sourceLabel: "中央社",
        sourceHref: "https://money.udn.com/money/story/7307/9917437",
      },
      {
        id: "lai-budget",
        title: "賴清德：總預算希望1月20日前過，一萬才能年前發",
        body: "兼民進黨主席的總統賴清德2日在九合一後首次中常會呼籲朝野理性審議明年度中央政府總預算，希望1月20日前通過，每人一萬元的AI紅利才能在農曆過年前發放，施政、福利與公共建設才能如期如質。行政院已在8月底把總預算送進立法院，目前在各委員會。同一天他仍把普發兩萬的覆議期限說成12月5日。一萬編在總預算裡；兩萬的特別條例還在十天鐘上。",
        sourceLabel: "自由時報",
        sourceHref: "https://news.ltn.com.tw/news/politics/breakingnews/5660825",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "3 Dec 2026",
    lede:
      "The Upper House food-tax committee sat again and Katayama still would only promise to “respond appropriately”; Seki named two more 2026 parties after the censure had already failed; the yen was ¥160.91 at 3pm with Bessent due tonight; the Nikkei closed at 61,609.90; and Kihara called China’s East China Sea patrol claim unacceptable.",
    stories: [
      {
        id: "food-tax-resume",
        title: "The food-tax committee sat again; the extra measures are still “appropriately”",
        body: "TV Asahi’s Thursday morning show recap said the Upper House special committee resumed on Tuesday after the Seki party-funding pause. Komeito asked how the government would check that shelf prices actually fall, and what extra measures would follow if they do not; finance minister Satsuki Katayama said the government would “respond appropriately.” Almost every opposition party is against the bill; the LDP is still looking to Komeito. Katayama repeated that a food-and-drink cut would show up in daily prices “without a time lag.” On the income-linked grant, she offered a foreign comparison: a dual-income household of four on ¥3.75m a year, maximum ¥270,000, “one reference.” On 16 November she had given a rough picture of about 30 million people on incomes from ¥1m to ¥4.5m; the ceiling is still under review. The offset for the two-year 8% to 1% cut is still not named.",
        sourceLabel: "TV Asahi",
        sourceHref: "https://news.tv-asahi.co.jp/news_politics/articles/900205799.html",
      },
      {
        id: "seki-parties",
        title: "Seki named two more 2026 parties — after the censure had already failed",
        body: "Education minister Yoshihiro Seki opened Tuesday’s food-tax special committee by saying he had invited METI staff to one March 2026 party and defence-ministry staff to another. “I sincerely apologise for the confusion my series of acts has caused,” he said. Asahi counts the drip: by 20 November he had named five 2024 parties with bureaucrats; the eight-party censure was defeated on 27 November by four votes while he was still “confirming”; on 30 November, with the 2025 reports out, he added three 2025 parties; on 2 December the 2026 pair arrived because “confirmation work had finished.” Ruling and opposition MPs called it 後出し. He is still in the chair. The bill is the reason the committee sat. The parties are why it had stopped.",
        sourceLabel: "The Asahi Shimbun",
        sourceHref: "https://www.asahi.com/articles/ASVD242PMVD2UTFK012M.html",
      },
      {
        id: "yen-bessent",
        title: "Yen ¥160.91 at 3pm; Katayama–Bessent is due around 11pm",
        body: "Reuters in Tokyo timed the dollar at ¥160.91–160.95 at 3pm, a shade weaker for the yen than New York’s 5pm ¥160.82–160.84, after a 9am ¥160.57–160.61. The tape was a 40-sen range. Dealers said intervention fear capped the upside while options had shifted from yen-strength hedges toward yen-weakness cover. Katayama’s online meeting with US Treasury Secretary Scott Bessent was expected around 11pm Japan time — 1400 GMT — after TV Asahi first reported it. That meeting had not begun as of the afternoon print. The hole in the food-tax bill is still unnamed; this print is the exchange rate, not the offset.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203084",
      },
      {
        id: "nikkei-close",
        title: "Nikkei 61,609.90 — up 977 from Wednesday’s close",
        body: "Nikkei’s own daily table has the 225 at 61,609.90 at the 3 December close, after an open of 60,832.90, a high of 61,773.01 and a low of 60,704.12. Wednesday’s close was 60,632.73, so the cash index added 977.17. The table does not print a percentage or a streak. The number is the close. The food-tax offset is still not in it.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/data?list=daily&month=12&year=2026",
      },
      {
        id: "china-patrol",
        title: "Kihara: China’s “provocation” claim is unacceptable; a bomber and two recon aircraft flew Wednesday",
        body: "Chief Cabinet Secretary Minoru Kihara told Thursday’s briefing that Beijing’s claim of “illegitimate and provocative acts” by Japan — the stated reason for PLA Eastern Theater “combat readiness patrols” over the East China Sea — was “unacceptable.” The Self-Defence Forces, he said, conduct “legitimate and professional activities” under domestic and international law; China has “increasingly expanded and intensified” military activity around Japan; Tokyo will “firmly defend” territory, waters and airspace. Asked whether Japan had protested, he declined. The Joint Staff posted a similar line on X. China has not said which Japanese acts, or when or where the patrols flew. Japan’s defence ministry said a Chinese bomber and two reconnaissance aircraft flew over the East China Sea on Wednesday and Japanese fighters scrambled. The command that issued the statement also covers the Taiwan Strait.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/93379",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "3 Dec 2026",
    lede:
      "Beijing said Kim’s state visit had ended; Seoul’s unnamed official said the missing nuke line is not recognition; the unification ministry called it the highest courtesy of his China trips; Kospi closed at 5,518.27; and Cheong Wa Dae on Wednesday still wanted a constructive China.",
    stories: [
      {
        id: "kim-visit-end",
        title: "Mao said the visit had ended; whether Kim is home was not known",
        body: "Chinese foreign ministry spokeswoman Mao Ning told Thursday’s regular briefing that, “as far as I know, his visit has already ended,” when asked if Kim Jong-un had left Tianjin. Yonhap took that as the start of the return trip; whether he had reached North Korea was “not immediately known.” The Tianjin–border run is estimated at about 12 hours. Xinhua said he had stayed Wednesday and Thursday with Wang Huning; CCTV had him at a dairy company on Thursday morning. KCNA had already put him in Tianjin after a Wednesday tea and lunch with Xi, a visit to the Central Party School with Cai Qi, the city-plan exhibition, Ancient Culture Street, a guesthouse reception and a Haihe night cruise. Asked if denuclearization came up at the summit, Mao did not answer. It is his first state visit to China, and the first by a North Korean leader in 44 years, since Kim Il-sung in 1982. The visit ended in Beijing’s telling. The train was not yet a Seoul confirmation.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261203000353315",
      },
      {
        id: "nuke-omission",
        title: "Seoul: silence on nukes is not China’s recognition of a nuclear North",
        body: "A presidential official, unnamed, told Yonhap on Thursday that the absence of denuclearization from both capitals’ public accounts of the Kim–Xi talks “does not” mean China agrees with North Korea’s claimed nuclear-armed status. China, the official said, has never used language recognising that status and instead repeats “continuity and stability” on the peninsula; recognition would not be in China’s interest because of non-proliferation and a “nuclear domino.” Prolonged silence could send a “wrong” signal to Pyongyang, and Seoul has been taking the point up with Beijing. The official left the door open to US–North talks, and said there is “not any possibility” Washington recognises a North Korean arsenal. Neither the denuclearization goal nor sanctions should be eased. The readout still has no nuke line. The interpretation is Seoul’s, not Beijing’s.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261203005752315",
      },
      {
        id: "unification-brief",
        title: "Unification ministry: highest courtesy of his China trips; Kursk paid less than hoped",
        body: "The unification ministry told the Assembly’s foreign and unification committee that the visit let the two sides deepen strategic ties and that Beijing gave Kim the highest hospitality of any of his China trips, in line with state-visit status. It cited Kim’s “most special, sincere and durable” and Xi’s “high-level and strategic nature.” Whether denuclearization was discussed remains unknown; absence from the announcements “does not mean it went undiscussed.” The ministry tied the timing to APEC last month and the G20 in the United States later this month. Vice unification minister Kim Nam-jung said economic benefit from troops in Russia’s Kursk region “seems” to have fallen short of what Pyongyang wanted; he would not elaborate. KCNA said first vice premier Kim Tok-hun flew to Russia on Wednesday by private plane and did not give a purpose. The courtesy is assessed. The nuke line is still a blank.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261203004851315",
      },
      {
        id: "kospi-close",
        title: "Kospi 5,518.27 — first close above 5,500 since 4 November",
        body: "Kospi closed at 5,518.27, up 169.41 points or 3.17%, the sixth straight gain and the first finish above 5,500 since 4 November’s 5,683.80. Yonhap said a six-session run last occurred 11–18 June. Kosdaq closed at 756.13, up 23.93 points or 3.27%, a second day up and the first close above 750 since 29 October’s 753.23.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261203147000008",
      },
      {
        id: "cwd-china",
        title: "Cheong Wa Dae: let the Kim–Xi talks contribute to peace — and keep China constructive",
        body: "The presidential office said on Wednesday it hoped North Korea–China exchanges, “including the latest summit,” would contribute to peace and stability on the peninsula, and that China would keep playing a “constructive role” in line with its prior commitment. Seoul would “closely communicate and cooperate with related countries, including China, to create conditions for resolving North Korean nuclear issues, achieving peaceful coexistence … and resuming dialogue.” The statement came a day after Kim and Xi agreed, in the public accounts, to strengthen cooperation in defending sovereignty and security. The NIS had said Kim was expected home on Thursday. Thursday afternoon, Beijing said the visit had ended and Seoul still could not confirm the train. The hope is on paper. The nuke line is not.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261202006551315",
      },
    ],
  },
];
