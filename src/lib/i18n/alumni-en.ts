import { pinyin } from "pinyin-pro";

const COMPOUND_SURNAMES = new Set([
  "欧阳",
  "太史",
  "端木",
  "上官",
  "司马",
  "东方",
  "独孤",
  "南宫",
  "万俟",
  "闻人",
  "夏侯",
  "诸葛",
  "尉迟",
  "公羊",
  "赫连",
  "澹台",
  "皇甫",
  "宗政",
  "濮阳",
  "公冶",
  "太叔",
  "申屠",
  "公孙",
  "慕容",
  "仲孙",
  "钟离",
  "长孙",
  "宇文",
  "司徒",
  "鲜于",
  "司空",
  "闾丘",
  "子车",
  "亓官",
  "司寇",
  "巫马",
  "公西",
  "颛孙",
  "壤驷",
  "公良",
  "漆雕",
  "乐正",
  "宰父",
  "谷梁",
  "拓跋",
  "夹谷",
  "轩辕",
  "令狐",
  "段干",
  "百里",
  "呼延",
  "东郭",
  "南门",
  "羊舌",
  "微生",
  "公户",
  "公玉",
  "公仪",
  "梁丘",
  "公仲",
  "公上",
  "公门",
  "公山",
  "公坚",
  "左丘",
  "公伯",
  "西门",
  "公祖",
  "第五",
  "公乘",
  "贯丘",
  "公皙",
  "南荣",
  "东里",
  "东宫",
  "仲长",
  "子书",
  "子桑",
  "即墨",
  "达奚",
  "褚师",
]);

const capitalize = (word: string) => {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
};

const toPlainPinyin = (hanzi: string) => {
  const parts = pinyin(hanzi, { toneType: "none", type: "array", mode: "surname" });
  return capitalize(parts.join(""));
};

/**
 * 将中文学员姓名转为「标准拼音 · 中文原名」（如 "Zhao Jinye · 赵金烨"），便于海外教授阅读同时保留原名。
 * - 若姓名本身为纯拉丁字母，直接原样返回；
 * - 若姓名已同时包含汉字与英文/拼音（如 "何锋锋 He Fengfeng"），直接规整为 "He Fengfeng · 何锋锋" 避免重复拼接。
 */
export const formatAlumniNameEn = (rawName: string): string => {
  const name = rawName.trim();
  if (!name) return "";
  // 非汉字姓名直接保留
  if (!/[\u4e00-\u9fff]/.test(name)) return name;

  const onlyHan = name.replace(/[^\u4e00-\u9fff]/g, "");
  const existingLatin = name.replace(/[\u4e00-\u9fff]+/g, " ").replace(/\s+/g, " ").trim();
  if (/[A-Za-z]{2,}/.test(existingLatin)) {
    return `${existingLatin} · ${onlyHan}`;
  }

  if (onlyHan.length <= 1) {
    return `${toPlainPinyin(onlyHan)} · ${name}`;
  }

  const isCompound = onlyHan.length >= 3 && COMPOUND_SURNAMES.has(onlyHan.slice(0, 2));
  const surnameLen = isCompound ? 2 : 1;
  const surname = onlyHan.slice(0, surnameLen);
  const givenName = onlyHan.slice(surnameLen);

  const surnamePy = capitalize(
    pinyin(surname, { toneType: "none", type: "array", mode: "surname" }).join("")
  );
  const givenPy = capitalize(
    pinyin(givenName, { toneType: "none", type: "array" }).join("")
  );

  const romanized = `${surnamePy} ${givenPy}`.trim();
  return `${romanized} · ${name}`;
};
