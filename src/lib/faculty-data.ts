/**
 * 师资与特邀嘉宾共享双语静态数据源
 * Shared bilingual static data source for homepage FacultyCarousel and faculty directory pages.
 *
 * 数据依据：2025 年 8 月修订版官方项目介绍手册 P8–P11（MEMO.md D-06 / D-12）
 * - FEATURED_MENTORS：首页师资墙 & 师资页顶部带肖像展示的精选导师
 * - DISTINGUISHED_PROFESSORS：特聘授课教授（33 位）
 * - DISTINGUISHED_GUESTS：特邀嘉宾（30 位）
 * - SPECIAL_REMEMBRANCE：特别缅怀（7 位）
 */

export interface FeaturedMentor {
  name: string;
  nameEn: string;
  /** 中文首页师资墙展示的简洁头衔 */
  shortTitle: string;
  /** 英文首页师资墙展示的简洁头衔 */
  shortTitleEn: string;
  /** 中文师资详情页展示的完整简介 */
  bio: string;
  /** 英文师资详情页展示的完整简介 */
  bioEn: string;
  img: string;
  url?: string;
  urlEn?: string;
}

export interface FacultyDirectoryEntry {
  name: string;
  nameEn: string;
  title: string;
  titleEn: string;
}

export const FEATURED_MENTORS: FeaturedMentor[] = [
  {
    name: "陈启宗",
    nameEn: "Ronnie Chan",
    shortTitle: "恒隆集团荣誉董事长 · 晨兴集团联合创办人",
    shortTitleEn: "Honorary Chair, Hang Lung Group; Co-Founder, Morningside Group",
    bio: "恒隆集团及恒隆地产荣誉董事长，晨兴集团联合创办人，亚洲协会荣誉理事长",
    bioEn:
      "Honorary Chair, Hang Lung Group Limited and its subsidiary Hang Lung Properties Limited; Co-Founder, Morningside Group",
    img: "/images/people/faculty_portrait/chenqizong.png",
    url: "https://zh.wikipedia.org/wiki/%E9%99%B3%E5%95%9F%E5%AE%97",
    urlEn: "https://en.wikipedia.org/wiki/Ronnie_Chan",
  },
  {
    name: "杜维明",
    nameEn: "Weiming Tu",
    shortTitle: "哈佛大学荣休教授 · 北京大学人文讲席教授",
    shortTitleEn: "Harvard-Yenching Professor Emeritus; Chair Professor, PKU",
    bio: "哈佛燕京中国历史哲学及儒学研究荣休教授，哈佛大学亚洲中心高级研究员，北京大学人文讲席教授，美国人文与科学院院士",
    bioEn:
      "Harvard-Yenching Professor Emeritus of Chinese History and Philosophy and of Confucian Studies; Professor Emeritus and Senior Fellow of Asia Center at Harvard University; Chair Professor of Humanities at Peking University",
    img: "/images/people/faculty_portrait/duweiming.png",
    url: "https://zh.wikipedia.org/wiki/%E6%9D%9C%E7%BB%B4%E6%98%8E",
    urlEn: "https://en.wikipedia.org/wiki/Tu_Weiming",
  },
  {
    name: "蒋岳祥",
    nameEn: "Yuexiang Jiang",
    shortTitle: "文化中国责任教授 · 浙江大学经济学院教授",
    shortTitleEn: "Faculty Chair · Professor of Economics, Zhejiang University",
    bio: "浙江大学晨兴文化中国人才计划责任教授（2022 至今），浙江大学经济学院教授、博士生导师，证券与期货研究所所长",
    bioEn:
      "Faculty Chair of the Morningside Cultural China Scholars Program (2022–present); Professor & PhD Supervisor, School of Economics, Zhejiang University",
    img: "/images/people/faculty_portrait/jiangyuexiang.png",
    url: "https://baike.baidu.com/item/%E8%92%8B%E5%B2%B3%E7%A5%A5/148831",
  },
  {
    name: "梁元生",
    nameEn: "Yuen-sang Leung",
    shortTitle: "香港中文大学历史系荣休教授",
    shortTitleEn: "Emeritus Professor of History, CUHK",
    bio: "香港中文大学中国文化研究所当代中国文化研究中心主任、历史系荣休教授、文学院原院长",
    bioEn:
      "Director of Research Centre for Contemporary Chinese Culture, Institute of Chinese Studies and Emeritus Professor at Department of History, The Chinese University of Hong Kong",
    img: "/images/people/faculty_portrait/liangyuansheng.png",
    url: "https://zh.wikipedia.org/wiki/%E6%A2%81%E5%85%83%E7%94%9F",
    urlEn: "https://en.wikipedia.org/wiki/Leung_Yuen-sang",
  },
  {
    name: "郑培凯",
    nameEn: "Peikai Cheng",
    shortTitle: "中国民间文艺家协会香港分会主席",
    shortTitleEn: "Chair, HK Branch of Chinese Folk Literature & Art Assoc.",
    bio: "中国民间文艺家协会香港分会主席，香港城市大学中国文化中心创所主任、荣休教授",
    bioEn:
      "Chairman of Hong Kong Branch of Chinese Folk Literature and Art Association; Founding Director Emeritus, Chinese Civilisation Centre, City University of Hong Kong",
    img: "/images/people/faculty_portrait/zhengpeikai.png",
    url: "https://baike.baidu.com/item/%E9%83%91%E5%9F%B9%E5%87%AF/10222268",
    urlEn: "https://en.wikipedia.org/wiki/Cheng_Pei-kai",
  },
];

/**
 * 第一组：特聘授课教授 / Distinguished Professors（33 位，按手册英文姓氏字母序）
 */
export const DISTINGUISHED_PROFESSORS: FacultyDirectoryEntry[] = [
  {
    name: "白乐桑（Joël Bellassen）",
    nameEn: "Joël Bellassen",
    title: "法国国民教育部汉语总督学",
    titleEn: "Inspector General in Chinese Language Teaching, Ministry of Education of France",
  },
  {
    name: "陈来",
    nameEn: "Lai Chen",
    title: "清华大学国学研究院院长",
    titleEn: "Dean of Academy of Chinese Learning, Tsinghua University",
  },
  {
    name: "陈晓勇",
    nameEn: "Xiaoyong Chen",
    title: "德国汉堡音乐与戏剧学院教授",
    titleEn: "Professor at the Hochschule für Musik und Theater Hamburg",
  },
  {
    name: "郑宗义",
    nameEn: "Chung-yi Cheng",
    title: "香港中文大学哲学系教授、文学硕士课程主任",
    titleEn: "Professor at and Director of MA programme of Department of Philosophy, The Chinese University of Hong Kong",
  },
  {
    name: "郑洪",
    nameEn: "Hung Cheng",
    title: "麻省理工学院应用数学教授",
    titleEn: "Professor of Applied Mathematics, Massachusetts Institute of Technology",
  },
  {
    name: "郑培凯",
    nameEn: "Peikai Cheng",
    title: "中国民间文艺家协会香港分会主席",
    titleEn: "Chairman of Hong Kong Branch of Chinese Folk Literature and Art Association",
  },
  {
    name: "朱鸿林",
    nameEn: "Hung-lam Chu",
    title: "香港孔子学院理事会主席",
    titleEn: "Chairman, Council of Confucius Institute of Hong Kong",
  },
  {
    name: "叶翰（Hans van Ess）",
    nameEn: "Hans van Ess",
    title: "德国美因茨科学院院士、慕尼黑大学科研副校长",
    titleEn: "Member of AdW Mainz; Vice President for Research, Ludwig-Maximilians-Universität of München",
  },
  {
    name: "郝雨凡",
    nameEn: "Yufan Hao",
    title: "香港中文大学（深圳）全球研究项目主任、校长讲座教授",
    titleEn: "Director of Global Studies Program and Presidential Chair Professor at The Chinese University of Hong Kong, Shenzhen",
  },
  {
    name: "黄万盛",
    nameEn: "Wansheng Huang",
    title: "哈佛燕京学社学者",
    titleEn: "Scholar in Harvard-Yenching Institute",
  },
  {
    name: "郭文纬",
    nameEn: "Wenwei Guo",
    title: "香港廉政公署前副廉政专员",
    titleEn: "Former Deputy Commissioner of Independent Commission Against Corruption",
  },
  {
    name: "蓝志勇",
    nameEn: "Zhiyong Lan",
    title: "清华大学公共管理学院教授",
    titleEn: "Professor at School of Public Policy & Management, Tsinghua University",
  },
  {
    name: "劳力行",
    nameEn: "Lixing Lao",
    title: "美国弗吉尼亚整合医学大学（VUIM）校长",
    titleEn: "President of Virginia University of Integrative Medicine (VUIM)",
  },
  {
    name: "李中清",
    nameEn: "James Z. Lee",
    title: "香港科技大学人文社会科学学院颜爱基金讲座教授",
    titleEn: "Yan Ai Foundation Chair Professor, School of Humanities and Social Science, Hong Kong University of Science and Technology",
  },
  {
    name: "梁元生",
    nameEn: "Yuen-sang Leung",
    title: "香港中文大学中国文化研究所当代中国文化研究中心主任、历史系荣休教授",
    titleEn:
      "Director of Research Centre for Contemporary Chinese Culture, Institute of Chinese Studies and Emeritus Professor at Department of History, The Chinese University of Hong Kong",
  },
  {
    name: "李伯重",
    nameEn: "Bozhong Li",
    title: "北京大学人文讲席教授",
    titleEn: "Chair Professor of Humanities, Peking University",
  },
  {
    name: "连建伟",
    nameEn: "Jianwei Lian",
    title: "浙江中医药大学教授",
    titleEn: "Professor at Zhejiang Chinese Medical University",
  },
  {
    name: "林为林",
    nameEn: "Weilin Lin",
    title: "浙江昆剧团团长",
    titleEn: "Director of Zhejiang Kunqu Opera Troupe",
  },
  {
    name: "刘笑敢",
    nameEn: "Xiaogan Liu",
    title: "北京师范大学哲学学院特聘教授、香港中文大学中国哲学与文化研究中心创所及荣誉主任",
    titleEn:
      "Distinguished Professor, School of Philosophy, Beijing Normal University; Professor, Founding and Honorary Director, Research Center for Chinese Philosophy and Culture, Department of Philosophy, CUHK",
  },
  {
    name: "艾伦·麦克法兰（Alan Macfarlane）",
    nameEn: "Alan Macfarlane",
    title: "剑桥大学人类学荣休教授、剑桥国王学院终身院士",
    titleEn: "Professor Emeritus of Anthropological Science, University of Cambridge; Life Fellow, King’s College, Cambridge",
  },
  {
    name: "彭小瑜",
    nameEn: "Xiaoyu Peng",
    title: "北京大学历史学系教授",
    titleEn: "Professor of History at Peking University",
  },
  {
    name: "包华石（Martin Powers）",
    nameEn: "Martin Powers",
    title: "密歇根大学艺术史荣休教授",
    titleEn: "Professor Emeritus, History of Art, University of Michigan",
  },
  {
    name: "宋铠",
    nameEn: "Kai Sung",
    title: "台湾中央大学管理学院教授",
    titleEn: "Professor of Management at National Central University",
  },
  {
    name: "杜维明",
    nameEn: "Weiming Tu",
    title: "哈佛燕京中国历史哲学及儒学研究荣休教授、哈佛大学亚洲中心高级研究员、北京大学人文讲席教授",
    titleEn:
      "Harvard-Yenching Professor Emeritus of Chinese History and Philosophy and of Confucian Studies; Professor Emeritus and Senior Fellow of Asia Center at Harvard University; Chair Professor of Humanities at Peking University",
  },
  {
    name: "徐立之",
    nameEn: "Lap-Chee Tsui",
    title: "香港大学前校长、香港科学院院长",
    titleEn: "Former Vice-Chancellor and President of University of Hong Kong; President, Academy of Sciences of Hong Kong",
  },
  {
    name: "王赓武",
    nameEn: "Gungwu Wang",
    title: "香港大学前校长、新加坡国立大学特级教授",
    titleEn: "Former Vice-Chancellor of University of Hong Kong; University Professor, National University of Singapore",
  },
  {
    name: "杨曾文",
    nameEn: "Zengwen Yang",
    title: "中国社会科学院荣誉学部委员",
    titleEn: "Honorary Member of the Chinese Academy of Social Sciences",
  },
  {
    name: "叶坦",
    nameEn: "Tan Ye",
    title: "北京大学经济学院讲席教授、中国社会科学院经济研究所研究员",
    titleEn: "Chair Professor at School of Economics, Peking University and Researcher of Institute of Economics, CASS",
  },
  {
    name: "尹晓煌",
    nameEn: "Xiaohuang Yin",
    title: "美国西方学院东亚研究与美国研究教授",
    titleEn: "Professor of East Asian Studies and Professor of American Studies, Occidental College",
  },
  {
    name: "俞江",
    nameEn: "Jiang Yu",
    title: "华中科技大学法学院教授",
    titleEn: "Professor at Law School, Huazhong University of Science and Technology",
  },
  {
    name: "张伟仁",
    nameEn: "Weiren Zhang",
    title: "台湾大学前教授",
    titleEn: "Former Professor at National Taiwan University",
  },
  {
    name: "张元",
    nameEn: "Yuan Zhang",
    title: "台湾清华大学荣休教授",
    titleEn: "Professor Emeritus, National Tsing Hua University",
  },
  {
    name: "资中筠",
    nameEn: "Zhongyun Zi",
    title: "中国社会科学院美国研究所前所长",
    titleEn: "Former Director of the Institute of American Studies, Chinese Academy of Social Sciences",
  },
];

/**
 * 第二组：特邀嘉宾 / Distinguished Guests（30 位，按手册顺序）
 */
export const DISTINGUISHED_GUESTS: FacultyDirectoryEntry[] = [
  {
    name: "劳伦斯·巴科（Lawrence Bacow）",
    nameEn: "Lawrence Bacow",
    title: "哈佛大学前校长",
    titleEn: "Former President of Harvard University",
  },
  {
    name: "莎迪·巴奇-齐默（Shadi Bartsch-Zimmer）",
    nameEn: "Shadi Bartsch-Zimmer",
    title: "芝加哥大学海伦·雷根斯坦古典学杰出服务教授",
    titleEn: "Helen A. Regenstein Distinguished Service Professor of Classics at the University of Chicago",
  },
  {
    name: "奥勒·冯·博伊斯特（Ole von Beust）",
    nameEn: "Ole von Beust",
    title: "德国汉堡前第一市长",
    titleEn: "Former First Mayor of Hamburg",
  },
  {
    name: "克里斯蒂安·布雷肖（Christian Brechot）",
    nameEn: "Christian Brechot",
    title: "法国医学家、全球病毒网络主席",
    titleEn: "French physician and President of the Global Virus Network",
  },
  {
    name: "陈乐宗",
    nameEn: "Gerald Chan",
    title: "晨兴集团主席",
    titleEn: "President of Morningside Group",
  },
  {
    name: "陈启宗",
    nameEn: "Ronnie Chan",
    title: "恒隆集团及恒隆地产荣誉董事长、晨兴集团联合创办人",
    titleEn: "Honorary Chair, Hang Lung Group Limited and its subsidiary Hang Lung Properties Limited; Co-Founder, Morningside Group",
  },
  {
    name: "陈繁昌",
    nameEn: "Fan-Cheong Chan",
    title: "阿卜杜拉国王科技大学前校长、香港科技大学前校长",
    titleEn: "Former President, King Abdullah University of Science and Technology; Former President, The Hong Kong University of Science and Technology",
  },
  {
    name: "曹其真",
    nameEn: "Susana Chou",
    title: "澳门特别行政区立法会前主席",
    titleEn: "Former President of the Legislative Assembly of Macau",
  },
  {
    name: "朱棣文",
    nameEn: "Steven Chu",
    title: "诺贝尔物理学奖得主",
    titleEn: "Nobel Prize Laureate in Physics",
  },
  {
    name: "查尔斯·康恩（Charles R. Conn）",
    nameEn: "Charles R. Conn",
    title: "牛津大学罗德学院前院长、罗德基金会前全球首席执行官",
    titleEn: "Former Warden and Global CEO of Rhodes House and the Rhodes Trust",
  },
  {
    name: "乔纳森·范顿（Jonathan F. Fanton）",
    nameEn: "Jonathan F. Fanton",
    title: "美国人文与科学院前院长",
    titleEn: "Former President of the American Academy of Arts and Sciences",
  },
  {
    name: "乔希·弗里德曼（Josh Friedman）",
    nameEn: "Josh Friedman",
    title: "普利策奖得主、哥伦比亚大学新闻学院国际项目主任",
    titleEn: "Pulitzer Prize-winner and Director of International Programs, Columbia University Graduate School of Journalism",
  },
  {
    name: "冯国经",
    nameEn: "Kwok-king Fung",
    title: "利丰集团主席",
    titleEn: "Group Chairman of Li & Fung Group of Companies",
  },
  {
    name: "米凯莱·杰拉奇（Michele Geraci）",
    nameEn: "Michele Geraci",
    title: "意大利经济发展部前副部长",
    titleEn: "Former Italian Undersecretary of State",
  },
  {
    name: "郭位",
    nameEn: "Way Kuo",
    title: "香港城市大学前校长",
    titleEn: "Former President of the City University of Hong Kong",
  },
  {
    name: "刘遵义",
    nameEn: "Juen-yee Lau",
    title: "香港中文大学前校长",
    titleEn: "Former Vice-Chancellor of The Chinese University of Hong Kong",
  },
  {
    name: "梁振英",
    nameEn: "Chun-ying Leung",
    title: "香港特别行政区第三任行政长官",
    titleEn: "The Third Chief Executive of Hong Kong",
  },
  {
    name: "林毅夫",
    nameEn: "Justin Yifu Lin",
    title: "北京大学新结构经济学研究院院长",
    titleEn: "Dean of Institute of New Structural Economics at Peking University",
  },
  {
    name: "刘艺良",
    nameEn: "Yiliang Liu",
    title: "创世企业集团董事长、澳门归侨总会会长",
    titleEn: "Chairman, Chong Sai Commercial Enterprise (Group); President, Association of Returned Overseas Chinese Macau",
  },
  {
    name: "马凯硕（Kishore Mahbubani）",
    nameEn: "Kishore Mahbubani",
    title: "新加坡国立大学亚洲研究院杰出研究员、李光耀公共政策学院创院院长",
    titleEn:
      "Distinguished Fellow, Asia Research Institute, National University of Singapore; Founding Dean, Lee Kuan Yew School of Public Policy, National University of Singapore",
  },
  {
    name: "马里奥·蒙蒂（Mario Monti）",
    nameEn: "Mario Monti",
    title: "意大利前总理",
    titleEn: "Former Prime Minister of Italy",
  },
  {
    name: "大卫·奥克斯托比（David W. Oxtoby）",
    nameEn: "David W. Oxtoby",
    title: "美国人文与科学院前院长",
    titleEn: "Former President of the American Academy of Arts and Sciences",
  },
  {
    name: "钱易",
    nameEn: "Yi Qian",
    title: "中国工程院院士、清华大学教授",
    titleEn: "Academician of Chinese Academy of Engineering and Professor at Tsinghua University",
  },
  {
    name: "拉斐尔·赖夫（L. Rafael Reif）",
    nameEn: "L. Rafael Reif",
    title: "麻省理工学院前校长",
    titleEn: "Former President of the Massachusetts Institute of Technology",
  },
  {
    name: "雷小山（Shaun Rein）",
    nameEn: "Shaun Rein",
    title: "中国市场研究集团创始人兼董事总经理",
    titleEn: "Founder and Managing Director of the China Market Research Group",
  },
  {
    name: "南希·罗斯韦尔女爵士（Dame Nancy Jane Rothwell）",
    nameEn: "Dame Nancy Jane Rothwell",
    title: "英国曼彻斯特大学前校长",
    titleEn: "Former President and Vice-Chancellor of the University of Manchester",
  },
  {
    name: "苏必德（Peter Salovey）",
    nameEn: "Peter Salovey",
    title: "耶鲁大学前校长",
    titleEn: "Former President of Yale University",
  },
  {
    name: "唐伟章",
    nameEn: "Timothy W. Tong",
    title: "香港理工大学前校长",
    titleEn: "Former President of The Hong Kong Polytechnic University",
  },
  {
    name: "曹慰德",
    nameEn: "Chavalit Frederick Tsao",
    title: "万邦泛亚集团主席",
    titleEn: "Chairman of IMC Corp Group",
  },
  {
    name: "章新胜",
    nameEn: "Xinsheng Zhang",
    title: "中华人民共和国教育部前副部长",
    titleEn: "Former Vice Minister of the Ministry of Education of the People’s Republic of China",
  },
];

/**
 * 第三组：特别缅怀 / Special Remembrance（7 位，按手册顺序）
 */
export const SPECIAL_REMEMBRANCE: FacultyDirectoryEntry[] = [
  {
    name: "周生春",
    nameEn: "Shengchun Zhou",
    title: "浙江大学经济学院教授、晨兴文化中国人才计划终身荣誉教授",
    titleEn:
      "Professor at School of Economics, Zhejiang University and Lifetime Professor Emeritus of the Morningside Cultural China Scholars Program",
  },
  {
    name: "关愚谦",
    nameEn: "Yu-Chien Kuan",
    title: "欧洲华人学会前理事长",
    titleEn: "Former President of Association of Chinese Scholars in Europe",
  },
  {
    name: "詹姆斯·莫里斯（James Mirrlees）",
    nameEn: "James Mirrlees",
    title: "诺贝尔经济学奖得主",
    titleEn: "Nobel Prize Laureate in Economic Sciences",
  },
  {
    name: "内森·格雷泽（Nathan Glazer）",
    nameEn: "Nathan Glazer",
    title: "美国著名城市社会学家、公共知识分子",
    titleEn: "American Urban Sociologist and Outspoken Intellectual",
  },
  {
    name: "罗伯特·齐默（Robert J. Zimmer）",
    nameEn: "Robert J. Zimmer",
    title: "芝加哥大学前校长",
    titleEn: "Former President of University of Chicago",
  },
  {
    name: "黄光国",
    nameEn: "Kwang-Kuo Hwang",
    title: "台湾大学心理学系荣休教授",
    titleEn: "Professor Emeritus at Department of Psychology, National Taiwan University",
  },
  {
    name: "雅各布·罗斯柴尔德勋爵（Nathaniel Charles Jacob Rothschild）",
    nameEn: "Nathaniel Charles Jacob Rothschild",
    title: "第四代罗斯柴尔德男爵",
    titleEn: "4th Baron Rothschild",
  },
];

/**
 * 兼容旧引用的过渡导出（供英文师资页在 Wave 5B 切换前无报错编译）
 */
export const MORE_MENTORS_AND_GUESTS: FacultyDirectoryEntry[] = [
  ...DISTINGUISHED_PROFESSORS,
  ...DISTINGUISHED_GUESTS,
];
