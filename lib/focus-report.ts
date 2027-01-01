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
    updatedAt: "1 Jan 2027",
    lede:
      "Amodei said security is Anthropic’s 2027 priority even if models slow; Reuters said similar hacks on Anthropic failed; Google still has not named the Gemini attacker; the Claude Desktop backlash still includes iOS and Android; and ANT closed the year at $144.70.",
    stories: [
      {
        id: "amodei-security-2027",
        title:
          "Amodei: security is Anthropic’s top 2027 priority, even if models slow",
        body: "CBC, dated 31 December, of a Wednesday evening X post by Dario Amodei: Anthropic is making security its top priority in the new year. It has been moving some of its best capabilities staff onto security in recent months and will increase that shift in January. “We have avoided being compromised by this week’s attacks, but who resists an attack and who falls prey to one can involve a lot of luck, and we know that our security needs to get much, much stronger in the near future.” He still wants democracies ahead of autocracies in AI, and agreed with critics that “having a lead is pointless if IP and models can simply be stolen.” The response is to “greatly ramp up our investment in security, even if it slows down model development.” “The entire industry needs to do this in tandem: we must have a Race to the Top on security.” Anthropic is “broadly supportive” of laws that would tie AI research compute to security standards. He did not name a bill, a budget, or a headcount. CBC notes Reuters reported unsuccessful attempts on Anthropic around the Google theft; Amodei gave no further detail. CBC’s Time Person of the Year dating is not used here.",
        sourceLabel: "CBC",
        sourceHref:
          "https://www.cbc.ca/news/business/anthropic-dario-amodei-9.7478194",
      },
      {
        id: "anthropic-failed-hacks",
        title:
          "Reuters: Anthropic foiled similar break-in attempts; nothing stolen",
        body: "Reuters, via Investing.com, dated 30 December 13:33 and updated 22:18: a person familiar with the matter said Anthropic detected and stopped attempts to break into its systems similar to those Google disclosed on Tuesday, suggesting the effort to steal AI-related data was broader than previously known. Anthropic had no indication that anything was stolen, and found no impact to source code, customer or employee data, models or model weights, the person said. Reuters could not establish whether the same actor was behind both. Google, OpenAI, Meta, SpaceX and CISA did not comment; the FBI declined. Google has not detailed how much Gemini code was taken. The same file notes Mistral’s earlier “security incident” in testing environments, without a date or a list of what was compromised. The person is unnamed.",
        sourceLabel: "Reuters / Investing.com",
        sourceHref:
          "https://www.investing.com/news/stock-market-news/exclusiveanthropic-saw-unsuccessful-hacking-attempts-around-same-time-as-google-ai-breach-source-says-5107714",
      },
      {
        id: "gemini-code-theft",
        title:
          "Google: Gemini 4 Hydrogen and Carbon code copied; attacker still unnamed",
        body: "Heather Adkins, Google’s vice president of security engineering, and Chris Betz, Google Cloud’s CISO, wrote on 29 December that on the 24th and 25th an attacker exploited a vulnerability involving an employee credential, entered a standalone cloud testing environment hosting Gemini models, and obtained copies of code from versions of Gemini 4 Hydrogen and Gemini 4 Carbon. Security teams blocked the access. There are no signs of model tampering, insider involvement, or unauthorized access to customer, user or training data, and no indication that unreleased next-generation models were reached. Products and operations continue to operate normally. The company is working with law enforcement to identify the attacker. The post still does not say how much code was taken, or whether model weights were included.",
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
        id: "ant-year-end-close",
        title:
          "ANT closed 31 December at $144.70, down 5.65 per cent, to end 2026",
        body: "CNBC’s quote page lists Anthropic (NASDAQ: ANT) at a regular-session close of $144.70 on 31 December, down $8.67 or 5.65 per cent from Wednesday’s $153.37, on 102.6 million shares. After-hours, as of 31 December, the print was $143.01, down $1.69 or 1.17 per cent, on 2.46 million shares. The open and day high were $152.90; the day low was $141.97. The 52-week high remains $161.87 on 24 December; the 52-week low is $73.85 on 25 November. US cash is shut for New Year’s Day. Yahoo’s volume print is higher; it is not used against CNBC.",
        sourceLabel: "CNBC",
        sourceHref: "https://www.cnbc.com/quotes/ANT",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2027年1月1日",
    lede:
      "國防部1日偵獲共艦5艘、空飄氣球1顆，稿中未寫共機；賴清德新年談話稱去年經濟成長率預估13.28%；普發一萬估農曆年前、最低工資調至3萬0900元；蕭美琴感謝川普簽署豪豬與NASA授權法案；豪豬法案已於30日成法。",
    stories: [
      {
        id: "pla-1-jan",
        title: "國防部：共艦5艘、氣球1顆，稿中未列共機",
        body: "國防部1日稿，自115年12月31日上午6時至116年1月1日上午6時，迄6時止偵獲共艦5艘，持續在臺海周邊活動。國軍運用任務機、艦及岸置飛彈系統嚴密監控與應處。中共空飄氣球計偵獲1顆。英文稿同為5 PLAN ships、1 PRC balloon，同樣未列共機或公務船。31日稿為共機1架次進入西南空域、共艦7艘、公務船5艘、氣球2顆。艦少兩艘，氣球少一顆；共機與公務船本日未見於公報。",
        sourceLabel: "國防部",
        sourceHref: "https://www.mnd.gov.tw/News/plaact/88969",
      },
      {
        id: "lai-new-year-economy",
        title:
          "賴清德新年談話：去年經濟成長率預估13.28%，中華民國與中華人民共和國互不隸屬",
        body: "中央社1日10時59分，13時17分更新：總統賴清德出席總統府元旦升旗後，以「以實力守護和平、以繁榮照顧人民」發表2027新年談話。他說，過去一年台灣經濟創下近半世紀少見的雙位數成長，經濟成長率預估達13.28%，出口金額突破9,000億美元新高，取代中國成為美國第三大進口國。六大方向包括落實人工智慧基本法、推動「台灣智慧國家行動方案」，未來10年公私協力投入千億美元、建構主權AI與2GW先進算力；今年起每年250億元，目標2040年前至少協助100萬家中小微企業、傳統產業及農業導入AI。今年是解放軍建軍百年、香港回歸30週年；「香港的經驗告訴大家，和平不能只靠一紙協定，也不能只寄望強權的承諾。」台灣願在對等、尊嚴及尊重台灣人民意願的基礎上與中國交流。他強調中華民國與中華人民共和國互不隸屬，台灣人民追求自由、民主與人權的生活方式不應被視為挑釁。總預算仍未三讀，談話未寫三讀日期。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202701010071.aspx",
      },
      {
        id: "lai-new-year-welfare",
        title:
          "總統府全文：普發一萬估農曆年前；最低工資3萬0900元；0至18歲每月5,000元",
        body: "總統府1日稿載談話全文。方向二寫，今年預估經濟成長率為6.51%，人均GDP超過5萬美元；社會福利預算歷史新高1.34兆元。勞工最低工資月薪從2萬9500元提高到3萬0900元、時薪從196元提高到205元，超過261萬名勞工受惠；軍公教全面調薪4%，專業加給及主管加給各增加2,000元。在財政紀律穩健、實質零舉債前提下，將2026年經濟成長的AI紅利與全民共享，每人普發現金1萬元，預計農曆年前開始發放。政府也編列預算推動「0到18歲成長津貼」，每個孩子每月5,000元；產假延長至14週；六大社福津貼調升23.5%，老農津貼調高至每月1萬元，國民年金調高至每月5,000元。普發公報與總預算三讀仍未見於稿。",
        sourceLabel: "總統府",
        sourceHref: "https://www.president.gov.tw/NEWS/40564",
      },
      {
        id: "hsiao-porcupine-nasa",
        title: "蕭美琴：豪豬法案「非常務實」；NASA授權法案促成台美太空交流",
        body: "聯合報1日14時23分，副總統蕭美琴在臉書說，美國總統川普近日正式簽署「2026年美國國家航空暨太空總署授權法案」（NASA Authorization Act of 2026）與「豪豬法案」（PORCUPINE Act）。她感謝川普總統及政府，以及美國國會裡許多跨黨派的好朋友，一直以來對台灣安全與科技發展的力挺。豪豬法案簡化了台美防衛合作的行政程序，「對台灣來說非常務實，能讓我們更有效率取得需要的裝備」；太空法案則積極促成台美太空交流，接下來台美在民用太空上一定會有更多實質的合作。她說，台灣人愛好和平，沒有人希望看到衝突，但唯有自己先站穩腳步，把國防和全社會防衛韌性做足，國際夥伴才會更放心與我們同行。",
        sourceLabel: "聯合報",
        sourceHref: "https://udn.com/news/story/6656/9975042",
      },
      {
        id: "porcupine-act",
        title: "川普簽署「豪豬法案」：對台軍售比照北約+，認證改15天",
        body: "中央社31日5時52分華盛頓專電，16時42分更新：白宮30日聲明，總統川普已簽署103項法案、否決3項，其中包括S. 1744，全名Providing Our Regional Companions Upgraded Protection in Nefarious Environments Act，簡稱「豪豬法案」（PORCUPINE Act）。眾議院16日在本屆國會休會前口頭表決通過，參院版已於去年底通過，川普在2026年結束前簽署成法。重點包括：取消外國或相關機構對台移轉美國售出的防衛項目、服務或特定裝備時須經美國總統同意的規定；超過一定金額，出口許可與對台移轉的國會認證改為15天，與北約主要盟友相同。台灣在《武器出口管制法》下比照日本、韓國、以色列、澳洲及紐西蘭，享有北約+待遇，並促進北約及北約+國家以第三方移轉美製防衛資源給台灣。法案本身不是一筆新軍售。",
        sourceLabel: "中央社",
        sourceHref: "https://www.cna.com.tw/news/aipl/202612310016.aspx",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "1 Jan 2027",
    lede:
      "Takaichi called 2027 the first year of responsible and proactive public finances; she attended the Imperial New Year ceremony; Nikkei Asia said the yen finished weaker than 160 for the first time in 40 years; the Nikkei closed the year at 61,060.46; and she told the TSE the rally feeds tax revenue.",
    stories: [
      {
        id: "takaichi-new-year",
        title:
          "Takaichi: 2027 is the first year of responsible and proactive public finances",
        body: "NHK World, of a New Year’s message released Friday, says Takaichi will place the highest priority on the economy in 2027. She said the government has been delivering on promises since the February Lower House mandate, approved a draft initial budget for fiscal 2027, and decided to formulate a new set of three national security documents. 2027 would be “the first year of responsible and proactive public finances,” aiming at “a virtuous cycle under expanding gross domestic product.” Price measures continue, including a cut in the consumption tax on food and beverages from 8 per cent to 1 per cent for two years from April, and income-based relief benefits for eligible workers. Under the three new security documents she aims to bolster comprehensive national power, and to take the initiative in diplomacy for a free and open international order based on the rule of law. The food-tax offset is still unnamed. Ise on Monday and a Lee meeting in early January are not treated as landed.",
        sourceLabel: "NHK World",
        sourceHref: "https://www3.nhk.or.jp/nhkworld/news/20270101de99865/",
      },
      {
        id: "imperial-new-year",
        title:
          "Imperial Palace: Takaichi among those offering New Year congratulations",
        body: "Jiji, updated 15:53 on 1 January, says the New Year ceremony was held at the Imperial Palace. In the morning, imperial family members including Crown Prince Fumihito and Crown Princess Kiko offered congratulations, then Prime Minister Sanae Takaichi and the speakers of both houses of the Diet did the same. The Emperor said he was truly pleased to celebrate the new year together, and at the start of the year prayed for the happiness of the people and the development of the country. In the afternoon, ambassadors posted to Japan offered their congratulations.",
        sourceLabel: "Jiji",
        sourceHref: "https://www.jiji.com/jc/article?g=soc&k=2027010100091",
      },
      {
        id: "yen-year-end-nikkei-asia",
        title:
          "Nikkei Asia: yen ended 2026 weaker than 160, a 40-year-end low versus the dollar",
        body: "Nikkei Asia, at 04:30 JST on 1 January, says the yen ended 2026 down against the dollar for the first time in two years, finishing weaker than 160 for the first time in 40 years, amid structural pressures in Japan’s economy and a strong greenback, even as one-way bets against the yen subsided. Japan’s currency closed the year about 6.5 yen weaker against the dollar than at the end of 2025. The rest of the piece is paywalled; no closing print is used from behind the cut. Officials were silent on intervention in the last Tokyo session.",
        sourceLabel: "Nikkei Asia",
        sourceHref:
          "https://asia.nikkei.com/business/markets/currencies/yen-ends-2026-at-40-year-end-low-against-dollar-but-not-weakest-major-currency",
      },
      {
        id: "nikkei-year-end",
        title:
          "Nikkei closed the year at 61,060.46, a record year-end, up 304.65",
        body: "Kyodo, updated 18:01 on 30 December, says the 225-issue Nikkei Stock Average ended up 304.65 points, or 0.50 per cent, at 61,060.46, a record year-end close, with Topix up 24.83 points, or 0.63 per cent, at 3,981.45, also a record year-end. Markets were shut Thursday and Friday. Despite a late slump, the index posted a record annual gain of over 10,000 points and a third consecutive annual record close. It began the year slightly above 50,000, touched an all-time closing high of 72,366.34 in June, briefly climbed above 70,000 in October, then faded after an Nvidia national-security scandal and tighter data-centre talk after the US midterms. Nomura’s Wataru Akiyama said AI was “the only area capable of withstanding rising interest rates amid inflation.” The dollar fetched 162.45–48 yen at 5 p.m.; the 10-year JGB yield ended at 2.770 per cent, down 0.010 point. Japanese cash is still shut for the New Year holiday.",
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
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "1 Jan 2027",
    lede:
      "The Assembly halted the filibuster at 7:59 p.m. and Cabinet passed five sunset bills; three others lapsed; Lee’s New Year address put polarization first; December exports hit $141.3 billion; Kim called a 16 December anti-air test a pivotal breakthrough; and experts said his goodwill toward Trump does not move the nuclear line.",
    stories: [
      {
        id: "sunset-bills-passed",
        title:
          "Filibuster halted at 7:59 p.m.; Cabinet passed five sunset bills, three lapsed",
        body: "Yonhap, updated 23:09 on 31 December, says the National Assembly passed amendments to the Framework Act on Local Taxes and the Local Tax Act hours before they expired, after the People Power Party halted its filibuster at about 7:59 p.m. Both bills passed unanimously among lawmakers present; PPP members skipped the vote. In a temporary Cabinet meeting led by Prime Minister Han Seong-sook, the government passed those bills plus three others from Tuesday’s plenary, including the Special Act on the Promotion of Youth Employment, which extends the rule that the public sector fill at least 3 per cent of its workforce with young people. Three bills not handled on Thursday “will lose effect until they are once again enacted”; Han vowed to seek passage in the new year. “It is regrettable that political differences led to the passage of some livelihood bills falling through, causing disappointment among the public.” The PPP had launched the filibuster on Tuesday against the Democratic Party-led impeachment of Chief Justice Jo Hee-de. Jo’s motion is not withdrawn.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261231008151315",
      },
      {
        id: "lee-new-year",
        title:
          "Lee: polarization is a “structural disaster”; OPCON and nuclear-fuel talks stay on the list",
        body: "Yonhap, at 09:28 on 1 January, says Lee Jae Myung’s New Year’s address put the country at a crossroads between accepting inequality for growth and turning narrower gaps into a growth engine. “Polarization is not just an issue of economic disparity but a social disaster that threatens the very existence of our community and a structural disaster that cannot be overcome by individual efforts.” He said Korea should move beyond a K-shaped economy. He laid out three livelihood projects in housing, jobs and financial support, plus moving public institutions out of the capital area. On security, he said he will speed up retaking wartime operational control from the United States and push talks with Washington on nuclear fuel for homegrown nuclear-powered submarines, and work to replace the Armistice with a “lasting peace regime” and a nuclear-free peninsula. He began the year at Seoul National Cemetery; the guestbook line was “A country where we are happy together, a Republic of Korea that grows together.”",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261231007751315",
      },
      {
        id: "korea-dec-exports",
        title:
          "December exports $141.3 billion; chips $74.45 billion, up 258 per cent",
        body: "Yonhap, at 09:47 on 1 January, of the trade ministry: December exports more than doubled from a year earlier to a record monthly $141.3 billion. Imports rose 39 per cent to $79.72 billion, for a $61.58 billion surplus. Semiconductor exports jumped 258 per cent to $74.45 billion. Petroleum products rose 53.6 per cent to $6.42 billion; petrochemicals 20.2 per cent to $4.27 billion; cosmetics 57 per cent to $1.67 billion; cars 5.1 per cent to $6.26 billion. China took $31.98 billion, up 146.7 per cent, a second month above $30 billion; the United States $32.44 billion, up 163 per cent; Southeast Asia $26.01 billion, up 111 per cent; the EU $9.44 billion, up 62 per cent. For 2026, exports rose 68 per cent to a record $1.19 trillion, imports 25 per cent to $788.3 billion, surplus $404.8 billion.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270101001451320",
      },
      {
        id: "kim-anti-air",
        title:
          "KCNA: Kim called a 16 December anti-air test a “pivotal breakthrough”",
        body: "Yonhap, at 11:01 on 1 January, of KCNA: during a Wednesday visit to an unnamed munitions factory, Kim Jong-un said anti-air missiles launched on 16 December intercepted various kinds of ballistic missiles with “very high accuracy.” “We have made a pivotal breakthrough and reached a very high level in the development of ultra-modern military technologies.” South Korea’s military had said the North fired several missiles toward the western waters on 16 December, including close-range missiles. Kim dismissed claims of foreign help and said outside powers were “only at the level of merely guessing.” He also visited Nampho Shipyard the same day to inspect construction of an “important warship.” Yonhap notes Nampho is where Pyongyang is believed to be building an estimated 10,000-ton cruiser; that is the agency’s gloss, not KCNA’s figure in this file. The factory location was not given.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270101001700315",
      },
      {
        id: "kim-trump-nuclear",
        title:
          "Experts: Kim’s “good feelings” for Trump leave the nuclear line unmoved",
        body: "Yonhap, at 03:52 on 1 January, of a Tuesday Supreme People’s Assembly speech via KCNA: Kim said he still had “good feelings” toward Donald Trump and that better ties with Washington would be possible if the United States respected the North’s constitutionally enshrined status. He also condemned US strikes on Cuba, pledged to strengthen nuclear capabilities, and restated hostility toward the South. Ellen Kim of KEI said he is separating personal ties from policy. Brookings’ Andrew Yeo: “The door to a Trump–Kim meeting remains open for him, but he is again reiterating that his nuclear program is not up for negotiation.” Former acting US ambassador Robert Rapson said prospects were largely unchanged heading into 2027. CSIS’s Sydney Seiler saw little new. Trump has said he is willing to meet; that is not a date.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20270101000200315",
      },
    ],
  },
];
