/**
 * 国际权威人士项目评语（单一事实来源 / Single Source of Truth）
 * 来源：2025 年 8 月修订版官方项目介绍手册 P13 Program Praise（MEMO.md D-12）
 */

export interface ProgramPraiseItem {
  id: string;
  authorZh: string;
  authorEn: string;
  roleZh: string;
  roleEn: string;
  quoteZh: string;
  quoteEn: string;
}

export const PROGRAM_PRAISE: ProgramPraiseItem[] = [
  {
    id: "josette-sheeran",
    authorZh: "乔塞特·希兰",
    authorEn: "Josette Sheeran",
    roleZh: "前美国副国务卿 · 亚洲协会荣誉会长",
    roleEn: "Former U.S. Under Secretary of State; President Emerita, Asia Society",
    quoteZh:
      "他们是中国最具智慧的未来青年领袖。这是一个令人振奋的项目，我们期待它不断取得新的成功。这些学子正蓄势待发，成长为明天的世界领袖。",
    quoteEn:
      "(They are) the smartest young Chinese leaders of the future. It’s an inspiring program, and we look forward to its continued success. These scholars are poised to become the world leaders of tomorrow.",
  },
  {
    id: "jonathan-fanton",
    authorZh: "乔纳森·范顿",
    authorEn: "Jonathan Fanton",
    roleZh: "美国人文与科学院前院长",
    roleEn: "Former President, American Academy of Arts and Sciences",
    quoteZh:
      "我可以坦诚地说，他们是我所见过的最令人印象深刻的青年学者群体之一。他们带来了深邃的问题、敏锐的洞察，以及对知识及其推动公共福祉之作用的真挚珍视。事实上，我从他们身上学到的，或许比他们从我这里学到的还要多。",
    quoteEn:
      "I can honestly say that they were among the most impressive groups of young scholars I have ever met. They brought thoughtful questions, keen insights, and a genuine appreciation for knowledge and its role in advancing the common good. In fact, I probably learned more from them than they did from me.",
  },
  {
    id: "robert-zimmer",
    authorZh: "罗伯特·齐默",
    authorEn: "Robert Zimmer",
    roleZh: "芝加哥大学前校长（谨此怀念）",
    roleEn: "Former President, University of Chicago; In Memoriam",
    quoteZh:
      "这个项目确实非常杰出。一如既往，我们发现这些学子才华横溢、求知欲强、善于深思，总能提出既深刻又引人入胜的问题。",
    quoteEn:
      "This program is truly outstanding. As always, we found the scholars to be exceptionally bright, inquisitive, and thoughtful, consistently asking sophisticated and engaging questions.",
  },
  {
    id: "rafael-reif",
    authorZh: "拉斐尔·赖夫",
    authorEn: "Rafael Reif",
    roleZh: "麻省理工学院前校长",
    roleEn: "Former President, Massachusetts Institute of Technology",
    quoteZh:
      "他们是极为聪慧的学生，我非常珍视与他们交流并回答那些发人深省的问题的机会。",
    quoteEn:
      "They are exceptionally bright students, and I valued the opportunity to talk with them and answer their thought-provoking questions.",
  },
  {
    id: "richard-levin",
    authorZh: "理查德·莱文",
    authorEn: "Richard C. Levin",
    roleZh: "耶鲁大学前校长",
    roleEn: "Former President, Yale University",
    quoteZh:
      "我刚刚在耶鲁会见了一群聪颖、充满好奇心且富有感染力的晨兴文化中国学子。他们见识广博，提问精彩，与他们共度的时光令我深感愉悦。",
    quoteEn:
      "I just met with a bright, curious and engaging group of Morningside Scholars on their visit to Yale. They were well-informed and asked excellent questions. I greatly enjoyed my time with them.",
  },
];
