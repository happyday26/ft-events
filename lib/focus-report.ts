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
    updatedAt: "10 Dec 2026",
    lede:
      "Nvidia filed its delayed 10-Q on Wednesday, with investigations named and no restatement; Huang’s salary goes to $1 through fiscal 2028 after forfeiting unvested awards Nvidia valued at about $189 million; ChatGPT is rolling out violence warnings, ended chats and 24-hour pauses; Anthropic put Explore in beta; and Huang is due before House Intelligence this US afternoon, with no transcript planned.",
    stories: [
      {
        id: "nvidia-10q",
        title:
          "Nvidia filed the delayed 10-Q on Wednesday. SEC, DOJ and Commerce are looking at Megaspeed. No misstatement of the numbers.",
        body: "CNBC, 4:42 p.m. ET Wednesday, updated 6:53. The quarterly report went in after an overnight finish, against Friday’s five-day extension. The filing says the SEC and several states are investigating the company; DOJ and Commerce are looking into “matters related to Megaspeed,” export-control compliance, and the chief executive’s relationships and actions. Material weaknesses tied to senior management’s relationships “did not result in a misstatement” of prior financials or this quarter’s. Nvidia is reviewing Taiwan deliveries of its most powerful chips and would self-report any export-control breaches, treating potential fines as material; it “cannot estimate a reasonably possible loss.” Investor language on AI-infrastructure spend, customer returns and financing was expanded. Shares were about 1% higher in extended trading. A filing is not a close of the investigations.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/09/nvidia-files-delayed-10-q-after-jensen-huang-return.html",
      },
      {
        id: "huang-1-dollar",
        title:
          "Huang forfeited unvested awards Nvidia valued at about $189 million. Base salary is $1 through fiscal 2028.",
        body: "CNBC, 10:04 p.m. ET Wednesday, of Wednesday’s 8-K. The compensation committee acted on 7 December. Huang resigned on 11 November after violating the code of conduct and conflict-of-interest policy, forfeiting all unvested equity; Nvidia put that at about $189 million on the 11 November close, assuming maximum performance. After reinstatement, his annual base salary is $1 after benefit deductions. He will not sit in any cash incentive plan through the end of fiscal 2028, and will receive no new equity in the March 2027 annual process. Colette Kress gets a $250,000 stipend and $20 million of RSUs for the interim-CEO stretch, vesting quarterly over two years, plus a $15 million retention award on the same terms as Nicholas Parker, Debora Shoquist and Tim Teter. Nvidia did not estimate total pay under the new arrangement. A $1 salary is not a close of the board review.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/2026/12/10/nvidia-huang-pay-cut.html",
      },
      {
        id: "openai-violence",
        title:
          "OpenAI and Moonshot: in-chat warnings, ended conversations, and 24-hour pauses when ChatGPT sees a persistent interest in violence.",
        body: "Official, 9 December. Automated warnings are for fixation on violence. If a conversation raises concerns about the safety of others, ChatGPT may end it; the thread is then closed to the user, with a prompt to seek help — a parent, guardian, counsellor or teacher for teens. If the pattern continues across chats, access may pause for 24 hours. Discussing violence in the news is not, by itself, a reason to end a chat. Looking back at accounts that reached safety-expert review, the lab estimates about 60% would have been warned, cut off or paused earlier. In a rollout comparison, accounts with the protections sent 43% fewer messages indicating a potential risk of harm to others. Moonshot convened clinicians and threat-assessment specialists. A first Community Safety Report is planned for early 2027. An intervention is not a prediction of who will harm someone.",
        sourceLabel: "OpenAI",
        sourceHref: "https://openai.com/index/violence-interventions-in-chatgpt/",
      },
      {
        id: "anthropic-explore",
        title:
          "Anthropic: Explore is in beta. Team on by default; Enterprise off until an owner turns it on. The public page is not in the EU or UK.",
        body: "Official, 9 December. The page lists artifacts coworkers have shared — dashboards, calculators — so someone else can use one or choose “Make your own” for a private copy. It is on web and desktop, not named as a mobile feature. A coworker’s copy may include the original’s files and any saved data that person can see. Anthropic has not verified what artifacts made by others do. Klaviyo’s teams have made more than 7,000 artifacts this year. Anyone can browse the public page without logging in; it starts with work Anthropic picked from its staff and a few invited creators. A gallery is not a review of what the artifacts access.",
        sourceLabel: "Anthropic",
        sourceHref: "https://claude.com/resources/articles/explore-artifacts",
      },
      {
        id: "hpsci-thursday",
        title:
          "Huang is due before House Intelligence at 2 p.m. ET Thursday. The committee says there will be no transcript and no readout.",
        body: "CNBC, 9:37 a.m. ET Wednesday, updated 3:10 p.m. Chair Rick Crawford said the classified sitting is about chips as a national-security asset and “exposure to potential Chinese espionage,” and that it is “not our intention to rehash what’s already been said.” A committee spokesperson told CNBC there will be no public transcript and no summary. It would be Huang’s third congressional appearance in just over a week, after about 12 hours behind closed doors on 1 December and Senate Banking on the 3rd. The 1 December transcript has “I do not recall” nearly 140 times and “I don’t know” more than 120. Secretary of State Marco Rubio said he expects to engage with Congress; Commerce Secretary Howard Lutnick is due at Senate Banking on 17 December. Hong Kong afternoon is still early morning in Washington. A calendar entry is not a hearing.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/09/house-intel-crawford-jensen-huang-chinese-espionage-nvidia.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月10日",
    lede:
      "雲林地院第三天累計318所、17萬4258張、進度49.84%；花蓮第四天完成43所，累計218所、進度63.3%，花檢說雙方疑問都在查；國防部 overnight 未偵獲共機，共艦7艘、公務船2艘；張嘉郡律師稱1張有效票在用餘票袋；劉建國說不宜在法院說明前妄下定論。",
    stories: [
      {
        id: "yunlin-day3",
        title:
          "雲林第三天：再驗131所、6萬3810張；三日318所、17萬4258張，進度49.84%",
        body: "ETtoday 9日19:30，法院說明。雲林地院9日清點編號第188至318號，單日131所、6萬3810張。全縣638所，前兩日已完成1至187號、11萬448張；三日累計318所、17萬4258張，約49.84%，餘320所，10日上午接續。合議庭最終認定前，只公布票所數、清點張數與進度，各候選人得票暫不公開。法院預期可在法定時程內完成。318所是院方的。得票還不是。",
        sourceLabel: "ETtoday",
        sourceHref: "https://www.ettoday.net/news/20261209/3286195.htm",
      },
      {
        id: "hualien-day4",
        title:
          "花蓮第四天：再驗43所，累計218所、進度63.3%；花檢說雙方疑問都在蒐證，未定調人為",
        body: "東森10日09:22。花蓮地院9日完成43個投開票所，累計218所，占全縣344所約63.3%，尚有126箱，預計本週五前完成。張峻委任律師魏辰州說，至少兩所出現指印領票未蓋管理員及監察員章，另有投票人名冊遭拆封，何人何時何因仍待查。花蓮地檢署說，彌封票袋遭拆封、票數與名冊對不上，以及雙方疑問，檢方一直在蒐集資料調查，目前未定調為人為操作或選務違法。218所是進度。調查還不是結論。",
        sourceLabel: "東森",
        sourceHref: "https://news.ebc.net.tw/news/politics/584804",
      },
      {
        id: "pla-no-aircraft",
        title:
          "國防部：overnight 未偵獲共機，共艦7艘、公務船2艘，故無航跡圖",
        body: "國防部10日區域動態，統計自9日0600時至10日0600時。迄0600時止，偵獲共艦7艘及公務船2艘，持續在臺海周邊活動；上述期間未偵獲共機，故無提供航跡圖。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。0架次、7艘、2艘是這張公報。沒有寫聯合戰備警巡，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/en/Publication/88450",
      },
      {
        id: "yunlin-unused-bag",
        title:
          "張嘉郡律師：1張圈選張嘉郡的有效票在用餘票袋；7處指紋領票未蓋章",
        body: "Newtalk 10日14:40。張嘉郡委任律師朱啟仁說，驗票過程發現1張本應計入張嘉郡得票的有效票被放入用餘票袋，另有7處指紋領票紀錄未見選務人員蓋章確認；先前亦有溢領、票袋破損。他稱提出問題不是指責選務人員。民進黨中央組織部主任劉厚承說，有效票與無效票認定應交法官，外界不要過度質疑選務人員。法院9日進度仍是318所、17萬4258張，得票未公布。1張是律師的陳述。合議庭還沒認。",
        sourceLabel: "Newtalk",
        sourceHref: "https://newtalk.tw/news/view/2026-12-10/1076334",
      },
      {
        id: "liu-wait-court",
        title:
          "劉建國：驗票第四天，投開票有無疏失不宜妄下定論，以法院最終說明為準",
        body: "中國時報10日14:40，虎尾。民進黨雲林縣長當選人劉建國完成全縣車隊謝票後受訪，說此次投開票過程究竟有沒有疏失、實際情況為何，都不宜在驗票結果出爐前妄下定論，應以法院最後的調查及說明為準；尊重司法、遵守驗票程序，才是面對選舉爭議應有的態度。他說現場協助的劉厚承對外說明穩重，並代他向法官與選務人員致意。173票差距還是開票日的。法院還沒公布得票。",
        sourceLabel: "中國時報",
        sourceHref:
          "https://www.chinatimes.com/realtimenews/20261210003176-260407",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "10 Dec 2026",
    lede:
      "Friday’s food-tax votes are increasingly uncertain; the LDP had asked for a committee vote and an emergency plenary, and Saito said no; the Nikkei closed 59,814.04; the yen was 161.10 after the Fed hiked to 4.00–4.25%; and five opposition parties still say they will vote the bill down.",
    stories: [
      {
        id: "food-tax-uncertain",
        title:
          "Yomiuri: a Friday food-tax passage is increasingly uncertain. Saturday looks thin. An extension from Sunday is the more realistic path.",
        body: "The Japan News, 15:20 JST Thursday. The ruling camp wanted Senate votes on Friday. CDP Diet affairs chief Yoshitaka Saito called an LDP proposal for a special-committee vote and an emergency plenary “simply out of the question” unless the prime minister attends. Takaichi is expected to leave for the United States on Sunday for the G20 and had wanted the bill through first. If the urgent Friday submission is dropped, a Saturday plenary remains an option; most observers give it little chance of opposition consent. Ruling-bloc lawmakers increasingly see an extension from Sunday, passing the food-tax bill with the Lower House seat-cut, as more realistic. The LDP chairs Rules and Administration, but forcing a vote would risk the seat-cut bill, which cleared the Lower House with DPP cooperation. A path is not a majority.",
        sourceLabel: "Yomiuri",
        sourceHref:
          "https://japannews.yomiuri.co.jp/politics/politics-government/20261210-363404/",
      },
      {
        id: "food-tax-friday-ask",
        title:
          "LDP: Friday afternoon committee Q&A and vote, then an emergency plenary. Saito refused, and wants Takaichi.",
        body: "Jiji, Wednesday. Senate Diet affairs head Yoshihiko Isozaki put the Friday sequence to Yoshitaka Saito: a question-and-answer session and a vote in the special committee, then the bill on the plenary agenda the same day on an emergency basis. Saito rejected it and demanded a chance to question the prime minister. The government and ruling coalition are also aiming to pass a bill to cut House of Representatives seats, “making it increasingly likely” the session, due to end Saturday, will be extended by about a week. An ask is not a calendar entry.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/japan/politics/2026120901325/",
      },
      {
        id: "food-tax-eight-to-one",
        title:
          "The bill still cuts the food tax from 8% to 1% for two years from April 2027. Five opposition parties will vote no in committee.",
        body: "Kyodo, via Mainichi, Wednesday. After meeting four other Senate opposition parties, Saito said they would reject the consumption-tax cut in committee and would not allow it to be brought urgently to a plenary if the committee votes it down. The bill lowers the rate on food and beverages from 8% to 1% for two years from April 2027 and adds an income-linked benefit. The LDP and Japan Innovation Party have a Lower House supermajority and lack a Senate majority. Hagiuda said Tuesday the coalition could still seek a plenary vote if the committee rejects the bill. A committee no is still a vote that has not been taken.",
        sourceLabel: "Kyodo",
        sourceHref:
          "https://mainichi.jp/english/articles/20261209/p2g/00m/0na/042000c",
      },
      {
        id: "nikkei-thursday",
        title: "Nikkei 59,814.04, up 459.05, or 0.77%.",
        body: "Nikkei Indexes, Thursday. The 225-issue average closed at 59,814.04, up 459.05 points, or 0.77%, from Wednesday’s 59,354.99. Open 59,722.32; high 60,446.61; low 59,214.55. Advancers 168, decliners 55, unchanged 2. Jiji’s 15:46 wrap printed the same close and the same 459.05 gain, with volume about 2.292 billion shares. A rebound is not a vote on the food tax.",
        sourceLabel: "Nikkei Indexes",
        sourceHref:
          "https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=12102026&idx=nk225",
      },
      {
        id: "yen-fed",
        title:
          "Yen 161.10 after the Fed hiked to 4.00–4.25%. It had printed 161.68 on Wednesday, the weakest since 30 July.",
        body: "Reuters, Hong Kong, Thursday, updated 02:12. The Federal Reserve raised rates by 25 basis points to a range of 4.00%–4.25%, unanimous, with the new dot plot implying at least another half-point in 2027. The yen was little changed at 161.10 per dollar after plumbing 161.68 on Wednesday, the first time since 30 July. Traders still treat the area beyond 160 as an intervention zone. Some Japanese officials, Reuters said, see limited scope to address US-driven moves and no need for immediate action. A Reuters poll of economists still has the BOJ raising a quarter-point next week. A watch is not a purchase.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/economy-news/dollar-firms-after-feds-hawkish-hike-weak-yen-spurs-trader-caution-5078056",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "10 Dec 2026",
    lede:
      "The Assembly set a 4 p.m. vote on Chief Justice Jo Hee-dae’s impeachment; a man attempted to set himself on fire outside the gate; the KOSPI closed 5,351.09; LG Energy said all 15 plants were back; and a former DP leader asked for the Cheonghae bill to be reviewed.",
    stories: [
      {
        id: "cho-4pm",
        title:
          "Jo Hee-dae’s impeachment is on the 4 p.m. plenary. The DP can pass it alone. A tally had not printed as of Hong Kong late afternoon.",
        body: "Yonhap, second lead, 12:22. The National Assembly scheduled a plenary at 4 p.m. Thursday to vote on the motion reported Wednesday. By law it must be voted between 24 and 72 hours after that report, or it dies at 3:06 p.m. Saturday. The Democratic Party’s 161 seats in the 300-member house are enough on their own. If it passes, Jo is suspended pending a Constitutional Court trial — the first of a chief justice; a 1985 motion against Yoo Tai-heung was voted down. The PPP and judges nationwide have objected. A later Yonhap wrap at 16:19 KST was still “ahead of the vote,” with legal elders asking the DP to withdraw. A 4 p.m. sitting is not a removal.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261210005051315",
      },
      {
        id: "assembly-fire",
        title:
          "A man in his 50s attempted to set himself on fire outside the Assembly at 12:50 p.m. He was taken to hospital in cardiac arrest.",
        body: "Yonhap, 15:18. Identified only as Choi, he drove past the main gate in western Seoul and attempted to set himself ablaze after expressing opposition to the impeachment, sources said. Firefighters were called at 12:52 p.m. and put the fire out at 1:16 p.m. A national flag, a loudspeaker and flyers appealing to DP members to oppose the motion were found in the car. He had been a dues-paying DP member before supporting Yoon. A Facebook video demanded a halt to the impeachment and the release of Yoon and Kim Keon Hee. Police and fire authorities are investigating the cause. An attempt outside the gate is not a vote.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261210007800315",
      },
      {
        id: "kospi-thursday",
        title:
          "KOSPI 5,351.09, up 1.71%. Samsung +2.47%, SK hynix +3.17%. The won was 1,321.2.",
        body: "Yonhap, lead, 15:58. The benchmark rose 90.21 points, or 1.71%, to 5,351.09. Volume was light: 249.8 million shares, ₩19.9 trillion. Winners 431, losers 424. Foreigners and retail sold a combined net ₩1.16 trillion; institutions bought a net ₩214 billion. Samsung Electronics +2.47% to ₩186,900; SK hynix +3.17% to ₩1.268 million; LG Energy Solution +2.26% to ₩340,000. The won was 1,321.2 per dollar at 3:30 p.m., down 1.3 won. Daishin cited the Fed, Nvidia’s 10-Q and Broadcom’s results. The Fed had raised a quarter-point overnight. A close is not a confirmation of the 4 p.m. vote.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261210007951320",
      },
      {
        id: "lges-all-15",
        title:
          "LG Energy: all 15 global plants were back online Wednesday night. Ransomware is still unconfirmed. Losses are still unestimated.",
        body: "Yonhap, lead, 22:27 Wednesday. Fourteen plants had restarted by Tuesday evening; the 15th, one of three in China, resumed Wednesday. The company detected an external attack early Sunday and halted worldwide operations as a precaution. It reportedly told KISA it suspected ransomware, then declined to confirm those reports. Its own investigation had found no theft of technology or information and no loss of control over plants. Production losses were still too early to estimate; inventories vary, and it could ramp up. Shares closed Wednesday +1.69% to ₩331,500. Fifteen is a restart. It is not a damage figure.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261209004551320",
      },
      {
        id: "cheonghae-jung",
        title:
          "Jung Chung-rae: review the Cheonghae extension if it includes clearing Iranian mines. No Thursday floor tally.",
        body: "Herald Business, 07:54 Thursday, of Jung’s Wednesday Facebook post. The former Democratic Party leader said the original understanding was that the Hormuz-adjacent deployment was not a war mission; if the bill includes clearing mines Iran placed on shipping lanes, “this is an extremely dangerous and serious matter” that “needs to be reviewed.” He pointed to a sentence in the attached Freedom of Navigation survey report about restoring navigation through the strait “when a permissive environment is established.” Kim Yong-min had flagged the same passage on Tuesday and asked that the revised motion be withdrawn. Rebuilding Korea still calls it a backdoor deployment. The motion was on Wednesday’s plenary agenda. A Facebook post is not a withdrawal. A floor vote still has not printed.",
        sourceLabel: "Herald Business",
        sourceHref: "https://biz.heraldcorp.com/article/10964847",
      },
    ],
  },
];
