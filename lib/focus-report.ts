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
    updatedAt: "6 Dec 2026",
    lede:
      "OpenAI and Anthropic said the crypto weaknesses they found are old mathematics, not an immediate public threat; Huang told the House “I do not recall” 138 times; Nvidia’s 10-Q is still missing through the weekend; bitcoin printed $40,906; and the Intelligence Committee is waiting for him on 10 December.",
    stories: [
      {
        id: "crypto-joint",
        title:
          "OpenAI and Anthropic: the crypto holes are old math, and not an immediate threat",
        body: "The two labs posted the same statement on Saturday. While testing unreleased models, researchers at each firm separately found weaknesses in some of the cryptography that protects the internet. The weaknesses, they write, “are in the underlying mathematics and have always existed.” They do not affect NIST’s post-quantum standards and “aren’t an immediate threat to the public.” Both say they reported the findings to the US government, which referred to them in a 2 December announcement, and that they are not publishing methods or exact discovery timelines. They are bringing their own migration to post-quantum cryptography forward “from several years out to the first half of 2027,” with critical systems earlier, and tightening safeguards so commercial and internal models cannot help develop new attacks on widely used cryptography. The lattice papers Anthropic published this week are, on this page, unrelated. The sell-off is not in the statement. The timeline is.",
        sourceLabel: "OpenAI",
        sourceHref:
          "https://openai.com/index/joint-statement-recent-advances-cryptography/",
      },
      {
        id: "huang-recall",
        title: "Huang told the House “I do not recall” 138 times",
        body: "TechCrunch, from a House Foreign Affairs Committee statement on Saturday: in Tuesday’s closed session with Foreign Affairs and the Select Committee on the Chinese Communist Party, Jensen Huang said “I do not recall” 138 times and “I don’t know” 122 times. Asked if he holds a national security clearance he said “from time to time”; asked which level, “I’m not certain.” On Megaspeed, which Nvidia had screened as a cloud-access partner, he said he did not recall seeing the diligence. Chairman Brian Mast called it “willful blindness.” In the committee’s Saturday note, Mast and John Moolenaar said Congress must pass export-control legislation before year-end. The 253-page transcript is public. Thursday’s Senate banking session already happened. The next closed room is Intelligence, on 10 December.",
        sourceLabel: "TechCrunch",
        sourceHref:
          "https://techcrunch.com/2026/12/05/jensen-huang-does-not-recall/",
      },
      {
        id: "nvidia-10q-weekend",
        title: "Nvidia still has not filed the 10-Q, and the weekend did not help",
        body: "CNBC’s Saturday wrap: the chipmaker missed Friday’s quarterly filing, the first such miss in years, and investors went into the weekend without the audited numbers they wanted after a week of hearings. Mike Khouw at Tidal Financial called the 10-Q delay “the alarming part”: investors rely on audited data, and its absence “in the midst of everything else” is a challenge. Dan Alpert at Westwood Capital said the company may fear a mismatch between the books and testimony that was full of “I do not know” and “I do not recall.” When the filing appears, he said, it will be read against that transcript. The Form 12b-25 is still the last public clock. Saturday added no new filing. Monday is not a US session that can print one.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/05/nvidia-10-q-delay-investors.html",
      },
      {
        id: "bitcoin-crypto",
        title: "Bitcoin printed $40,906 on the same crypto scare, then $42,886",
        body: "CNBC, with Coin Metrics: bitcoin fell as low as $40,906.74 early Saturday, a level not seen since January 2024 and about 50% below 4 November, then last traded at $42,886.86. The NSA’s 2 December warning — that frontier models had “demonstrated the capability to solve some of the most complex and previously unsolved problems” in mathematics, with “real implications” for cryptographic systems — and Thursday’s industry statement are the week’s fuse. Cloudflare’s Matthew Prince said it is urgent to move encrypted systems to post-quantum. Standard Chartered’s Geoff Kendrick wrote on Friday that bitcoin’s decentralised governance makes coordination harder than on other chains, and cut the bank’s 2027 forecast in half, to $100,000 from $200,000. The last bitcoin upgrade took three years. The labs’ Saturday note said there is no immediate public threat. The tape did not wait for that sentence.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/05/bitcoin-ai-encryption-quantum-risk.html",
      },
      {
        id: "huang-intel",
        title: "House Intelligence has him for a classified session on 10 December",
        body: "Chairman Rick Crawford said Friday afternoon that Huang has agreed to testify in HPSCI spaces “cleared for classified discussions.” Tuesday was Foreign Affairs and the China Select, closed; Thursday was Senate banking, public; the House panels said they would release Tuesday’s transcript later Friday, which they did. Crawford: the American people deserve transparency, and the intelligence community must address “foreign threats to U.S. technological innovation.” The 10th is still a date, not a transcript. The 138 “I do not recall” lines are already on paper.",
        sourceLabel: "CNBC",
        sourceHref:
          "https://www.cnbc.com/2026/12/04/jensen-huang-nvidia-testimony-congress-intelligence.html",
      },
    ],
  },
  {
    id: "taiwan",
    topic: "台灣",
    lang: "zh-Hant",
    updatedAt: "2026年12月6日",
    lede:
      "陸委會主委邱垂正把中共對台策略寫成「未統先治」四條路，並說現在無法接受中共「在台代理」；宜蘭大同鄉長差2票，明天10時驗；花蓮首日52票匭傅崐萁說誤差5張；雲林明天全面驗35萬6541張，劉建國與張嘉郡選後首度同框。",
    stories: [
      {
        id: "qiu-weizhi",
        title: "邱垂正：習近平若進第4任期，對台是「未統先治」而不是和統或武統",
        body: "自由時報6日。陸委會主委邱垂正在國安論壇說，若沒有意外，習近平明年進入第4任期，對台不再侷限「和統」和「武統」二元框架，而是更有侵略性、挑釁性的「未統先治」。四條路：形塑內國化行政與司法管轄權，海警、科研船在我方水域常態化執法；形塑「國際一中」，要求南方國家關代表處、否定護照、干擾航線；藉跨國鎮壓把台灣民眾當中國公民；藉「國民待遇」和「同城化」把外離島納進融合框架。他說政府維持現狀，台灣前途由2300萬人決定，願在對等尊嚴下交流，但拒絕以和平包裝統一。論壇由國防政策與戰略研究學會等主辦。四條路是演講分類；不是新的法律。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5664639",
      },
      {
        id: "qiu-agent",
        title: "外國代理人登記制：邱垂正說，現在無法接受中共「在台代理」",
        body: "同一場論壇會前。民團呼籲政院修反滲透法並研議外國代理人登記制。邱垂正說，公開透明、登記在案的精神會掌握，也會參考國外代理人法；但在兩岸敵對狀況下，「我們現在還無法接受中共在台灣擁有『在台代理』的正當性。」是否承認，還需要更多研議與社會討論。稿子回顧蔡政府2019年討論過、因疑慮未完成立法，以及當時柯建銘「掛羊頭賣狗肉」的警告。精神可以借。招牌不能合法化——至少在這次受訪裡是這樣。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5664711",
      },
      {
        id: "yilan-datong",
        title: "宜蘭大同鄉長差2票：明天上午10時在鄉公所重新計票",
        body: "自由時報6日。11月28日開票，無黨籍社會課長賴正蘭1936票，國民黨前大同國中校長胡文聰1934票，無效票66張。胡文聰30日向宜蘭地院聲請獲准，院方通知明天（7日）上午10點在大同鄉公所驗票。民事庭法官會同縣選委會、雙方陣營，勘驗有效票3870張、無效票66張，合計3936張。投票率82.07%，高於宜蘭市長64.20%、羅東鎮長63.97%。宜蘭近幾年最大規模的驗票。2票是開票結果；3936張才是明天要對的。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5664602",
      },
      {
        id: "hualien-fu",
        title: "花蓮：傅崐萁說首日52票匭誤差5張；張峻說無能為力",
        body: "自由時報6日。無黨籍張峻以357票之差敗給國民黨游淑貞，花蓮地院4日起查驗近17萬張選票。立院國民黨總召傅崐萁5日在花蓮區漁會活動說，首日驗完52個票匭、共2萬多張，誤差5張；未來五天若「圓滿、沒有任何的出入」，游淑貞可以在25號順利接班。張峻6日在臉書說，地方政治權力「過度集中在一個人的手中」，「有時候真的感到無能為力」，要等疑點釐清再決定下一步。5張是總召在活動上的數字，不是法院公告。25號接班仍取決於驗票。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5664589",
      },
      {
        id: "yunlin-recount",
        title: "雲林明天全面驗票：35萬6541張、638個票匭，兩人選後首同框",
        body: "自由時報6日。11月28日劉建國17萬8357票，張嘉郡17萬8184票，差173票，在選罷法千分之三門檻內。張嘉郡主張全縣638個票匭、35萬6541張「全面驗票」，雲林地院訂7日啟動。院方規劃最多13組人力，現場不得從旁錄音錄影，爭議由法官當場決定，終了通報中選會。6日兩人首度在中國醫藥大學雲林附設醫院動土典禮同框，皆說要公平、公正、公開。劉建國說驗票小組與律師團已在開會，人在謝票。4日公視寫過的用餘票缺袋，今天這則沒有重提。明天對的是35萬張，不是173票的記憶。",
        sourceLabel: "自由時報",
        sourceHref:
          "https://news.ltn.com.tw/news/politics/breakingnews/5664557",
      },
    ],
  },
  {
    id: "japan",
    topic: "Japan",
    updatedAt: "6 Dec 2026",
    lede:
      "Hegseth told a California forum that Tokyo should spend more on defence, and a senior Pentagon official is due this week; Immigration wants ¥15 million a year for a highly skilled manager’s visa; Kobayashi called pre-cut food-price hikes “natural”; Honda is lining up a 49-year-old president; and Motegi became the first Japanese foreign minister to land in Tonga.",
    stories: [
      {
        id: "hegseth-spending",
        title: "Hegseth: Japan should “pull its weight” — a Pentagon official is due this week",
        body: "The Japan Times, Sunday. At the Reagan National Defense Forum in Simi Valley on Saturday, Pete Hegseth said Japan “recognizes the difficult threat environment” in the Indo-Pacific — China modernising, North Korea testing missiles, Russia tying itself to both — and that Washington expects Tokyo “to pull its weight commensurate with the level of interest that it has at stake, and that means spending more on defense.” A senior Pentagon official will travel to Tokyo for talks this week as the government and ruling bloc argue over a new five-year budget. The speech is an expectation. It is not a signed number on the five-year plan.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/06/japan/politics/us-hegseth-japan-defense-spending/",
      },
      {
        id: "visa-15m",
        title: "A highly skilled manager’s visa would need ¥15 million, up from ¥3 million",
        body: "The Japan Times, from informed sources on Sunday: the Immigration Services Agency plans a minimum annual income of ¥15 million for highly skilled foreign professionals in the management field. The present floor for management and engineering is ¥3 million. Academic research currently has no such income line; the agency is planning new requirements there too. The copy does not print an effective date. Five times the old floor is the plan. It is not yet a gazette.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/06/japan/politics/15-million-income-foreign-biz-managers/",
      },
      {
        id: "kobayashi-prices",
        title: "Kobayashi: 4,144 food-price hikes before the tax cut are “natural”",
        body: "Takayuki Kobayashi, the LDP policy chief, said on a Sunday television debate that price increases on food and drink before the April consumption-tax cut can be considered “natural” amid inflation. “There are certainly (businesses) making management decisions to pass on (higher costs) to prices.” Teikoku Databank, in the same Japan Times file, counts 4,144 food and beverage products slated to rise between January and April — four times a year earlier. The two-year food-tax cut is still the bill in the Upper House; Takaichi is still due at the special committee on Monday. The 4,144 is a survey. The offset that would fill the cut is still not in this file.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/06/economy/food-price-hikes-tax-cut/",
      },
      {
        id: "honda-shikama",
        title: "Honda’s next president is 49, and the job starts 1 April 2027",
        body: "Informed sources told the Japan Times, datelined Saturday, that Honda plans to appoint director Mahito Shikama, 49, as president, replacing Toshihiro Mibe, 65, in the first leadership change in six years. Shikama joined in 2002, spent much of his career in automobile development, and is described as well-versed in hybrids, electrics and autonomous driving. The company is rebuilding after heavy losses tied to a review of its electric-vehicle strategy. The office is dated. The board vote is not in this file.",
        sourceLabel: "The Japan Times",
        sourceHref:
          "https://www.japantimes.co.jp/business/2026/12/06/companies/honda-shikama-president/",
      },
      {
        id: "motegi-tonga",
        title: "Motegi is the first Japanese foreign minister to visit Tonga",
        body: "Jiji via the Japan Times: Toshimitsu Motegi and Crown Prince Tupouto’a ’Ulukalala, Tonga’s foreign minister, agreed Saturday to deepen multilayered cooperation between the Self-Defense Forces and Tonga’s military. Motegi is the first Japanese foreign minister to make the trip. He called the Pacific islands a cornerstone of a Free and Open Indo-Pacific, pledged to keep contributing to Tonga’s national capabilities — including defence equipment free of charge under official security assistance — and confirmed they will work toward the Pacific Islands Leaders Meeting in Yokohama next July. The same day he saw King Tupou VI and Prime Minister Fatafehi Fakafanua. The first visit is landed. PALM is still a July date.",
        sourceLabel: "The Japan Times / Jiji",
        sourceHref:
          "https://www.japantimes.co.jp/news/2026/12/06/japan/politics/motegi-first-ever-visit-tonga/",
      },
    ],
  },
  {
    id: "korea",
    topic: "Korea",
    updatedAt: "6 Dec 2026",
    lede:
      "Lee Jae Myung moved back into the Cheong Wa Dae residence after four years and 212 days; universities will get ₩20 billion for paid AI next March; Jung Chung-rae called for a party overhaul on camera; KITA put 2027 exports at $1.4 trillion; and the investment banks still cannot agree whether next year is 2.9% or 4.2%.",
    stories: [
      {
        id: "lee-cwd",
        title: "Lee moved into the Cheong Wa Dae residence — four years and 212 days later",
        body: "Yonhap, Sunday. The president and first lady Kim Hea Kyung left the Yongsan residence that Yoon Suk Yeol had used and moved into the official house at Cheong Wa Dae after renovations. Yoon shifted the office and residence to Yongsan in 2022; Lee sent the office back last December and waited on the house. Cheong Wa Dae called it “fully restored” after four years and 212 days, citing historical significance, the legitimacy of state administration and crisis management. Moon Jae-in was the last president to sleep there, until May 2022. The office already moved. The bedroom moved today.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261206001800315",
      },
      {
        id: "ai-campus",
        title: "₩20 billion next March so university students can use paid AI",
        body: "The education ministry said Sunday it will launch a programme in March 2027 giving undergraduates and graduates free access to paid generative-AI services. About ₩20 billion ($15.1 million) will go to universities next year, with the schools covering part of the cost. A ministry survey found 167 universities interested. Larger subsidies are planned for thinner campuses, including small private universities outside the capital, so that “disparities in AI access” do not follow household income. The ministry’s sentence is access. It is not a named model or a seat count.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261206001500315",
      },
      {
        id: "jung-reform",
        title: "Jung Chung-rae, on camera: rebuild the party, or it will be called unconstitutional",
        body: "The former Democratic Party leader used a National Assembly press conference on Sunday to demand a sweeping overhaul. He said the current leadership had turned a party that was “the most democratic, the fairest and the most caring toward its members” into one at risk of being branded unconstitutional and lawbreaking. “We must take responsibility where necessary, make decisions when needed, and be reborn into a strong and capable party that acts swiftly.” The rift with Kim Min-seok still runs through last month’s Shincheonji collusion allegations, which an internal inquiry did not substantiate and for which Kim apologised; Jung wants the matter “fully cleared up.” His list: all-member votes on major decisions, and livestreamed lawmaker meetings. The press conference is a demand. It is not a leadership ballot.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261206000800315",
      },
      {
        id: "kita-exports",
        title: "KITA: $1.4 trillion of exports in 2027, and a $570 billion surplus",
        body: "The Korea International Trade Association said Sunday that exports should rise 18.6% to $1.4 trillion next year, imports 5.7% to $830 billion, leaving a $570 billion surplus, even with Middle East uncertainty and protectionism. Ten of fifteen major product groups are projected to increase, led by semiconductors, computers and wireless devices. Memory shortage should ease “somewhat”; prices, KITA said, stay solid. A separate KIET note in the same Yonhap file put chip exports to Vietnam at $24.6 billion last year, 14.2% of the total, ahead of Malaysia $5 billion, India $3.2 billion and the Philippines $3 billion. The $1.4 trillion is a trade-group forecast. It is not the customs print.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261206000900320",
      },
      {
        id: "ib-growth",
        title: "The IBs still cannot agree: 2.9% at Nomura, 4.2% at JPMorgan",
        body: "Yonhap Sunday: after the Bank of Korea on 26 November lifted its 2027 growth outlook by 1.2 points to 4.1% — from 2.9% in August — on AI-chip exports, the foreign houses remain split. Nomura is at 2.9%, Barclays 3.4% and “more skeptical than the BOK about the spillover” into domestic demand. Morgan Stanley late last month went to 3.5% from 3%. Citi, on 18 November, to 4.1%. JPMorgan, in a report Thursday, 4.2%, arguing tech profits feed facility investment, fiscal spending and consumption. The BOK sees private consumption at 2.4% next year from 1.8%. The range is 130 basis points. The chip boom is the only consensus.",
        sourceLabel: "Yonhap",
        sourceHref: "https://en.yna.co.kr/view/AEN20261206000600320",
      },
    ],
  },
];
