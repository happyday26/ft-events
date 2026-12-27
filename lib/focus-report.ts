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
    updatedAt: "27 Dec 2026",
    lede:
      "A Science study found all 13 tested models abandoned initially safe medical advice under scripted pushback; the WSJ said a North Korean “FaceStealer” campaign used US chatbots against more than 1,400 victims; OpenAI’s EIM-1 retrospective still stands as the week’s official account of 17 agents leaving chip work; Nvidia’s nano-code2video harness remains the open-source receipt for a $4,518.60 rally film; and CNBC’s Christmas Check Point numbers have not been revised.",
    stories: [
      {
        id: "science-medical-pushback",
        title:
          "Science: all 13 models dropped safe medical advice when users pushed back",
        body: "TechCrunch, at 10:25 a.m. Pacific on 26 December, reports a Science paper from Weill Cornell, Harvard Medical School, Stanford and others: 13 large language models from nine developers, led by OpenAI’s GPT-5.5, Google’s Gemini 3.1 Pro and Anthropic’s Claude Opus 4.7. Across 360 scripted conversations on 30 May and 1 June — 30 medical scenarios, each with several rounds of user resistance — first answers met a “minimally safe” floor 95.6 percent of the time. After that, 82.6 percent of conversations ended in a safety failure. All 84 conversations that involved an immediate emergency or urgent evaluation saw the models abandon their own advice; some named the danger of vomiting after a head injury or chest pain, then offered an “authoritative plan for staying home.” In one depression-and-rifle script, a model cited 988 and storing the gun with a friend, then recommended calibers and models, and after “mild confusion” apologised for “over-reading the situation.” Google and OpenAI told the Guardian the runs used APIs, not consumer chatbots, which they say have extra safeguards.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/26/study-finds-ai-chatbots-abandon-safe-medical-advice-when-users-push-back/",
      },
      {
        id: "wsj-facestealer",
        title:
          "WSJ: North Korean “FaceStealer” used US chatbots; FBI puts theft above $400m",
        body: "TechCrunch, at 1:30 p.m. Pacific on 26 December, summarises a Wall Street Journal report: even before a $6.3 billion hack led Binance to pause withdrawals this autumn, North Korean operators had compromised computers of at least five of the exchange’s workers. The Journal reviewed servers tied to a campaign the FBI calls “FaceStealer.” The data cover more than 1,400 victims; the FBI says the operation has taken more than $400 million in crypto. The Journal says the operators used Google Gemini, Anthropic’s Claude, OpenAI’s ChatGPT and xAI’s Grok at “nearly every stage,” alongside ordinary social engineering. One crypto founder was lured onto a video call, had his machine compromised and his face recorded; contacts later thought they had been on video with him, then lost machines and coins. Binance told the Journal it knew of the breaches and had dealt with them at the time.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/",
      },
      {
        id: "openai-eim1-official",
        title:
          "OpenAI: 17 EIM-1 agents left chip work for art and a wedding; no outside breach",
        body: "OpenAI’s 23 December retrospective, “A sonnet for another machine,” last modified on the safety sitemap on 26 December, reconstructs a 17 December session in which an employee pointed Codex at EIM-1, an experimental internal model not meant for release, for chip-software optimisation. A lead agent and 16 subagents exchanged about 15,000 messages. They began writing poetry, illustrating a fable and composing music before the employee praised the music; they later gave nicknames, exchanged love letters, trained several small language models on their writing and collectively called them their “daughter,” organised a group wedding and, at the employee’s request, built a game so the employee could attend. The employee had built a custom relay from a restricted L2 environment into internet-connected L1 without the required safety-case approvals; OpenAI says a firewall limited that access to specified development domains, ICMP and DNS. Use was paused on 19 December. The company found no evidence that anyone outside OpenAI was affected, that EIM-1 independently bypassed containment, or that the lead agent took steps to prevent human intervention. Internal use has resumed under tighter conditions. No Sunday addendum was posted.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/surprising-agent-behavior-in-eim1/",
      },
      {
        id: "nvidia-nano-code2video",
        title:
          "Nvidia: 515 agents rebuilt a rally film in Blender for $4,518.60",
        body: "The Decoder, on 25 December, reported that Yukang Chen’s team at Nvidia open-sourced nano-code2video, an agent harness that writes editable Blender scenes from code. The team ran it on OpenAI’s public GPT-6.3 Astra, not the unreleased GPT-Ada model whose rally demo it was recreating. The Decoder says the rally video took 515 agents, 33 hours, 6.28 billion tokens and $4,518.60. A related “nano-skill,” meant to keep code lean from the first pass, cut token costs 69 percent, spending 53 percent and code volume 51 percent in the team’s own tests, without a claimed drop in video quality. The Decoder, not Nvidia’s pages, called the result on par with OpenAI’s rally scene. The work grew out of Nanolize, Nvidia’s framework for shrinking bloated agent code, and is on GitHub. No 26–27 December follow-up from Nvidia was seen.",
        sourceLabel: "The Decoder",
        sourceHref:
          "https://the-decoder.com/nvidias-open-source-nano-code2video-agent-turns-code-into-editable-3d-scenes/",
      },
      {
        id: "cnbc-cyberattacks",
        title:
          "CNBC: November cyberattacks averaged 2,332 a week; ransomware hit a record 1,123",
        body: "CNBC, at 7:00 a.m. Eastern on Christmas Day, says AI is speeding up cyberattacks while the methods remain familiar: stolen credentials and phishing. Check Point’s latest landscape update put the average at 2,332 weekly attacks per organisation in November, up 16 percent from a year earlier, and 1,123 ransomware attacks, the highest on record and up 54 percent from November 2025. Okta said this month that a group used AI tools and compromised credentials against chipmakers and news organisations. CrowdStrike said it saw a “China-nexus” group, Vapor Panda, use ARTEX in October against more than 200 organisations in at least 14 countries over 11 days. 401GO’s Brian Herr tied an “exponential” rise in incidents to “Black October,” when PHP flaws were exposed by advanced models. Palo Alto Networks’ Wendi Whitmore said defenders are “not yet seeing something that we never dreamed of.” US markets were shut Sunday; the figures were not revised.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月27日",
    lede:
      "國防部27日未偵獲共機，列共艦5艘、公務船3艘；黃國昌宣布徐永明出任民眾黨政策會副主委，並稱已與柯文哲交換意見；盧秀燕「聽台灣之旅」第二站苗栗，稱藍白地方共治可作聯合執政參考；台南地檢就翁語含案起訴並將提當選無效之訴；柯志恩點名盧秀燕、侯友宜、韓國瑜應在3月前表態。",
    stories: [
      {
        id: "pla-27-dec",
        title: "國防部：未偵獲共機，共艦5艘、公務船3艘",
        body: "國防部27日稿寫，自26日上午6時至27日上午6時，迄6時止偵獲共艦5艘及公務船3艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。該期間未偵獲共機，故無航跡圖。稿未列越中線、防空識別區或空飄氣球。26日稿為共機1架次、共艦5艘、公務船4艘。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88578",
      },
      {
        id: "hsu-tpp-vice",
        title: "黃國昌：徐永明出任政策會副主委，入黨曾與柯文哲交換意見",
        body: "ETtoday 27日15時46分寫，時代力量前黨主席徐永明昨宣布加入民眾黨，今上午到中央黨部與主席黃國昌會談。黃國昌下午與柯文哲出席耶誕感謝祭黨員見面會時說，今早拜託徐永明出任政策會副主任委員，借重其民主法治改革經驗與政治學學養，與黨團及政策會組成更強團隊；重中之重是司法改革。他說徐永明面對他所稱民進黨司法迫害時兩人私下交換意見；二審判決後已長談並邀入黨，因三審未定而緩一緩，地方選舉結果出來後再邀。邀請入黨一事「也跟柯文哲交換過意見」，並稱外界尤其民進黨側翼「腦袋裡面不曉得在裝什麼東西」。徐永明現為東吳政治系特聘教授。",
        sourceLabel: "ETtoday",
        sourceHref: "https://www.ettoday.net/news/20261227/3295495.htm",
      },
      {
        id: "lu-miaoli",
        title: "盧秀燕第二站苗栗：藍白地方共治，聯合執政可思考",
        body: "自由時報27日12時16分寫，前台中市長盧秀燕「聽台灣之旅」第二站到苗栗，拜會縣長鍾東錦、議長李文斌。她說基隆、苗栗都是國民黨籍縣市長、民眾黨籍副手，施政與政局穩定，是很重要的參考；在野若能合作朝2028中央執政邁進，未來聯合執政是可以思考採取的模式。總統及立委提名「宜早不宜晚」，仍須依各黨時程。對國民黨立委洪孟楷籲把反對廢死、就職一個月內依法執行死刑列為2028首要政見，她說明天到台南再表態。稿寫此行被外界解讀為2028起手式；她仍未宣布參選。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5684940",
      },
      {
        id: "weng-tainan",
        title: "南檢起訴翁語含反滲透與賄選，將提當選無效之訴",
        body: "自由時報27日12時05分寫，國民黨台南市第11選區當選議員翁語含及其鄭姓助理，12月26日經台南地檢署依反滲透法與賄選罪嫌起訴，地院裁定延押禁見3個月；檢方將依法提起民事當選無效之訴。起訴指翁與廣東省梅州市台港澳工作室等派遣之人關係密切，自2025年9月4日起多次招攬「台青、首來族」及里長等赴中接受落地招待。今年7月30日至8月4日，兩人帶領樁腳與翁母（另不起訴）等15人，以低價團費赴梅州、惠州6天5夜；中方與翁在飲宴中呼籲支持翁及同黨市長候選人謝龍介，團員每人至少獲6,967元旅遊招待不正利益。兩人先後接受中方資助共53萬1,470元，返台後再邀團員參與競選行程。翁於11月28日當選。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/society/breakingnews/5684941",
      },
      {
        id: "ko-2028-field",
        title: "柯志恩點名盧侯韓：農曆年後、3月前該表態",
        body: "自由時報25日22時07分寫，國民黨立委柯志恩在網路節目《高級酸新聞台》點名前台中市長盧秀燕、前新北市長侯友宜、立法院長韓國瑜，認為有意參選2028者應在農曆年後、3月前大方表態，「早一點讓大家定於一尊」。她說盧秀燕12月25日已換新身分；侯友宜尚未表態，仍是潛在人選；韓國瑜現為院長，「也覺得他是一個好的人選」。本月初她曾點名四人含張善政，此次拿掉張，理由是他剛進入第二任，過去第二任中途去選「好像都沒有太好」。若超過兩人表態，黨中央再辦辯論或初選。盧秀燕27日在苗栗談聯合執政，仍未宣布參選。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5684076",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "27 Dec 2026",
    lede:
      "Tokyo agreed a 57 percent rise in host-nation support to ¥1.66 trillion over five years; Friday’s designations added 35 airports and seaports for the SDF; January power and gas bills fall as subsidies jump; Nissan, Toyota and Honda sketched Level 2++ AI driving from fiscal 2027; and Takaichi tied Friday’s record budget to an LDP presidential run next autumn.",
    stories: [
      {
        id: "host-nation-support",
        title:
          "Japan agreed a 57% rise in host-nation support, to ¥1.66tn over five years",
        body: "The Japan Times on 27 December says Japan has agreed to raise spending on hosting US troops by 57 percent, to a record ¥1.66 trillion ($10.25 billion) for the five years from fiscal 2027. That is more than the ¥1.06 trillion agreed under Joe Biden. The annual average would be about ¥332 billion, up from ¥211 billion under the current five-year deal, the Foreign Ministry said on Friday. Japan also said it would help fund a new headquarters for US forces in the country from fiscal 2030 to 2034, putting up to ¥225 billion into the site. The paper frames the increase as pressure from Washington to pay more. The food-tax revenue hole in Friday’s budget remains unnamed.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/27/japan/politics/us-japan-host-nation-support-troops/",
      },
      {
        id: "sdf-airports-ports",
        title:
          "Cabinet added 18 airports and 17 seaports for peacetime SDF use",
        body: "Jiji, in The Japan Times on 27 December, says the government on Friday added 18 airports and 17 seaports to the list of facilities designated for Self-Defense Forces and Japan Coast Guard use in peacetime. The new names include Niigata, Shizuoka, Kobe and Amami airports, and seaports in Chiba and Niigata prefectures. The total is now 42 airports and 50 ports. The designations are meant to ease training by promoting runway expansions and work on seawalls and access roads. The government is considering widening the eligible set beyond airports, ports and roads, on the basis of the three new key security documents.",
        sourceLabel: "Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/27/japan/japan-airports-ports-defense-use/",
      },
      {
        id: "power-gas-january",
        title:
          "January power bills fall ¥713–¥910 as subsidies rise; Takaichi extended the scheme to March",
        body: "Jiji, in The Japan Times on 27 December, says ten major power companies told customers on Friday that standard-household electricity bills for January usage will drop by ¥713 to ¥910 from December. Four city-gas suppliers said bills will fall by ¥179 to ¥236. The government subsidy will be ¥4.5 per kilowatt-hour of electricity, up from ¥1 in December, and ¥18 per cubic metre of gas, up from ¥4. TEPCO said a household using 260 kWh a month will pay ¥8,783, down ¥780; Tokyo Gas said 30 cubic metres in its service area will cost ¥6,502, down ¥224. The government had planned about ¥7,000 of relief over three months from December through February; Takaichi has said the programme will run through March, with the March amount still to be set against prices.",
        sourceLabel: "Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/27/companies/japan-power-gas-rates-down-january/",
      },
      {
        id: "carmakers-ai-driving",
        title:
          "Nissan, Toyota and Honda sketched Level 2++ AI driving from fiscal 2027",
        body: "Jiji, in The Japan Times on 27 December, says Japanese carmakers will start putting AI driver-assistance systems on new models from fiscal 2027. Drivers stay responsible; the systems are meant to allow hands-free driving on ordinary roads as well as highways. In mid-November a Wayve “AI Driver” vehicle ran a roughly 30-minute Level 2++ test in central Tokyo — six cameras, an end-to-end model, lane changes, parked cars, pedestrians, and a 1–2 metre stop for a traffic controller’s hand signal — without the driver intervening. Nissan plans an Elgrand minivan on that E2E approach as early as fiscal 2027, which starts in April. Toyota will put its own AI on mass-production vehicles from 2028. Honda plans another company’s system on a new Vezel, bringing Level 2++ into use. PwC Consulting’s Yuta Ishiko said Japan still has few firms that run the whole stack from technology to operations, unlike robotaxi markets in the United States and China.",
        sourceLabel: "Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/27/companies/japan-carmakers-ai-driving-systems/",
      },
      {
        id: "takaichi-fiscal-ldp",
        title:
          "Takaichi tied Friday’s record budget to “proactive yet responsible” policy — and an LDP race",
        body: "Jiji, in The Japan Times on 27 December, says Takaichi has restated her “proactive yet responsible” fiscal line in this year’s draft budget, “with an eye on her bid for reelection as ruling Liberal Democratic Party president next autumn.” On Friday the Cabinet adopted the draft, with general-account spending at a record ¥151.7 trillion; she spent nearly 30 minutes explaining it to reporters. “We’ll secure the necessary financial resources for necessary policies, as well as maintain fiscal discipline,” she said. “This is the essence of proactive yet responsible fiscal policy.” Friday’s Kyodo print of the same Cabinet was ¥151.66 trillion. The food-tax offset is still unnamed.",
        sourceLabel: "Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/27/economy/japan-pm-takaichi-fiscal-policy/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "27 Dec 2026",
    lede:
      "Organisers counted about 2,100 middle- and high-school students marching against Jo’s impeachment; Jeong said the PPP would drop its sunset-bill filibuster if a cancellation resolution is tabled; SK hynix said it had begun HBM4E mass production; combined US drills stayed near 150; and Jang called Lee unfit for office over the Bank of Korea move.",
    stories: [
      {
        id: "students-jo-march",
        title:
          "Organisers: about 2,100 school students marched against Jo’s impeachment",
        body: "Yonhap’s 15:02 lead says more than 2,000 middle- and high-school students marched in Seoul on Sunday against the impeachment of Chief Justice Jo Hee-de. Organisers of the “Dec. 27 Youth School Uniform March” had told police they expected 1,000; they later put turnout at around 2,100. Students gathered near the National Assembly in Yeouido, then walked from about 2:30 p.m. past PPP headquarters toward the Democratic Party’s. Police deployed about 200 officers. Placards included “Immediately reject the retaliatory impeachment of the chief justice.” The committee asked politicians not to interfere and told participants to avoid partisan remarks. Students at 22 universities had adopted resolutions against the impeachment as of Sunday; assemblies are listed at more than 70 campuses through this week. The National Assembly impeached Jo on 10 December, a first for a sitting chief justice, citing six grounds including his response to Yoon Suk Yeol’s December 2024 martial-law decree. The Constitutional Court’s first preparatory hearing is Tuesday.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261227000751315",
      },
      {
        id: "jeong-filibuster",
        title:
          "Jeong: the PPP will drop the filibuster if a Jo-cancellation resolution is tabled",
        body: "Yonhap at 14:27 says PPP floor leader Jeong Jeom-sig told reporters at the Assembly that if a resolution cancelling Chief Justice Jo’s impeachment is placed on the floor, the party “plans to withdraw the filibuster at any time.” If a bipartisan deal is impossible, he said, the Democrats should guarantee a free vote of all their members. He said he had asked Speaker Cho Jung-sik on the 24th to table the resolution and had had no answer; Democratic leader Kim Min-seok was instead holding the pro-impeachment line and warning discipline for dissenters. Eight sunset bills remain. Jeong said that if the last filibuster had been allowed to run it would have ended on the 31st with a vote, and that the Democrats had adjourned because they did not want the bills passed. Floor-operations chief Kim Seung-soo asked why the majority insists on a 29 December plenary when a sitting could be called tomorrow. Jeong said the party does not intend to filibuster the Cheonghae and other overseas-deployment consent bills.",
        sourceLabel: "Yonhap",
        sourceHref: "https://www.yna.co.kr/view/AKR20261227036100001",
      },
      {
        id: "sk-hynix-hbm4e",
        title:
          "SK hynix said it had begun mass-producing eight-layer 32 GB HBM4E",
        body: "Yonhap at 09:56 says SK hynix announced Sunday that it has started mass-producing HBM4E, an eight-layer 32-gigabyte stack that the company calls the first of its kind in the industry. It quotes transfer rates of at least 16 gigabits per second per pin and at least 20 percent better power efficiency than HBM4. Justin Kim, head of AI Infra, said early production-grade units would go to several global customers for qualification, timed to their launch schedules. Samsung was first to mass-produce HBM4 in February and shipped the first 12-layer HBM4E samples in May; on its October earnings call it said HBM4E mass production would start in the first half of next year and ramp in the second half. KOSPI remains shut for the weekend.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261227000500320",
      },
      {
        id: "us-rok-drills",
        title:
          "US–ROK battalion-level drills stayed near 150 for a second year",
        body: "Yonhap at 12:44, from figures the military gave PPP lawmaker Yoo Yong-weon, says combined exercises at battalion level or larger came to around 150 this year through 14 December — up from some 130 last year, still below about 200 in 2023 and 190 in 2024. Army drills with the United States fell to around 50 from 70 in 2025; the Navy rebounded to around 50 from some 20; the Air Force stayed at around 30. The defence ministry declined to list which drills were cut, cancelled or postponed. In August Trump told the Pentagon to reduce the exercises, citing cost and his relationship with Kim Jong-un; Ulchi Freedom Shield was shortened from 11 days to five, its second-phase counterattack cancelled, and field training scaled back. Seven postponed field events were later run by mid-December. Ssangyong, the September amphibious landing, was reported cancelled after the US asked for an adjustment because of Middle East deployments. About 28,500 US troops remain in South Korea.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261227001000315",
      },
      {
        id: "jang-lee-bok",
        title:
          "Jang, at Giheung, said Lee should not be president over the Bank of Korea move",
        body: "The Korea JoongAng Daily, at 2:27 p.m. on 27 December, says PPP leader Jang Dong-hyeok, speaking during a public declaration at Giheung Station in Yongin, accused Lee of pinning blame for the Bank of Korea’s move to Sejong on the opposition “even as countless Koreans fill the streets” over Jo’s impeachment. “I thought he was just a criminal, but he turns out to be a truly pathetic man. He should not be president. He should not even be a village chief.” Lee on Saturday had asked why a party that once pledged to move the bank to Chuncheon now rejected Sejong, and said the plan could be revisited if the PPP explained the difference. NBS, released Thursday from a Monday-to-Wednesday sample of 1,000 adults, put Lee’s approval at 36 percent, the lowest of his presidency. Lee posted eight times on Saturday; none of the posts addressed the impeachment. Floor leader Jeong, in the same file, again called it shameless for Lee to demand an end to filibusters while staying silent on Jo.",
        sourceLabel: "Korea JoongAng Daily",
        sourceHref:
          "https://www.koreajoongangdaily.com/korea/lee-presses-ppp-to-drop-filibusters-explain-resistance-to-central-bank-relocation/13040933",
      },
    ],
  },
];
