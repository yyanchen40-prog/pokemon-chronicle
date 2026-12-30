// Pokémon 30th Anniversary Dark-Mode Archival Chronicle Dataset (Bilingual ZH / EN)
// Mirrors CGTN "Unforgotten Front" data-driven schema: dimension color-coding (bg0..bg5),
// sticky timeline years, contextual info-panel metadata, and modular visual templates.

window.CHRONICLE_DATA = {
  meta: {
    brandCode: "ARCHIVE // PKMN-30",
    introBigNumber: "$150,000,000,000",
    introSubNumber: "1996 — 2026 · 1,025 SPECIES",
    title: {
      zh: "从掌机微光到世界第一IP：宝可梦三十年编年史",
      en: "From Monochrome Pixels to #1 Global IP: 30 Years of Pokémon"
    },
    subtitle: {
      zh: "1996 年两台 Game Boy 之间的一根通信连接线，如何演化为累计营收突破 1500 亿美元、跨越九个世代的全球文化基础设施？",
      en: "How a link cable between two 8-bit handhelds evolved into a $150B+, nine-generation global cultural infrastructure."
    },
    enterBtn: {
      zh: "点击进入档案",
      en: "ENTER ARCHIVE"
    },
    skipIntro: {
      zh: "跳过序言",
      en: "SKIP"
    },
    scrollHint: {
      zh: "向下滚动 · 开启三十年时空档案",
      en: "SCROLL DOWN TO EXPLORE THE CHRONICLE"
    }
  },

  // CGTN-style Color-Coded Dimension System (bg0 - bg5)
  categories: {
    bg0: {
      id: "bg0",
      color: "#f59e0b",
      zh: "核心正作",
      en: "Core RPG"
    },
    bg1: {
      id: "bg1",
      color: "#ef4444",
      zh: "商业与卡牌",
      en: "Global & TCG"
    },
    bg2: {
      id: "bg2",
      color: "#14b8a6",
      zh: "动画与文化",
      en: "Anime & Culture"
    },
    bg3: {
      id: "bg3",
      color: "#3b82f6",
      zh: "空间与网络",
      en: "Spatial & AR"
    },
    bg5: {
      id: "bg5",
      color: "#f8fafc",
      zh: "时代乐章",
      en: "Era Chapter"
    }
  },

  // Three.js Hero 3D Particle Helix Data (9 Generations x 4 Ecosystem Streams)
  hero3D: {
    heading: {
      zh: "九个世代的多维生态聚变（1996–2026）",
      en: "Nine Generations of Multi-Stream Ecosystem Fusion (1996–2026)"
    },
    caption: {
      zh: "拖动或移动鼠标变换视角 · 四股 3D 粒子流映射三十年来四大核心引擎的能量密度",
      en: "Move cursor to shift perspective · Four 3D particle streams map energy density across 9 generations"
    },
    streams: [
      { key: "rpg", color: "#f59e0b", zh: "核心主机游戏销量", en: "Core Console RPGs" },
      { key: "tcg", color: "#ef4444", zh: "集换式卡牌 (TCG)", en: "Trading Card Game" },
      { key: "anime", color: "#14b8a6", zh: "动画电影与衍生授权", en: "Anime, Film & Licensing" },
      { key: "mobile", color: "#3b82f6", zh: "无线互联与移动 AR", en: "Online & Mobile AR" }
    ],
    milestones: [
      { gen: "GEN I", year: "1996", zh: "红·绿 (151种)", en: "Red & Green (151)" },
      { gen: "GEN II", year: "1999", zh: "金·银 (251种)", en: "Gold & Silver (251)" },
      { gen: "GEN III", year: "2002", zh: "红蓝宝石 (386种)", en: "Ruby & Sapphire (386)" },
      { gen: "GEN IV", year: "2006", zh: "钻石·珍珠 (493种)", en: "Diamond & Pearl (493)" },
      { gen: "GEN V", year: "2010", zh: "黑·白 (649种)", en: "Black & White (649)" },
      { gen: "GEN VI", year: "2013", zh: "X·Y 全面3D (721种)", en: "X & Y Full 3D (721)" },
      { gen: "GEN VII", year: "2016", zh: "日·月 & GO (809种)", en: "Sun/Moon & GO (809)" },
      { gen: "GEN VIII", year: "2019", zh: "剑·盾 主机化 (905种)", en: "Sword & Shield (905)" },
      { gen: "GEN IX", year: "2022–26", zh: "朱·紫 & 30周年 (1025种)", en: "Scarlet/Violet & 30th (1025)" }
    ]
  },

  // Prelude Macro Data Comparison (mirrors CGTN year1929-1 & year1929-2)
  macroPrelude: {
    title: {
      zh: "人类商业史第一媒体 IP 的体量坐标",
      en: "Scale Coordinates of History's #1 Media Franchise"
    },
    subtitle: {
      zh: "截至 2026 年三十周年节点，宝可梦以跨越游戏、卡牌、动画、移动 AR 与授权零售的闭环矩阵稳居全球总营收榜首",
      en: "By its 30th anniversary in 2026, Pokémon leads all global media franchises through its closed-loop transmedia matrix"
    },
    pillars: [
      {
        num: "4.80亿+",
        numEn: "480M+",
        unit: { zh: "主机与掌机游戏累计销量（份）", en: "Console & Handheld Software Sold" },
        color: "#f59e0b",
        cells: 24
      },
      {
        num: "648亿+",
        numEn: "64.8B+",
        unit: { zh: "集换式卡牌全球累计印刷量（张）", en: "Trading Cards Printed Globally" },
        color: "#ef4444",
        cells: 24
      },
      {
        num: "1,025",
        numEn: "1,025",
        unit: { zh: "官方全国图鉴收录物种（跨越9世代）", en: "Registered Pokédex Species (9 Gens)" },
        color: "#14b8a6",
        cells: 24
      }
    ],
    franchiseBars: {
      heading: {
        zh: "全球历史累计总营收最高媒体 IP 对比（单位：十亿美元 USD）",
        en: "All-Time Highest-Grossing Media Franchises (Billions USD)"
      },
      items: [
        { zh: "宝可梦 Pokémon (1996)", en: "Pokémon (1996)", val: 150.0, max: 155, highlight: true, color: "#f59e0b" },
        { zh: "米老鼠与伙伴们 Mickey & Friends (1928)", en: "Mickey Mouse & Friends (1928)", val: 61.2, max: 155, highlight: false, color: "#64748b" },
        { zh: "小熊维尼 Winnie the Pooh (1924)", en: "Winnie the Pooh (1924)", val: 50.3, max: 155, highlight: false, color: "#64748b" },
        { zh: "星球大战 Star Wars (1977)", en: "Star Wars (1977)", val: 46.7, max: 155, highlight: false, color: "#64748b" },
        { zh: "漫威电影宇宙 Marvel MCU (2008)", en: "Marvel Cinematic Universe (2008)", val: 35.2, max: 155, highlight: false, color: "#64748b" }
      ]
    }
  },

  // Chronological Timeline Sections (1996 -> 2026)
  sections: [
    {
      id: "sec-1996-div",
      year: "1996",
      cat: "bg5",
      template: "divider",
      date: { zh: "第一章 · 1996 — 2005", en: "CHAPTER I · 1996 — 2005" },
      location: { zh: "东京 · 关都起点", en: "Tokyo · Kanto Genesis" },
      title: {
        zh: "掌机微光与连接线里的昆虫学者",
        en: "Monochrome Pixels & The Insect Collector's Link Cable"
      },
      summary: {
        zh: "当整个游戏业追逐 32 位主机华丽 3D 浪潮时，一款在濒死黑白掌机上难产六年的像素游戏悄然改写了社交法则。",
        en: "While the industry chased 32-bit 3D consoles, a six-year troubled 8-bit project rewrote the rules of social play."
      },
      bg: "./img/bg-1996.svg"
    },
    {
      id: "sec-1996-0",
      year: "1996",
      cat: "bg0",
      template: "carousel-card",
      date: { zh: "1996年2月27日", en: "Feb 27, 1996" },
      location: { zh: "日本 · 东京下北泽", en: "Shimokitazawa, Tokyo" },
      title: {
        zh: "《宝可梦 红·绿》在暮年初代 Game Boy 上绝境诞生",
        en: "Pocket Monsters Red & Green Launches on Aging Game Boy"
      },
      summary: {
        zh: "首周仅售 12 万份，却凭双版本交换机制与第 151 号隐藏幻之精灵引爆长尾奇迹。",
        en: "120K week-one sales grew into 31.38M copies via dual-version trading and the secret 151st creature, Mew."
      },
      body: {
        zh: "历经六年开发、Game Freak 几度发不出薪水，田尻智将童年夏日在东京郊外捕捉独角仙的记忆装进了 4Mbit 卡带。宫本茂提议拆分为《红》《绿》双版本——任何玩家都无法独自集齐 150 只精灵，必须插上实体通信连接线与现实中的朋友交换。程序员森本茂树在卡带剩余的 300 字节空间里偷偷塞入第 151 号幻之宝可梦“梦幻”，更让都市传说引爆全日本校园，初代最终创下 3,138 万份的RPG世界纪录。",
        en: "After six grueling years that nearly bankrupted Game Freak, Satoshi Tajiri distilled his childhood passion for insect collecting into an 8-bit cartridge. Shigeru Miyamoto proposed splitting it into Red and Green versions—forcing players to connect physical Link Cables in the real world to complete their Pokédex. Programmer Shigeki Morimoto secretly slipped #151 Mew into the final 300 spare bytes, igniting a word-of-mouth firestorm that propelled Gen I to 31.38 million copies."
      },
      statHighlight: { num: "3,138万", numEn: "31.38M", label: { zh: "初代全球累计销量（份）", en: "Gen I Global Copies Sold" } },
      bg: "./img/bg-1996.svg",
      quotesTitle: {
        zh: "历史回响：业界与媒体对初代奇迹的记录",
        en: "Archival Echoes: Industry & Press Reactions"
      },
      quotes: [
        {
          source: { zh: "田尻智 · Game Freak 创始人 (1996)", en: "Satoshi Tajiri · Creator (1996)" },
          text: {
            zh: "“城市化夺走了孩子们捉昆虫的森林与池塘。我想在连接线里重建那片森林，让数据像活物一样从一台掌机爬向另一台掌机。”",
            en: "\"Urbanization took away the forests and ponds where kids caught beetles. I wanted to rebuild that forest inside the Link Cable.\""
          }
        },
        {
          source: { zh: "岩田聪 · 时任 HAL 研究所社长", en: "Satoru Iwata · President of HAL Laboratory" },
          text: {
            zh: "“当所有厂商都认为黑白 Game Boy 已经走到生命尽头时，《宝可梦》仅凭‘人与人面对面连接’这一设计，就让整代硬件重获新生。”",
            en: "\"Just when everyone believed the monochrome Game Boy was dead, Pokémon resurrected the hardware purely through human connection.\""
          }
        },
        {
          source: { zh: "《Fami通》周刊 · 1996 长期销量追踪", en: "Weekly Famitsu · 1996–1997 Sales Archive" },
          text: {
            zh: "“罕见的逆向销量曲线：发售第 18 个月后的单周销量反而远超首发周，口碑传播彻底颠覆了传统电子游戏四周见顶的铁律。”",
            en: "\"An unprecedented reverse sales curve: weekly sales 18 months post-launch dwarfed launch week, defying every law of retail gaming.\""
          }
        },
        {
          source: { zh: "美国《时代》周刊封面报道 (1999.11)", en: "TIME Magazine Cover Story (Nov 1999)" },
          text: {
            zh: "“一场源自日本像素屏幕的风暴正席卷西方校园——孩子们自发记住了 151 个物种的属性克制表，比背诵元素周期表还要熟练。”",
            en: "\"A tempest born on tiny Japanese LCD screens has swept Western schoolyards—children memorize 151 type tables faster than the periodic table.\""
          }
        }
      ]
    },
    {
      id: "sec-1996-1",
      year: "1996",
      cat: "bg1",
      template: "note-card",
      date: { zh: "1996年10月20日", en: "Oct 20, 1996" },
      location: { zh: "日本 · 东京 Media Factory", en: "Tokyo · Media Factory" },
      title: {
        zh: "第一盒集换式卡牌（TCG）下线，跨媒介飞轮启动",
        en: "First Pokémon Trading Card Game Base Set Rolls Off Press"
      },
      summary: {
        zh: "仅隔八个月，电子数据被转译为纸质桌面博弈系统，奠定日后 648 亿张实体卡牌帝国的基石。",
        en: "Eight months after the video game, digital creature stats became tabletop strategy cards—seeding a 64.8B-card empire."
      },
      docCode: "ARCHIVE DOSSIER // TCG-BASE-102",
      body: {
        zh: "石原恒和与大山功一团队敏锐意识到：掌机屏幕之外，孩子们需要一种无需电池、可在课间随时交换与对战的实体媒介。初代《Base Set》第 102 张卡——由有田满弘绘制的“喷火龙（HP 120，火焰漩涡 100 伤害）”——成为现代流行文化史上最具标志性的收藏符号之一。游戏、漫画、卡牌三者互为流量入口的“跨媒介圣三一”自此成型。",
        en: "Tsunekazu Ishihara and Koichi Oyama realized children needed a tactile, battery-free medium for schoolyard trading and battling. Card #4/102 of the Base Set—Mitsuhiro Arita's holographic Charizard (120 HP, Fire Spin)—became an enduring icon of modern pop collecting, cementing Pokémon's game-manga-card flywheel."
      },
      stamp: { zh: "跨媒介原型 · 1996 初版档案", en: "TRANSMEDIA PROTOTYPE · 1996" }
    },
    {
      id: "sec-1997-0",
      year: "1997",
      cat: "bg2",
      template: "audio-card",
      date: { zh: "1997年4月1日", en: "Apr 1, 1997" },
      location: { zh: "日本 · 东京电视台", en: "TV Tokyo, Japan" },
      title: {
        zh: "TV 动画开播：小智与皮卡丘确立全球视觉与听觉图腾",
        en: "TV Anime Premiere Establishes Pikachu as a Global Cultural Icon"
      },
      summary: {
        zh: "从单色点阵走向彩色声画，大谷育江配音的“Pika-Pika”跨越全球所有语言壁垒。",
        en: "Moving from monochrome pixels to full-color broadcast, Pikachu's universal voice transcended translation barriers."
      },
      body: {
        zh: "动画制作组做出了一个改变品牌命运的决定：放弃传统热血漫画常见的“喷火巨龙”做主角搭档，选择了图鉴编号 025、男女老少皆具亲和力的电气鼠“皮卡丘”，并坚持在全球所有译制版本中保留原版声优大谷育江的声音演出。电视动画迅速覆盖 190 多个国家和地区，让原本硬核的回合制数值 RPG 拥有了温暖的情感叙事外壳。",
        en: "The anime team made a fateful choice: bypassing intimidating dragons to pair protagonist Ash Ketchum with #025 Pikachu—keeping Ikue Otani's voice untouched across every international dub. Airing across 190+ territories, the series wrapped a deep statistical RPG inside an unforgettable emotional journey."
      },
      audioLabel: {
        zh: "声纹档案：点击试听初代 8-Bit 掌机芯片合成音序（真新镇主题动机动效）",
        en: "Audio Telemetry: Click to Synthesize 8-Bit Chiptune Motif (Pallet Nostalgia)"
      },
      bg: "./img/bg-1996.svg"
    },
    {
      id: "sec-1999-0",
      year: "1999",
      cat: "bg1",
      template: "glass-card",
      date: { zh: "1999年11月21日", en: "Nov 21, 1999" },
      location: { zh: "纽约 · 东京跨洋共振", en: "New York & Tokyo" },
      title: {
        zh: "“Pokémania”席卷欧美，《金·银》双地图压缩奇迹问世",
        en: "Pokémania Sweeps the West & Gold/Silver's Dual-Region Miracle"
      },
      summary: {
        zh: "首部剧场版全球狂揽 1.72 亿美元票房；岩田聪重构压缩算法将整个旧关都塞进新卡带。",
        en: "The First Movie grosses $172M globally while Satoru Iwata's legendary compression algorithm fits Kanto inside Johto."
      },
      body: {
        zh: "1999 年 11 月，皮卡丘登上美国《时代》周刊封面，梅西百货感恩节游行首次升起巨型皮卡丘气球。同月发售的《金·银》原本因容量溢出陷入僵局，岩田聪亲自重写图形压缩工具，不仅装下了全新的城都地区与 100 只新精灵（昼夜实时时钟、异色闪光系统首次登场），更在通关后解锁了完整的初代关都地图——2,373 万份的销量正式宣告宝可梦并非一时狂热，而是可持续迭代的世代工程。",
        en: "In November 1999, Pikachu graced the cover of TIME Magazine and soared over the Macy's Thanksgiving Day Parade. That same month, Pokémon Gold & Silver debuted day/night real-time clocks and Shiny variants—powered by Satoru Iwata's compression code that miraculously squeezed the entire original Kanto region into the post-game, selling 23.73M copies."
      },
      metrics: [
        { val: "$1.72亿", valEn: "$172M", label: { zh: "首部剧场版全球票房", en: "First Movie Global Box Office" } },
        { val: "2,373万", valEn: "23.73M", label: { zh: "《金·银》全球销量", en: "Gold & Silver Copies Sold" } },
        { val: "251种", valEn: "251", label: { zh: "第二世代图鉴总数", en: "Gen II Pokédex Total" } }
      ]
    },
    {
      id: "sec-2006-0",
      year: "2006",
      cat: "bg3",
      template: "glass-card",
      date: { zh: "2006年9月28日", en: "Sep 28, 2006" },
      location: { zh: "全球 Wi-Fi 无线节点", en: "Global Wi-Fi Network" },
      title: {
        zh: "《钻石·珍珠》上线 GTS 全球交换站，剪断物理连接线",
        en: "Diamond & Pearl Launches GTS, Severing the Physical Link Cable"
      },
      summary: {
        zh: "东京玩家睡前上传一只精灵，醒来已变成巴西或伦敦玩家换来的异国伙伴。",
        en: "Upload a creature in Tokyo before sleep; wake up to a traded partner from São Paulo or London."
      },
      body: {
        zh: "诞生十年后，Nintendo DS 的双屏触控与无线网络彻底打破了地理边界。位于祝庆市的“GTS（Global Trade Station，全球交换站）”内置了一颗实时闪烁玩家坐标的地球仪——短短数年间完成超 1 亿次跨国交换。与此同时，“物理/特殊技能分家”奠定了沿用至今的 VGC 世界锦标赛现代电竞对战底层架构。",
        en: "Ten years after the physical cable, Nintendo DS Wi-Fi dissolved geographic borders. Jubilife City's Global Trade Station (GTS) featured a glowing globe plotting real-time player coordinates across 100M+ cross-border trades, while the Physical/Special move split forged the competitive foundation of today's VGC World Championships."
      },
      metrics: [
        { val: "1亿+ 次", valEn: "100M+", label: { zh: "GTS 早期跨国无线交换", en: "Cross-Border Wi-Fi Trades" } },
        { val: "1,767万", valEn: "17.67M", label: { zh: "《钻石·珍珠》销量", en: "Diamond & Pearl Sales" } },
        { val: "493种", valEn: "493", label: { zh: "第四世代图鉴规模", en: "Gen IV Pokédex Total" } }
      ]
    },
    {
      id: "sec-2013-0",
      year: "2013",
      cat: "bg0",
      template: "glass-card",
      date: { zh: "2013年10月12日", en: "Oct 12, 2013" },
      location: { zh: "巴黎原型 · 全球七语种同步", en: "Worldwide · 7 Languages" },
      title: {
        zh: "《X·Y》跃入全 3D 时代，终结全球区域发售时差",
        en: "Pokémon X & Y Enters Full 3D with Simultaneous Global Launch"
      },
      summary: {
        zh: "告别持续 17 年的 2D 像素点阵，首次实现日、美、欧等全球市场同日零时差探索。",
        en: "Retiring 17 years of 2D sprites while uniting players worldwide in a simultaneous day-one discovery."
      },
      body: {
        zh: "过去海外玩家往往要比日本晚半年甚至一年才能玩到新作，攻略早已被剧透殆尽。2013 年 Nintendo 3DS 上的《X·Y》不仅用三渲二技术为全部 721 只精灵重建了 3D 骨骼与抚摸互动模型、引入引爆对战热潮的“Mega 超进化”，更历史性地实现了全球 7 种语言同日同步发售，全球玩家第一次站在同一起跑线上共同拓荒。",
        en: "Previously, international fans waited up to nine months after Japanese releases. On Nintendo 3DS, X & Y rebuilt all 721 species in cel-shaded 3D, introduced fan-favorite Mega Evolution, and achieved the franchise's first simultaneous seven-language worldwide release."
      },
      metrics: [
        { val: "7 种", valEn: "7 Langs", label: { zh: "首发内置同步语言", en: "Simultaneous Day-1 Languages" } },
        { val: "1,676万", valEn: "16.76M", label: { zh: "《X·Y》全球销量", en: "X & Y Global Sales" } },
        { val: "721种", valEn: "721", label: { zh: "全 3D 建模图鉴数", en: "3D Modeled Species" } }
      ]
    },
    {
      id: "sec-2016-div",
      year: "2016",
      cat: "bg5",
      template: "divider",
      date: { zh: "第二章 · 2016 — 2026", en: "CHAPTER II · 2016 — 2026" },
      location: { zh: "地球坐标 · 空间与开放世界", en: "Planetary Grid · AR & Open World" },
      title: {
        zh: "增强现实重构城市、百亿卡牌与跨世代共振",
        en: "Augmented Cities, Billion-Card Boom & Multi-Generational Resonance"
      },
      summary: {
        zh: "二十周年之际，精灵走出屏幕降临现实街角；而在主机与卡牌市场，最猛烈的增长高峰才刚刚到来。",
        en: "At its 20th anniversary, creatures stepped onto real city streets—igniting the steepest growth curve in franchise history."
      },
      bg: "./img/bg-2016.svg"
    },
    {
      id: "sec-2016-0",
      year: "2016",
      cat: "bg3",
      template: "unit-matrix-card",
      date: { zh: "2016年7月6日", en: "Jul 6, 2016" },
      location: { zh: "全球城市街道 · GPS 网格", en: "Global City Streets · GPS Grid" },
      title: {
        zh: "《Pokémon GO》将整颗地球变成捕捉场，创 5 项吉尼斯纪录",
        en: "Pokémon GO Turns Planet Earth into a Habitat, Breaking 5 World Records"
      },
      summary: {
        zh: "上线首季下载破 5.5 亿次，纽约中央公园与东京街头涌现人类游戏史上罕见的线下狂欢。",
        en: "550M+ downloads in 90 days sparked spontaneous real-world gatherings from Central Park to Shibuya."
      },
      body: {
        zh: "Niantic 与宝可梦公司将卫星地图定位与智能手机摄像头结合，实现了田尻智三十年前最初的梦想——在真实的公园、河畔与地标捕捉精灵。上线仅 63 天营收突破 5 亿美元（史上最快纪录），累计下载超 10 亿次、总流水逾 85 亿美元；同年《太阳·月亮》首次正式加入简繁中文，华语玩家终于迎来“精灵宝可梦”官方译名统一。",
        en: "Combining GPS mapping with smartphone AR cameras fulfilled Tajiri's earliest dream: finding creatures in real parks and landmarks. Reaching $500M in just 63 days—the fastest in mobile game history—Pokémon GO surpassed 1B lifetime downloads and $8.5B+ revenue, while Sun & Moon debuted official Simplified & Traditional Chinese localization."
      },
      bg: "./img/bg-2016.svg",
      matrixTitle: {
        zh: "点阵体量图解：《Pokémon GO》爆发式空间渗透",
        en: "Unit Matrix Infographic: Pokémon GO Spatial Penetration"
      },
      matrixLegendA: { zh: "● = 1,000 万次上线首季下载（共 55 点 = 5.5 亿次）", en: "● = 10M Downloads in First 90 Days (55 dots = 550M)" },
      matrixLegendB: { zh: "◆ = 1 亿美元累计移动 AR 营收（共 85 点 = 85 亿美元+）", en: "◆ = $100M Cumulative AR Revenue (85 diamonds = $8.5B+)" },
      dotsA: 55,
      dotsB: 85
    },
    {
      id: "sec-2019-0",
      year: "2019",
      cat: "bg2",
      template: "glass-card",
      date: { zh: "2019年5月 — 11月", en: "May — Nov 2019" },
      location: { zh: "好莱坞 · Nintendo Switch", en: "Hollywood & Nintendo Switch" },
      title: {
        zh: "《大侦探皮卡丘》打破游改魔咒，《剑·盾》开启家用主机纪元",
        en: "Detective Pikachu & Sword/Shield Usher in the HD Console Era"
      },
      summary: {
        zh: "首部真人电影斩获 4.5 亿美元票房；掌机与家用机合流助推正作销量重返二十年巅峰。",
        en: "$450M live-action box office meets Nintendo Switch convergence, propelling RPG sales back to 1990s highs."
      },
      body: {
        zh: "2019 年成为宝可梦全面破圈的分水岭：《大侦探皮卡丘》以毛茸茸的写实质感收获 4.5 亿美元全球票房，打破好莱坞“电子游戏改编电影必扑”魔咒；年底登陆 Switch 的《宝可梦 剑·盾》首次引入自由视角的“旷野地带”与四人联机极巨团体战，狂销 2,644 万份，一举超越《金·银》成为系列史上销量第二高作品。",
        en: "2019 marked a dual breakthrough: live-action Detective Pikachu grossed $450M worldwide, while Pokémon Sword & Shield brought free-camera Wild Areas to Nintendo Switch—selling 26.44M copies to overtake Gold & Silver as the #2 best-selling title in series history."
      },
      bg: "./img/bg-2022.jpg",
      metrics: [
        { val: "$4.50亿", valEn: "$450M", label: { zh: "《大侦探皮卡丘》全球票房", en: "Detective Pikachu Box Office" } },
        { val: "2,644万", valEn: "26.44M", label: { zh: "《剑·盾》全球销量（历史第2）", en: "Sword & Shield (#2 All-Time)" } },
        { val: "905种", valEn: "905", label: { zh: "第八世代图鉴拓展", en: "Gen VIII Pokédex Total" } }
      ]
    },
    {
      id: "sec-2022-0",
      year: "2022",
      cat: "bg0",
      template: "echarts-card",
      date: { zh: "2022年11月18日 — 2024", en: "Nov 18, 2022 — 2024" },
      location: { zh: "帕底亚开放世界 · 全球卡牌印刷线", en: "Paldea Open World & Global TCG" },
      title: {
        zh: "《朱·紫》无缝开放世界转型，集换式卡牌年印量狂飙至 119 亿张",
        en: "Scarlet & Violet Open-World Leap & TCG's 11.9-Billion Annual Print Surge"
      },
      summary: {
        zh: "老IP展现惊人逆龄爆发：Switch 时代两代正作包揽历史销量第 2、第 3 名；近四年印出的实体卡牌占三十年总量一半以上。",
        en: "Defying franchise aging: Switch titles claim #2 and #3 all-time RPG sales while over half of all TCG cards in history were printed post-2020."
      },
      body: {
        zh: "《传说 阿尔宙斯》与第九世代《朱·紫》（销量 2,569 万份，日本本土破 830 万份超越初代纪录）彻底完成了无缝开放世界重构，并解锁第 1,000 号宝可梦“赛富豪”。更震撼的是实体与数字卡牌双爆：2023—2024 财年全球单年印出 119 亿张实体卡牌（相当于 2017 年的 5.6 倍），2024 年底上线的《Pokémon TCG Pocket》更在首月吸金逾 2 亿美元。",
        en: "Legends: Arceus and Scarlet & Violet (25.69M copies; #1 all-time domestic sales in Japan) completed the leap to seamless open worlds and unveiled creature #1,000, Gholdengo. Simultaneously, physical TCG production surged 5.6x from 2.1B cards/year (2017) to 11.9B cards/year (2023–24), joined by mobile hit Pokémon TCG Pocket."
      },
      bg: "./img/bg-2022.jpg",
      charts: {
        chart1Title: {
          zh: "历代首发核心正作销量对比（百万份，1996–2024）",
          en: "Flagship Core RPG Sales by Generation (Millions)"
        },
        chart1Labels: ["I\n红绿", "II\n金银", "III\n宝石", "IV\n钻珍", "V\n黑白", "VI\nX·Y", "VII\n日月", "VIII\n剑盾", "IX\n朱紫"],
        chart1LabelsEn: ["I\nR/G", "II\nG/S", "III\nR/S", "IV\nD/P", "V\nB/W", "VI\nX/Y", "VII\nS/M", "VIII\nSwSh", "IX\nS/V"],
        chart1Values: [31.38, 23.73, 16.22, 17.67, 15.64, 16.76, 16.32, 26.44, 25.69],
        chart2Title: {
          zh: "宝可梦 TCG 年度卡牌印刷量爆发曲线（亿张/财年）",
          en: "Annual Pokémon TCG Cards Printed (100M Cards / FY)"
        },
        chart2Years: ["FY17", "FY18", "FY19", "FY20", "FY21", "FY22", "FY23"],
        chart2Values: [21, 18, 28, 37, 91, 97, 119]
      }
    },
    {
      id: "sec-2026-0",
      year: "2026",
      cat: "bg1",
      template: "finale-card",
      date: { zh: "2026年2月27日 · 三十周年", en: "Feb 27, 2026 · 30th Anniversary" },
      location: { zh: "密阿雷市 · 全球两代人的共同记忆", en: "Lumiose City & Global Memory" },
      title: {
        zh: "三十而立：从 151 到 1,025，连接两代人的数字自然博物馆",
        en: "Thirty Years On: From 151 to 1,025, A Living Digital Natural History"
      },
      summary: {
        zh: "当年握着黑白 Game Boy 插连接线的孩子已为人父母，正与下一代共享同一座跨越三十年的图鉴宇宙。",
        en: "The children who plugged Link Cables into monochrome Game Boys now explore the 1,025-species universe alongside their own kids."
      },
      body: {
        zh: "从 1996 年到 2026 年，硬件从 160×144 黑白液晶屏演进至高清混合主机与空间计算设备，图鉴从 151 种拓展至 1,025 种，新世代《传说 Z-A》与第十世代浪潮接踵而至。但宝可梦三十年长盛不衰的底层密码从未改变——它把冰冷的字节变成了有性格、有羁绊的伙伴，让“收集、交换、共同成长”成为全人类共通的童年语言。",
        en: "From 160×144 monochrome LCDs in 1996 to HD hybrid consoles and spatial computing in 2026, the Pokédex grew from 151 to 1,025 species as Legends: Z-A ushers in the 30th-anniversary era. Yet its core secret never changed: turning cold bytes into living companions bound by discovery, trading, and shared memory."
      },
      bg: "./img/bg-2026.jpg",
      closingQuote: {
        zh: "“技术在三十年间翻天覆地，但连接人与人之间的那根无形数据线，始终温热如初。”",
        en: "\"Technology transformed beyond recognition over thirty years, yet the invisible cable connecting human hearts remains as warm as day one.\""
      },
      credits: {
        zh: {
          heading: "原型架构与正式替换说明（Demo Credits & Schema）",
          roles: [
            "视觉与交互范式：参考 CGTN《不能忘却的东方主战场》暗黑编年史架构",
            "核心技术栈：Vue 3 + Three.js (WebGL 粒子流) + GSAP ScrollTrigger + Apache ECharts + Web Audio 合成引擎",
            "数据替换方式：全站所有年份节点、彩色维度标签、图表数组与双语文案均抽离在 js/data.js 单一配置表中，拿到你的正式表格后可 1:1 替换扩充",
            "示例数据来源：Nintendo 历年财报、The Pokémon Company 年度统计公报（截至三十周年公开数据整理）"
          ]
        },
        en: {
          heading: "Prototype Architecture & Data Schema Notes",
          roles: [
            "Visual Paradigm: Inspired by CGTN dark-mode archival scrollytelling architecture",
            "Tech Stack: Vue 3 + Three.js (WebGL Particle Helix) + GSAP ScrollTrigger + Apache ECharts + Web Audio Synth",
            "Data Driven: Every year node, color dimension, chart series, and bilingual copy lives in js/data.js for effortless replacement",
            "Demo Sources: Nintendo IR Financial Reports & The Pokémon Company Corporate Fact Sheets"
          ]
        }
      }
    }
  ]
};
