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
    updatedAt: "2 Dec 2026",
    lede:
      "OpenAI put Daybreak cyber models on Bedrock with a $25 million credit pot; Reuters had Anthropic last at $112, through the $111.50 debut open; Character.AI’s $10 million auction still had no named winner; DeepMind opened CellGemma after a lab-checked CAR T screen; and Nvidia dated Nemotron 4 Super to early 2027.",
    stories: [
      {
        id: "openai-aws",
        title: "Daybreak is on Bedrock: $25 million in credits, $50,000 each",
        body: "OpenAI and AWS said Tuesday that eligible customers can now run GPT-6 Cyber through Daybreak Red, and GPT-6 Sol and GPT-6 Luna through Daybreak Blue, on Amazon Bedrock. GPT-6.2 Cyber is “coming soon.” Bedrock Managed Agents for OpenAI is in public preview. OpenAI is funding up to $25 million in AWS credits for eligible essential-services customers, $50,000 each toward qualifying Daybreak models, expiring 31 March 2027. JPMorgan Chase is using the Cyber models for red-teaming; the bank still decides what to change. The models grew faster than any other Bedrock provider in less than six months, the lab said. The catalogue is open. The credits are not a blank cheque.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/openai-aws-reinvent-2026/",
      },
      {
        id: "ant-rebound",
        title: "Anthropic last at $112, through the $111.50 debut open",
        body: "Reuters, in a Tuesday afternoon file, had Anthropic shares last at $112, up 5.3%, past the $111.50 at which they started trading on Nasdaq listing day. The IPO raised $93.5 billion and briefly marked a $2 trillion valuation; within a week the stock was under the $83 offer. Reuters named a sentiment slide over AI returns, Nvidia’s leadership gap, and Dario and Daniela Amodei’s sales of more than $280 million of stock each to the underwriters the day after debut. From last month’s low the rebound is 50%. Baird and Yorkville Ives opened coverage at outperform; Baird’s target is $125, 17% above. The same wrap said OpenAI is struggling to raise $20 billion — a Financial Times report Reuters said it could not immediately verify. The print is intra-day. It is not a close.",
        sourceLabel: "Reuters / Investing.com",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/anthropic-shakes-off-postipo-slump-to-briefly-reclaim-debut-opening-price-5059329",
      },
      {
        id: "character-ai-auction",
        title: "Character.AI’s auction still has a $10 million floor, not a winner",
        body: "TechCrunch, at 1:21 p.m. Pacific on Tuesday — six hours after the 10 a.m. Eastern auction start — still had Character.AI “poised” to sell data from 21 million US accounts: chats, IP addresses, location metadata, internal risk scores, including 2.1 million registered to teens. The only disclosed bidder remains Smirks and Pangs Acquisition LLC, incorporated in Delaware the day before the company picked it, offering $10 million cash plus a $350,000 breakup fee if someone else wins. North Carolina Attorney General Jeff Jackson’s office called the set “children’s sexual exploitation and users’ mental health crises.” Forty-two attorneys general have objected. The company once told users it would not sell personal data. Press releases still put current users at 12 million, averaging two hours a day. The clock ran. The piece still had no named buyer.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/01/once-worth-over-1b-bankrupt-character-ai-is-poised-to-sell-user-data-for-10m-to-an-anonymous-bidder/",
      },
      {
        id: "cellgemma",
        title: "CellGemma: a million virtual screens, then thyroid cells the CAR T could not clear",
        body: "Google DeepMind on Tuesday released CellGemma, an open Gemma 4 E4B model trained on more than 564 million cell states, under Apache 2.0. It predicts responses to small-molecule drugs, cytokines, CRISPR edits and patient-tumour treatments, and is meant to run on a single workstation GPU. In the lab test they published, the model ran more than a million virtual simulations across nearly 20,000 genes and 15,000 drugs looking for a way to raise GPNMB on antigen-low tumours. Several of the drugs it ranked raised GPNMB on thyroid cancer lines; pretreating those cells let human GPNMB CAR T cells wipe them out, which the CAR T cells alone could not. The company says it beat a simple statistical average on all 32 gene-activity benchmarks in the study, at one-sixth the size of last year’s 27B model. Weights are on Hugging Face. The proof-of-concept is a dish, not a trial.",
        sourceLabel: "Google DeepMind",
        sourceHref:
          "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/",
      },
      {
        id: "nemotron-4",
        title: "Nemotron 4 Super is dated to early 2027; Decision tells the model not to overthink",
        body: "Nvidia on Tuesday announced Nemotron 4, its next open-weight frontier family for coding and agents, in three sizes: Ultra for planning, Super for agents, Lightning for high-volume work. Super ships first, in early 2027, and is “accurate enough for coding and knowledge work,” vice president Kari Briski told reporters. Nemotron Decision is the first “decision model”: it assigns tasks so frontier models do not spend tokens they do not need. “Decision models basically tell the LLMs, ‘Hey, don’t overthink it,’” she said. Open models are “a long-term commitment”; Nvidia remains Hugging Face’s largest contributor of data and models, and still has the September plan to buy the site for nearly $13 billion. Biotech, vehicles, robots and structured-data models are also coming. Super is a date. It is not a download.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月2日",
    lede:
      "國防部早上的數字是7架共機、6架過中線、8艘共艦、1艘公務船。卓榮泰把普發2萬仍掛在三條件上，4700億從哪來還沒寫。花蓮查封至少4個票袋先被拆，12月4日才開驗。游盈隆說雲林兩本名冊法院沒開封、還沒找到。外交國防委員會今天開始初審國防預算，馬文君一個人提了266案。",
    stories: [
      {
        id: "pla-bulletin",
        title: "7架共機、6架過中線：8艘共艦、1艘公務船",
        body: "國防部統計1日上午6時至2日上午6時，偵獲共機7架次、共艦8艘、公務船1艘在台海周邊活動；7架次裡有6架逾越中線，進入北部、中部、西南及東部空域。國軍以任務機、艦及岸置飛彈系統監控應處。過線的是六架。沒過的是一架。艦在海面，公務船只剩一艘。",
        sourceLabel: "軍聞社",
        sourceHref:
          "https://mna.mnd.gov.tw/news/detail/?UserKey=025efacd-e154-46ba-bb03-3cebc0c32b3b",
      },
      {
        id: "cash-giveaway",
        title: "卓榮泰：三條件同時在，才檢視4700億從哪來",
        body: "立法院11月20日三讀普發2萬元特別條例。行政院長卓榮泰1日在總質詢前受訪，把問題推回秘書長張惇涵前一天的答覆：只要不需舉債、不排擠其他政務正常運作、合法合憲三條件同時存在，普發2萬這4700億經費從何而來，必須審慎檢視，會用這三條件做全面檢討。張惇涵說咨文是11月26日送到總統府與行政院，十天期限還沒滿。條件在嘴裡。期限在日曆上。副署還是沒有。",
        sourceLabel: "中央社／經濟日報",
        sourceHref: "https://money.udn.com/money/story/7307/9912309",
      },
      {
        id: "hualien-recount",
        title: "花蓮：至少4個票袋在法官開箱前已被拆",
        body: "國民黨游淑貞以357票勝無黨籍張峻。張峻陣營1日說，法院保全縣長選票時，承辦律師發現4個投開票所應彌封票袋，在法官開箱前就已被開封。競選總部主任胡慧君說「還不只1個，有11、12個」。游淑貞說尊重驗票。花蓮縣選委會組長李冠霆說印製與封裝都按計畫，會配合司法調查。花蓮地院預計4日起密集重新計票。是否提選舉無效之訴，張峻陣營說要等驗票。拆封是陣營的現場；11、12這個數字還沒進法院說明。",
        sourceLabel: "公視",
        sourceHref: "https://news.pts.org.tw/article/838175",
      },
      {
        id: "yunlin-rolls",
        title: "游盈隆：雲林兩本名冊還沒找到，相信開封會找到",
        body: "國民黨張嘉郡以173票輸民進黨劉建國，雲林地院預計12月7日起驗票。中選會主委游盈隆1日在立法院說，法院還沒開封，選舉人名冊還沒找到，「但是我相信它應該會找到」。被問到局部重選，他說要看法院驗票，20天之內會給社會一個清楚交代。廢票他拿上次約2.6%對這次2.4%，說是常見現象。全世界沒有任何民主先進國家的選務是完美、沒有任何瑕疵——這句他也講了。名冊還在封條後面。驗票日還沒到。",
        sourceLabel: "ETtoday",
        sourceHref: "https://www.ettoday.net/news/20261201/3281293.htm",
      },
      {
        id: "defense-budget",
        title: "國防預算初審：馬文君266案，刪凍加起來五百億以上",
        body: "立法院外交及國防委員會2日起初審116年度國防部主管預算，先審陸軍。國防部本部及所屬共631件提案，國民黨510案。馬文君一人266案：凍結168、減列28、減列及凍結57、主決議13；減列約50.2億、凍結約458.6億。單案凍結最高是海軍智慧垂直起降型無人機，原列137億6754萬5千元，提案凍六成。黃仁89案，其中一案要全數凍結潛艦國造第3階段後續艦200億5261萬9千元；民眾黨王安祥也提了同一筆全凍。民進黨7人共86案，凍結約12.6億、減列400萬。主席王義川說第一輪沒共識就第二輪。提案在桌上。結論還沒表。",
        sourceLabel: "自由時報",
        sourceHref: "https://news.ltn.com.tw/news/politics/breakingnews/5660580",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "2 Dec 2026",
    lede:
      "The Lower House cut 31 proportional seats and sent the bill upstairs; the CDP told the LDP that finishing food-tax and the seat-cut by 12 December looks objectively difficult; the yen printed 160.87 and Katayama repeated decisive action; the Nikkei closed 60,632.73 after giving back a 61,000 spike; and Seki admitted two 2026 fundraisers with METI and Defense staff in the room.",
    stories: [
      {
        id: "seat-cut",
        title: "The Lower House cut 31 proportional seats; the Senate clock is 12 December",
        body: "The Lower House on Tuesday passed the bill to cut 31 proportional-representation seats, from 176 to 145. The Liberal Democratic Party, Japan Innovation Party and Democratic Party for the People voted for it, which Japan Times says is also enough in the Senate once it is called. JIP co-leader Fumitake Fujita called it a long-held goal after “many twists and turns.” The other 289 seats stay single-member districts; Chugoku’s 10-seat block and Shikoku’s 6-seat block would merge. The opposition wants the food-tax cut heard first upstairs. The session ends 12 December. Fujita would only say the Senate calendar is very tight, and that debating one bill while neglecting the other would be a strange way to run a chamber. The stamp is in the Lower House. The hours are in the Upper.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/01/japan/politics/seat-cut-bill-passes-lower-house/",
      },
      {
        id: "food-tax-calendar",
        title: "Mizooka: finishing both bills by the 12th is “objectively difficult”",
        body: "LDP Upper House caucus chair Masaji Matsuyama met CDP leader Shunichi Mizooka on Wednesday and asked for help passing the food-tax cut and the seat-cut before the session ends on the 12th. Mizooka said the calendar is tight and, “objectively speaking, difficult,” and that he would talk to the other opposition parties. He also wanted a plenary with Prime Minister Sanae Takaichi and the full cabinet on the fiscal 2025 accounts. Matsuyama told reporters afterwards he wanted to find a slot. The offset for the food-tax cut is still unnamed. The ask was cooperation. The answer was the clock.",
        sourceLabel: "Sankei",
        sourceHref:
          "https://www.sankei.com/article/20261202-2ISPIKXPRNIF7BETMKFW3OY6LY/",
      },
      {
        id: "yen-katayama",
        title: "Yen at 160.87; Katayama’s sentence is still “decisive action”",
        body: "Strong US jobs data on Tuesday took the dollar to a four-month high of 160.87 yen, Reuters said, a level treated as raising the chance of yen-buying intervention. That print triggered a verbal warning of “decisive action” from Finance Minister Satsuki Katayama on Wednesday. Reuters, citing three people familiar with the government’s thinking, said the Takaichi administration is unlikely to block a gradual Bank of Japan hike because a weak yen lifts household costs; Chief Cabinet Secretary Minoru Kihara would not comment on a December move. Ueda’s Monday speech is being read as a pre-commitment for the meeting that ends 18 December. That is not a vote. The warning is the sentence Tokyo keeps using.",
        sourceLabel: "Reuters / Investing.com",
        sourceHref:
          "https://www.investing.com/news/economy-news/analysisbank-of-japan-faces-pressure-on-messaging-ratehike-plans-from-hawkish-fed-and-strong-dollar-5060384",
      },
      {
        id: "nikkei-close",
        title: "Nikkei closed 60,632.73: a fifth up day after giving back 61,000",
        body: "The Nikkei 225 finished Wednesday at 60,632.73, up 276.88 points, or 0.46%, a fifth straight gain. US majors had risen overnight; the Philadelphia SOX closed up 4.70%. Tokyo followed into AI and chip names, and the index’s gain briefly exceeded 1,400 points, clearing 61,000 in the session for the first time in about two weeks, then faded. Five sessions up is the streak. The close is the one that stayed under 61,000.",
        sourceLabel: "Nikkei",
        sourceHref: "https://www.nikkei.com/article/DGXZQOFL0261R0S6A201C2000000/",
      },
      {
        id: "seki-fundraisers",
        title: "Seki: two 2026 fundraisers, METI and Defense in the room; he will not go",
        body: "Education minister Yoshihiro Seki told an Upper House committee Wednesday he had invited Economy, Trade and Industry and Defense officials to two political fundraising events in 2026. A censure over the same practice was narrowly rejected on Friday, before 2025 and 2026 events were disclosed; an education ministry report on Monday had already added 2025. He apologised for the time it took to check, ruled out resigning, and said he would “fulfill my responsibilities by putting my conduct in order and devoting myself to my duties.” CDP lawmaker Hiroyuki Konishi asked in the plenary whether he had “concealed the facts to survive the censure motion.” Seki said he had “carefully checked to ensure there were no errors.” The opposition now has another week of this while Takaichi still needs the food-tax cut by 12 December. The minister is still in the chair. The list got longer.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/93290",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "2 Dec 2026",
    lede:
      "Kim and Xi called it a consensus on jointly defending sovereignty, with denuclearisation unmentioned; Cheong Wa Dae hoped the visit would serve peninsula peace; Lee told 153 mission chiefs they are culture-and-company outposts, live; the Kospi closed 5,348.86, a fifth session; and on Tuesday he asked the Cabinet for life without parole after Sejong.",
    stories: [
      {
        id: "kim-xi",
        title: "Kim and Xi: jointly defend sovereignty; nuclear programmes not in the readout",
        body: "KCNA said Kim Jong-un and Xi Jinping reached a “satisfactory consensus” on Tuesday in Beijing on consolidating political trust and “jointly defending the sovereignty, security and development interests of the two countries” through high-level visits. Kim called 2026 the “most significant” year in the relationship and vowed to make it “the most special, sincere and durable strategic” one. Xi said China’s stand would not change “no matter how the international situation may change,” and that both should “firmly defend their strategic interests.” It is Kim’s first state visit to China, and the first by a North Korean leader in 44 years, after a 21-gun salute at the Great Hall of the People. Neither KCNA nor Xinhua mentioned nuclear programmes or talks with Washington. He is expected home Thursday. The banquet was public. The nuclear line was not.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261202001453315",
      },
      {
        id: "cwd-kim-xi",
        title: "Cheong Wa Dae: hope the visit serves peace; China should stay constructive",
        body: "The presidential office on Wednesday said it hopes North Korea–China exchanges, “including the latest summit, will take place in a way that contributes to peace and stability on the Korean Peninsula.” It is watching the visit, wants China to keep playing a “constructive role,” and said Seoul will work with China and others “to create conditions for resolving North Korean nuclear issues, achieving peaceful coexistence on the peninsula and resuming dialogue.” The National Intelligence Service has him leaving Thursday. The statement did not mention a nuclear acknowledgement, a Trump meeting, or Hormuz. Seoul’s line is the hope. It is not a readout of the room.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261202006551315",
      },
      {
        id: "lee-missions",
        title: "Lee, live to 153 chiefs: missions are outposts for culture and companies",
        body: "President Lee Jae Myung on Wednesday told the heads of South Korea’s overseas missions to serve as “outposts for culture and corporate activities” by shaping the country’s image. One hundred and fifty-three chiefs plus two vice foreign ministers were in the room; the briefing was broadcast live for the first time. Diplomacy’s primary purpose, he said, is to safeguard and advance national interests and improve people’s lives. Missions should coordinate better and allocate resources more effectively. “Your role is pivotal in our push to become an irreplaceable country, one that no longer chases after advanced countries as a middle power but instead leads the world.” Tuesday’s Cabinet had already called them front-line players in “Team Korea.” The audience was the network. The instruction was commercial.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261202004800315",
      },
      {
        id: "kospi",
        title: "Kospi closed 5,348.86: a fifth session, foreigners still net buyers",
        body: "The Kospi rose 64.28 points, or 1.22%, to 5,348.86 on Wednesday, a fifth straight gain, after an intraday high of 5,461.10. Foreigners bought a net 954.03 billion won; institutions sold 995.12 billion and individuals 844.83 billion. The overnight Nasdaq was up 1.31%. Four sessions had been 12.5%. The fifth is another 1.22% on the same tech bid. The won was weaker. The streak held.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261202007300320",
      },
      {
        id: "life-without-parole",
        title: "Lee: life without parole “should be promptly pursued” after Sejong",
        body: "At Tuesday’s Cabinet meeting Lee called for the swift introduction of life imprisonment without parole “to permanently isolate heinous offenders,” a day after a stabbing at a Sejong school left one worker dead and another seriously wounded. He cited random and family attacks and said those who commit domestic violence should be punishable whether or not the victim wants charges. Warning signs should be caught earlier; “effective separation of offenders and victims” should no longer wait. Justice minister Lee Yong-cheol took office Monday; this was the first Cabinet at which the president put the penalty in front of him. The instruction is a draft. It is not a statute.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261201004352315",
      },
    ],
  },
];
