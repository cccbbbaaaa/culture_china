/**
 * 师资与特邀嘉宾共享双语静态数据源
 * Shared bilingual static data source for homepage FacultyCarousel and faculty directory pages.
 *
 * 新增导师时直接在此文件追加条目即可，中英文首页师资墙与师资嘉宾页会自动同步扩展。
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
    nameEn: "Ronnie C. Chan",
    shortTitle: "香港恒隆集团主席",
    shortTitleEn: "Honorary Chair, Hang Lung Group",
    bio: "香港恒隆集团主席，亚洲协会理事长",
    bioEn: "Honorary Chair of Hang Lung Group; Co-Chair Emeritus of the Asia Society",
    img: "/images/people/faculty_portrait/chenqizong.png",
    url: "https://zh.wikipedia.org/wiki/%E9%99%B3%E5%95%9F%E5%AE%97",
    urlEn: "https://en.wikipedia.org/wiki/Ronnie_Chan",
  },
  {
    name: "杜维明",
    nameEn: "Tu Weiming",
    shortTitle: "哈佛燕京学社前社长",
    shortTitleEn: "Former Director, Harvard-Yenching Institute",
    bio: "哈佛燕京学社前社长，美国人文与科学院院士",
    bioEn: "Professor Emeritus at Harvard University; Former Director of the Harvard-Yenching Institute; Fellow of the American Academy of Arts and Sciences",
    img: "/images/people/faculty_portrait/duweiming.png",
    url: "https://zh.wikipedia.org/wiki/%E6%9D%9C%E7%BB%B4%E6%98%8E",
    urlEn: "https://en.wikipedia.org/wiki/Tu_Weiming",
  },
  {
    name: "蒋岳祥",
    nameEn: "Jiang Yuexiang",
    shortTitle: "浙江大学经济学院教授",
    shortTitleEn: "Professor of Economics, Zhejiang University",
    bio: "浙江大学经济学院教授、博士生导师，浙江大学证券与期货研究所所长",
    bioEn: "Faculty Chair of Cultural China (2022–present); Professor & PhD Supervisor, School of Economics, Zhejiang University; Director of the Institute of Securities and Futures",
    img: "/images/people/faculty_portrait/jiangyuexiang.png",
    url: "https://baike.baidu.com/item/%E8%92%8B%E5%B2%B3%E7%A5%A5/148831",
  },
  {
    name: "梁元生",
    nameEn: "Leung Yuen Sang",
    shortTitle: "香港中文大学教授",
    shortTitleEn: "Professor of History, CUHK",
    bio: "香港中文大学教授，文学院院长",
    bioEn: "Emeritus Professor of History and Former Dean of Arts, The Chinese University of Hong Kong",
    img: "/images/people/faculty_portrait/liangyuansheng.png",
    url: "https://zh.wikipedia.org/wiki/%E6%A2%81%E5%85%83%E7%94%9F",
    urlEn: "https://en.wikipedia.org/wiki/Leung_Yuen-sang",
  },
  {
    name: "郑培凯",
    nameEn: "Cheng Pei-kai",
    shortTitle: "香港城市大学教授",
    shortTitleEn: "Professor, City University of Hong Kong",
    bio: "香港城市大学教授，中国文化中心主任",
    bioEn: "Professor Emeritus and Founding Director of the Chinese Civilisation Centre, City University of Hong Kong",
    img: "/images/people/faculty_portrait/zhengpeikai.png",
    url: "https://baike.baidu.com/item/%E9%83%91%E5%9F%B9%E5%87%AF/10222268",
    urlEn: "https://en.wikipedia.org/wiki/Cheng_Pei-kai",
  },
];

export const MORE_MENTORS_AND_GUESTS: FacultyDirectoryEntry[] = [
  { name: "Jose Friedman", nameEn: "Jose Friedman", title: "普利策奖得主", titleEn: "Pulitzer Prize Laureate" },
  { name: "Fred Schrader", nameEn: "Fred Schrader", title: "欧洲斯宾诺莎奖得主", titleEn: "Spinoza Prize Laureate" },
  { name: "Martin Powers", nameEn: "Martin Powers", title: "美国列文森奖得主", titleEn: "Joseph Levenson Prize Laureate; Professor Emeritus, University of Michigan" },
  { name: "Jonathan F. Fanton", nameEn: "Jonathan F. Fanton", title: "美国人文与科学院前主席", titleEn: "Former President, American Academy of Arts and Sciences" },
  { name: "Patrick O'Brien", nameEn: "Patrick O'Brien", title: "英国科学院院士", titleEn: "Fellow of the British Academy; Professor Emeritus of Global Economic History, LSE" },
  { name: "Hans van Ess", nameEn: "Hans van Ess", title: "德国慕尼黑大学副校长", titleEn: "Vice President & Chair of Sinology, LMU Munich" },
  { name: "尹晓煌", nameEn: "Yin Xiaohuang · 尹晓煌", title: "中美富布莱特讲座教授", titleEn: "Fulbright Distinguished Chair Professor; Professor, Occidental College" },
  { name: "白乐桑", nameEn: "Joël Bellassen · 白乐桑", title: "法国国民教育部汉语总督学", titleEn: "Former Chief Inspector of Chinese Studies, Ministry of National Education of France" },
  { name: "资中筠", nameEn: "Zi Zhongyun · 资中筠", title: "中国社科院美国研究所前所长", titleEn: "Former Director, Institute of American Studies, Chinese Academy of Social Sciences" },
  { name: "钱易", nameEn: "Qian Yi · 钱易", title: "中国工程院院士", titleEn: "Academician, Chinese Academy of Engineering; Professor, Tsinghua University" },
  { name: "刘笑敢", nameEn: "Liu Xiaogan · 刘笑敢", title: "北京师范大学特聘教授", titleEn: "Distinguished Professor of Chinese Philosophy, Beijing Normal University" },
  { name: "李伯重", nameEn: "Li Bozhong · 李伯重", title: "北京大学人文讲席教授", titleEn: "Chair Professor of Humanities, Peking University" },
  { name: "Josette Sheeran", nameEn: "Josette Sheeran", title: "联合国粮农组织前总干事", titleEn: "Former Executive Director, United Nations World Food Programme; Former President, Asia Society" },
  { name: "Charles Conn", nameEn: "Charles Conn", title: "牛津大学罗德学院前院长", titleEn: "Former Warden of Rhodes House & CEO of the Rhodes Trust, University of Oxford" },
];
