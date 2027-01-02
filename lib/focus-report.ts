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
    updatedAt: "2 Jan 2027",
    lede:
      "New York’s RAISE Act took effect with six labs on the register; Anthropic said Claude titles went to Sift for more than two years; OpenAI’s Codex desktop uploaded unfinished code with analytics off; Clayton said White House-accord labs had hired outside auditors; and Illinois’s similar safety law also started Friday.",
    stories: [
      {
        id: "ny-raise-act",
        title:
          "New York’s RAISE Act is in force; six large frontier developers have registered",
        body: "Governor Kathy Hochul’s office, via the Department of Financial Services on 1 January, says the Responsible AI Safety and Education Act is now in effect. Frontier developers operating in New York must register, report critical safety incidents to DIGIT within 72 hours, notify authorities within 24 hours if death or serious injury is imminent, and publish transparency reports when they release new or substantially different frontier models. Large developers must also publish safety frameworks, file quarterly catastrophic-risk assessments, and pay assessments. DIGIT listed Anthropic PBC, Google LLC, Meta Platforms, Inc., Microsoft Corporation, OpenAI OpCo, LLC and SpaceX Super Intelligence LLC as registered large frontier developers. The public can submit suspected incidents through the RAISE Portal. DIGIT’s first annual summary of reports is due in 2028. The release does not say whether any incident has been filed.",
        sourceLabel: "NY DFS",
        sourceHref:
          "https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20270101",
      },
      {
        id: "anthropic-sift",
        title:
          "Anthropic: Claude chat titles went to Sift from June 2024 to December 2026",
        body: "Anthropic’s Help Center, updated on New Year’s Day, says the company unintentionally sent chat, project and artifact titles to Sift, a vendor used to detect fake accounts and fraud, and in limited cases shared mobile location data. “Sift doesn’t need all this data, and we shouldn’t have sent it.” Titles are usually short summaries written by Claude but can quote a prompt word for word, or be edited by the user. Full conversations were not shared. Sift has said it does not train on the title data and is deleting it. The affected surfaces are Claude on the web and Desktop, all plans, from June 2024 to December 2026; Claude Code on the web from January to May 2026; Claude Code in Desktop from January to December 2026; and Claude Duet on the web and in Desktop from September to December 2026. API, Bedrock, Vertex, Microsoft Foundry, terminal Claude Code, Desktop in third-party mode and Claude for Government were excluded. Location applied where users had granted the mobile app access, on apps released between September 2025 and July 2026. Users are told to update iOS and Android to 1.260709 or later, and to refresh web tabs and restart Desktop. The page does not give a headcount.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider",
      },
      {
        id: "openai-codex-diffs",
        title:
          "OpenAI: Codex desktop sent unfinished code with analytics off; deletion now about five days",
        body: "The Next Web, at 10:11 a.m. GMT on 1 January: a Codex bug in the desktop app, dating to June, sent unfinished local code to OpenAI’s servers even when analytics was off. Thibault Sottiaux, who leads Codex, confirmed it on X on Thursday and first said deletion would finish that day; on Friday morning, European time, he said it would take about five days. OpenAI did not use the code, and did not train on it if training was off; the servers stored it without processing. A developer posting as jimmykane tested the Linux app with analytics and training off; the app also sent planted fake keys from files the prompt did not mention. The security firm Mooth found the same on a Mac after typing “hi,” with each upload up to about one million characters. Both tests used made-up data; nobody has shown a real password leaked. Files listed in .gitignore were skipped. Free, Plus, Pro and some Team ChatGPT accounts in a Git project were in scope; enterprise zero-data-retention and the command-line tool were not. Sottiaux said OpenAI learned of the bug on Thursday morning Pacific time; the GitHub report says outside researchers had described the uploads in November. He has not said how many users were affected.",
        sourceLabel: "The Next Web",
        sourceHref:
          "https://thenextweb.com/news/openai-codex-bug-code-uploads-analytics-off",
      },
      {
        id: "clayton-auditors",
        title:
          "Clayton: White House-accord labs have hired outside auditors; most remain unnamed",
        body: "The Next Web, at 11:03 a.m. GMT on 1 January, of Semafor: Jay Clayton, the US intelligence chief who leads the government’s AI task force, told Semafor on Thursday — the last day of a December deadline — that OpenAI, Anthropic, Meta and other large AI companies have hired outside safety auditors, picked internal teams and set up board committees. “Signatories have made important strides towards the President’s vision.” Eight firms have signed the voluntary White House accord: those three plus Google, Microsoft, Amazon, Nvidia and SpaceX. The Next Web has not seen separate proof that each of them met the deadline. The accord does not require naming the auditor or publishing findings. OpenAI had already named Apollo Research, METR, Transluce and Goodfire; Anthropic works with METR, SecureBio and Accenture. It is not clear those are the auditors Clayton means. The Frontier Model Forum plans guidance this month. By 31 January each company should have minimum safety standards and a board-committee meeting. There is no date to finish an audit, and no penalty for being late.",
        sourceLabel: "The Next Web",
        sourceHref:
          "https://thenextweb.com/news/ai-safety-auditors-hired-clayton-accord-openai-anthropic",
      },
      {
        id: "illinois-ai-law",
        title:
          "Illinois’s AI safety law also took effect Friday, with third-party audits due in 2028",
        body: "CNBC, updated 12:22 p.m. ET on 1 January, says a similar Illinois law also went into force on Friday. It will include mandatory third-party audits and published risk-mitigation plans by 2028. New York and Illinois, like California, require 24 hours’ notice to public safety authorities when a safety incident poses an imminent threat of physical danger or injury. New York’s 72-hour incident clock is shorter than California’s 15-day deadline. OpenAI and Anthropic have both backed the New York law while still calling for federal standards; Jack Clark took no position when it passed in June 2025, calling key definitions overly broad, and the company later supported it. Google, Microsoft and SpaceX did not immediately comment; Anthropic and Meta declined. The piece does not list which Illinois office has received a disclosure, or name an auditor.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2027/01/01/new-york-raise-act-ai-safety-incident-reporting.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2027年1月2日",
    lede:
      "國防部連續第二日未列共機，偵獲共艦5艘、氣球1顆；莊翠雲說普發一萬最快1月26日入帳；國民黨公布6席徵召、台中禮讓民眾黨、嘉義縣禮讓無黨籍；賴清德在嘉義挺翁章梁戰海區；他已指示政院研究遷移水庫光電。",
    stories: [
      {
        id: "pla-2-jan",
        title: "國防部：共艦5艘、氣球1顆，連續第二日稿中未列共機",
        body: "國防部2日稿，自116年1月1日上午6時至1月2日上午6時，迄6時止偵獲共艦5艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。中共空飄氣球計偵獲1顆。英文稿同為5 PLAN ships、1 PRC balloon，同樣未列共機或公務船。1日稿已是共艦5艘、氣球1顆、未列共機。艦與氣球與昨日相同；連續兩日公報未見共機。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/News/plaact/88971",
      },
      {
        id: "cash-handout-timetable",
        title:
          "莊翠雲：普發一萬20日起預登記，最快26日入帳；458萬人免登記",
        body: "經濟日報2日2時43分，財政部長莊翠雲1日說，全民普發現金1萬元農曆年前就能領到。1月20日起開放網路預登記，按身分證字號尾數分流五天，25日全面開放、不限尾數，首批最快26日入帳；領有國民年金、勞保年金、勞退月退休金、勞工職災保險金、身心障礙生活補助等固定帳戶者，估約458萬人免登記、同日直接入帳。ATM領現2月15日、郵局領現2月22日。造冊發放針對矯正機關收容人及特定偏鄉，1月26日至2月3日。對象、資格及方式比照2023年及2025年，五種管道。三原則為不排擠施政、實質零舉借、程序合法合憲。立法院已於12月18日同意先行動支。116年度總預算仍未三讀。",
        sourceLabel: "經濟日報",
        sourceHref: "https://money.udn.com/money/story/7307/9975503",
      },
      {
        id: "kmt-byelection-slate",
        title:
          "國民黨：6席徵召、台中禮讓吳皇昇、嘉義縣禮讓吳品叡",
        body: "聯合報2日8時31分，國民黨文傳會主委陳以信宣布完成8個立委缺額補選選區的徵召及合作。6席徵召本黨：彰化縣第四選區律師魏平政、雲林縣第二選區顏婉儒、嘉義市前市長黃敏惠、台南市第三選區市議員蔡宗豪、高雄市第八選區前市議員蔡武宏、金門縣前縣長楊鎮浯。台中市第七選區不提名，採藍白合作，禮讓民眾黨已於12月30日徵召的吳皇昇；嘉義縣第一選區不提名，禮讓無黨籍前朴子市長吳品叡。中常會12月9日核定徵召，必要時得與友黨或無黨籍合作；金門已於12月16日核定。其餘7席由縣市黨部評估後簽報主席，將提報中常會備查。候選人登記1月4日至8日。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/125103/9975716",
      },
      {
        id: "lai-chiayi-byelection",
        title: "賴清德嘉義拜廟：挺翁章梁戰海區，「拿下比蔡易餘更高票數」",
        body: "聯合報2日12時57分，總統賴清德南下嘉義縣，至布袋魍港太聖宮、東石遊天宮參香贈匾，選後首度與縣長蔡易餘同框，稱讚嘉義鄉親與台南一樣熱情，喊話全力支持前縣長翁章梁當選海區立委，「拿下比蔡易餘更高票數」，繼續幫忙蔡縣長。他說翁章梁推動農工科技大縣，國家重要產業無人機中心也在嘉義縣。馬英九時期嘉義縣預算僅164億元，2025年301億元，今年346億元，增加45億元，「紅包送給蔡易餘及嘉義縣鄉親」。信賴之友會會長陳澤嘉、翁章梁、立委陳冠廷、布袋鎮長蔡瑋傑陪同。總預算仍未三讀。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/6656/9976124",
      },
      {
        id: "lai-reservoir-solar",
        title:
          "賴清德：近4成民眾不放心，已指示政院研究遷移水庫光電",
        body: "中央社1日9時45分，18時32分更新：總統賴清德元旦談話後受訪，稱科學研究沒有證據支撐水庫光電板會污染水源，水庫水須經自來水系統淨水、過濾才進入家庭；很遺憾該題成為九合一最後攻防並影響選舉。民調顯示將近4成民眾不放心，為避免杯弓蛇影，已指示行政院研究將水庫光電板移到滯洪池或適合的地方。核能重啟方面，他說公投已過、政府須依法行政，政院已修環境基本法，以溫室氣體淨零轉型取代非核家園，並把核安無虞、核廢有解、人民有共識入法。舊機組由經濟部與台電依核管法與原廠商做自主安全檢查，計畫完成後送核安會審定。遷移尚未宣布期程。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202701010045.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "2 Jan 2027",
    lede:
      "Takaichi said Japan would make every diplomatic effort after US-Israeli strikes on Iran; a Kyodo focus said 4,144 food items are due to rise before the April tax cut; a tree injured five at Meiji Jingu; Noto marked three years with 12,000 still in temporary homes; and Waseda led the Hakone ekiden outbound leg.",
    stories: [
      {
        id: "takaichi-iran",
        title:
          "Takaichi: every diplomatic effort for de-escalation; no Japanese casualties reported",
        body: "Jiji, updated 16:52 on 2 January, says Takaichi posted on X that she would watch the US-Israeli strikes on Iran with grave concern and respond appropriately. She instructed ministries to gather and analyse information and to protect Japanese nationals in the Middle East, including Japan-related ships. The government set up an information liaison office at the Prime Minister’s Office crisis-management centre. “At present I have received no information of harm to Japanese nationals.” “Above all, early de-escalation is essential, and we will work with relevant countries and make every diplomatic effort.” She also called peace and stability in the Middle East extremely important for Japan’s energy security. She spent Saturday at the official residence, taking reports from a secretary. Japanese cash is still shut for the New Year holiday.",
        sourceLabel: "Jiji",
        sourceHref: "https://www.jiji.com/jc/article?g=pol&k=2027010200358",
      },
      {
        id: "food-tax-prices",
        title:
          "Kyodo: 4,144 food items due to rise by April; a ¥100,000 basket would save about ¥7,000",
        body: "Kyodo, at 09:22 on 2 January: the food consumption tax is to fall from 8 per cent to 1 per cent for two years from April, with income-based cash benefits for the remaining 1 per cent, the first cut since the tax began in 1989. Teikoku Databank said on 30 November that 4,144 food items are scheduled to rise between January and April 2027, about four times the number forecast a year earlier for the same stretch in 2026, with the peak before April so manufacturers avoid raising prices after the cut. Core CPI excluding fresh food was 2.6 per cent in November, up from 2.2 per cent. The government in December called the recovery moderate and said household spending had stalled. Meiji Yasuda’s Yuichi Kodama put a first-year GDP lift at 0.27 percentage point and now thinks it may be smaller. Atsuko Koshiishi, a company executive, said a household spending ¥100,000 a month on food before tax would save only about ¥7,000, and that the government has not clearly explained how it will cover the lost revenue. Dining-out stays at 10 per cent. The food-tax offset is still unnamed.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/96034",
      },
      {
        id: "meiji-jingu-tree",
        title:
          "Five hurt when a tree fell at Meiji Jingu; New Year visits were not stopped",
        body: "Kyodo, at 21:53 on 1 January, says five people were injured on Friday after a tree fell on the grounds of Meiji Jingu in Tokyo. All five were taken to hospital with non-life-threatening injuries. Police said the victims were in their 40s to 60s and complained of pain in the neck and elsewhere, and believe strong winds caused the fall. The Tokyo Fire Department said the emergency call came at about 1:40 p.m. Officers were directing hatsumode crowds; the incident did not disrupt the visits. A 65-year-old man from Nerima said it was very windy. Strong winds also suspended some Tokyo lines, including the Keihin-Tohoku and Saikyo. The shrine’s website says several million people make their first visit of the year there.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/96010",
      },
      {
        id: "noto-three-years",
        title:
          "Noto, three years on: 770 dead, more than 12,000 still in temporary homes",
        body: "Kyodo, at 20:16 on 1 January, says Japan marked three years since the magnitude-7.6 Noto Peninsula earthquake of New Year’s Day 2024, which left 770 people dead, including later illness. Ishikawa held a memorial in Wajima; a moment of silence came at 4:10 p.m. About 300 people attended, including bereaved families and Fumio Kishida, who was prime minister at the time. The ceremony also honoured 21 people killed in torrential rains that September. Takaichi posted that she would do her utmost to help the areas recover and intends to visit “as soon as possible.” More than 12,000 people still live in temporary homes. By the end of November, 3,269 public housing units were planned across nine municipalities in Ishikawa and Himi in Toyama; only 144 had been completed and occupied. As of 1 November the estimated population of six Noto municipalities was about 101,000, down 14 per cent from 1 January 2024. A Kyodo survey found repairs unfinished on 218 of 430 designated or registered cultural properties in Ishikawa, Toyama and Niigata, or 51 per cent.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/96015",
      },
      {
        id: "hakone-ekiden",
        title:
          "Waseda won the Hakone outbound leg in 5:29:30, its first in 19 years",
        body: "Kyodo, at 14:39 on 2 January, says Waseda University took the first-day lead in the 103rd Tokyo-Hakone collegiate ekiden. Its five runners covered the 107.5-kilometre course from Otemachi to Hakone in 5 hours 29 minutes 30 seconds, winning the outbound leg for the first time in 19 years. Among 21 teams, Chuo was second and Kokugakuin third ahead of Sunday’s return. Waseda is bidding for the three major university titles after Izumo in October and the national championship in November. Three-time defending overall champion Aoyama Gakuin, whose coach Susumu Hara has said he will step down after this race, was fifth. Japanese cash markets remain shut.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/96049",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "2 Jan 2027",
    lede:
      "The industry ministry is considering reviving the fuel-price cap after US-Israeli strikes on Iran; the JCS chairman inspected the eastern front; Kim took Ju-ae to Kumsusan on New Year’s Day; the foreign ministry is checking some 18,000 nationals in the Middle East; and bank chiefs put 2027 growth at 3.1 to 4 per cent.",
    stories: [
      {
        id: "fuel-price-cap",
        title:
          "Seoul is considering reviving the fuel-price cap; gasoline’s cap was lifted Friday",
        body: "Yonhap, at 16:46 on 2 January, says the industry ministry is considering reviving a fuel-price cap if renewed Middle East tensions last longer than expected and push up oil prices. It held a meeting on oil supply after the United States and Israel resumed attacks on Iran. The government lifted its gasoline price cap on Friday to reflect stabilising international prices, while keeping caps on diesel and kerosene. On 31 December Brent for March jumped 7.13 per cent to $90.33 and WTI for February 5.91 per cent to $80.87. Last year Brent rose 48.4 per cent and WTI 40.8 per cent, with the Strait of Hormuz virtually closed. On 27 February, a day before the US strike on Iran, Brent was $72.48; it later hit $118.35 on 31 March and $138.21 on 7 April. A revival has not been decided.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270102001252320",
      },
      {
        id: "jcs-eastern-front",
        title:
          "JCS chief Kim Gyu-ha inspected the eastern front: close the operation on the spot",
        body: "Yonhap, at 16:06 on 2 January, says Joint Chiefs of Staff chairman Gen. Kim Gyu-ha inspected guard posts and general outposts along the eastern front on Saturday and examined surveillance systems and readiness. “Cold weather and heavy snowfall can hamper guard operations, so troops must closely analyze even the slightest signs of enemy activity to prevent surprise attacks.” “In case of any enemy provocations, we must respond firmly with unwavering resolve and bring the operation to a close on the spot.” On Friday he held video calls with a GOP battalion of the Army’s 22nd Division in Gangwon, a Marine coastal-defence company on Baengnyeong, an Air Force air-defence battalion on Jeju and a Navy early-warning unit on Ulleung, telling them to make the enemy “pay the price” in accordance with rules and procedures. He also chaired the first situation-assessment meeting of the year at the JCS command centre.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270102002000315",
      },
      {
        id: "kim-kumsusan",
        title:
          "KCNA: Kim visited Kumsusan on New Year’s Day; photos put Ju-ae at the centre",
        body: "Yonhap, at 09:46 on 2 January, of KCNA: Kim Jong-un visited the Kumsusan Palace of the Sun on Friday with senior party and government officials. His wife, Ri Sol-ju, and daughter Ju-ae also accompanied him. KCNA’s report did not name Ju-ae; photos showed her standing between her parents at the centre of the group. Premier Pak Thae-song, Supreme People’s Assembly Standing Committee chairman Ju Chang-il, Foreign Minister Choe Son-hui and Kim’s sister Yo-jong were among those present. Flower baskets were laid before the statues of Kim Jong-il and Kim Il-sung. KCNA said the party central leadership was determined to expand “the precious successes made in the first year” of implementing the Ninth Congress decisions “with more eventful fruits in 2027.” Kim has made the New Year visit almost every year since 2012, skipping 2018, 2024 and 2025, and resumed it last year with Ju-ae for the first time. Yonhap does not treat the photos as a succession announcement.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270102000251315",
      },
      {
        id: "korea-mideast-nationals",
        title:
          "Foreign ministry: about 18,000 Koreans in the Middle East, some 50 in Iran; no casualties",
        body: "Yonhap, at 14:22 on 2 January, says South Korea is taking steps to protect some 18,000 nationals in the Middle East after US-Israeli strikes on Iran, with no South Korean casualties reported. The ministry said it would keep issuing safety notices through overseas missions. Around 18,000 South Koreans were in the region as of Saturday, excluding diplomats and their families; around 50 were in Iran. Foreign Minister Lim Woongsoon was set to chair an emergency meeting at 2:30 p.m.; that sitting is not treated as landed. The ministry hoped for an early restoration of peace. The US Central Command said the operation was ongoing.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270102000951315",
      },
      {
        id: "bank-chiefs-outlook",
        title:
          "Bank chiefs: chip upcycle continues; 2027 GDP 3.1 to 4 per cent, KOSPI 5,000–9,000",
        body: "Yonhap, at 12:04 on 1 January, of interviews with the heads of KB, Shinhan, Hana, Woori and Nonghyup: they expect the semiconductor upcycle to continue, but whether growth reaches 4 per cent depends on global AI investment. Their real-GDP forecasts for 2027 ranged from 3.1 to 4 per cent. KB’s Lee Jae-keun and Woori’s Yim Jong-yong were around 4 per cent, near the Bank of Korea’s 4.1 per cent. “The biggest variable … is the speed of global AI investments,” Lee said. Nonghyup’s Lee Chan-woo was the most cautious, at 3.1 per cent, citing lagging consumption. Inflation views were near the BOK’s 2.4 per cent. Hana’s Ham Young-joo said the boom should last at least through the first half as AI moves toward inference and demand grows for HBM, server DRAM and NAND. KOSPI targets spanned 5,000 to 8,000; KB and Nonghyup put a top line at 9,000. Those are forecasts, not prints. The stock market is shut through 3 January.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270101001800320",
      },
    ],
  },
];
