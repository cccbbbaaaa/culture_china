/**
 * 课程体系与实践活动共享双语数据源
 * 来源：2025 年 8 月修订版官方项目介绍手册 P5–P7（MEMO.md D-12）
 */

export interface CurriculumModule {
  id: string;
  category: "compulsory" | "lecture";
  pillar: "humanities" | "leadership" | "lecture";
  titleZh: string;
  titleEn: string;
  detailZh?: string;
  detailEn?: string;
}

export interface PracticalExperienceItem {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  highlightZh?: string;
  highlightEn?: string;
}

export const COMPULSORY_MODULES: CurriculumModule[] = [
  {
    id: "01",
    category: "compulsory",
    pillar: "humanities",
    titleZh: "中国经典",
    titleEn: "Chinese Classics",
    detailZh: "系统研读先秦至近世代表性原典，体认中华文明的核心价值与思想脉络。",
    detailEn: "Close reading of foundational Chinese texts to engage the intellectual roots of Chinese civilization.",
  },
  {
    id: "02",
    category: "compulsory",
    pillar: "humanities",
    titleZh: "儒家传统的现代转化与创新",
    titleEn: "Modern Transformation and Innovation of Confucian Traditions",
    detailZh: "在当代全球语境中重审儒家伦理与人文精神，探索传统资源的创造性转化。",
    detailEn: "Examining Confucian ethics and humanistic thought in light of modernity and global dialogue.",
  },
  {
    id: "03",
    category: "compulsory",
    pillar: "humanities",
    titleZh: "世界文明史",
    titleEn: "World Civilizations",
    detailZh: "从比较文明视角考察世界主要文明的演进逻辑、交流互鉴与当代启示。",
    detailEn: "A comparative inquiry into the evolution, intersections, and enduring legacies of world civilizations.",
  },
  {
    id: "04",
    category: "compulsory",
    pillar: "humanities",
    titleZh: "中国历史",
    titleEn: "Chinese History",
    detailZh: "贯通政治制度、社会结构与思想变迁，建立大历史视野下的中国认知。",
    detailEn: "Tracing institutional, social, and cultural transformations across Chinese history.",
  },
  {
    id: "05",
    category: "compulsory",
    pillar: "leadership",
    titleZh: "创造力与领导力：理论导引",
    titleEn: "Creativity and Leadership: Theoretical Instruction",
    detailZh: "探讨公共领导力、创新思维与组织伦理的核心理论框架。",
    detailEn: "Foundational frameworks in ethical leadership, creative problem-solving, and public stewardship.",
  },
  {
    id: "06",
    category: "compulsory",
    pillar: "leadership",
    titleZh: "领导力：实践训练",
    titleEn: "Leadership: Practical Training",
    detailZh: "结合案例研讨、团队协作与现实议题演练，在实践中锤炼组织与担当能力。",
    detailEn: "Applied workshops, collaborative projects, and real-world leadership exercises.",
  },
  {
    id: "07",
    category: "compulsory",
    pillar: "leadership",
    titleZh: "社会分析",
    titleEn: "Social Analysis",
    detailZh: "涵盖中国法制史、国际政治与中国全球战略、社会学、明清经济与现代化问题。",
    detailEn:
      "Chinese Legal History, International Politics and China’s Global Strategy, Sociology, and Late Imperial Economy and the Issues of Modernization.",
  },
  {
    id: "08",
    category: "compulsory",
    pillar: "leadership",
    titleZh: "社会行为研究",
    titleEn: "Social Behaviors: Studies on Social Behaviors",
    detailZh: "从社会心理学与行为研究视角理解群体互动、文化心理与公共决策。",
    detailEn: "Interdisciplinary perspectives on human interaction, cultural psychology, and social dynamics.",
  },
];

export const SERIAL_LECTURES: CurriculumModule[] = [
  {
    id: "09",
    category: "lecture",
    pillar: "lecture",
    titleZh: "礼仪与修养",
    titleEn: "Manners and Etiquette",
    detailZh: "贯通传统礼乐精神与当代国际交往礼仪，涵养君子风度与跨文化从容。",
    detailEn: "Cultivating grace, civic decorum, and cross-cultural poise in scholarly and public life.",
  },
  {
    id: "10",
    category: "lecture",
    pillar: "lecture",
    titleZh: "专题名家讲座",
    titleEn: "Selected Topics",
    detailZh: "围绕人文艺术、科技伦理、国际事务与时代前沿，不定期邀请海内外名家开讲。",
    detailEn: "Invited lectures by distinguished international scholars and leaders on contemporary themes.",
  },
];

export const PRACTICAL_EXPERIENCES: PracticalExperienceItem[] = [
  {
    id: "visits-abroad",
    titleZh: "海内外访学交流",
    titleEn: "Visits Abroad",
    descriptionZh:
      "组织学员赴美国、英国、法国、德国、西班牙、意大利、新加坡以及中国香港、澳门特别行政区开展深度访学。通过与政界人士、企业家、公益组织负责人、知名学者及世界名校同龄人的深度交流，体察各地政治、经济与文化脉动，开拓全球视野。",
    descriptionEn:
      "The Program has organized visits for scholars to multiple countries and regions, including the U.S., U.K., France, Germany, Spain, Italy, Singapore, as well as Hong Kong SAR and Macau SAR, China. Through these visits, scholars gain insights into local politics, economies, and cultures, and broaden their perspectives through in-depth exchanges with politicians, entrepreneurs, NGO professionals, professors, and peers from prestigious universities.",
  },
  {
    id: "philanthropic-activities",
    titleZh: "公益实践",
    titleEn: "Philanthropic Activities",
    descriptionZh:
      "鼓励学员主动发起并深度参与多元公共服务与社会实践，议题涵盖环境保护、教育公平、医疗健康、扶贫助困与文化遗产保护，在服务社会中践行担当。",
    descriptionEn:
      "Scholars are encouraged to both initiate and participate in a wide range of public service activities. These initiatives focus on themes such as environmental protection, educational equity, healthcare, poverty alleviation, and the preservation of cultural heritage.",
  },
  {
    id: "cultural-china-talk",
    titleZh: "文化中国讲坛（Cultural China Talk）",
    titleEn: "Cultural China Talk",
    highlightZh: "“君子不器，德不孤必有邻”",
    highlightEn: "“A true scholar is more than a tool, and a virtuous person is never truly alone”",
    descriptionZh:
      "秉持“君子不器，德不孤必有邻”的核心理念，定期举办面向学员的主题分享与对谈，鼓励学子反思身份认同、价值选择与个人成长体悟，在困惑与探索中彼此照亮、汲取前行力量。",
    descriptionEn:
      "To promote its core principle — “A true scholar is more than a tool, and a virtuous person is never truly alone” — and to encourage the sharing of meaningful personal experiences, the Program regularly hosts The Talk, a forum where scholars reflect on their search for identity, their values, and insights from their personal and professional journeys. The Talk serves as a source of guidance and inspiration, helping scholars navigate through confusion and uncertainty.",
  },
  {
    id: "annual-forum",
    titleZh: "文化中国年度论坛",
    titleEn: "Cultural China Annual Forum",
    descriptionZh:
      "汇聚各领域杰出领袖与怀抱理想、致力于推动社会进步的优秀青年，围绕当代中国与世界面临的重大机遇与挑战展开建设性对话，推动中华优秀传统文化的现代呈现与文明互鉴。",
    descriptionEn:
      "The Forum brings together distinguished leaders from various industries and exceptional young people who are ambitious, talented, and committed to the betterment of Chinese society. It aims to bring proactive and constructive discussions on the grand opportunities and challenges that both China and the globe face today, in the hope of contributing to the innovative transformation of Chinese society, the modern representation of traditional Chinese culture, and thus facilitating mutual conversations among cultures.",
  },
  {
    id: "xinmin-alumni",
    titleZh: "新民校友会",
    titleEn: "Xinmin (To Renew People) Alumni Association",
    descriptionZh:
      "联结历届校友与在校学子的创新交流平台。校友与在校生共同分享成长经验、组织年度聚会并联动校内外资源；依托关联公益基金，校友会亦为项目及校友、在校生自主发起的各类活动提供持续支持。",
    descriptionEn:
      "This is a platform for innovative exchange among scholars, where both alumni and current participants of the Program can share experiences, organize annual events, and leverage resources both on and off campus. Through the affiliated Foundation, members also gain exposure to fundraising and operational practices. The Association provides financial support for various activities organized by the Program, as well as those initiated by alumni and on-campus scholars.",
  },
  {
    id: "internship-career",
    titleZh: "实习与职业发展",
    titleEn: "Internship and Career Development",
    descriptionZh:
      "鼓励学子赴海内外研究机构、企业、政府部门与非营利组织开展实习实践，并提供个性化发展建议、指导与长期生涯规划支持。",
    descriptionEn:
      "Scholars are encouraged to seek internships in foreign or domestic institutes, companies, government units and NGOs. The Program offers personalized advice, instruction, and support for them to make plans and receive training for lifelong career development.",
  },
  {
    id: "reading-of-classics",
    titleZh: "经典会读",
    titleEn: "Reading of Classics",
    descriptionZh:
      "在正式课程之外，学员每月自主组织中西经典研读会，在细读文本与思想交锋中持续涵养人文底蕴。",
    descriptionEn:
      "Apart from curricular training, scholars organize monthly colloquiums to read and discuss classics of the East and West.",
  },
  {
    id: "huangzhu-yitan",
    titleZh: "篁竹一谈",
    titleEn: "Huangzhu Yitan (Affective Conversations by Bamboo)",
    descriptionZh:
      "由学员自主共建与维护的轻松对话平台。时间、地点与主题完全由学子自由发起，在松弛而真诚的交流中探讨彼此关切的公共议题与人生思考。",
    descriptionEn:
      "This is a communicative platform constructed and maintained by scholars themselves. Huangzhu Yitan allows peers to enjoy relaxing exchanges and to share issues of particular interest with each other. The time, venue, and topic are flexible and decided entirely by scholars.",
  },
  {
    id: "world-cafe",
    titleZh: "世界咖啡馆",
    titleEn: "World Café",
    descriptionZh:
      "通过营造平等开放的对话场域，促进跨学科思想碰撞，激发学子的社会责任感与对个体可能性的深度探索。",
    descriptionEn:
      "By creating an environment conducive to conversation and communication, the World Café seeks to promote scholars’ sense of responsibility and foster a deeper and broader understanding of the possibilities of individuals.",
  },
];
