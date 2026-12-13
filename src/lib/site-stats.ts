/**
 * 全站项目官方统计口径（单一事实来源 / Single Source of Truth）
 * 所有公开页面统一从此文件引用，避免数据口径分叉。
 *
 * 决策依据：docs/task/MEMO.md D-05
 */

export const SITE_STATS = {
  foundedYear: 2008,
  asOfYear: 2025,
  yearRange: "2008–2025",
  asOfLabel: "截至 2025 年",
  cohorts: 17,
  totalAlumni: 519,
  graduatedAlumni: 459,
  annualEventsLabel: "50+",
  annualIntakeApprox: 30,
  outcomes: {
    overseasStudyRate: "50%",
    domesticStudyRate: "34%",
    careerAndStartupRate: "16%",
    footnote: "数据统计截至 2025 年；去向比例基于历届已结业学员统计。",
  },
} as const;
