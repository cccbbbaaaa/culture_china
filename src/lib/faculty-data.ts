/**
 * 师资与特邀嘉宾共享静态数据源
 * Shared static data source for homepage FacultyCarousel and /intro/faculty.
 *
 * 新增导师时直接在此文件追加条目即可，首页师资墙与师资嘉宾页会自动同步扩展。
 */

export interface FeaturedMentor {
  name: string;
  /** 首页师资墙展示的简洁头衔 */
  shortTitle: string;
  /** 师资嘉宾详情页展示的完整简介 */
  bio: string;
  img: string;
  url?: string;
}

export interface FacultyDirectoryEntry {
  name: string;
  title: string;
}

export const FEATURED_MENTORS: FeaturedMentor[] = [
  {
    name: "陈启宗",
    shortTitle: "香港恒隆集团主席",
    bio: "香港恒隆集团主席，亚洲协会理事长",
    img: "/images/people/faculty_portrait/chenqizong.png",
    url: "https://zh.wikipedia.org/wiki/%E9%99%B3%E5%95%9F%E5%AE%97",
  },
  {
    name: "杜维明",
    shortTitle: "哈佛燕京学社前社长",
    bio: "哈佛燕京学社前社长，美国人文与科学院院士",
    img: "/images/people/faculty_portrait/duweiming.png",
    url: "https://zh.wikipedia.org/wiki/%E6%9D%9C%E7%BB%B4%E6%98%8E",
  },
  {
    name: "蒋岳祥",
    shortTitle: "浙江大学经济学院教授",
    bio: "浙江大学经济学院教授、博士生导师，浙江大学证券与期货研究所所长",
    img: "/images/people/faculty_portrait/jiangyuexiang.png",
    url: "https://baike.baidu.com/item/%E8%92%8B%E5%B2%B3%E7%A5%A5/148831",
  },
  {
    name: "梁元生",
    shortTitle: "香港中文大学教授",
    bio: "香港中文大学教授，文学院院长",
    img: "/images/people/faculty_portrait/liangyuansheng.png",
    url: "https://zh.wikipedia.org/wiki/%E6%A2%81%E5%85%83%E7%94%9F",
  },
  {
    name: "郑培凯",
    shortTitle: "香港城市大学教授",
    bio: "香港城市大学教授，中国文化中心主任",
    img: "/images/people/faculty_portrait/zhengpeikai.png",
    url: "https://baike.baidu.com/item/%E9%83%91%E5%9F%B9%E5%87%AF/10222268",
  },
];

export const MORE_MENTORS_AND_GUESTS: FacultyDirectoryEntry[] = [
  { name: "Jose Friedman", title: "普利策奖得主" },
  { name: "Fred Schrader", title: "欧洲斯宾诺莎奖得主" },
  { name: "Martin Powers", title: "美国列文森奖得主" },
  { name: "Jonathan F. Fanton", title: "美国人文与科学院前主席" },
  { name: "Patrick O'Brien", title: "英国科学院院士" },
  { name: "Hans van Ess", title: "德国慕尼黑大学副校长" },
  { name: "尹晓煌", title: "中美富布莱特讲座教授" },
  { name: "白乐桑", title: "法国国民教育部汉语总督学" },
  { name: "资中筠", title: "中国社科院美国研究所前所长" },
  { name: "钱易", title: "中国工程院院士" },
  { name: "刘笑敢", title: "北京师范大学特聘教授" },
  { name: "李伯重", title: "北京大学人文讲席教授" },
  { name: "Josette Sheeran", title: "联合国粮农组织前总干事" },
  { name: "Charles Conn", title: "牛津大学罗德学院前院长" },
];
