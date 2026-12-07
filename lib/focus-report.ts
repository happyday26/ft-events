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
    updatedAt: "7 Dec 2026",
    lede:
      "Axios says the NSA has been vetting unreleased models in private since summer; OpenAI and Anthropic restated the crypto holes as old math, not an immediate threat; the attorney-general saw no Nvidia crime on Sunday television; the 10-Q is still missing, with Wednesday the extension; and bitcoin last traded at $43,965 after Saturday’s $40,906 print.",
    stories: [
      {
        id: "axios-nsa",
        title:
          "Axios: the NSA has been slowing unreleased models, and asked the labs to pause the crypto work",
        body: "Jim VandeHei, Sunday: at least Anthropic, OpenAI and, to a lesser extent, Google told the NSA and the Center for AI Standards and Innovation they were making faster-than-expected progress on the math that could help unlock encryption. They have not cracked it, Axios writes, but believe they plausibly could with enough compute. That spooked the agency. The Trump administration asked the labs to pause the work; “it’s unclear if all did.” One fear among intelligence officials is that China could steal the research. The NSA’s 2 December warning, Axios says, came quicker than the companies expected. The same piece describes a quieter practice: the agency “scrutinizes — and occasionally slows — unreleased models more thoroughly than publicly known,” and “the administration has rejected or pulled back several models.” The names are not in the file. Jay Clayton’s Super Intelligence brief is, in this telling, partly about Fort Meade having the people to red-team the models. The White House amplified Saturday’s joint statement. Clayton: cooperation is “essential to America’s commercial leadership and our national security.” The pause is a request. The pulled-back models are unnamed.",
        sourceLabel: "Axios",
        sourceHref:
          "https://www.axios.com/2026/12/06/ai-encryption-nsa-slow-down-models",
      },
      {
        id: "crypto-sunday",
        title:
          "The labs still say old math, not an immediate threat; bitcoin last traded $43,965 on Sunday",
        body: "CNBC’s Sunday wrap of Saturday’s joint statement: OpenAI and Anthropic are bringing their own migration to post-quantum cryptography forward “from several years out to the first half of 2027,” with critical systems earlier. The weaknesses, found separately on unreleased models, “aren’t an immediate threat to the public” and do not touch NIST’s post-quantum standards; they are also, on this page, unrelated to Anthropic’s lattice papers. Amazon, Apple, Cloudflare, Google, Microsoft and Oracle had already backed the NSA’s 2 December call. Coin Metrics, in the same file: bitcoin fell as low as $40,906.74 early Saturday — a level not seen since January 2024, about 50% below 4 November — and was last trading at $43,965.64 early Sunday. Standard Chartered’s Geoff Kendrick on Friday cut the 2027 forecast in half, to $100,000 from $200,000. The statement still withholds methods and discovery dates. The tape printed a number anyway.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/06/openai-anthropic-accelerating-efforts-to-prevent-cryptography-attacks.html",
      },
      {
        id: "blanche-nvidia",
        title:
          "Attorney-general Blanche: no evidence Nvidia broke criminal law — “they have to lie to Nvidia”",
        body: "TechCrunch, from Sunday shows. On Meet the Press, Todd Blanche said he has “said it repeatedly”: “We don’t have evidence that Nvidia is violating our criminal laws, and we do view them as a good corporate citizen.” He had been a defence lawyer for Donald Trump. “Based on watching the hearing,” he did not believe Nvidia or Jensen Huang had broken any laws. The Justice Department, he said, is running multiple investigations into how servers reach China; “to do that, they have to lie to Nvidia.” House chairs last week called Huang’s closed session “willful blindness”; Senator Elizabeth Warren said he should be prosecuted. On Face the Nation, asked about Alice Huang, the Megaspeed executive at the centre of the week’s questions, Blanche said: “I don’t even know that she is a spy, right?” A television opinion is not a declination memo. The House transcript is still on paper.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/06/attorney-general-todd-blanche-doesnt-think-nvidia-committed-any-crimes/",
      },
      {
        id: "nvidia-10q-wednesday",
        title:
          "The 10-Q is still unfiled. Wednesday is the extension. Huang still has to sign it.",
        body: "The Motley Fool, Saturday: Nvidia missed Friday’s quarterly filing, the first such miss since a 2006 options review, and told the SEC it expects to file by Wednesday. Friday’s Form 12b-25 is still the last public clock. The audit committee concluded on 3 December that investors should no longer rely on management’s earlier internal-control conclusions, including in the last annual report; the company cited material weaknesses and a failure of “tone at the top.” The board’s investigation, opened 8 November, still covers Huang and possible export-control breaches; the company is also re-evaluating Taiwan shipments and its disclosures after the hearings. An awkward mechanical fact in the same file: Huang is required to sign the 10-Q, certifying the disclosures, while the board is investigating him. Data-centre revenue last quarter was more than $107 billion, about 93% of the total. The numbers already printed are not, on this page, said to be wrong. The certified narrative is what Wednesday is for. Monday in Hong Kong is not a US filing window that can print one.",
        sourceLabel: "The Motley Fool",
        sourceHref:
          "https://www.fool.com/investing/2026/12/06/nvidia-s-q-10-report-is-late-here-s-what-you-need-to-know/",
      },
      {
        id: "huang-recall",
        title:
          "The House transcript is still 138 “I do not recall” and 122 “I don’t know”",
        body: "TechCrunch, from the House Foreign Affairs and China Select closed session: Jensen Huang said “I do not recall” 138 times and “I don’t know” 122 times. Asked if he holds a national-security clearance: “From time to time.” Asked which level: “I’m not certain.” On Megaspeed diligence he had screened as a cloud-access partner: “Not that I recall.” He said he never thought Alice Huang was a Chinese intelligence asset, and that nobody in the US government gave him a defensive briefing. Chairman Brian Mast called it “willful blindness.” With John Moolenaar, Mast said Congress must pass export-control legislation before year-end. The transcript is public. Blanche’s Sunday television is a comment on that paper. It is not an addendum to it.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/05/jensen-huang-does-not-recall/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月7日",
    lede:
      "雲林地院今天派出13組人馬開始驗逾35萬張縣長票；中選會原定下午1時頒劉建國當選證書，12時30分臨時延期；宜蘭大同鄉長驗完仍差2票；花蓮第二天法院不每日公布；國防部 overnight 共機3架次、2架進入北部。",
    stories: [
      {
        id: "yunlin-start",
        title: "雲林驗票開跑：13組、638個票匭、20日法定期限，預估至少一周",
        body: "中央社7日，Yahoo轉載。雲林地方法院今天派出13組人力，對638個票匭、逾35萬張選票重新計票。11月28日劉建國17萬8357票，張嘉郡17萬8184票，差173票。庭長兼發言人王子榮說，上、下午兩時段密集進行，依選罷法在20日內完成，預估至少一周；雙方須遵守法官裁示，嚴禁手機側錄，逐張確認。縣警局派出逾160名警力。民進黨中央組織部主任劉厚承說，驗票小組15名律師、30名熟悉選務人員、5名黨部人員，劉建國本人專注縣政。張嘉郡委任律師朱啓人說，這是法律賦予的權利，也是對17萬多名選民負責。開跑是事實。翻盤還不是。",
        sourceLabel: "中央社",
        sourceHref:
          "https://tw.news.yahoo.com/%E9%9B%B2%E6%9E%97%E7%B8%A3%E9%95%B7%E9%A9%97%E7%A5%A8%E9%96%8B%E5%A7%8B-%E9%80%BE35%E8%90%AC%E5%BC%B5%E9%81%B8%E7%A5%A8%E9%80%90%E4%B8%80%E7%A2%BA%E8%AA%8D%E9%A0%90%E4%BC%B0%E9%9C%80%E4%B8%80%E5%91%A8-073207320.html",
      },
      {
        id: "yunlin-certificate",
        title: "中選會臨時取消頒劉建國當選證書：委員趕不過來，改期未定",
        body: "中時7日14:54。中選會原定下午1時到斗六競選總部頒雲林縣長當選證書，中午12時30分縣選委會來電延期。發言人林廉貴向中選會確認後轉述：委員臨時趕不及，先延期、再另約。劉建國人在元長謝票，得悉後未多說，轉往四湖。林廉貴指出，中選會4日委員會議已審定公告當選名單，劉建國在列，當選資格未改；證書有助交接，希望盡快重排。被問是否與同日開跑的驗票有關，他說頒證是行政、驗票是司法，「並無直接關聯」。工作程序表把縣市長證書訂在12月18日前發給。延期是通知。原因仍待中選會自己說明。",
        sourceLabel: "中時",
        sourceHref:
          "https://www.chinatimes.com/realtimenews/20261207002783-260407",
      },
      {
        id: "yilan-datong",
        title: "宜蘭大同鄉長驗完：賴正蘭1934、胡文聰1932，仍差2票",
        body: "聯合報7日15:17。11月28日開票，無黨籍社會課長賴正蘭1936票，國民黨前大同國中校長胡文聰1934票，無效票66張，共3936張。胡文聰聲請重新計票，宜蘭地院法官今天會同選委會與雙方在鄉公所勘驗。結果雙方各減2票、各增2張廢票：賴正蘭1934、胡文聰1932，仍差2票。投票率82.07%。賴正蘭說過程沒有爭議，尊重法院公布；胡文聰說走完程序是給支持者交代，坦然面對。稿子寫她將是大同鄉第二位女鄉長，上一位是第13屆李玉蕙。正式結果「近日由法院正式公布」。現場數字是記者的。院印還未發。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/6656/9925125",
      },
      {
        id: "hualien-day2",
        title: "花蓮第二天：法院不每日公布；最快11日；首日+6、+2仍是陣營數字",
        body: "中時7日，Yahoo轉載。游淑貞以357票勝張峻。4日啟動，8組、法官書記官選務32人加雙方各8名律師共48人，全程錄影。首日驗完52處，部分票所把公投票權人名冊放進縣長名冊封袋、封緘不完整、記載誤植、領票與清點不一致，均記明筆錄。週末停驗，今天重啟，截至中午無重大爭議，多見名冊按指印未蓋證明章。首日陣營回報張峻+6、游淑貞+2，實際增減以法院為準；今天上午變動傍晚再統計。花蓮地院說結果尚在彙整，暫無法每日公布，最快11日完成全縣。5張誤差是總召在活動上的話，不是這則的法院數字。",
        sourceLabel: "中時",
        sourceHref:
          "https://tw.news.yahoo.com/%E8%8A%B1%E8%93%AE%E7%B8%A3%E9%95%B7%E9%A9%97%E7%A5%A8%E7%AC%AC2%E5%A4%A9-%E6%88%AA%E8%87%B3%E4%B8%8A%E5%8D%88%E5%A4%9A%E8%A6%8B%E9%81%B8%E6%B0%91%E6%8C%89%E6%8C%87%E5%8D%B0%E6%BC%8F%E8%93%8B%E8%AD%89%E6%98%8E%E7%AB%A0-%E6%9C%AA%E6%9C%89%E9%87%8D%E5%A4%A7%E7%88%AD%E8%AD%B0-053904113.html",
      },
      {
        id: "pla-overnight",
        title: "國防部： overnight 共機3架次，2架進入北部空域，共艦6艘、公務船2艘",
        body: "國防部7日區域動態，統計至7日0600時、自6日0600時起。偵獲共機3架次，其中逾越中線進入北部空域2架次；共艦6艘、公務船2艘，持續在臺海周邊活動。國軍以任務機、艦及岸置飛彈系統監控應處。3架次是這張公報。沒有寫聯合戰備警巡，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88402",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "7 Dec 2026",
    lede:
      "Takaichi told the Diet that Tokyo and Washington will keep coordinating on the yen with a high sense of urgency; the food-tax special committee added four hours on 9 December, which would take deliberation to 30 hours; Kihara said defence spending is Japan’s own judgment; the Nikkei closed 59,623.36, down 321.37; and the five-year defence hole is still ¥70–80 trillion versus ¥50 trillion.",
    stories: [
      {
        id: "takaichi-yen",
        title:
          "Takaichi: Japan and the US will coordinate on the yen “with a high sense of urgency”",
        body: "Reuters, Monday, via Investing.com. Sanae Takaichi told parliament that a weak yen lifts overseas sales and also lifts consumer inflation as firms pass on import costs. Currency moves, she said, are one factor among others — including the US-Israeli war on Iran and the inflation expectations of households and companies. “As for market moves including currency rates, US and Japanese finance authorities will continue to coordinate closely with a high sense of urgency,” based on the statement after the 31 July yen-buying intervention. The 3 August finance-ministry note had said the two sides stood ready for more coordinated intervention as needed. Close coordination is a sentence. It is not a new intervention.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/economy-news/japan-us-will-coordinate-closely-on-recent-yen-falls-pm-takaichi-says-5070007",
      },
      {
        id: "food-tax-30h",
        title:
          "Food-tax committee: four more hours on 9 December, which would make 30 — still no vote",
        body: "Sankei, 15:43. LDP Upper House Diet-affairs chair Hirohiko Isozaki and CDPJ counterpart Yoshitaka Saito agreed Monday to sit the special committee on the consumption-tax cut and household-support bill for four hours on 9 December. At the end of that sitting, deliberation would reach 30 hours excluding witness sessions — the floor the opposition has been asking to exceed. Saito told reporters Isozaki did not propose a vote. Question time, he said, has been spent on Education Minister Yoshihiro Seki’s political-fundraiser problem; more hours would come first, then talks on “how to exit.” The offset that would fill the cut is not in this file. The 12 December session-end is five days away. Thirty hours is a clock. It is not a majority.",
        sourceLabel: "Sankei",
        sourceHref:
          "https://www.sankei.com/article/20261207-2RIOUKVPIVLULH5HXAFOZSZSPA/",
      },
      {
        id: "kihara-defense",
        title:
          "Kihara: defence spending is Japan’s “own independent judgment,” not Hegseth’s number",
        body: "Jiji, Monday. Chief Cabinet Secretary Minoru Kihara, after Pete Hegseth said at the weekend that Tokyo should “spend more on defense,” told a briefing that the buildup “should be carried out based on our country’s own independent judgment.” “The content of defense capabilities is most important, not the amount of money.” Discussions would stay “concrete and realistic.” Takaichi is expected to decide as early as this week. John Noh, the US assistant secretary of defence for Indo-Pacific security affairs, is likely to press for a higher figure on a visit. Hegseth’s California speech was an expectation. Kihara’s sentence is that the number is still Tokyo’s.",
        sourceLabel: "Jiji",
        sourceHref: "https://jen.jiji.com/japan/politics/2026120700490/",
      },
      {
        id: "nikkei-close",
        title: "Nikkei 59,623.36, down 321.37, after Nvidia missed its 10-Q",
        body: "Sankei, 16:04. The Nikkei 225 closed Monday at 59,623.36, down 321.37 from Friday. TOPIX 3,892.88, down 23.49. Volume 2.449 billion shares. AI and semiconductor names led the selling after US markets fell Friday on Nvidia’s missed quarterly filing; Tokyo Electron was among the weaker high-priced names. The average had dropped more than 1,600 points on Friday, so the open bought the dip and recovered ¥60,000 before giving it back. The 10-Q is still a US document. The Tokyo close is just the first session that had to trade it.",
        sourceLabel: "Sankei",
        sourceHref:
          "https://www.sankei.com/article/20261207-A3RA73XLPVP5FPR3JM4LFDC5DU/",
      },
      {
        id: "defense-hole",
        title:
          "The five-year defence argument is still ¥70–80 trillion against ¥50 trillion",
        body: "The Japan Times, Sunday, still the last file with the two numbers. The Defence Ministry is reportedly seeking roughly ¥70 trillion to ¥80 trillion for fiscal 2027–2031; Finance is in the ¥50 trillion range. Both would be up from the ¥43 trillion in the current five-year plan. Takaichi’s decision is expected in mid-December, as the year-end deadline to revise the security documents approaches. The administration’s failure to firm up a plan has drawn pushback inside the LDP. Kihara on Monday refused to import Hegseth’s figure. He did not name one of these either.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/06/japan/politics/japan-takaichi-defense-spending/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "7 Dec 2026",
    lede:
      "Lee reported to work from the Cheong Wa Dae residence for the first time; a presidential official said most US intelligence-sharing limits are lifted; Seoul Central District Court judges opposed impeaching the chief justice; Cheong Wa Dae has “no particular stance” on interior nominee Han Jun-ho; and LG Energy Solution had seven of fifteen plants running again after Sunday’s cyberattack.",
    stories: [
      {
        id: "lee-commute",
        title:
          "Lee’s first commute from the Cheong Wa Dae residence — the bedroom moved yesterday, the walk is today",
        body: "Yonhap, Monday 10:45. President Lee Jae Myung left the official house on the Cheong Wa Dae compound for the presidential office on the same compound, seen off by Kim Hea Kyung and accompanied by the chief of staff and the head of the Presidential Security Service. It was his first report to work from the house he moved into on Sunday. Since taking office in June last year he had been at the Yongsan residence Yoon Suk Yeol used after moving both office and home out of Cheong Wa Dae. On Sunday he wrote that having office and residence in one place would save time for work. The office already moved. The first weekday from the restored bedroom is this morning.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261207002900315",
      },
      {
        id: "intel-sharing",
        title:
          "Most US intelligence-sharing limits are lifted — and Cheong Wa Dae says that is not about the new names",
        body: "Yonhap, Monday. A presidential official, answering a JoongAng Ilbo report that replacing “appeasement-inclined” security officials had unblocked the channel, said US sharing of intelligence with Seoul has “nearly returned to normal.” “Most (of the limits) have been lifted, as far as I know,” and the change “was not the result of any personnel changes.” Washington had partly restricted North Korea intelligence since April after the unification minister named Kusong as a nuclear site; the US thought that came from shared intelligence, the minister from public sources. The two sides, the official said, had kept talking. Last month Lee nominated Hong Ihk-pyo to replace Chung Dong-young at unification, and Kang Kum-sil to run the NIS. The official’s sentence is the channel. It is not a signed memorandum.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261207005700315",
      },
      {
        id: "judges-impeach",
        title:
          "Seoul Central District Court judges: no “unjust impeachment” of the chief justice",
        body: "Yonhap, Monday 15:44. Single-judge-panel judges at the country’s largest district court met and said they oppose any unjust impeachment of the Supreme Court chief justice that threatens judicial authority and independence. Separation of powers and independence, they wrote, protect basic rights and the constitutional order; they would rule according to conscience, free from external pressure. Presiding judges — 161 of them, plus 98 single judges — were due to meet at 4 p.m. on the same question. Court heads nationwide have already issued rare statements against the Democratic Party’s push; Changwon District Court met on 25 November. The statement is a refusal. It is not a vote in the Assembly.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261207006700315",
      },
      {
        id: "han-interior",
        title:
          "Interior nominee Han Jun-ho apologised. Cheong Wa Dae has “no particular stance” on withdrawing him.",
        body: "Yonhap, Monday 13:38. The People Power Party wants the nomination pulled over an omitted pre-transfer college record, which it calls an attempt to inflate credentials, and 2011 remarks as a television presenter seen as disparaging Singapore. Asked whether the office was considering a withdrawal, a presidential official said it did not have a “particular stance,” and that Han’s confirmation-hearing team would answer. Han told reporters he was sorry for “failing to provide more accurate and truthful accounts and causing great disappointment,” and that he would faithfully sit the hearing. An apology is not a withdrawal. The office did not supply one either.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261207005100315",
      },
      {
        id: "lges-cyber",
        title:
          "LG Energy Solution: seven of fifteen plants are running again after Sunday’s cyberattack",
        body: "Yonhap, fourth lead, 16:38. The battery maker detected an external attack on its network early Sunday and halted production worldwide to stop it spreading. As of 3 p.m. Monday, seven of fifteen global facilities had finished system inspections and resumed; the rest would restart after safety checks, with a full timetable later. The company reported the incident and is investigating the method and the damage. It did not confirm reports that it had told KISA the attack was ransomware. LG CNS separately found suspected breaches in some affiliates’ cloud PCs on Sunday and cut access. LGES fell 2.74% to ₩302,000, against the KOSPI’s 0.34% decline to 5,223.94. Seven plants is a restart. Eight are still a check.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261207004054320",
      },
    ],
  },
];
