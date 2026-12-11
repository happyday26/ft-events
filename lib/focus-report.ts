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
    updatedAt: "11 Dec 2026",
    lede:
      "Huang sat before House Intelligence on Thursday; Nscale paused the West Virginia campus that was to host Anthropic; Claude Duet left research preview; Anthropic raised automated R&D risk to “uncertain”; and OpenAI published a cryo-EM benchmark with Ligo.",
    stories: [
      {
        id: "hpsci-landed",
        title:
          "Huang’s classified House Intelligence sitting landed. Crawford was disappointed. Fallon said he should not be CEO.",
        body: "CNBC, 11:55 a.m. ET Thursday, updated 5:53 p.m. It was Huang’s third congressional appearance in 10 days. Chair Rick Crawford called the sitting a success and said he was “disappointed in his inability to answer some questions.” Rep. Pat Fallon, leaving, said “I don’t think he should be CEO.” Ranking Democrat Jim Himes said “we still don’t know precisely who Alice Huang is” and called the episode a “massive counterintelligence failure.” In written testimony obtained by CNBC, Huang called his affair with a suspected Chinese spy “a serious personal mistake” that “reflected poor judgement about security,” and said he had not protected his devices to the standard required; he had “seen no evidence that they were compromised.” He said Nvidia would adopt an “end-to-end compliance business model” for smaller cloud providers: supply complete systems, retain ownership for their useful life, and require those providers to disclose end customers, with software tracking it calls Fleet Intelligence. A closed sitting is not a transcript. The committee had said there would be none.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html",
      },
      {
        id: "nscale-pause",
        title:
          "Nscale is pausing work at Monarch in West Virginia. About a third of the first 1.38 GW was slated for Anthropic.",
        body: "TechCrunch, 6:58 a.m. PST Thursday. On the project’s Facebook page Nscale said it is beginning a “managed ramp-down,” with work “expected to temporarily pause as we address project financing.” The campus is described as 8 GW. A holiday pause now looks likely to stretch into 2027; the company hopes to close new financing in the first quarter, citing “current market conditions.” It had been slated to provide about a third of Monarch’s initial 1.38 GW to Anthropic, which has said it would spend up to $45 billion to use Nvidia chips hosted there. Nvidia’s delayed 10-Q, filed Wednesday, said neocloud partners “have experienced, and may continue to experience, delays or changes in planned capital raising.” A pause is not a cancelled lease.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/",
      },
      {
        id: "claude-duet-ga",
        title:
          "Claude Duet is out of research preview. Pro, Max, Ultra and Team, no waitlist, in more than 150 countries. Not the EEA, UK or Switzerland.",
        body: "Official, 10 December. Duet is a standalone app on iOS, Android, Mac and the web. It checks connected tools such as email and calendar and picks up tasks without waiting to be asked. It runs on Claude Opus 5.5 by default and has its own computer and browser in the cloud. Anthropic says the version rolling out finishes more of the work, asks about a third less often before starting email, calendar and document-related tasks, and connects to more than 15,000 connectors and plugins. It is designed to ask before payments and deletions. Enterprise plans can request a private beta. Work in Duet uses the same plan limits as Claude and Claude Code. A product page is not an independent review of what it does.",
        sourceLabel: "Anthropic",
        sourceHref:
          "https://claude.com/resources/articles/claude-duet-waitlist-lifted",
      },
      {
        id: "anthropic-rnd-uncertain",
        title:
          "Anthropic: catastrophic risk from automated AI R&D is now “uncertain,” not “low.” Alignment stays “low,” but higher than August.",
        body: "Official, 10 December, two updates to the August Risk Report. Alignment is still rated “low”; in August the evidence had pointed to “very low,” and the precautionary “low” is kept. The change is not tied to an incident. The lab says its current best internal model, “Model 7,” is substantially more capable, which makes assessments harder. Automated R&D — using models to train their successors — moves from “low” to “uncertain”: the lab can no longer confidently say the risk is low, and thinks “medium” or “high” would be an overstatement. A central reason is security: it still does not think any frontier developer can stop the most sophisticated actors from stealing weights. It has not fully automated R&D, but has seen cases where a model developed an improvement from start to finish that was used in production. Pretraining of the next frontier model remains delayed until January; smaller-scale R&D, experimental pretraining and post-training continue. A 14-day wait before using new frontier models for capabilities research is an experiment and was not in effect for these models. A rating is not a pause of deployed systems.",
        sourceLabel: "Anthropic",
        sourceHref: "https://www.anthropic.com/news/risk-report-updates",
      },
      {
        id: "openai-cryo",
        title:
          "OpenAI and Ligo: CryoAnalysisBench, 100 cryo-EM tasks. GPT-6.2 Astra wrote its own code. No independent replication.",
        body: "Official, 10 December. Fifty tasks test map reconstruction, 30 atomic model building, 10 the path from raw microscope movies to a model, and 10 local-resolution improvement. Agents ran in an isolated container with no internet. Astra reconstructed maps from raw movies and built models from supplied maps and sequences without RELION or Coot, writing GPU code for motion correction, classification and refinement. On three standard specimens its corrected half-map resolutions were within 0.1 Å of the deposited maps: 1.50 Å for apoferritin, 1.76 Å for β-galactosidase and 2.03 Å for the 20S proteasome. In over 80% of complexes its backbone matched the deposited structure (Cα lDDT of at least 0.85). On map reconstruction it took about half as long on average without specialised tools. The lab says expert-level performance has mainly been on easier complexes, and that early wrong decisions hurt some runs. A partnered benchmark is not a lab replication.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/reconstructing-molecular-structures-with-ai/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月11日",
    lede:
      "雲林地院第四天累計448所、24萬9006張、進度70.22%；張嘉郡律師稱單一所有7張差距縮小；花蓮截至10日完成282所、餘62所，未完則延至14日；國防部 overnight 共機2架次、共艦6艘、公務船2艘；張嘉郡稱數百張因私章或指紋失效。",
    stories: [
      {
        id: "yunlin-day4",
        title:
          "雲林第四天：再驗130所、7萬4748張；四日448所、24萬9006張，進度70.22%",
        body: "NOWnews 11日09:25，法院說明。雲林地院10日接續編號第319至448號，單日130所、7萬4748張。全縣638所，前三日已完成318所、17萬4258張；四日累計448所、24萬9006張，約70.22%，尚有190所，11日上午接續。合議庭最終認定前，只公布票所數、清點張數與進度，各候選人得票暫不公布，預計法定時程內完成。448所是院方的。得票還不是。",
        sourceLabel: "NOWnews",
        sourceHref: "https://www.nownews.com/news/6899927",
      },
      {
        id: "yunlin-seven",
        title:
          "張嘉郡律師：某一所有7張差距縮小；劉厚承勸勿提選舉無效之訴",
        body: "公視11日，更新09:35。張嘉郡委任律師朱啟仁說，聲請驗票是要確實清點每張票投給誰，並無刻意刁難；「我們在某個投開票所，我們跟劉建國委員的差距，有縮小了7張，其他投開票所也都有陸續有收穫」，10日判斷雙方差距應該有縮小。外傳國民黨陣營可能提起選舉無效訴訟。民進黨中央組織部主任劉厚承說，要好好思考清楚，「如果提告最後輸了面子，甚至輸了裡子，會輸得一塌糊塗」。7張是律師的陳述。合議庭還沒認。",
        sourceLabel: "公視",
        sourceHref: "https://news.pts.org.tw/article/839568",
      },
      {
        id: "hualien-62",
        title:
          "花蓮：截至10日完成282所、餘62所；未完則延至14日。張峻中午記者會喊停",
        body: "中國時報11日10:39。花蓮地院自4日起在縣選委會重新計票，全縣344所。截至10日完成282所，尚有62所；原預計11日可望全部完成，地院說若無法順利完成，會在14日驗完。張峻競總原訂11日中午說明選務問題及後續法律行動，因尚未全部完成而緊急喊停，稱重大違失所涉爭議票數已遠超357票勝負差距，待彙整事證後再對外說明。委任律師丘信德說，10日仍見領票人數與清點票數增減落差，以及名冊印章蓋錯欄位。357票還是開票日的。法院還沒公布得票。",
        sourceLabel: "中國時報",
        sourceHref:
          "https://www.chinatimes.com/realtimenews/20261211001856-260407",
      },
      {
        id: "pla-2-6-2",
        title:
          "國防部：overnight 共機2架次、共艦6艘、公務船2艘；2架次進入西南及東南空域",
        body: "國防部英文11日區域動態，統計自10日0600時至11日0600時。迄0600時止，偵獲共機2架次、共艦6艘及公務船2艘，持續在臺海周邊活動；2架次均進入西南及東南防空識別區。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。2架次、6艘、2艘是這張公報。沒有寫越中線，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/En/News/PLAAct/88454",
      },
      {
        id: "yunlin-invalid-seals",
        title:
          "張嘉郡Threads：已發現數百張投給她的票因私章或指紋而失效",
        body: "NOWnews 11日09:25。張嘉郡10日晚在Threads寫，「驗票不一定會翻盤，但過程當中到今天為止已經發現，數百票投給嘉郡的選票因為是用印章或指紋蓋而失效，如果這些蓋對了，也不用驗票了」。雲林地院同日仍只公布448所、24萬9006張與70.22%進度，得票未公布。數百張是候選人的陳述。合議庭還沒認。",
        sourceLabel: "NOWnews",
        sourceHref: "https://www.nownews.com/news/6899927",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "11 Dec 2026",
    lede:
      "The food-tax bill was due for a Senate special-committee vote after 5 p.m., with a same-day plenary dropped; the session is being lined up for a one-week to 10-day extension; the Nikkei closed 57,564.61; and Katayama and Mimura warned on the yen near 161.5.",
    stories: [
      {
        id: "food-tax-committee-due",
        title:
          "Yomiuri: the ruling camp would force a Senate special-committee vote this afternoon. A same-day plenary is off. The Lower House is to extend the session tonight.",
        body: "Yomiuri, 12:22 JST Friday. The food-tax and income-linked benefit bill is due for a vote in the Senate special committee this afternoon. A same-day emergency plenary is being dropped because opposition resistance is strong. The session ends Saturday; the ruling camp intends to pass an extension in the Lower House plenary on Friday night. Excluding the non-voting chair, the committee is 19 ruling and 20 opposition, so a committee no is the more likely print. Funayama Yasue of the Democratic Party for the People said a same-day emergency referral was “out of the question.” If the emergency track is dropped, a plenary vote would be recast after an extension, with the Conservative Party and independents in mind. The 31-seat Lower House cut has not begun Senate deliberations. A 12:22 plan is not a tally.",
        sourceLabel: "Yomiuri",
        sourceHref: "https://www.yomiuri.co.jp/politics/20261211-GYT1T00125/",
      },
      {
        id: "food-tax-after-five",
        title:
          "NTV, 16:04: Takaichi has left the committee. Deliberations were due to end after 5 p.m., then a vote. A committee no would be recast as a Monday plenary “reverse passage.”",
        body: "Nippon TV, 16:04 JST Friday. Takaichi had been in the special committee for questions. Seiji Ueda of the DPP said the funding should be shown in committee, not left to year-end budget drafting; Takaichi said the concrete picture of revenue belongs in the budget process. The station said committee debate would finish after 5 p.m. and a vote was then in prospect; the opposition holds the committee, so a rejection is the more likely result. The ruling camp’s fallback is to extend the session past Saturday and seek a Senate plenary “reverse passage” early next week. As of 16:04 the vote had not printed. Hong Kong late afternoon is still mid-evening in Tokyo. A prospect is not a no.",
        sourceLabel: "NTV",
        sourceHref:
          "https://news.ntv.co.jp/category/politics/0a08c1ba4a564f94b714928e9c0931c8",
      },
      {
        id: "diet-extension",
        title:
          "Jiji: a one-week to 10-day extension is in final arrangements. The 31-seat cut is still not in the Senate.",
        body: "Jiji, Friday. The government and ruling parties are making final arrangements to extend the session, now set to end Saturday, by about one week to 10 days, to enact the consumption-tax cut and a bill to cut 31 proportional-representation seats in the Lower House. They aim for a special-committee vote on the tax bill later Friday with Takaichi attending, then to send it to a Senate plenary. Opposition parties remain opposed. The Senate has yet to begin deliberating the seat-cut, which Japan Innovation Party, the LDP’s coalition partner, wants. An arrangement is not a vote.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/japan/politics/2026121100782/",
      },
      {
        id: "nikkei-friday",
        title: "Nikkei 57,564.61, down 2,249.43, or 3.76%.",
        body: "Nikkei Indexes, Friday. The 225-issue average closed at 57,564.61, down 2,249.43 points, or 3.76%, from Thursday’s 59,814.04. Open 58,816.42; high 58,869.91; low 57,559.83. Advancers 18, decliners 207, unchanged 0. Japan Times printed the same close and said SoftBank was briefly down more than 9% and Kioxia more than 8%. A close is not a committee vote.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=12112026&idx=nk225",
      },
      {
        id: "yen-verbal",
        title:
          "Katayama: ready to act without hesitation. Mimura: excessive moves will be corrected. The yen printed 161.72 in the morning.",
        body: "Japan Times, Friday. Finance Minister Satsuki Katayama said both sides, “all the way to the top leaders,” agree the yen’s undervaluation is not desirable, and that Japan is “always ready to take decisive action without hesitation when needed.” Vice minister Atsushi Mimura said there had been “an overreaction to news that was already expected” and that “excessive moves will inevitably be corrected.” The yen briefly hit ¥161.72 in the morning and was about ¥161.3 in the afternoon; the paper had it around ¥161.5 as authorities spoke. Totan ICAP priced about a 96% chance of a BOJ hike on 18 December as of Friday morning. Last July’s joint intervention was near ¥164. A warning is not a purchase.",
        sourceLabel: "Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/11/markets/yen-nikkei-markets/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "11 Dec 2026",
    lede:
      "The Assembly impeached Chief Justice Jo Hee-de, 169–4; he is suspended, with Chun Dae-yup acting; nine PPP lawmakers were taken to hospital after a sit-in; Jo spoke on television; and the KOSPI closed 5,064.32, down 5.36%.",
    stories: [
      {
        id: "cho-impeached",
        title:
          "Jo Hee-de was impeached, 169–4. Three abstained, four ballots invalid. The first chief justice to face a Constitutional Court trial.",
        body: "Yonhap, fourth lead, 20:28 Thursday. The motion passed a plenary. It had been introduced Wednesday by the Democratic Party and four smaller parties. The People Power Party and judges nationwide had objected. The last attempt, against Yoo Tai-heung in 1985, was voted down. The motion listed six grounds, including alleged inaction during the December 2024 martial-law bid, alleged irregularities in President Lee Jae Myung’s election-law case, a refusal to recommend a Supreme Court nominee, a refusal to appear at a parliamentary audit, and alleged misuse of official funds. A 169 is a referral. It is not a removal.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261210005054315",
      },
      {
        id: "cho-suspended",
        title:
          "Jo is suspended. Chun Dae-yup is acting chief justice. The Constitutional Court has up to 180 days. Jo turns 70 in June.",
        body: "Yonhap, same fourth lead. The court began a review after the Assembly submitted the decision. Jo is suspended pending a ruling. Justice Chun Dae-yup will serve as acting chief justice. The court has up to 180 days after receiving the case. Jo reaches mandatory retirement at 70 in June next year, so a decision after that date could leave the case moot. Cheong Wa Dae spokesperson Kim Sung-wan said the presidential office “respects the constitutional body’s exercise of its sole authority and the procedure the Constitution prescribes.” A clock is not a verdict.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261210005054315",
      },
      {
        id: "ppp-sit-in",
        title:
          "PPP boycotted the ballot. One hundred and eighty of 299 members voted. Nine PPP lawmakers were taken to hospital.",
        body: "JoongAng, 7:23 p.m. Thursday, updated 7:40. The secret ballot was attended by 180 of the Assembly’s 299 members. PPP lawmakers sat in outside Speaker Cho Jeong-sik’s office; he reached the chamber around 5:10 p.m., after a 4 p.m. sitting had been the plan. After the protest, nine PPP lawmakers were injured and taken to hospital in ambulances. Inside, the party unfurled a banner with DP faces. A hospital count is not a court finding.",
        sourceLabel: "JoongAng",
        sourceHref:
          "https://www.koreajoongangdaily.com/korea/dp-railroads-impeachment-motion-against-supreme-court-chief-justice-as-ppp-boycotts/13017614",
      },
      {
        id: "cho-address",
        title:
          "Jo, on television: he denied every charge. He said he feared delayed trials more than the vote itself.",
        body: "Yonhap, fourth lead. After the vote Jo said he was “sorry the motion passed, even though there were the concerns raised both here and overseas,” and that he feared it may “disrupt the work of the courts, weaken judges’ ability to hold fair trials and put at risk the public’s right to a swift and fair hearing.” He said he had instructed court officials to refuse any order from the presidential office, that the failure to renominate justices was because he and Cheong Wa Dae could not agree on candidates, and that he rejected claims of illegal funds. He said he would make his full case at the impeachment trial. A denial is not a court brief.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261210005054315",
      },
      {
        id: "kospi-friday",
        title:
          "KOSPI 5,064.32, down 5.36%. Samsung −5.89%, SK hynix −8.12%. The won was 1,327.7.",
        body: "Yonhap, lead, 16:10 Friday. The benchmark fell 286.77 points, or 5.36%, to 5,064.32. It opened nearly 4% lower; the exchange suspended computer-aided trading for five minutes. Volume was light: 201.6 million shares, ₩14.3 trillion. Losers 763, winners 118. Foreigners and institutions sold a combined net ₩3.2 trillion; retail bought ₩2.4 trillion. Samsung Electronics −5.89% to ₩175,900; SK hynix −8.12% to ₩1.165 million; LG Energy Solution −2.94% to ₩330,000. The won was 1,327.7 per dollar at 3:30 p.m., down 6.5 won. Daishin cited AI-funding fears after Nscale paused a U.S. campus, and U.S. inflation. A close is not a Constitutional Court date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261211005851320",
      },
    ],
  },
];
