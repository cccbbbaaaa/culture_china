# 项目开发待办清单 (Project Development To-Do List)

> **文档说明** ：本清单基于 `FEATURE_LIST.md` 制定，管理项目各阶段开发任务与验收进度。
> **关联决策文档** ：双方确认的关键产品、口径与架构决策统一记录在 [`docs/task/MEMO.md`](./MEMO.md)，执行任务前请先对照确认。
> **当前阶段目标** ：完成 Phase 4 替换旧站前的核心收口（工作区整理、后台术语清理、师资页可扩展优化、全站 SEO、数据口径统一），再按需推进视觉精修与 Phase 5 多语言。
>
> 请在完成每阶段模块更新/代码变更，并通过测试后时，及时更新该文档，并GIT提交代码

## Phase 0: 基础设施初始化 (Infrastructure Setup)

* [x] **项目脚手架搭建**
  * [x] 初始化 Next.js 14+ (App Router) 项目。
  * [x] 配置 Tailwind CSS (录入 `DESIGN_SYSTEM.md` 中的色值与字体)。
  * [x] 安装核心依赖 (`lucide-react`, `shadcn/ui`, `framer-motion`, `zod`).
* [x] **数据库环境准备**
  * [x] 配置 PostgreSQL 数据库连接。
  * [x] 初始化 Drizzle ORM 并建立连接测试（`GET /api/health/db`）。
* [x] **全局布局开发**
  * [x] 实现 **响应式导航栏 (Header)** (磨砂玻璃效果，PC/Mobile 适配)。
  * [x] 实现 **页脚 (Footer)** (包含二维码占位、版权信息)。

## Phase 1: 前端页面骨架 (Frontend Skeleton)

*目标：点击导航栏菜单，能跳转到对应页面，页面有基础的标题和占位符。*

* [x] **首页 (Homepage) 框架**
  * [x] 开发首屏 Hero Banner (预留图片轮播位置)。
  * [x] 搭建 "文化中国介绍"、"近期活动"、"校友师资" 三大板块的容器布局。
* [x] **静态内容页 (Static Pages)**
  * [x] 创建 `(intro)/mission`, `(intro)/purpose`, `(intro)/faculty`, `(intro)/zhou` 等静态页面路由。
  * [x] 实现基础的图文排版组件 (Typography Layout)。
* [x] **列表/聚合页 (List Pages)**
  * [x] 搭建 "学员风采" 列表页骨架 (Grid Layout)。
  * [x] 搭建 "特色活动/课程教学" 资讯流骨架 (Card Feed)。
* [x] **招生页 (Admissions)**
  * [x] 创建招生信息展示页。

## Phase 2: 后端与管理后台 (Backend & Admin)

*目标：管理员可以登录后台，录入一个“外部链接”，并能在数据库中看到。*

* [x] **数据库模型设计 (Schema Design)**
  * [x] 设计 `resources` 表 (用于存储外部文章链接/新闻/活动)。
  * [x] 设计 `alumni` 表 (用于存储学员信息)。
  * [x] 设计 `faculty` 表 (用于存储师资信息)。
* [x] **基础管理后台 (Basic Admin)**
  * [x] 搭建极简的 `/admin` 路由（需简单鉴权）。
  * [x] 开发 **"外部资源录入" 表单** (输入标题、URL、简介、分类)。
  * [x] 开发 **资源列表管理** (增删改查)。

## Phase 3: 数据集成与展示 (Integration)

*目标：前台页面不再显示假数据，而是显示从后台录入的真实（或测试）数据。*

* [x] **首页数据联调**
  * [x] 首页 "近期活动动态" 对接数据库查询。
* [x] **列表页数据联调**
  * [x] "学员风采" 对接数据库，实现按期数筛选。
  * [x] "特色活动/课程教学" 对接 `resources` 表，实现外链跳转。
* [x] **动态组件优化**
  * [x] 优化卡片组件 (Resource Card) 的视觉样式（阴影、Hover 效果）。

## Phase 4: 视觉打磨与优化 (Polish)

> **审查时间**：2026-04-03，通过无头浏览器截图全站所有页面进行视觉审查，发现以下问题，按优先级排列。
> **并行开发说明**：各 Task 之间基本无依赖，可分配给不同 agent 并行执行，但注意下方文件冲突说明。

---

### Git Checkpoint 协议（所有 sub-agent 必须遵守）

每个 agent 在完成任务前**必须**执行以下步骤，严禁跳过：

```bash
# 1. 修改完成后先做类型检查，确保无 TS 错误
pnpm typecheck

# 2. 类型检查通过后，创建原子 commit（一个 Task 一个 commit）
git add <涉及的文件>
git commit -m "<type>: <中文描述>"

# commit message 规范（参考已有历史）：
# fix: 清除特色活动页面开发者注释
# fix: 统一学员风采无照片卡片样式
# fix: 优化师资嘉宾页面布局与分组标题
# feat: 补全全站 SEO metadata
# fix: 优化首页移动端 Hero 副标题字号
```

**重要原则**：
- 修改前先 `git status` 确认当前工作区状态；若工作区非干净，需明确本 Task 涉及文件，并确保只暂存当前任务相关改动
- 每次只提交本 Task 涉及的文件，不捎带无关改动
- 若 `pnpm typecheck` 失败，修复后再提交，**不得带着 TS 错误提交**
- Task D 体量大（18个文件），建议分两次 commit：先 `layout.tsx`，再所有 page 文件

**发布推进规范（新增，替换旧站前严格执行）**：
- **线上预览/验收地址**：`https://new.ccsper.com/`
- **真实渲染优先（见 `MEMO.md` D-07）**：确认优化点与修改前后验收，必须结合线上真实渲染效果判断（后续配合 Codex Computer Use 浏览并截图），不得仅看源码臆测
- 以“一个完整部分 / 一个可独立验收的子任务”为最小交付单位推进，不并行堆积多个未发布改动
- 每完成一个完整部分后，必须按顺序执行：`typecheck` → `commit` → `push` → 等待部署完成 → 线上页面真实渲染验收（Desktop + Mobile）
- 每次准备 `push` 前，必须同步更新 `docs/task/TODO.md` 中本次任务的勾选状态、执行说明与新增发现；TODO 更新应与代码改动同批提交
- 除非明确决定下线，现有公开页面、导航入口与路由一律保留；未完成页面优先改造成体面的“待建设 / 待开发”状态页，而不是直接删除或隐藏
- 只有在**部署成功**且**前端页面验收无明显问题**后，才进入下一个部分
- 若部署失败或页面验收发现问题，必须优先在当前部分内修复并重新发布，不得带着已知问题切到下一个 Task
- 涉及 UI 的 Task，验收至少包含对应页面的桌面端 + 移动端检查；必要时补截图留档
- 若一个 Task 体量过大，应先拆成多个“可独立发布的小部分”，每一部分都遵守上述发布节奏

**文件冲突警告**：
- `src/app/intro/faculty/page.tsx` 同时被 **Task C**（布局调整）和 **Task D**（添加 metadata）修改
- 解决方案：Task C 执行完 commit 后，Task D 再 pull/rebase 并在同文件追加 metadata，或由同一 agent 串行完成这两个文件

---

### 推荐执行顺序与当前进度总览

> 关键背景与待拍板决策见 [`docs/task/MEMO.md`](./MEMO.md)。

**已完成项（Phase 4 已落地）**
- [x] **Task A** — 清除公开页面开发者注释
- [x] **Task B** — 学员风采无照片卡片视觉统一
- [x] **Task E** — 首页移动端 Hero 副标题优化
- [x] **Task F** — 工程稳定性修复（Tailwind typo + `typecheck` 脚本）
- [x] **Task G（主体）** — 保留「课程介绍」入口并升级为“持续建设中”公开页
- [x] **Task H（部分）** — 累计学员总数统一按 `519` 落地

**接下来推荐执行链路**

**Wave 0（收口基线、环境安全 & 决策确认，必须最先完成）**
- [x] **Task 0 — 本地工作区与分支收口**
  - 已保留 `src/app/page.tsx`、`src/app/activities/page.tsx` 两处实质改动，清理 40+ 文件无意义末尾换行符 diff，将 `.playwright-cli/` 与 `output/` 加入 `.gitignore`，并同步推送本地 commit。
- [x] **Task 0.5 — 开发环境与生产数据库/存储分离（P0，工程安全前置）**
  - 已落地 `docker-compose.dev.yml`（本地 Docker PostgreSQL 5433 端口）、`scripts/restore-dev-db.ts`（`pnpm db:dev:up` / `pnpm db:dev:sync`）、`.env.local` 隔离配置以及数据库/存储防误连护栏，并验证 `/api/health/db` 仅连 `127.0.0.1:5433/culture_china_dev`。
- **线上真实渲染盘点 & 决策确认（见 `MEMO.md` D-07 ~ D-09）**
  - [x] 已于 2026-12-13 配合 Codex 完成 `https://new.ccsper.com/` 8 个核心页面、Desktop/Mobile 共 21 张真实渲染截图巡检（存档于 `output/site-review/`，无 404/控制台报错），新发现问题已合入 Task I、Task C、Task H 与 Task J。
  - [x] 替换旧站前全部关键决策已在 `MEMO.md`（D-05 ~ D-09）拍板锁死。

**Wave 1（替换旧站前核心质量收口，中低风险、高收益）**
- [x] **Task I — 清理公开页面中的后台/发布术语与分类标签**
  - 已修复首页 `Latest Updates` 分类标签并升级徽章对比度，重写 `/curriculum/overview` 访客公告，清理全部公开列表页中的后台/推文类型/自动同步及实现细节措辞。
- [x] **Task J — 真实渲染视觉缺陷修复（2026-12-13 巡检新增，已通过线上复验并完成 2 项收尾微调）**
  - 已完成首页轮播图宽屏铺满改造、师资墙左右渐隐遮罩（修复 `from-canvas` 合法色值）与触摸暂停、学员风采卡片期数格式统一与有/无照卡片严格 3 行折叠展开、`/activities/*` 补齐面包屑、`/intro` 周老师专栏正式卡片化与图片加载底色占位。
- [x] **Task C — 师资嘉宾页可扩展布局与分组优化**
  - 已抽离共享数据源 `src/lib/faculty-data.ts` 统一首页与师资页名单，采用可扩展响应式网格，拆分为「导师简介 / Featured Mentors」与「更多授课导师与嘉宾 / More Mentors & Guest Speakers」两个独立 Section（彻底纠正原“访问学者”误称）。
- [x] **Task D — 全站 SEO Metadata 补全**
  - 已升级 `src/app/layout.tsx` 全局 `title.template` 与中文 `description`，并补全全部 16 个公开子页的 `metadata`（覆盖全站 17 个公开页面）。
- [x] **Task H（收尾）— 项目数据口径常量化**
  - 已抽离共享常量 `src/lib/site-stats.ts`（`17 期 / 519 / 459 / 50+`，截至 2025 年），移除易引发分母歧义的近似人数并在首页、计划介绍、使命背景、培养宗旨、招生信息统一引用。

- [x] **Task K — 全站备注/说明书式文案彻底清理 & `/favicon.ico` 补齐（2026-12-13 核查收口）**
  - 已地毯式核查全部 17 个公开页与页脚，删除 `/alumni` 顶部随机展示提示框与说明书式副标题、清理 `/curriculum` 外部链接/轻量化/时间轴等 PRD 备注文案、精简各列表页“点击卡片即可跳转”等操作提示、为周老师专栏外链补齐新标签打开，并生成 `public/favicon.ico` 消除默认 404。

**Wave 2（下一步重点：中文版整体视觉精修与正式定稿）**
- [x] **全站整体视觉精修（第一轮系统性打磨已完成，中文版进入定稿复验阶段）**
  - 已全局修复 25 处历史失效类名 `bg-canvas/pure` / `from-canvas/pure` → 合法 `bg-canvas-pure` / `from-canvas-pure`，恢复纯白卡片与 `#FAFAF9` 宣纸底色层次；
  - 已升级 `Header` 为磨砂玻璃导航栏 + 当前路由晨兴红金下划线激活态；
  - 已升级 `PageHeader`（红金细分割线、统一标题字号与顶部留白）与 `Section`（左红书签线 + 思源宋体标题）；
  - 已重构 `/intro/purpose`（去除生硬直角大红横幅，换上新中式暖金书卷引言卡）、`/intro`（双栏概览 + 红金数字快照卡）、`/intro/mission`（舒适行宽书卷引言卡）、`/intro/zhou`（卡片化人物传记）与 `/admissions`（招生对象与亮点双列并排消灭桌面右空、升级公众号卡片）。
- [x] **Task G（后续）— 「课程介绍」正式内容填充**：已按 2025-08 官方手册正式落地十大课程模块（八门必修 + 两大系列讲座）与九项实践育人体系。

**Wave 3（Phase 5：英文版本与中英双语切换，已完成核心上线）**
- [x] **中英双语切换与英文官网（`/en` & `/english`）**：已建成面向海外教授与国际合作者的完整 9 页英文数字介绍站（含首页、计划介绍体系 5 页、185 位自带真实 `bio_en` 的学员风采与届次名录、选拔与影响），Header 固定提供 `EN / 中文` 一键互切，支持直接分享 `/en` 或 `/english`。

**Wave 4（性能优化：中国大陆访问加速与 EdgeOne 缓存治理，2026-12-13 已完成主体 + 实测）**
- [x] **公开页面 ISR / 应用层数据缓存与并发查库**：已新建 `src/lib/cache.ts` 与 `src/lib/cached-queries.ts`，将首页 `/` 与 `/admissions` 升级为 `revalidate = 300` ISR，全站公开列表页与中英文学员风采/届次名录全部接入 300s `unstable_cache` + `Promise.all` 并行查库 + 内存随机洗牌，并在 6 个后台写入入口统一接入 `invalidatePublicCache`（`revalidateTag` + `revalidatePath`）确保后台更新即时生效。
- [x] **图片 WebP 缩略图压缩与 7 天边缘长缓存**：已升级 `/api/media/[assetId]` 支持白名单宽度（`320/480/800/1280`）+ `sharp` 实时 WebP 压缩（线上实测头像从 112 KB 降至 13.8 KB，降幅 **87.7%**，EdgeOne 边缘命中 **0.53s**），路径查库走 1 小时缓存，边缘缓存头升级至 7 天（`s-maxage=604800`）；同步修复 `next.config.mjs` 通配符配置警告。
- [x] **Wave 4 线上实测验收**：Codex 实测证实 `/admissions` 与 `/en` 稳定亚秒级边缘 Hit，媒体 `?w=&fm=webp` 正常命中缓存；同时定位到 `/alumni` 与 `/alumni/profiles` 因 `force-dynamic` 跨洋查库仍存在 4.5–20s 慢响应/超时，转入 Wave 4.5 根治。

**Wave 4.5（加速收尾：学员页全面转 ISR + 前端秒切，见 `MEMO.md` D-13，2026-12-13 已完成）**
- [x] **中英文 `/alumni` 升级为 ISR（300s）+ 0ms 前端「换一批 / Shuffle」**：去除 `force-dynamic` 与 `?refresh=` 服务端重刷，新建 `src/components/alumni/alumni-showcase-client.tsx` 实现亚秒边缘直出与本地即时洗牌。
- [x] **中英文 `/alumni/profiles` 升级为 ISR（300s）+ 0ms 前端届次筛选与分页**：在 `src/lib/cached-queries.ts` 新增单次 SQL 全量目录查询 `getCachedAllAlumniDirectory`，新建 `src/components/alumni/alumni-directory-client.tsx` 实现 0ms 切届与加载更多，同时保留 `?cohort=` URL 同步直达能力。
- [x] **英文首图体积优化与 `ImageLightbox` 英文无障碍标签修复**：将 564 KB `2025-group-photo.png` 转为 54 KB `2025-group-photo.webp`（−90.4%），并为 `src/components/shared/image-lightbox.tsx` 补齐中英文 `locale` 独立无障碍标签。
- [x] **彻底消除 EdgeOne Pages 构建期 Google Fonts 拉取超时**：将 `src/app/layout.tsx` 改为 `next/font/local` 本地托管 `Playfair Display` + `Inter` 变量字体（仅 2 文件 86 KB，取代原 213 个 11 MB `fonts.gstatic.com` 切片请求），并修复 `tailwind.config.ts` / `globals.css` 字体变量映射。

**Wave 5（2025-08 官方手册内容全面升级 — 严格按「中文先行 → 英文同步」执行，见 `MEMO.md` D-11 / D-12）**
- **Wave 5A（中文版先行升级 & 线上调试确认，2026-12-13 已完成并线上复验通过）**
  - [x] **中文页脚补齐官方联络方式**：在 `src/components/shared/footer.tsx` 补齐官方邮箱（`cceeac@zju.edu.cn`）、联系电话（`+86-571-87951539`）与浙江大学紫金港校区地址（基于共享常量 `src/lib/contact-info.ts`）。
  - [x] **中文首页新增「国际评价 / Program Praise」板块**：抽离 `src/lib/program-praise.ts`，在中文首页以 2+3 均衡布局上线 5 位国际权威人士评语（Josette Sheeran、Jonathan Fanton、Robert Zimmer、Rafael Reif、Richard C. Levin）。
  - [x] **中文 `/curriculum/overview` 正式内容落地（完成 Task G）**：抽离 `src/lib/curriculum-data.ts`，正式上线 **10 大课程模块（8 门必修 + 2 系列讲座）** 与 **9 项特色实践活动体系**，彻底替代“整理中”公告态。
  - [x] **中文 `/intro/faculty` 导入 70 人三分组完整名录 & 事实勘误**：保留顶部有照片 Featured Mentors，完整导入 33 位特聘授课教授 + 30 位特邀嘉宾 + 7 位特别缅怀名录（含中文姓名与头衔、周生春专栏直链），修正 `Jose Friedman` → `Josh Friedman`、陈启宗与 `Josette Sheeran` 头衔。
  - [x] **中文统计口径补充学科分布**：在 `src/lib/site-stats.ts` 与 `/intro/mission` 继续严格沿用 17 期 / 519 人 / 459 已结业（50%/34%/16%）主口径，补充社科 39% / 工科 31% / 人文 15% / 理科 14% 学科构成展示。
  - [x] **Wave 5A 推送部署与中文版线上验收**：已通过 Codex 实测验收，并完成首页正圆序号徽章（`f9afd8c`）、移除 Playfair Display 回归经典学术衬线栈（`a942eab`）及全屏视口 Hero 横幅升级（`e01731f`）。
- **Wave 5B（英文版对齐升级 & 官方译文精修，2026-12-13 已完成并线上终验通过）**
  - [x] **修正英文品牌锁排与 Hero 眉标**：重排 `Header` 英文品牌名为 `Morningside Cultural China` / `Scholars Program · Zhejiang University`，Hero 升级全屏视口铺满并修正眉标为 `MORNINGSIDE CULTURAL CHINA SCHOLARS PROGRAM · EST. 2008`（彻底消除原误读），统一全站官方英文表述与西方人名顺序（`Weiming Tu`、`Shengchun Zhou`）。
  - [x] **英文页脚与选拔页同步官方联络方式**：与中文版保持一致，在页脚和 `/en/admissions` 同步呈现邮箱、电话与紫金港校区英文地址。
  - [x] **英文首页同步上线 `Program Praise` 板块**：以 2+3 均衡布局展示 5 位国际前校长/领袖原汁原味的英文评语。
  - [x] **英文版新增 `Curriculum & Experience` 页面（`/en/curriculum`）**：同步中文版 10 大课程模块 + 9 项实践活动体系，接入英文主导航、页脚快捷链接及 `src/lib/i18n/routes.ts` 双向互切映射（`/curriculum/overview` ↔ `/en/curriculum`）。
  - [x] **英文 `/en/intro/faculty` 与 `/en/intro/mission` 全面对齐**：同步启用 70 人三分组完整名录（`Distinguished Professors` 33 / `Distinguished Guests` 30 / `Special Remembrance` 7 + 周老师专栏直链），使命页内化官方手册原文并新增 4 列学科背景分布；同步将全站 ISR 缓存周期提升至 3600s（1 小时）降低冷回源概率。
  - [x] **Wave 5B 推送部署与中英文双语线上终验**：已通过 Codex 对 `https://new.ccsper.com/` 中英 6 桌面页 + 2 移动页（11 张截图）全量核验通过，零溢出、零 404、无 Playfair 残留、双语互切闭环通过。

**Wave 6（双语读者体验质检收口：全站公开页零动态容错 + 英文发布级审校 + 长页快捷导航，2026-12-13 已完成）**
- [x] **全站公开资讯页全面转 ISR + 双语错误兜底**：新增 `src/app/error.tsx` 双语友好重试页与 `src/components/shared/resource-feed-client.tsx` 0ms 前端分页组件；将 `/activities`、`/activities/forum`、`/activities/visits`、`/activities/others`、`/curriculum`、`/curriculum/news`、`/alumni/stories` 共 7 个动态页面全部升级为 `revalidate = 3600` ISR + 查询异常兜底，彻底消除 `/activities` 跨洋查库超时报错。
- [x] **英文版发布级审校与中英招生口径对齐**：明确英文去向统计以 `459` 已结业校友为分母并将罗德/富布莱特学者荣誉独立成句；修复英文首页与培养宗旨 3 处 JSX 漏空格与残留中文水印；修复中文招生面试时间线矛盾并将 `/en/admissions` 严格对齐中文表述；润色 `Lecture Series`、`The Study of Social Behavior`、`Huangzhu Yitan` 与郑宗义教授英文头衔。
- [x] **长页面快捷导航与细节打磨**：为中英文 70 人师资页（按官方手册 P8–P11 三分组）和课程页补齐顶部平滑跳转锚点条；统一英文导航 `Our Mentors`；中文首页优化国际评价中英文姓名间距并修正「师资与社群 / Mentors & Community」副标；学员名录新增当届收录人数提示并收紧首屏留白；英文周老师纪念页明确标注中文外部档案入口。

---

### Task 0 — 本地工作区与分支收口（P0，继续开发前先清理）

**现状**：
- 本地 `main` 分支领先 `origin/main` 2 个 commit（`d911592`、`194dd72`），尚未推送。
- 工作区存在 2 处实质修改：`src/app/page.tsx`（Hero 副标题换行微调）与 `src/app/activities/page.tsx`（副标题文案更新）。
- 另有约 40 余个文件仅存在末尾换行符差异，以及未跟踪目录 `.playwright-cli/`、`output/`。

* [x] 确认保留 `src/app/page.tsx` 与 `src/app/activities/page.tsx` 的本地改动
* [x] 清理无关的末尾换行符 diff，并将 `.playwright-cli/`、`output/` 加入 `.gitignore`
* [x] 同步推送本地已验收 commit，恢复干净工作区后再按发布规范推进后续 Task

---

### Task 0.5 — 开发环境与生产数据库/存储分离（P0，工程安全前置，见 `MEMO.md` D-08 / OD-05）

**问题**：
- 当前项目根目录仅有一个 `.env` 文件，`src/lib/env.ts` 直接读取 `POSTGRES_URL || DATABASE_URL` 与 `SUPABASE_*`，本地开发联调会直接连到生产数据库，存在误写、误删或污染线上数据的风险。

**目标**：
- 本地开发（`pnpm dev` / 本地脚本联调）默认只连接**独立开发库**，与线上生产库完全隔离。
- 提供可复用的开发库初始化与快照同步流程，方便本地安全联调前后台功能。

* [x] 确定开发库与媒体存储隔离方案（本地 Docker PostgreSQL 5433 + 读取沿用线上只读桶、上传隔离独立 Dev Bucket）
* [x] 更新 `env.example` 模板，规范 `.env.local`（本地开发）与生产环境变量隔离（确保密钥文件不入库）
* [x] 跑通开发库建表同步（`drizzle-kit push`）与生产备份数据安全导入脚本（`scripts/restore-dev-db.ts`）
* [x] 为开发环境增加防误连护栏与环境提示（`src/lib/env.ts`、`src/lib/storage.ts`、`/api/health/db`）
* [x] 验证本地 `pnpm dev` + `/api/health/db` + 前后台页面均只读写本地 Docker 开发库，不影响 `https://new.ccsper.com/` 生产数据

---

---

### Task A — 清除开发者注释（P0，立即修复）

**问题**：以下文字是开发阶段的内部注释，直接暴露给了真实用户，需立即清除或替换。

| 文件 | 行号 | 当前内容 | 处理方式 |
|---|---|---|---|
| `src/app/activities/page.tsx` | 40 | `subtitle="展现项目活力与对外交流成果；图片可作为图库入口（当前为骨架占位）。"` | 删除"（当前为骨架占位）"，改为：`"展现项目活力与对外交流成果。"` |
| `src/app/activities/page.tsx` | 44 | Section description `"内容由运维后台「活动媒体管理 · /activities 图库」维护。"` | 删除 description prop |
| `src/app/activities/page.tsx` | 50 | Section description `"已与 external_resources 表对接，可通过后台推文控制展示与排序。"` | 删除 description prop |
| `src/app/curriculum/page.tsx` | 49–54 | `<Section title="课程介绍 / Overview"><Panel>预留：按年份归档课程大纲、师资与阅读清单等。</Panel></Section>` | 整个 Section 块删除（内容未就绪，不应上线） |

**操作方案**：
```
文件：src/app/activities/page.tsx
- 第40行 subtitle 末尾删除 "；图片可作为图库入口（当前为骨架占位）"
- 第44行 <Section> 删除 description prop
- 第50行 <Section> 删除 description prop

文件：src/app/curriculum/page.tsx
- 删除整个 <Section title="课程介绍 / Overview">...</Section> 块（约第49–55行）
```

* [x] 修复 `src/app/activities/page.tsx` 3处开发注释
* [x] 删除 `src/app/curriculum/page.tsx` 中 "课程介绍/Overview" 空白占位 Section

---

### Task B — 学员风采卡片视觉统一（P1）

**问题**：有照片与无照片学员的卡片样式差异过大，形成明显视觉割裂感。
- 有照片卡片：实线边框 `border-stone`、大图、`text-xl` 姓名，显得正式
- 无照片卡片：虚线边框 `border-dashed`（像占位符）、`text-sm` 姓名、整体像未完成状态

**文件**：`src/components/alumni/alumni-card-list.tsx`，第108–151行（noPhotoCards 渲染部分）

**操作方案**：
```
将无照片卡片的样式从"占位符风格"改为"正式列表风格"：
- border-dashed border-stone → border border-stone/60（实线，略淡）
- text-sm font-medium → text-base font-serif font-semibold（与有照片卡片姓名字号接近）
- text-xs → text-sm（期数/专业信息字号）
- p-4 → p-5（增加内边距，提升质感）
```

同时，`src/app/alumni/profiles/page.tsx` 第66行 Section description：
```
"有照片学员优先展示；无照片学员会统一排列在列表底部（不影响入库）。"
→ 删除此 description（技术性说明，非用户信息）
```

* [x] 优化无照片学员卡片样式，与有照片卡片视觉档次一致
* [x] 删除学员风采页面中面向开发者的 Section description

---

### Task C — 师资嘉宾页面优化（P1，按 `MEMO.md` D-06 执行）

**现状与修正后的背景**（2026-12-13 更新，见 `MEMO.md` D-06；已通过线上真实截图复核）：
- **首页**（`src/app/page.tsx`）已经使用 `FacultyCarousel`（`src/components/alumni/faculty-carousel.tsx`）实现**横向自动滚动的师资墙**（实测发现左边缘存在文字硬裁切问题，归入 Task J 一并处理）。
- **师资嘉宾页**（`src/app/intro/faculty/page.tsx`）线上实测为 5 位有照片导师（桌面 3+2 网格、移动端单列）+ 14 位纯文字授课导师与嘉宾（桌面 2 列卡片，涵盖学界与业界，**并非“访问学者”**），两者之间**完全没有二级分组标题**，访客无法区分两组结构；数据库 `src/db/schema.ts` 已预留 `faculty` 表，后续上线再按需打通。
- **关键前提**：导师人数**不会固定为 5 人**，后续还会持续新增，因此**不能**采用“写死 5 人末行特殊居中”的方案，布局必须支持任意人数自然扩展。

**当前待解决问题**：
1. 保持可扩展响应式网格，确保新增导师后自然排布且视觉平衡。
2. Section description `"部分导师简介。"` 过于简陋，需改写为用户友好说明。
3. 有照片导师简介与下方 14 位授课导师/嘉宾名录缺乏清晰分组标题（使用客观准确的称呼，如「导师简介 / Featured Mentors」+「更多授课导师与嘉宾 / More Mentors & Guest Speakers」）。
4. 抽离共享静态配置文件，让首页 `FacultyCarousel` 与 `/intro/faculty` 共用同一份数据源，避免长期不同步。

* [x] 确认 `/intro/faculty` 展示形态、分组称呼与共享静态数据源方案（见 `MEMO.md` D-06）
* [x] 保持/优化导师可扩展网格布局，支持任意人数动态扩展（不针对 5 人硬编码）
* [x] 改写 Section description 为用户友好文字（如：“以下为部分授课导师简介，点击姓名可查看更多公开资料。”）
* [x] 为下方纯文字名录添加准确分组标题（如 `更多授课导师与嘉宾 / More Mentors & Guest Speakers`，避免误称“访问学者”）
* [x] 抽离共享静态数据源（`src/lib/faculty-data.ts`），统一首页 `FacultyCarousel` 与 `/intro/faculty` 名单

---

### Task D — 全站 SEO Metadata 补全（P2）

**现状**（已核实）：
- `src/app/layout.tsx:40` 已有全局 metadata：`title: "晨兴文化中国人才计划"`，`description: "Morningside Cultural China Scholars Program"`
- 缺少 `title.template`，导致子页面 title 无法自动拼接站点名
- description 为纯英文，与中文优先策略不符
- 经 `find src/app -name "page.tsx"` 实际清点，**当前公开页面共 17 个**；其中 `课程介绍` 页暂时保留，待后续补齐正式内容

**第一步：升级 `src/app/layout.tsx` 全局 metadata**

```typescript
export const metadata: Metadata = {
  title: {
    default: "晨兴文化中国人才计划",
    template: "%s | 晨兴文化中国",   // 子页面自动拼接
  },
  description: "浙江大学晨兴文化中国学者计划——培养秉承中华文化之精神、具有全球视野的未来社会领袖人才。",
  icons: { icon: "/images/branding/icon.svg", shortcut: "/images/branding/icon.svg", apple: "/images/branding/icon.svg" },
};
```

**第二步：各公开页面 metadata matrix（执行时逐行补全）**

| 文件路径 | title（填入 template %s 位） | description |
|---|---|---|
| `src/app/page.tsx` | （首页用 default，无需 title） | 同全局 |
| `src/app/intro/page.tsx` | `计划介绍` | 了解浙大晨兴文化中国学者计划的使命、课程与师资体系。 |
| `src/app/intro/mission/page.tsx` | `使命背景` | 项目发起历史、核心使命与培养理念。 |
| `src/app/intro/purpose/page.tsx` | `培养宗旨` | 以文化为纽带，培养兼具人文底蕴与全球视野的青年领袖。 |
| `src/app/intro/faculty/page.tsx` | `师资嘉宾` | 常驻导师与历届访问学者名录。 |
| `src/app/intro/zhou/page.tsx` | `周老师专栏` | 周生春教授专栏文章与讲座精选。 |
| `src/app/alumni/page.tsx` | `学员风采` | 各期学员风采与校友故事。 |
| `src/app/alumni/profiles/page.tsx` | `各期学员` | 按届次浏览历届文化中国学员名录。 |
| `src/app/alumni/stories/page.tsx` | `校友故事` | 校友随笔、访谈与专栏精选。 |
| `src/app/activities/page.tsx` | `特色活动` | 年度论坛、访学交流等特色活动回顾。 |
| `src/app/activities/forum/page.tsx` | `年度论坛` | 文化中国年度论坛历届回顾与精选推文。 |
| `src/app/activities/visits/page.tsx` | `访学交流` | 国内外访学交流活动精彩瞬间。 |
| `src/app/activities/others/page.tsx` | `其他活动` | 文化中国系列其他主题活动。 |
| `src/app/curriculum/page.tsx` | `课程教学` | 历届课程新闻场记与精选讲座。 |
| `src/app/curriculum/news/page.tsx` | `新闻场记` | 课程活动记录与新闻推文。 |
| `src/app/curriculum/overview/page.tsx` | `课程介绍` | 文化中国课程体系介绍。 |
| `src/app/admissions/page.tsx` | `招生信息` | 报名条件、招生流程与时间安排。 |

> Admin 路由（`src/app/admin/**`）无需配置公开 metadata，跳过。

* [x] 升级 `src/app/layout.tsx`：添加 `title.template`，description 改为中文
* [x] 按 matrix 为公开页面补全 `export const metadata`

---

### Task E — 首页移动端 Hero 副标题优化（P2）

**问题**：Hero 副标题 "培养秉承中华文化之精神、具有全球视野的未来社会各界领袖人才" 在移动端（390px）换行效果差，文字过密。

**文件**：`src/app/page.tsx`，约第142行

**操作方案**：
```
方案1：缩短文字为 "培养具有全球视野的未来社会领袖人才"
方案2：保持原文，但在移动端隐藏（hidden sm:block）
方案3：给 <span> 添加 text-base sm:text-lg 调整移动端字号
```
推荐方案3，不删减内容，仅调整字号。

* [x] 优化首页移动端 Hero 副标题的可读性

---

### Task F — 工程稳定性修复（P2，当前 worktree 已完成）

**问题来源**：代码 review 发现 2 处 Tailwind 类名 typo，以及 `typecheck` 对增量缓存较敏感。

> 说明：以下 3 项在当前工作树已落地；后续若拆分提交、回滚或 cherry-pick，需同步修正文档状态。

* [x] 修复 `src/app/activities/others/page.tsx` 分页容器中的 `justify-between` typo
* [x] 修复 `src/app/curriculum/page.tsx` 卡片头部中的 `justify-between` typo
* [x] 调整 `package.json` 中的 `typecheck` 脚本为 `tsc --noEmit --incremental false`，降低对 `tsconfig.tsbuildinfo` 增量缓存的依赖

---

### Task G — 处理未完成栏目“课程介绍”的发布策略（P0，替换旧站前必须决策）

**问题**：
- `src/app/curriculum/overview/page.tsx` 仍然是公开可访问的未完成页面，需要从“裸占位文案”升级为体面的待建设页
- `src/components/shared/header.tsx` 的桌面/移动端导航仍然都暴露了 `课程介绍` 入口
- 这意味着虽然主 `curriculum` 页里的空白 Section 已删除，但该栏目仍需以“保留入口、优化呈现”的方式继续对外承接访问

**涉及文件**：
- `src/app/curriculum/overview/page.tsx`
- `src/components/shared/header.tsx`

**当前策略**：
- 课程介绍栏目先保留，不从导航中移除
- `src/app/curriculum/overview/page.tsx` 继续保留独立路由
- 当前页面作为官网公开版本的一部分继续对外展示，并明确标记为“待建设 / 持续建设中”
- 后续在现有公开页面基础上持续补齐正式内容与 metadata，保持栏目持续建设

* [x] 决定 `课程介绍` 当前策略：保留栏目与入口，并以公开版本持续建设
* [x] 保留 Header 中 `课程介绍` 导航入口
* [x] 保留 `/curriculum/overview` 独立页面路由
* [x] 将 `课程介绍` 页面优化为可公开访问的“待建设”状态页
* [x] 在当前公开页面基础上持续补齐 `课程介绍` 的正式内容与 metadata

---

### Task H — 统一全站项目数据口径（P1，发布前必须校对）

**问题**：当前公开页面中的核心数字口径不一致，容易在替换旧站后被用户直接发现。

**已处理 / 待跟进项**：
- `[已统一]` `src/app/page.tsx`、`src/app/intro/purpose/page.tsx`、`src/app/admissions/page.tsx` 中累计学员总数已统一按 `519` 处理
- `[当前基线]` `src/app/intro/page.tsx`、`src/app/intro/mission/page.tsx` 与 `src/app/admissions/page.tsx` 线上实测现使用 `17 期 / 519 / 459` 这一组口径
- `[2026-12-13 巡检发现]` `src/app/intro/page.tsx` 下方去向近似人数为 `260 + 176 + 83 = 519`（与累计总数 519 相同，而非已结业 459），需明确去向比例的分母口径与统计截至日期
- `[待长期收口]` 若后续仍需频繁展示统计数字，建议抽成共享常量，避免再次出现页面分叉

**建议做法**：
- 先以旧官网/官方材料确定唯一口径（含去向统计分母与统计日期）
- 修正文案后，尽量抽到共享常量或内容配置，避免后续再次漂移

> 当前补充说明：用户已明确官方累计学员数按 `519` 处理，首页、培养宗旨、招生信息中的旧口径已完成替换。

* [x] 确认官方口径：培养期数、累计学员、已结业人数、升学/职业去向比例及分母/统计日期（见 `MEMO.md` D-05）
* [x] 统一首页、培养宗旨、招生信息等页面中的累计学员总数为 `519`
* [x] 将复用统计抽到共享常量 `src/lib/site-stats.ts`，全站 5 个页面统一引用，移除易产生歧义的近似人数

---

### Task I — 清理公开页面中的后台/发布术语与分类标签（P1，2026-12-13 巡检升级）

**问题**（已通过 `https://new.ccsper.com/` 真实截图核实）：
1. **内部发布与路由术语外泄（最突出）**：`src/app/curriculum/overview/page.tsx` 虽然视觉卡片已成型，但文案通篇使用“公开版本已开放”、“导航入口与独立路由继续开放”、“不做下线或跳转处理”、“避免看到空白模块或开发占位文案”等面向开发/产品团队的策略用语。
2. **后台同步措辞暴露**：`src/app/activities/forum/page.tsx` 明确写有“后台将按推文类型‘活动-年度论坛’自动同步”；其他同类列表页（`visits` / `others` / `curriculum/news` / `alumni/stories`）也需逐一复查清理。
3. **首页分类标签过长且对比度过低**：`src/app/page.tsx` 的 `Latest Updates` 卡片虽显示中文，但为内部多级分类名（如 `课程-课程回顾/新闻场记`、`活动-其他活动`），与 `/activities` 的短标签不统一，且浅色文字在浅底上对比度过低难以辨认。
4. **其余偏实现细节的访客文案**：`src/app/alumni/profiles/page.tsx` 页头写有“每次加载 6 个”（实测第 17 期仅 5 张卡无更多按钮）；`src/app/admissions/page.tsx` 招生回顾导语“同步公众号招生活动推文”可改得更自然。

**操作方案**：
- 重写 `/curriculum/overview` 为简短、体面的官方整理进度说明 + 现有课程教学/新闻场记入口 + 后续待上线内容预告，彻底删除开发/发布策略措辞
- 首页动态标签统一改为前台简短分类名（如“课程回顾”“年度论坛”“访学交流”“其他活动”，复用/对齐 `/activities` 规则）并提高标签文字对比度
- 清理 `activities/*`、`curriculum/news`、`alumni/stories`、`alumni/profiles`、`admissions` 中面向后台或实现细节的说明文案

* [x] 重写 `/curriculum/overview` 文案，清除所有“公开版本 / 独立路由 / 下线 / 开发占位”等发布策略术语
* [x] 首页最新动态标签改为简短前台文案并提高颜色对比度，与活动页统一
* [x] 清理公开页面中“后台 / 推文类型 / 自动同步 / 每次加载 6 个”等实现细节措辞
* [x] 逐页复查公开页首屏说明，确保不再泄露管理后台与研发语境

---

### Task J — 真实渲染视觉缺陷修复（P1，2026-12-13 线上巡检新增）

> **来源**：2026-12-13 通过 Codex 浏览 `https://new.ccsper.com/` 抓取 Desktop (1440×900) 与 Mobile (390×844) 21 张截图后直接核验发现。可按页面拆为 1–2 个独立发布单元执行。

**已确认问题清单**：
1. **首页 Hero 下方轮播图大面积留白**（`home-desktop.png` / `home-mobile.png`）：
   - 桌面端轮播卡片左右出现大块灰白边，移动端照片上方出现大片空白（疑似固定高度容器配合 `object-contain` 导致），影响首屏观感。
2. **首页师资墙横向滚动左边缘硬裁切**（`home-desktop-community.png` / `home-mobile-community.png`）：
   - `FacultyCarousel` 自动滚动时，左侧边缘直接裁断导师姓名与头衔（实测“杜维明”被切为“维明”、“佛燕京学社前社长”）；移动端单屏仅见约两位导师且浏览方向提示较弱。
3. **学员风采卡片细节与高度不齐**（`alumni-profiles-desktop-cards.png`）：
   - 有照片与无照片卡片的期数格式不统一（有照片为 `17 期 英语`，无照片为 `第 17 期 · 机器人工程`）；
   - 有照片卡片因左侧配图导致文字右移，与下方无照片卡片阅读起点错位，且超长简介会把整行拉高导致同排短简介卡片下方大片留白。
4. **内页页头面包屑与占位边框不统一**（`activities-forum-desktop.png` / `intro-desktop-outcomes.png`）：
   - `/activities/forum`（及同类子页需一并检查）缺少顶部面包屑，标题高度与 `/activities`、`/intro`、`/curriculum/overview` 节奏不一致；
   - `/intro` 底部「资料与专栏」中的“周老师专栏”仍使用 `border-dashed` 虚线边框，视觉上像未完成占位框。
5. **首屏图片解码过渡空白**：
   - 活动图库与导师/学员肖像在首次加载解码前短暂呈现无解释空白区域，缺少骨架屏或柔和底色占位。

* [x] 优化首页轮播图容器比例与适配方案（消除桌面左右白边与移动端顶部空白，同时避免合影人物被误裁）
* [x] 为首页师资墙横向滚动补充左右渐隐遮罩与更清晰的浏览/暂停交互提示，解决边缘文字硬裁切
* [x] 统一学员风采有/无照片卡片的期数格式，优化长简介截断/展开与卡片视觉对齐
* [x] 补齐 `/activities/*` 等内页缺失的面包屑导航，并将 `/intro` 底部“周老师专栏”改为正式实线卡片样式
* [x] 为首屏活动图库与肖像图补充柔和占位/加载过渡，避免解码前出现空白块

---

### Phase 4 其他项（持续推进）

* [ ] **视觉精修**
  * [ ] 替换所有占位图片为高质量素材。
  * [ ] 调整字间距、行高，落实 "新中式" 留白设计。
  * [ ] 添加微交互动画 (Framer Motion)。
  * [ ] 统一公开页面首屏层级：为 `intro / alumni / curriculum / activities / admissions` 建立一致的 PageHeader 间距、标题字号与副标题宽度规则。
  * [ ] 师资嘉宾页编排优化见 Task C，不在此处重复维护独立子清单。
  * [ ] 优化首页与内页的品牌连续性：将首页的红色品牌氛围、衬线标题语言和高光细节，延续到至少 2 个核心内页。
  * [ ] 首页移动端首屏优化见 Task E；其余页面移动端体验问题在此处统一收口，不再重复拆分首页子项。
  * [ ] 增加页面段落节奏控制：收紧部分内页顶部留白，统一 Section 间距，避免“标题区过高、首屏内容过晚出现”。
* [ ] **SEO 与 性能**
  * [ ] 配置 Metadata (Title, Description)。← 见 Task D
  * [ ] 检查图片加载性能 (Image Optimization)。
  * [ ] 为首页、师资页、学员页、活动页建立截图验收基线（Desktop + Mobile），作为后续视觉回归标准。

---

## Phase 5: 英文版本与中英双语切换 (Internationalization / i18n)

> **定位与决策**：见 [`docs/task/MEMO.md`](./MEMO.md) D-10（面向海外教授的官方英文数字介绍手册，隐藏纯中文微信实时资讯流）。

* [x] **双语路由与切换器**：搭建 `/en/**` 英文路由树 + `/english` 308 永久重定向；桌面与移动端 Header 固定提供 `EN / 中文` 切换按钮并按对应路由智能互切，Footer 与 `document.documentElement.lang` 自动同步
* [x] **静态页面英文版**：完成 `/en`、`/en/intro`、`/en/intro/mission`、`/en/intro/purpose`、`/en/intro/faculty`、`/en/intro/zhou`、`/en/admissions` 全部核心页面信达雅精译与英文排版
* [x] **动态数据双语适配**：对接数据库 185 位自带真实 `bio_en` 的学员风采与按届名录（`/en/alumni`、`/en/alumni/profiles`），实现 96 个浙大专业全量英文映射（`src/lib/i18n/majors-en.ts`）与中文姓名「标准拼音 · 汉字」格式化（`src/lib/i18n/alumni-en.ts`）
* [x] **英文版 SEO 配置**：配置 `/en/layout.tsx` 独立英文 `metadata`、`title.template`、`hreflang` 及全部英文子页独立 `metadata`
* [x] **线上双语复验**：已通过 Codex 完成 `https://new.ccsper.com/en` 与 `/english` 9 页 Desktop + Mobile 真实渲染验收，并即时修复英文首页 `<title>` 后缀、过滤 4 条非英文占位 `bio_en`、去除重复拼音姓名及为 `/en/alumni` 接入简介展开功能
* [x] **Wave 7 首屏加载极速优化与 LOGO 稳定性根治**：
  * 将 101 KB 内嵌 JPEG+`<pattern>`+`mix-blend-mode` 的 `icon.svg` 替换为 11 KB 原生透明 `public/images/branding/icon.png` 并加 `priority`，彻底根治 Safari/Chrome 顶部 LOGO 偶发空白失效；
  * `PageEnter`、`HeroCarousel`、`AlumniCardList` 全面去 `framer-motion` 改纯 CSS 动画，消除首屏 `opacity:0` 等待 JS hydration 与 1.7s 缓动阻塞，公开页 First Load JS 降至 ~96–113 kB；
  * 首页 5 位导师 PNG（1.52 MB）转为 Retina 高清 WebP（89 KB，-94%）；在 `next.config.mjs` 为 `/images/:path*` 配置 30 天 EdgeOne CDN + 1 天浏览器 `Cache-Control`；移除非首屏轮播图 `priority` 与 Header/Footer 全量并发 `prefetch`；
  * 微调中英文首页红幅底部留白带（`h-12 sm:h-14 lg:h-16`），略微增高红幅画幅同时保持首屏不露轮播边缘。
* [x] **Wave 7.5 全站公开页 100% 纯静态直出 + 全局跳转加载动效**：
  * 将 `/`、`/alumni*`、`/activities*`、`/curriculum*`、`/admissions`、`/en/alumni*` 全部转为纯静态预渲染（`initialRevalidateSeconds: false`），彻底消除 EdgeOne 冷节点调用云函数跨洋连美国库引发的 12–30s 导航卡死，所有板块点击均由静态 CDN 0.13–0.21s 直出；同步在 `src/lib/db.ts` 补齐 `connect_timeout: 15` 与 `max: 5`，并在 `invalidatePublicCache` 预留 `EDGEONE_DEPLOY_HOOK_URL` 自动静默重建能力；
  * 新增全局顶部晨兴红金渐变路由进度条与延迟加载胶囊（`src/components/shared/navigation-progress.tsx`）以及中英双语路由骨架屏（`src/app/loading.tsx`、`src/app/en/loading.tsx`）；
  * 调整导航栏「首页」右侧视觉间距（`mr-3.5`），使其与四字带下拉箭头菜单项间距协调平衡。
  * 将 `/api/media/[assetId]` 媒体代理 CDN 边缘缓存延长至 30 天（`s-maxage=2592000, stale-while-revalidate=31536000`，浏览器缓存 7 天），路径查库缓存同步延长至 30 天。
  * 修复公开学员查询严格遵守 `allowBio`/`allowPhoto` 隐私开关；完成 EdgeOne Deploy Hook (`EDGEONE_DEPLOY_HOOK_URL`) 生产配置并将 `invalidatePublicCache` 改为 `await` + 4s 超时兜底，防止 Serverless 云函数返回前截断自动重建 POST。

*注：具体每个板块的设计细节（如具体的排版样式、交互特效）将在开发过程中根据实际素材进行迭代。*
