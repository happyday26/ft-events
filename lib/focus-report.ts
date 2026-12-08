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
    updatedAt: "8 Dec 2026",
    lede:
      "OpenAI, Nvidia, Microsoft and Notion published an interoperable-context letter; Anthropic’s RCT found extra projects but no extra papers; some Nvidia directors would rather miss Wednesday than rush the 10-Q; Reuters says the NSA is weighing clearances and a first look at crypto findings; and Character.AI’s sale hearing is now 14–15 December.",
    stories: [
      {
        id: "interop-context",
        title:
          "OpenAI, Nvidia, Microsoft and Notion: an “Interoperable Context” letter — Anthropic and Google are not on it",
        body: "The Verge, Monday. The four firms committed to expanding support for standards that let agents share skills, plugins and instructions. “Where standards already exist, we will adopt and extend them. Where they don’t, we will develop them together as AI evolves.” They name MCP, AGENTS.md, Agent Skills and Agent Plugins as the start, not the finish. The pitch is that a user can change agents without re-teaching the work. Conversation histories, memories and personalisation, the official letter says, can stay private inside an agent. Anthropic wrote MCP and Agent Skills. It did not sign. Google did not either. A letter is a working group. It is not a file format.",
        sourceLabel: "The Verge",
        sourceHref:
          "https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect",
      },
      {
        id: "anthropic-rct",
        title:
          "Anthropic RCT: Claude Code started 14% more projects. After six months, no extra papers.",
        body: "Official, Monday. In March the lab randomly gave 400 quantitative social scientists two months of Claude Max and compared them with 560 controls; 248 early adopters were followed, not randomised. Regular coding-agent use among untreated respondents rose from 20% in March to 40% in October. The treated group used AI more for data cleaning (34% vs 25%), analysis (42% vs 35%) and robustness checks (39% vs 28%). After the free months, 31% paid for Claude Max, against 14% of controls. They started 14% more empirical projects. They did not submit or post significantly more papers. An automated grader scored the work on par with the control group. Early adopters, who had already chosen the tools, produced more and scored higher. Participants said the bottleneck was data and writing, not syntax. A randomised extra start is not a randomised extra paper.",
        sourceLabel: "Anthropic",
        sourceHref: "https://www.anthropic.com/research/social-science-rct",
      },
      {
        id: "nvidia-10q-directors",
        title:
          "Semafor: some Nvidia directors would rather miss Wednesday. Finance still expects to file.",
        body: "Reuters, Monday night, of Semafor, people familiar; Reuters could not immediately verify. Nvidia did not immediately comment outside hours. Some board members, Semafor reported, are wary of rushing the delayed 10-Q and would prefer more time on reporting and internal controls. The finance team still expects to complete the filing on Wednesday; the documents remain under review “and the timeline could change.” Friday’s Form 12b-25 is still the last public clock: a five-day extension after the miss, due Wednesday. Staying current with the SEC can affect capital-markets access and the expanded $150 billion buyback authorisation. The numbers already printed are not, on this page, said to be wrong. Wednesday is still a US afternoon. Tuesday in Hong Kong cannot print the certified narrative.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/nvidia-races-to-meet-earnings-report-deadline-as-directors-mull-further-delay-semafor-reports-5072356",
      },
      {
        id: "nsa-reuters",
        title:
          "Reuters: the NSA is considering clearances for crypto work, and a first look at the findings",
        body: "NHK World, Tuesday, of a Sunday Reuters exclusive. The agency is considering restrictions on AI-powered cryptography research, including US government-issued security clearances for sensitive work and a requirement that it “get a first look at any significant findings in AI-backed code-breaking work.” Anthropic and OpenAI recently found weaknesses in some of the cryptography that protects the internet. The NSA’s 2 December note still advised an immediate move to post-quantum standards. Saturday’s joint statement, on this page, warned that slowing legitimate research would not stop adversaries from finding the holes. A considered rule is not a published one. The pause Axios described on Sunday is still, on this file, a request.",
        sourceLabel: "NHK World",
        sourceHref: "https://www3.nhk.or.jp/nhkworld/news/20261208de88133/",
      },
      {
        id: "character-hearing",
        title:
          "Character.AI: the 7–8 December sale hearing did not sit. The court moved it to 14–15.",
        body: "Data Licensing News, Monday, of a 4 December Delaware notice (Case No. 26-11603). Character Technologies said the sale hearing moved from 7 and 8 December to 14 and 15 “at the direction of the Court.” A pretrial status conference is set for 10 December by Zoom. Exhibit lists were due 7 December; objections 8 December; a meet-and-confer on 9 December. Smirks and Pangs Acquisition still won the auction; Immersive Holdings is the backup. State attorneys general still object to the sale of chat histories. Tuesday in Hong Kong is already 8 December in Delaware. The original window is over. The order is not.",
        sourceLabel: "Data Licensing News",
        sourceHref:
          "https://datalicensingnews.com/news/character-ai-sale-hearing-moves-dec-14-pretrial-conference/",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月8日",
    lede:
      "雲林地院首日驗完81個票所、進度12.7%；花蓮第二天點出五項疏失；宜蘭地院正式核定大同鄉長賴正蘭1934、胡文聰1932；國防部 overnight 共機3架次、1架進入北部；中選會延期頒證，法院說那不是它下的指示。",
    stories: [
      {
        id: "yunlin-day1",
        title:
          "雲林首日：81個票所、4萬6665張、進度12.7%；3箱溢領，一箱多17張，仍待合議庭",
        body: "自由時報7日21:19，法院公布數字後更新。雲林地院傍晚近6時封庫：完成第1至81號投開票所（含東勢、褒忠部分村里），累計4萬6665張，占638所的12.7%，餘557所。合議庭最終認定前，只公布票所數與進度，不公布各候選人得票。張嘉郡律師朱啓仁說，至少3個票匭「實際投出票數多於名冊領票人數」，最異常一箱多17張，效力留待法院。劉建國小組、民進黨組織部主任劉厚承說，雙方加嚴認定，得票都「向下調整」，與原173票差距相差無幾，最終以法院為準。81所是院方的。17張是律師的。翻盤還不是。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5665803",
      },
      {
        id: "hualien-five",
        title:
          "花蓮第二天：法院列出五項疏失；豐濱用餘票裝錯袋；預估11日完成",
        body: "公視8日。花蓮縣長驗票7日第二天，完成豐濱、玉里等59處。花蓮地院晚間列出已記明筆錄的五項：名冊誤置公投票權人名冊；豐濱鄉第267號縣長用餘票袋誤裝鄉長用餘票，鄉公所秘書周崇仁說中午12時30分已送到選委會，警方護送、雙方律師見證後另放清點；封口不完整；領票人數與票數不符；玉里有效票袋混入里長票。張峻律師魏辰州說，有一處名冊蓋章人數比清點票數多1人。傅崐萁仍說首日差距5張，那是活動上的話，不是這則的法院數字。院方預估11日完成近17萬張。59處是第二天的完成數。結果仍未出。",
        sourceLabel: "公視",
        sourceHref: "https://news.pts.org.tw/article/839062",
      },
      {
        id: "datong-court",
        title:
          "宜蘭地院核定：大同鄉長賴正蘭1934、胡文聰1932，無效票70張",
        body: "司法院，宜蘭地方法院新聞稿。胡文聰11月30日聲請重新計票。12月7日上午10時至下午1時30分，在大同鄉公所完成其所聲請的第420至429號共10個投開票所。核定：1號胡文聰有效票1932；2號賴正蘭有效票1934；無效票70；用餘空白票860；已領未投票0。開票原為1936比1934、無效票66。現場記者昨天先寫了1934／1932。院印今天是同一組數字。2票仍在。翻盤沒有發生。",
        sourceLabel: "司法院",
        sourceHref:
          "https://www.judicial.gov.tw/tw/cp-1888-1662615-e4bea-1.html",
      },
      {
        id: "pla-overnight",
        title:
          "國防部：overnight 共機3架次，1架進入北部空域，共艦7艘、公務船3艘",
        body: "國防部8日區域動態，統計自7日0600時至8日0600時。偵獲共機3架次（進入北部空域1架）、共艦7艘及公務船3艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。3架次、7艘、3艘是這張公報。沒有寫聯合戰備警巡，也就不寫。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/news/plaact/88428",
      },
      {
        id: "cec-certificate",
        title:
          "中選會延期頒劉建國證書：尊重司法驗票。法院說，那不是它下的指示。",
        body: "聯合報7日21:55。中選會臨時取消下午頒雲林縣長當選證書。中選會的說法是尊重法院正在進行的驗票。雲林地院說，中選會並未知會法院，法院也沒有給予任何相關指示，「只純粹進行司法重新計票」。頒證是行政。驗票是司法。兩句話現在寫在同一則裡。證書仍未發。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/125082/9925807",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "8 Dec 2026",
    lede:
      "Takaichi said Tokyo will move the entire foreign-exchange-fund surplus into the general account for two to three years; Hagiuda would take the food-tax bill to the Upper House floor even if the special committee votes it down; the Nikkei closed 60,012.33; revised GDP was an annualised 0.8% contraction; and Katayama said a full surplus transfer has been done before.",
    stories: [
      {
        id: "fx-surplus",
        title:
          "Takaichi: the whole FX-fund surplus, for two to three years, to pay for the food-tax cut and defence",
        body: "Bloomberg Tax, Tuesday 3:03 UTC, of Monday’s remarks. Sanae Takaichi said Japan will transfer the entire annual surplus from the Foreign Exchange Fund to the general account in the coming years, and will relax the rule that officials keep at least 30% of the surplus in the fund, for two to three years. The extra money is for defence spending and a temporary sales-tax cut. The government bypassed the same requirement in 2023 to pay for expanded defence. A surplus transfer is a funding sentence. It is not yet an offset line in a passed bill.",
        sourceLabel: "Bloomberg Tax",
        sourceHref:
          "https://news.bloombergtax.com/daily-tax-report-international/japan-plans-to-tap-entire-fx-reserve-surplus-for-spending-plans",
      },
      {
        id: "hagiuda-plenary",
        title:
          "Hagiuda: if the food-tax special committee votes no, the plenary can still vote yes",
        body: "Nikkei, Tuesday, Kyodo. LDP acting secretary-general Koichi Hagiuda told a press conference that even if the Upper House special committee rejects the consumption-tax cut bill, the party would still seek passage in the chamber. “A vote of the House is, of course, taken in plenary.” Excluding the LDP chair, who does not vote, the committee has 19 ruling members and 20 opposition members. The ruling bloc also lacks a majority on the floor and wants opposition and independent votes. The Upper House secretariat counts four previous government bills rejected in committee and then passed in plenary; the last was a 1979 tax-special-measures revision. A path around the committee is a path. It is not a majority.",
        sourceLabel: "Nikkei",
        sourceHref:
          "https://www.nikkei.com/article/DGXZQOUA083DA0Y6A201C2000000/",
      },
      {
        id: "nikkei-close",
        title:
          "Nikkei 60,012.33, up 388.97, back above 60,000 after a 1,000-point morning drop",
        body: "Yomiuri, 16:14. The Nikkei 225 closed Tuesday at 60,012.33, up 388.97, or 0.65%, the first close back above 60,000 in three sessions. TOPIX 3,893.24, up 0.36 points. The morning inherited Friday’s US AI and semiconductor selling and the average fell more than 1,000 points, then US after-hours tech turned up and SoftBank Group and other chip-linked names were bought. Monday’s close was 59,623.36. The 10-Q is still a US document. This is the second Tokyo session that had to trade it.",
        sourceLabel: "Yomiuri",
        sourceHref: "https://www.yomiuri.co.jp/economy/20261208-GYT1T00197/",
      },
      {
        id: "gdp-revision",
        title:
          "Revised Q3 GDP: an annualised 0.8% contraction, against a 0.1% first print",
        body: "Kyodo, Tuesday. Real GDP shrank at an annualised 0.8% in July–September, steeper than the 0.1% contraction first reported, the first drop in four quarters. Quarter on quarter it fell 0.2%, against 0.02%. Exports were revised to a 0.9% decline from 0.2%, largely research-and-development services; imports were unchanged at +2.5%. Private consumption, more than half of GDP, fell 0.2% rather than 0.3%, a second straight quarterly drop. Capital investment rose 1.8%, from 1.6%. Public investment fell 1.8%, from 1.1%. Nominal GDP grew at an annualised 1.0%, down from 1.6%. Mitsubishi UFJ’s Shinichiro Kobayashi said fiscal 2025 GDP was revised up, raising the base, and that he still sees a moderate recovery. A BOJ move next week is, on this page, an expectation, not a vote.",
        sourceLabel: "Kyodo",
        sourceHref: "https://english.kyodonews.net/articles/-/93775",
      },
      {
        id: "katayama-fx",
        title:
          "Katayama: full use of the FX-account surplus has happened before. The yen was 160.30.",
        body: "FXStreet, Tuesday, of Reuters. Finance Minister Satsuki Katayama said there have been many past cases in which the surplus in the foreign-exchange special account was used in full. That is the Tuesday sentence under Monday’s Takaichi plan. At the time of writing, USD/JPY was down 0.04% on the day at 160.30. A precedent is not a 2023 citation on this page. It is also not a passed offset.",
        sourceLabel: "Reuters",
        sourceHref:
          "https://www.fxstreet.com/news/japans-katayama-many-past-cases-of-full-use-of-foreign-exchange-special-account-surpluses-202612080149",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "8 Dec 2026",
    lede:
      "The Democratic Party set a Wednesday report and a possible Thursday vote on impeaching the chief justice; the justice ministry will seek to lower the age of criminal responsibility to 13; LG Energy Solution had 13 of 15 plants running; the KOSPI closed 5,328.41, up 2%; and October’s current-account surplus was $50.3 billion.",
    stories: [
      {
        id: "cho-impeach",
        title:
          "DP: report Cho Hee-dae’s impeachment to the plenary on Wednesday; a vote is possible on Thursday",
        body: "Yonhap, 11:48. The ruling Democratic Party was to discuss the motion at a general meeting of lawmakers on Tuesday, livestreamed, floor leader Han Byung-do said, so the public could “make their own judgment.” The party wants to report it to a plenary on Wednesday, the last day of the regular session, and put it to a vote as early as Thursday, when the December extraordinary session begins. By law a motion must be voted 24 to 72 hours after it is reported. The DP adopted the impeachment as party line on 20 November, a day after the Supreme Court partially overturned an appellate 15-year sentence on former prime minister Han Duck-soo. Judges nationwide have already said no. A calendar is not a ballot.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261208004600315",
      },
      {
        id: "criminal-age",
        title:
          "Cabinet: the minimum age of criminal responsibility is to fall from 14 to 13",
        body: "Yonhap, second lead, 11:36. Vice justice minister Seo Jeong-min told the Cabinet meeting at Cheong Wa Dae that the ministry will promptly pursue revisions to the criminal and juvenile laws. Most 13-year-olds who commit crimes would still be sent to rehabilitation; only “an extremely small number” of serious cases might face indictment. Thirteen-year-olds account for more than 60% of juvenile offenders aged 10 to 13, he said. President Lee Jae Myung expressed support, citing broad agreement in the government. A Cabinet report is a bill still to be written. It is not a statute.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261208002852315",
      },
      {
        id: "lges-13",
        title:
          "LG Energy Solution: 13 of 15 plants are running. China and Indonesia are still a check.",
        body: "Yonhap, lead, 10:01. As of 8 a.m. Tuesday, 13 of 15 global plants had finished system checks and resumed after Sunday’s external attack. The two still down are in China and Indonesia, and are expected to restart as early as Wednesday. The company is investigating the method and the damage with the authorities. It still declined to confirm reports that it told KISA the attack was ransomware. LG CNS had already cut access to some affiliates’ cloud PCs on Sunday. Seven plants was Monday. Thirteen is Tuesday. Two are still a timetable.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261208001651320",
      },
      {
        id: "kospi-close",
        title:
          "KOSPI 5,328.41, up 2%, after a lower Wall Street open. LGES jumped 7.95%.",
        body: "Yonhap, lead, 16:15. The benchmark closed up 104.47 points, or 2%, at 5,328.41, snapping a two-day decline. The won was 1,320.2 per dollar at 3:30 p.m., down 5.8. Foreigners sold a net ₩1 trillion; retail sold ₩219.6 billion; institutions bought ₩308.4 billion. Volume was light: 197.2 million shares, ₩14.2 trillion. Samsung Electronics +0.81% to ₩187,000; SK hynix +2.92% to ₩1,270,000. LG Energy Solution +7.95% to ₩326,000 on the plant restarts. Holding companies rose on an amendment against share-price suppression that recently passed the Assembly: SK +2.41%, LG +4.65%, HD Hyundai +9.07%. The US tape was Nvidia’s delayed 10-Q and a botched SpaceX–Tesla merger. Seoul opened on that, then bought the afternoon.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261208005951320",
      },
      {
        id: "current-account",
        title:
          "October current account: $50.3 billion, the second-largest on record, and the 42nd month in surplus",
        body: "Yonhap, lead, 9:33, Bank of Korea. The surplus was down about $11.1 billion from September’s $61.46 billion high, and up $42.79 billion from a year earlier. January–October totalled $391 billion, against $91.4 billion a year earlier. Every month has been in surplus since May 2023. The goods account was $50 billion, also the second-largest; exports doubled to $113.7 billion, imports rose 33.6% to $63.73 billion. Primary income was +$4 billion; services −$2.95 billion, mostly travel; secondary income −$730 million. A BOK official said a $500 billion surplus for 2026 is possible, with November’s trade surplus the second-highest on record and exports at a fresh high. Possible is a sentence. It is not a year-end print.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261208001151320",
      },
    ],
  },
];
