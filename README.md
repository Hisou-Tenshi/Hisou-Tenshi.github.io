## 比那名居天子的个人主页（Hisou-Tenshi.github.io）

静态博客 / 个人主页项目，基于 GitHub Pages 与纯前端实现。  
仓库地址即站点源码，`main` 分支直接部署。

- GitHub Pages：`https://hisou-tenshi.github.io/`
- 自定义域名（`CNAME`）：`https://hisoutenshi.uk/`
- 域名注册商 / DNS 托管 / 续期入口：见「域名与 DNS 管理（重要备忘）」一节。

### 开源与法律说明

© 2022–2026 緋想天子（GitHub: Hisou-Tenshi），仅限维护者享有权利的原创部分；其他贡献者及权利人保留各自权利。

- **软件**：原创站点软件沿用 [AGPL-3.0](LICENSE)，可依许可复制、修改、分发和商业使用；分发和部署修改版时按许可证保留声明并提供对应源码。
- **内容**：维护者拥有权利并以网站文本形式发布的原创文字**保留所有权利（All Rights Reserved）**，仅按 [CONTENT-LICENSE.md](CONTENT-LICENSE.md) 授予普通浏览、普通链接、独立用户即时会话 AI 阅读及法定例外等有限权限，并附加改编自 `the-shop/mitnc`（MITNC-1.1）的 **No Capture（非捕获）**条款。这里的 NC 指 No Capture 而非 NonCommercial。该政策覆盖 `hisoutenshi.uk`、所有现有及未来子域名（含 `rp-core`、`calling`、`acggrid` 等）及根域名所有现有及未来文件夹/路径（含本仓自建的 `/blogs/`、来自 `cognitive-evolution-engine` 的 `/horizons/` 等），不论源码位于哪个仓库。第三方组件和素材保留其原有许可证，两处加密档案及解密文件由各权利人保留所有权利；已知来源与许可边界见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- **非官方同人**：本站部分内容基于上海アリス幻樂団（ZUN）的東方Project，与官方或其他权利人无隶属、赞助或背书关系。参见[东方二创说明](https://hisoutenshi.uk/terms-and-conditions/#touhou)和[官方二创指引](https://touhou-project.news/guideline/)。
- **下载**：先查文件来源和许可；权利不明时不要下载或复用。仅经权利人许可的临时样本适用个人学习、私下技术交流、非商业、不转发和最迟 24 小时删除的提示，独立许可、授权或法律另有允许的除外。参见[下载声明](https://hisoutenshi.uk/terms-and-conditions/#download-terms)和[侵权/署名反馈](https://hisoutenshi.uk/terms-and-conditions/#feedback)。

公开法律页面（2026-12-25 修订，泛化覆盖所有现有及未来子域名和根域名所有文件夹）：[隐私政策](https://hisoutenshi.uk/privacy-policy/) · [服务条款](https://hisoutenshi.uk/terms-and-conditions/)。

---

## 2026-11 云上博丽神社（当前视觉）

当前公开页面采用确认后的 V3 场景设计，技术栈仍为纯 HTML / CSS / JavaScript，沿用 GitHub Pages 部署。

- Home：固定云天鸟居背景，前景章节正常滚动；顶部导航在 `scrollY=0` 时完全透明、无模糊，滚动至约 500px 内渐黑。Profile 开放排版，Skills 使用原生终端 DOM，项目使用三列 16:9 符卡，说明和链接在展开后展示，章节间为居中的出云式注连绳。
- About：本殿、障子廊下、无支架镜框中的原角色照片、巡礼地图、完整原简介与密码简历。
- Contact：真实挂架关系的绘马、翻面、邮箱／电话复制、原社交入口、信纸转邮件客户端、御神籤。
- Tools：主推 ACGMN-Grid，示例可展开，计算器与 Calling 保留独立入口；`/tools/cellCalculator/` 保留四项原计算及联动。
- Download：木箱、封印御札、展开卷轴与直接下载链接；原密码入口、密文与解密逻辑保留。
- `/sites/`：36 个书签按分类显示，移除「全部」筛选；搜索限定当前分类。无 JavaScript 时通过 noscript 展示所有书签。
- `/blogs/` 收录「雲上手記」。首篇 [2026 阅览年鉴](blogs/2026-yearbook/) 保留独立排版，页面仅收录笔记摘编。
- `/changelog/`：17 条记录（含全部 15 条原记录）存在于 HTML，按蛇腹朱印帐翻页。桌面每折 4 条、平板 2 条、手机 1 条；无 JavaScript 时全部可读。
- Privacy / Terms：分别为结界文档与规约卷轴；保留原章节锚点、目录及打印入口，并分别说明数据处理、软件和内容许可、东方二创、下载及侵权处理。

### 文件分工

- `static/css/root.css`：语义变量、明暗主题、原终端与隐藏剧情的隔离变量。
- `static/css/style.css`：原终端、播放器、灯箱、解密内容、文档等功能样式；已移除上一版重复的神社屋檐卡片层。
- `static/css/scenes.css`：各地点布局、器物、明暗配色、动效与响应式。
- `static/css/shrine-details.css`：全站场景色磨砂导航、首页章节卡片和窄屏目录卷轴。
- `static/js/project-view.js`：静态构建与运行时项目水合共用的符卡渲染器，避免每小时数据刷新覆盖视觉结构。
- `static/js/shrine.js`：目录分类、朱印帐翻页、项目符卡、仙桃、真实神签、绘马复制、信纸 mailto、卷轴展开、返回系统主题及模态焦点管理。
- `static/fonts/shrine-hand.woff2`：霞鹜文楷网页子集（标题及中日文样本）；许可证为 `wenkai-OFL.txt`，字符清单 `shrine-chars.txt`。终端保留原等宽与 HST Display 字体。
- `static/img/shrine/`：确认过的场景材质、仙桃、绘马、御札、注连绳、浮岛与工具示例；`oracles/` 为 128 张原尺寸无损 WebP。
- `static/data/oracles.json`：第 1—128 番与源页的映射：源页 17—148，排除 52、79、117、139。只有点击抽签才载入清单，先展示「第 N 番」小签，点击展开后才请求一张 WebP。

### 日常修改与校验

收藏、日志分别编辑 `static/data/sites.json`、`static/data/changelog.json`；项目文案仍维护 `scripts/fetch-repos.mjs` 的 curated 列表，JSON 和静态兜底应同步。

```bash
node scripts/render-archives.mjs
node scripts/stamp-assets.mjs
node scripts/check-shrine.mjs
node scripts/stamp-assets.mjs --check
```

两处页面密文已在更新解锁后提示文案后重新加密；原解密协议、简历正文和文件入口保留。`vault.js`、`finale.js`、`finale.css` 未修改。明文源文件及密码不得提交。素材研究与署名边界见 `DESIGN-SOURCES.md`。没有新增留言后台、统计、自动播放或实时天气请求；信纸交给邮件客户端，由访客自行发送。

---

## 2026-10 重构备忘（历史架构）

这一版对整个站点做了重写，**下面的旧章节只保留操作流程类信息（BGM 目录规则、Staticrypt 旧方案、部署、DNS），界面/主题相关描述以本节为准。**

设计方向：Apple 产品页式的克制排版（大字号紧字距标题、大面积留白、发丝线分栏、明暗交替的区块底色、克制的滚动入场动效）+《明日方舟：终末地》的「雷霆大字」气质（超重 CJK 标题、等宽大写小字标签、电蓝闪电符号、暗色标本板）。浅色为默认主形态，深色为夜间形态，**不是**「神秘全黑」风格。

性能上的关键改动（这也是当初重构的主要原因）：

| 项目 | 重构前 | 重构后 |
| --- | --- | --- |
| 主页首屏图片体积 | ≈ 12.3 MB（24 张原图立绘 10.7 MB） | ≈ 0.42 MB（全部 WebP） |
| 主页传输总量 | ≈ 18.1 MB | ≈ 0.85 MB |
| 阻塞渲染的第三方请求 | Google Fonts `@import`、APlayer 58 KB、Meting 组件、worldtimeapi | 0 |
| 主页加载动画 | 强制最少停留 3 秒（其他页 1 秒） | 已删除，加载完即可交互 |
| 播放器 | APlayer + Meting（含网易云外链） | 自绘轻量播放器，首次点击才拉歌单与音频 |
| 私密页面 | 整页 Staticrypt 加密（撞密码墙、样式冻结） | 普通页 + 就地解密展开（新增 14 KB 标题字体） |

架构要点：

- `static/css/root.css`：**只放设计变量**（颜色 `--ink/--ink-2/3/4`、底色 `--bg/--bg-band/--card`、强调色 `--accent` 天依蓝 `#66ccff`（浅底文字走 `--accent-deep`）/ 副色 `--pink` 巡音粉 `#ffc0cb` / `--arc` 电蓝、`--grad-arc` 蓝→粉渐变、字体栈、`--fs-*` 字号、`--ease` 缓动、圆角、阴影、`--bolt` 闪电几何）。换主题只改这里。
- `static/css/style.css`：**全部组件**，按编号分节（设计变量 → 基础 → 导航 → 首屏/雷霆大字 → 区块 → 卡片/链接/标签/统计 → 角色跑马灯 → 技能标本板 → 更新记录 → 页脚 → 播放器 → 灯箱 → 文档页 → 404 → 兼容层 → 响应式）。无 `@import`、无远程字体。
- `static/js/script.js`：主题切换（cookie `themeMode`/`themeState`，首屏前由 `<head>` 内联脚本上色，无闪白）、`[data-rv]` 滚动入场、导航滚动态/移动端抽屉、页脚年份、标签页标题彩蛋、角色立绘图灯箱、自绘 BGM 播放器（`preload="none"`，首帧不下载 mp3；歌名按命名约定拆成「标签 + 曲名」，超长时在播放位跑马灯）。**不再有** `worldtimeapi` 请求、FPS 覆盖层、加载遮罩。
- `static/js/vault.js`：页面内「就地解锁」逻辑（见下文“私密内容”一节）。
- 图片：所有位图都在 `static/img/opt/`，来源是 `static/img/` 下的原图。角色缩略图为 `opt/th/thNN.webp`（约 18 KB/张，原图 200 KB–1.6 MB）。
- 字体：`static/fonts/display-900.woff2` 是 **Noto Sans SC Black（SIL OFL 1.1）子集化**后的 90.3 KB 字体（2026-12-25 重建，576 字），覆盖 ASCII 全量、0–9、常用中日标点与全站标题里出现过的字（`static/fonts/subset-chars.txt`），给 `.mega` / `.sec__title` / `.pagehead__title` / `.nf__code` 使用。标题文案增删字后要重新子集化（命令见 `static/fonts/README.txt`；**不要加 `--no-hinting`**，去掉 CFF 微调数据会让 FreeType 自动 hint，在 1x 屏上把字形交叉处的笔画啃出洞）。
- 路径：新页面统一使用**站点根绝对路径**（`/static/css/style.css`），因此子目录页面无需 `../` 前缀。
- 旧文件名 `head.PNG`、`title.png`、`background.PNG`、`mobile-bg.jpg` **仍然保留**：`download/` 页把两张背景图作为公开壁纸直接提供下载，Staticrypt 模板（`template/my_template.html`）也还在引用它们，请不要删除。

第三轮（2026-10-31）修补，三处「交互/排版」细节：

- **大字不再被裁**：`.mega__char` / `.sec__title` / `.pagehead__title` / `.nf__code` 都是「渐变填充 + `background-clip:text`」的独立盒子，盒子按字宽与 `line-height: .94` 算，比字形墨迹窄、矮，于是每个字的右、下各丢一条边（不只是整行最右那个字）。现在统一给这些元素加 `padding` 撑开绘制区域、再用等量负 `margin` 抵消布局；`.mega__latin` 与 `[data-rv="mask"]` 过去用 `clip-path: inset()` 的非法负值做擦除（浏览器会钳到 0，等于永久裁掉右边），已改成不裁边界的写法（透明度 + 字距、`polygon`）。**另有隐藏原因**：字体 woff2 早期用 `--no-hinting` 构建，缺 CFF 微调数据，小尺寸下被自动 hint 啃出洞，见上文「字体」一条。
- **播放位跑马灯 = LED 广告牌**：`::after { content: attr(data-marq) }` 把文本复制一份，整条轨道匀速左移「正好一份」的宽度，于是尾部离开的瞬间头部就从右边接上；只在回到原点时停一次（`@keyframes marq`：0/10% 停 → 90/100% 到位 → 循环）。短标题（不溢出）不滚。
- **右侧章节导航**（`.secnav`，仅首页、>1100px）：静止时每节一根短横，当前节加长加深；hover/focus 时横杠变长、左侧浮出圆角标签。scrollspy 在 `script.js` 末尾的 `initSecnav()` 里，用 `getBoundingClientRect().top` 与视口 42% 线比较，`requestAnimationFrame` 节流。

第四轮（2026-10-31）内容与数据：

- **章节导航的手感**：`.secnav` 改成 `gap: 0`，每一项自己带 `7px / 20px` 的内边距，相邻两项的盒子首尾相接，指针在上下移动时不会掉进 1px 的死区；hover 时显示的是**介于静止短横与当前节长条之间**的中号深灰条（`21px` / `--ink-2`），不再直接跳到当前节的黑色长条。实测沿整条导轨每 1px 采样，hover 命中率 100%。
- **首页数据改为实时抓取**：`static/data/bangumi.json`（看过 / 在看 / 玩过 / 读过四项收藏数）与 `static/data/repos.json`（Projects 卡片）由 `.github/workflows/data.yml` 每小时 :17 跑 `scripts/fetch-bangumi.mjs` + `scripts/fetch-repos.mjs` 生成并自动提交；页面在 `script.js` 末尾的水合代码里读这两个 JSON 填充 `[data-stat]` 与 `.tiles[data-repos]`，抓不到就保留 HTML 里的静态兜底值。访客浏览器**不会**请求 `api.bgm.tv` 或 GitHub API，Token 只存在于仓库 secret `BANGUMI_API` 和本地 `.env`（已 gitignore）。
  - 本地跑：`node scripts/fetch-bangumi.mjs` / `node scripts/fetch-repos.mjs`（读 `.env` 或环境变量，`fetch-repos` 没 token 时退回 `gh api`）。两个脚本都失败安全：请求报错就退出且不覆盖已有 JSON。
  - 改 Projects 列表时手改 `static/data/repos.json` 的 `items`（顺序即卡片顺序），脚本只刷新 stars / 语言 / 时间戳。
  - 收录规则：排除没改动过的 fork（`weclone` / `ustcthesis` / `Clash-for-Mac`）、纯存文件的仓库（`Course-Projects`）、只有日志的仓库（`unideveloplog`）和 profile 仓库；保留有实际改动的 fork（`ACGMN-Grid` 领先上游 81 个提交，`dsh-whale-desktop-launcher` 领先 3 个）。
- **字体子集补全**：上一轮的子集是在统计数字上线之前切的，缺少 `8` 和 `9`，于是这两个字回退到系统字体，看起来比其它数字小一圈、细一档。现在字符集从 118 个扩到 ASCII 全量 + 站点标点 + 全站标题用字（`subset-chars.txt` 795 B，woff2 43.5 KB），用 CDP 的 `CSS.getPlatformFontsForNode` 逐个数字确认全部落在 `Noto Sans SC Black` 上。
- **法律文档重写**：`privacy-policy/` 与 `terms-and-conditions/` 按站点现状重写（隐私 22 节、条款 23 节，均含变更记录，日期 2026-10-31）。删掉了旧 Staticrypt 时代的会员 / 登录 / 服务器端存储 / 跨境传输 / 整套商品销售条款，补上了「没有账号也没有统计」「只有两个主题 Cookie」「页内 vault 的本地加解密」「文件层的 AES-256-CBC 与完整性校验」「BGM 播放器点了才请求」`第三方服务与托管`「版权与第三方素材（東方Project © 上海アリス幻樂団 / ZUN、字体 OFL 1.1 等）」「留存与删除」「未成年」「管辖与适用法律」。
- **about 的公开部分**：只写大类领域和兴趣，完整简历加密放在 `about-us/vault.json`，输入密码就在本页展开。
- **文案去 AI 味**：主页与 contact / tools / 404 / download 的可见文本重写了一遍，清掉「不是…而是…」式强行转折、滥用冒号破折号解释、定义腔、刻意形容词与表演共情；性格台词（「夢と現と交えては…」等）保持原样。法律条款属于格式文本，不在这次重写范围内。`/download/` 的密码提示改得绕了一点，页面里不出现密码本身。
- **部署侧**：`deploy.py` 的 CORE 清单新增 `static/data/*.json`、`scripts/*.mjs`、`.github/workflows/data.yml`、`.gitignore`；`.env` 永远不进仓库（已 gitignore），CI 里用仓库 secret。

---

## 目录结构概览

仓库根目录关键结构：

- `index.html`：主页，包含本地 BGM 播放器、个人信息与项目展示等。
- `404.html`：自定义 404 页面。
- `about-us/`：关于页面。`index.html` 是**普通页面**（公开简介 + 密码门），完整简历加密后放在 `vault.json`。
- `contact-us/index.html`：联系页面。
- `download/`：下载页面。`index.html` 是**普通页面**（公开壁纸 + 密码门），加密文件清单在 `vault.json`。
- `tools/index.html`：工具页入口。
  - `tools/cellCalculator/index.html`：单元格计算相关工具。
- `privacy-policy/index.html`：隐私政策页面。
- `terms-and-conditions/index.html`：服务条款页面。
- `template/my_template.html`：Staticrypt 自定义密码页模板（旧方案，现已不再用于上述两页，仅作历史保留）。
- `.staticrypt.json`：Staticrypt 盐值配置（旧方案遗留）。
- `vault_build.mjs`：把明文片段加密成 `vault.json` 的构建脚本（Node 内置 webcrypto，无依赖）。
- `CNAME`：GitHub Pages 自定义域名（当前为 `hisoutenshi.uk`）。
- `.nojekyll`：禁用 Jekyll 处理，保证静态资源路径原样发布。
- `_config.yml`：GitHub Pages / Jekyll 配置（兼容保留）。
- `static/`：站点静态资源根目录。
  - `static/css/`：站点样式（`root.css` 设计变量 + `style.css` 组件；`APlayer.min.css` 已不再引用，保留仅作备份）。
  - `static/js/`：公共脚本（`site-content.js` 页脚与彩蛋标题配置、`script.js`、`vault.js`；`APlayer.min.js`/`Meting.min.js` 已不再引用）。
  - `static/img/`：图片资源原图（角色立绘、logo、背景图等）。
  - `static/img/opt/`：**页面实际使用的优化后图片**（WebP + favicon + `th/` 角色缩略图）。
  - `static/fonts/`：`display-900.woff2` 标题子集字体 + `subset-chars.txt` + `README.txt`（构建说明）。
  - `static/svg/`：SVG 资源（技能图标墙 `skillPc.svg`/`skillWap.svg`）。
  - `static/bgm/`：本地 BGM 文件与歌词目录（详见“本地 BGM 播放器”）。
  - `static/resources/`：受保护下载相关资源（加密文件、hash、iv 等）。
- `generate_playlist.py`：扫描 `static/bgm` 自动生成播放器列表的脚本。
- `README.md`：本说明文档。

说明：`about-us/vault-src.html`、`download/vault-src.html` 是**明文源片段**（已写入 `.gitignore`），经 `vault_build.mjs` 加密成同目录的 `vault.json` 后才会被页面使用；公开仓库里只有密文。

---

## 本地预览与开发

项目为纯静态站点，不依赖 Node.js 或后端服务，任何支持静态文件的 HTTP 服务器都可以使用。  
推荐使用 Python 自带的 `http.server` 快速预览。

### 1. 启动本地服务器

在仓库根目录执行：

```bash
cd /path/to/Hisou-Tenshi.github.io
python3 -m http.server 8080
```

然后在浏览器中打开：

- 主页：`http://localhost:8080/`
- 关于：`http://localhost:8080/about-us/`
- 联系：`http://localhost:8080/contact-us/`
- 工具：`http://localhost:8080/tools/`
- 下载：`http://localhost:8080/download/`
- 隐私政策：`http://localhost:8080/privacy-policy/`
- 服务条款：`http://localhost:8080/terms-and-conditions/`

如使用其他静态服务器（如 nginx、serve 等），确保站点根目录指向仓库根目录即可。

### 2. 主题与公共组件

公共组件与主题逻辑主要集中在：

- `static/css/root.css`：设计变量层，改主题色/字号/圆角/动效只动这里。
- `static/css/style.css`：所有组件样式，按编号分节。
- `static/js/site-content.js`
  - 只保留 `script.js` 真正会读的两项：`footer`（页脚起始年份/作者，年份运行时算）与 `titlePairs`（切后台再回来时替换标签页标题的颜文字）。
  - **页面文案一律写在各自 HTML 里**，改文案请改 HTML；项目卡片文案在 `scripts/fetch-repos.mjs`（`node scripts/check-repos.mjs` 校验）。
- `static/js/script.js`
  - 深浅色主题切换（写 cookie，`<head>` 内联脚本在首帧前套用，避免闪白）。
  - `[data-rv]` 元素滚动入场（rAF + 视口矩形判定，支持 `--rv-d` 延迟；`prefers-reduced-motion` 下全部直出）。
  - 顶部导航滚动态、移动端抽屉、按路径自动标记 `aria-current`。
  - 页脚年份、标签页标题彩蛋、角色立绘图灯箱。
  - 自绘 BGM 播放器（歌单首次交互才 `fetch`，音频 `preload="none"`）。

#### 引文块 `.epigraph`（全宽、作品名随行）

页面里要放一句引文时，直接套这个结构即可，样式全站统一（`style.css` 第 13 节）：

```html
<blockquote class="epigraph">
  <p class="epigraph__text">Lo! men have become the tools of their tools. <cite class="epigraph__cite">Henry David Thoreau, <i>Walden</i> (1854)</cite></p>
</blockquote>
```

- 引文左侧留 44px 给悬挂的天依蓝引号（`::before`），正文用 Georgia 系斜体，宽度吃满容器。
- `<cite>` 必须写在 `epigraph__text` 段落**内部且位于末尾**：它 `float: right`，最后一行的右侧还有位置时就贴在那一行，位置不够才落到下一行右对齐（距右边缘 16px）。
- 想让它全宽，所在 `section` 要带 `doc--wide`（否则 `.doc__body` 的 76ch 会限制宽度）。
- 720px 以下 `<cite>` 自动改为块级右对齐。

全站导航依次为 Home、About、Tools、Directory、Download、Contact、Blogs、Chronicle、Privacy、Terms。
新页面统一在 `</body>` 前引入 `/static/js/site-content.js` 与 `/static/js/script.js`，并在 `<head>` 里引入 `/static/css/root.css` + `/static/css/style.css`，即可获得同一套导航栏、页脚、主题与动效。

首屏防闪白的最小 `<head>` 内联脚本（与 `index.html` 一致）：

```html
<script>
(function () {
  var d = document.documentElement, m = /themeMode=([a-z]+)/.exec(document.cookie);
  var s = /themeState=([a-zA-Z]+)/.exec(document.cookie);
  var dark = (m && m[1] === 'manual') ? (s && s[1] === 'Dark')
           : window.matchMedia('(prefers-color-scheme: dark)').matches;
  d.setAttribute('data-theme', dark ? 'Dark' : 'Light');
  d.className += ' js';
})();
</script>
```

---

## 本地 BGM 播放器与自动歌单

主页 `index.html` 内置了一个自绘的轻量 BGM 播放器（右下角胶囊，点开是面板），歌单来自本地 `playlist.json` 自动识别结果。

播放器的性能约束（勿破坏）：

- `<audio preload="none">`：**不点播放就不下载任何 mp3**（原实现会在首次点击页面任意处就开始拉 5–9 MB 的音频）。
- `playlist.json` 也只在用户第一次与播放器交互时才 `fetch`。
- 不使用 `cover` 字段（封面图最大 15 MB，会把省下的流量全赔回去），列表只显示「曲名 / 艺术家」。

### 1. 目录结构与命名规则

所有本地 BGM 均放在：

- 目录：`static/bgm/`

约定一首歌对应一个文件夹：

- 文件夹命名格式：`歌曲名【艺术家】`
  - 示例：
    - `天狗舞踏会【Foxtail-Grass Studio】`
    - `风神少女【上海アリス幻樂団】`

每个歌曲文件夹中：

- 音频文件：任意命名，后缀为以下之一：
  - `.mp3`、`.flac`、`.ogg`、`.wav`、`.m4a`、`.aac`、`.webm`
- 封面图：任意命名，后缀为以下之一：
  - `.jpg`、`.jpeg`、`.png`、`.gif`、`.webp`、`.bmp`
- 歌词文件：
  - 必须为 `.lrc` 后缀，任意文件名。

每个歌曲文件夹应当满足：

- “至少且只期望有 1 个音频 + 1 张图片 + 1 个 `.lrc` 文件”。

### 2. 自动生成歌单 `playlist.json`

脚本位置：

- `generate_playlist.py`

核心行为：

- 扫描 `static/bgm/` 下所有子文件夹。
- 使用正则 `(.+?)【(.+?)】$` 从文件夹名中解析：
  - `name`：`【】` 之前的部分。
  - `artist`：`【】` 中的部分。
- 在每个子文件夹中：
  - 选择第一个匹配音频后缀的文件作为 `url`。
  - 选择第一个匹配图片后缀的文件作为 `cover`。
  - 选择第一个 `.lrc` 文件作为 `lrc`。
- 生成数组并写入：
  - `static/bgm/playlist.json`。

生成示例（实际内容由目录结构决定）：

```json
[
  {
    "name": "天狗舞踏会",
    "artist": "Foxtail-Grass Studio",
    "url": "./static/bgm/天狗舞踏会【Foxtail-Grass Studio】/天狗舞踏会.mp3",
    "cover": "./static/bgm/天狗舞踏会【Foxtail-Grass Studio】/天狗舞踏会.jpg",
    "lrc": "./static/bgm/天狗舞踏会【Foxtail-Grass Studio】/天狗舞踏会.lrc"
  }
]
```

使用方式（每次变更 BGM 文件夹后执行）：

```bash
cd /path/to/Hisou-Tenshi.github.io
python3 generate_playlist.py
```

GitHub Pages 不支持在运行时列目录，因此通过此脚本预先生成静态 `playlist.json`，播放器即可在前端正常读取。

### 3. 播放器初始化与切歌

播放器主要代码位置：

- `static/js/script.js` 的「BGM player / 自绘播放器」一节。
- 页面骨架在 `index.html` 的 `.player` 片段（面板 + 胶囊 + `<audio id="pAudio">`）。

关键点：

- 首次交互（点胶囊或面板按钮）才 `fetch('/static/bgm/playlist.json')`，拿到数组后打乱顺序（Fisher-Yates）并从当前曲开始播。
- `url` 字段以 `./static/bgm/...` 开头，播放前统一规范化成 `/static/bgm/...`，因此在子目录页面同样可用。
- 切歌/上一首下一首/拖动进度条（`pointerdown` + `pointermove`，另支持 `ArrowLeft`/`ArrowRight`）/列表点选都已实现；当前曲在列表里高亮 `is-on`。
- 歌词：`playlist.json` 里的 `lrc` 字段仍然会生成，但**当前播放器不显示歌词**（歌词滚动会带来持续重排，收益不抵成本）。需要时可按 `timeupdate` 事件自己接。

添加新歌时，只需：

1. 按上述规则增加 `static/bgm/` 下的歌曲文件夹。
2. 执行 `python3 generate_playlist.py` 重新生成 `playlist.json`。
3. 推送到 GitHub 之后，刷新页面点播放器即可看到新歌。

---

## 私密内容：页面内就地解锁（vault）

**这一节是 2026-10 重构后的现行方案，取代了下面的 Staticrypt 整页加密。**

旧方案把 `about-us/`、`download/` 整页加密成一个自包含的密码页，后果是：点导航会撞上一堵密码墙、那两页永远拿不到新设计（样式在加密那一刻就被冻进去了）、PSI/LCP 极差。现在改成「公开页 + 就地解锁」：

| 文件 | 作用 |
| --- | --- |
| `about-us/index.html` | 普通页面：公开简介 + 密码门（`.vault`） |
| `about-us/vault.json` | 加密后的完整简历（密文） |
| `about-us/vault-src.html` | 简历明文片段，**已 gitignore** |
| `download/index.html` | 普通页面：公开壁纸 + 密码门 |
| `download/vault.json` | 加密后的 10 个受保护文件清单 |
| `download/vault-src.html` | 该清单的明文片段，**已 gitignore** |
| `vault_build.mjs` | 把明文片段加密成 `vault.json` |
| `static/js/vault.js` | 浏览器端解密并就地展开 |

构建（Node 18+，无第三方依赖）：

```powershell
$env:VAULT_PASSWORD = "你的密码"
node vault_build.mjs --src about-us/vault-src.html  --out about-us/vault.json
node vault_build.mjs --src download/vault-src.html  --out download/vault.json
```

- 算法：PBKDF2-SHA256（210000 次）派生密钥 → AES-256-GCM，每次随机 16 字节 salt + 12 字节 iv；`vault.json` 只含 `salt/iv/ct` 与 KDF 参数，不含明文、不含密码校验值。
- 脚本内置往返校验（加密后立刻解密比对），并会拒绝任何含 `<script`、`<style`、`<!DOCTYPE`、`<html` 的片段——密文只承载内容，不承载代码。
- 浏览器端：`submit` → `fetch(vault.json)` → 派生密钥 → 解密 → 注入 `[data-vault-out]` → 给 `.vault` 加 `.is-open`；不需要刷新页面，也没有跳转。`[data-vault-relock]` 可重新锁上。
- 错误提示只有两种：「密码不正确」与「无法载入加密内容，请稍后重试」，不泄露任何额外信息。
- 加密文件的**第二层**（`/static/resources/encrypted_00N.bin`）仍沿用旧页面的机制，`vault.js` 原样移植：密钥 = SHA-256(文件密码 + 站点盐)，IV 取自 `static/resources/keys/<文件名>.iv`，完整性校验取自 `static/resources/hash/<文件名>.hash`（`文件名|sha256`），明文格式为 `[2 字节大端文件名长度][文件名][文件字节]`。**全部在本地完成，密码不会离开浏览器。**

---

## HTML 纯前端加密（Staticrypt，旧方案 / 已停用）

> ⚠️ 2026-10 之后 `about-us/` 与 `download/` **不再使用** Staticrypt，改为上面的 vault 方案。本节保留仅为操作参考；万一要回滚或加密其它页面，流程仍然有效。

`about-us/`、`download/` 等敏感内容使用 [Staticrypt](https://github.com/robinmoisson/staticrypt) 进行纯前端加密。  
核心思路是：对原始 HTML 进行加密，生成一个包含解密逻辑的 HTML，用户在前端输入密码后解密并展示原页面内容。

当前站点约定：

| 明文源（本地，已 gitignore） | 对外发布（加密后） |
| --- | --- |
| `about-us/about-us.html` | `about-us/index.html` |
| `download/download.html` | `download/index.html` |

密码提示为********；加密时使用环境变量传递密钥，避免写入命令历史。

### 1. 环境准备与密钥传递

先安装 Staticrypt（全局或项目内均可）：

```bash
npm install -g staticrypt
```

推荐通过环境变量传递密码：

Linux / macOS / Git Bash / WSL：

```bash
export STATICRYPT_PASSWORD='********'
```

Windows **命令提示符（cmd.exe）**：

```bat
set "STATICRYPT_PASSWORD=********"
```

Windows **PowerShell**：

```powershell
$env:STATICRYPT_PASSWORD = "********"
```

说明：以上写法只对**当前终端窗口**生效；关闭窗口后需重新设置。之后运行 `staticrypt` 时若未显式指定 `-p`，会自动读取该环境变量。

### 2. 基本加密命令

通用形式（先输出到临时目录，再覆盖为 `index.html`，避免覆盖明文源）：

```bash
staticrypt A.html \
  -t template/my_template.html \
  --template-title "Protected Page" \
  --template-instructions "To unlock this file, you should enter the author's mail address." \
  --remember 1 \
  -d /tmp/staticrypt-out
```

Windows `cmd.exe`：

```bat
staticrypt A.html ^
  -t template\my_template.html ^
  --template-title "Protected Page" ^
  --template-instructions "To unlock this file, you should enter the author's mail address." ^
  --remember 1 ^
  -d %TEMP%\staticrypt-out
```

Windows PowerShell：

```powershell
staticrypt A.html `
  -t template\my_template.html `
  --template-title "Protected Page" `
  --template-instructions "To unlock this file, you should enter the author's mail address." `
  --remember 1 `
  -d $env:TEMP\staticrypt-out
```

参数说明：

- `A.html`：要加密的源 HTML 文件。
- `-t template/my_template.html`：自定义模板文件路径。
- `--template-title`：密码输入页面标题（默认为 `"Protected Page"`）。
- `--template-instructions`：密码提示语。
- `--remember`：记住密码的天数（设置为 `1` 表示 1 天内不再要求输入密码）。
- `-d`：输出目录；Staticrypt 会按源文件名写出加密 HTML，需再复制/重命名为对应目录的 `index.html`。

更多用法参考：

- 官方仓库：https://github.com/robinmoisson/staticrypt  
- 在线快速加密：https://robinmoisson.github.io/staticrypt/

### 3. 实际使用示例

以下示例均假设已设置 `STATICRYPT_PASSWORD`，且当前目录为仓库根目录。

#### 3.1 下载页加密（推荐流程）

PowerShell：

```powershell
$env:STATICRYPT_PASSWORD = "********"
$out = Join-Path $env:TEMP "staticrypt-download"
New-Item -ItemType Directory -Force -Path $out | Out-Null
staticrypt .\download\download.html `
  -t .\template\my_template.html `
  --template-title "Protected Page" `
  --template-instructions "To unlock this file, you should enter the author's mail address." `
  --remember 1 `
  -d $out
Copy-Item (Join-Path $out "download.html") .\download\index.html -Force
```

Bash：

```bash
export STATICRYPT_PASSWORD='********'
OUT="$(mktemp -d)"
staticrypt ./download/download.html \
  -t ./template/my_template.html \
  --template-title "Protected Page" \
  --template-instructions "To unlock this file, you should enter the author's mail address." \
  --remember 1 \
  -d "$OUT"
cp "$OUT/download.html" ./download/index.html
```

#### 3.2 关于页加密（推荐流程）

PowerShell：

```powershell
$env:STATICRYPT_PASSWORD = "********"
$out = Join-Path $env:TEMP "staticrypt-about-us"
New-Item -ItemType Directory -Force -Path $out | Out-Null
staticrypt .\about-us\about-us.html `
  -t .\template\my_template.html `
  --template-title "Protected Page" `
  --template-instructions "To unlock this file, you should enter the author's mail address." `
  --remember 1 `
  -d $out
Copy-Item (Join-Path $out "about-us.html") .\about-us\index.html -Force
```

Bash：

```bash
export STATICRYPT_PASSWORD='********'
OUT="$(mktemp -d)"
staticrypt ./about-us/about-us.html \
  -t ./template/my_template.html \
  --template-title "Protected Page" \
  --template-instructions "To unlock this file, you should enter the author's mail address." \
  --remember 1 \
  -d "$OUT"
cp "$OUT/about-us.html" ./about-us/index.html
```

#### 3.3 一次加密两个页面（共享 salt，Remember me 可跨页复用）

```powershell
$env:STATICRYPT_PASSWORD = "********"
$out = Join-Path $env:TEMP "staticrypt-pages"
New-Item -ItemType Directory -Force -Path $out | Out-Null
staticrypt .\about-us\about-us.html .\download\download.html `
  -t .\template\my_template.html `
  --template-title "Protected Page" `
  --template-instructions "To unlock this file, you should enter the author's mail address." `
  --remember 1 `
  -d $out
Copy-Item (Join-Path $out "about-us.html") .\about-us\index.html -Force
Copy-Item (Join-Path $out "download.html") .\download\index.html -Force
```

#### 3.4 生成带分享链接的加密页

如需生成可自动解密的分享链接，可追加 `--share`：

```powershell
staticrypt .\download\download.html `
  -t .\template\my_template.html `
  --template-title "Protected Page" `
  --template-instructions "To unlock this file, you should enter the author's mail address." `
  --remember 1 `
  -d $out `
  --share https://hisoutenshi.uk/download/
```

注意：

- **不要**把 `-d` 直接指到 `about-us/` 或 `download/`，否则可能覆盖同名明文源文件。
- 若命令未如期输出文件，可先去掉 `--share` 排查。
- 修改明文源后，必须重新执行加密并更新对应 `index.html`，再提交推送。

### 4. 自定义模板 `my_template.html`

模板文件位于 `template/my_template.html`，通常包含背景图像等静态资源引用。  
需要根据“生成后文件的实际目录”（本站为 `about-us/`、`download/`）调整相对路径。

建议做法：

1. 打开 `template/my_template.html`。
2. 搜索：
   - `background: url('../static/img/`
3. 确认前缀与输出位置一致（从 `about-us/index.html` / `download/index.html` 出发，`../static/...` 正确）。

当前模板已按子目录页面配置为 `../static/img/background.PNG`。

> ⚠️ **2026-10 重构后的重要提醒**：Staticrypt 生成的是**自包含**的 HTML——模板的样式与脚本在加密那一刻就被整段复制进 `about-us/index.html` / `download/index.html` 了。因此：
>
> - 改 `template/my_template.html` **不会**改变已经生成的两个加密页；它只影响**下一次**重新加密的结果。
> - 这两个加密页目前仍是**旧版视觉**（玻璃拟态 + 1.4 MB `background.PNG` / 5.4 MB `mobile-bg.jpg`），是全场仅剩的「慢」页面。
> - 想让它们也变成新版：用原来的密码重新加密一次
>   `npx staticrypt about-us/about-us.html -t template/my_template.html --remember 1 -d about-us`
>   （`download` 同理），密码从 `STATICRYPT_PASSWORD` 环境变量读取。需要在本地持有被 `.gitignore` 掉的明文源文件。
> - 在此之前**不要删除** `static/img/background.PNG`、`static/img/mobile-bg.jpg`、`static/img/head.PNG`、`static/img/title.png`，旧页仍在引用。


---

## 静态资源版本标识（内容哈希）

Cloudflare 代理后，`/static/*` 会被边缘缓存（CSS/JS 30 天）。为了让「换内容 = 换 URL」，页面里的静态引用都带内容哈希：

```
/static/css/style.css?v=2fc33959
/static/img/opt/avatar.webp?v=48314a59 320w
url("../fonts/display-900.woff2?v=e4c59ec4")   /* CSS 内部也一样 */
```

哈希 = `sha256(文件内容)` 前 8 位。**改完任何 HTML/CSS 后、提交前跑一次**：

```bash
node scripts/stamp-assets.mjs          # 写入
node scripts/stamp-assets.mjs --check  # 只检查（CI 用，过期则退出码 1）
```

脚本是幂等的：已带 `?v=` 的会被替换而不是追加；CSS 自身做哈希时会先剥掉内部 `?v=`，避免自引用抖动。

推送后 `.github/workflows/purge-cache.yml` 会等 Pages 构建完成，再用 `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ZONE_ID` 调 `purge_cache` 清掉本次改动的 URL（资产 URL 已变、其实只需清 HTML；这一步是保险）。仓库 secrets 里需要这两个值，权限为 *Zone → Cache Purge → Purge*。

## 部署到 GitHub Pages

仓库已配置为 GitHub Pages 站点，典型步骤：

1. 如修改了 `static/bgm/`，先执行 `python3 generate_playlist.py`。
2. 如修改了 `about-us.html` / `download.html`，先按上文重新加密并覆盖对应 `index.html`。
3. 提交并推送：

   ```bash
   git add .
   git commit -m "update site"
   git push origin main
   ```

4. 在 GitHub 仓库设置中确认：
   - Pages 来源为 `main` 分支。
   - 自定义域名与 `CNAME` 文件一致（当前为 `hisoutenshi.uk`）。

5. 等待数十秒到数分钟，访问：
   - `https://hisou-tenshi.github.io/`
   - 或 `https://hisoutenshi.uk/`

### 备用部署通道：GitHub Data API（大仓库 / 网络受限时）

本仓库约 **2.95 GB**（`static/bgm/*.mp3`、`static/resources/*.bin` 占绝大部分）。在 TLS 不稳的网络下 `git clone` / `git push` 会以
`RPC failed; curl 56 ... missing close_notify` 或 `fatal: early EOF` 失败。这时可以**只推送改动的那几个 blob**，完全不需要克隆：

```bash
# 1. 当前 main 的 tree
gh api repos/Hisou-Tenshi/Hisou-Tenshi.github.io/git/trees/main?recursive=1

# 2. 为每个改动文件建 blob（base64）
gh api -X POST repos/.../git/blobs --input blob.json      # {"content":"<base64>","encoding":"base64"}

# 3. 在旧 tree 上打补丁建新 tree
gh api -X POST repos/.../git/trees --input tree.json      # {"base_tree":"<old>","tree":[{"path":...,"mode":"100644","type":"blob","sha":...}]}

# 4. 建 commit（parents = 当前 main 的 commit）
gh api -X POST repos/.../git/commits --input commit.json

# 5. 建分支 → gh pr create → 合并
gh api -X POST repos/.../git/refs --input ref.json        # {"ref":"refs/heads/<branch>","sha":"<commit>"}
```

判断某文件是否真的变了，不必下载：本地算 `sha1("blob <len>\0" + bytes)` 与 `git/trees` 返回的 `sha` 比对即可。

---

---

## 域名与 DNS 管理（重要备忘）

> 目的：以后忘了 `hisoutenshi.uk` 在哪家注册、解析在哪托管时，看这一节即可。
> 最后核查：2026-12-21（新域名接入 GitHub Pages，Cloudflare 橙云 + 缓存规则 + 旧域名 301）。

### 1. 三层结构一览

| 层级 | 服务商 | 说明 |
| --- | --- | --- |
| 域名注册 / 续期 | **Cloudflare Registrar** | `hisoutenshi.uk` 直接在 Cloudflare 购买（2026-12 入库），与 DNS 同一个账号，无需改 NS。 |
| DNS 解析与 CDN | **Cloudflare** | zone `hisoutenshi.uk`，NS 为 `hattie.ns.cloudflare.com` / `kipp.ns.cloudflare.com`。记录为 **Proxied（橙云）**，流量经 Cloudflare 边缘（缓存 / TLS / HSTS / Always Use HTTPS）。 |
| 站点托管 | **GitHub Pages** | 本仓库 `main` 分支直接部署，根目录 `CNAME` 文件内容必须为 `hisoutenshi.uk`；Cloudflare 以 Full (strict) 回源 GitHub Pages。 |

链路：用户 → Cloudflare 边缘（TLS / 缓存 / 跳转）→ GitHub Pages 源站（185.199.108-111.153）→ 返回页面。

### 2. 账号与入口

- **Cloudflare（域名注册 / 续期 / 改解析 / CDN）**
  - 面板：<https://dash.cloudflare.com/>
  - Websites → `hisoutenshi.uk`：DNS、SSL/TLS、Caching → Cache Rules、Rules → Redirect Rules、Email Routing、Email Sending。
  - 同一账号下还有旧域名 `tenshi.qzz.io` 的 zone（NS `zod` / `melissa`）。
- **GitHub Pages（站点发布）**
  - 仓库：<https://github.com/Hisou-Tenshi/Hisou-Tenshi.github.io>
  - Settings → Pages：来源 `main` 分支，自定义域名 `hisoutenshi.uk`，Enforce HTTPS 开启。

> 判断口诀：**要改 A / CNAME / TXT、缓存、跳转或续费 → Cloudflare；页面不出来 → 先看 Pages 构建。**

### 3. 当前解析记录（Cloudflare 侧）

| 类型 | 名称 | 值 | 说明 |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153` | GitHub Pages 标准 IPv4（Proxied 橙云） |
| `AAAA` | `@` | `2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153` | GitHub Pages 标准 IPv6（Proxied 橙云） |
| `CNAME` | `www` | `Hisou-Tenshi.github.io` | `www` 子域指向 Pages（Proxied 橙云） |
| 代理状态 | — | **Proxied（橙云）** | 流量走 Cloudflare 边缘，回源用 Full (strict) 验证 GitHub Pages 证书 |
| 邮件 | `@` / `cf-bounce` | MX / SPF / DKIM / `_dmarc`（Cloudflare Email Routing + Email Sending） | 仅 DNS，不代理 |

TTL 均为 Auto（300）。

### 4. SSL/TLS 与 HTTPS 设置

- SSL/TLS 模式：**Full (strict)**
- Always Use HTTPS：On（HTTP 301 → HTTPS）
- 最低 TLS 版本：1.2；TLS 1.3：On
- Automatic HTTPS Rewrites：On
- HSTS：On（max-age 31536000，includeSubDomains，preload off）
- 边缘证书：Cloudflare Universal SSL（自动续期）；源站证书由 GitHub Pages 签发（Let's Encrypt，到期 2027-03-21）

### 5. 边缘缓存（Cache Rules，与旧域名 `tenshi.qzz.io` 一致）

| 顺序 | 名称 | 匹配条件 | 操作 |
| --- | --- | --- | --- |
| 1 | Short Cache - JSON Data | URI 路径开头 `/static/data/` 且结尾 `.json` | Eligible for cache；Edge TTL 300s（override origin） |
| 2 | Long Cache - Static Assets | URI 路径开头 `/static/img/`、`/static/css/`、`/static/js/`、`/static/svg/`、`/static/fonts/` | Eligible for cache；Edge TTL 2678400s（31 天） |
| 3 | Bypass Cache - HTML | URI 路径结尾 `/`、`.html` 或 `.htm` | Eligible for cache；Edge TTL 60s，Browser TTL 600s |

HTML 走 60s 边缘缓存，页面更新后由 `purge-cloudflare-cache` 工作流按变更路径 purge（需 `CLOUDFLARE_ZONE_ID` 与有 Cache Purge 权限的 `CLOUDFLARE_API_TOKEN`）。

### 6. 旧域名 `tenshi.qzz.io` 跳转

- 同一 Cloudflare 账号下的旧 zone `tenshi.qzz.io`（NS `zod` / `melissa`）。
- Redirect Rule（Rules → Redirect Rules，动态重定向）：匹配 `http.host eq "tenshi.qzz.io" or http.host eq "www.tenshi.qzz.io"` → **301** → `concat("https://hisoutenshi.uk", http.request.uri.path)`，保留 query string。
- 旧 zone 的 DNS 记录（CNAME → `hisou-tenshi.github.io`，橙云）仍保留，但跳转规则在回源前生效。

### 7. 续期与找回

- Cloudflare Registrar 按年续费，可在 Dashboard → Domains → `hisoutenshi.uk` 查看到期时间、开启自动续费或设置提醒。
- 域名与 DNS 在同一个 Cloudflare 账号，不需要再去第三方改 NS。

### 8. 常见故障排查顺序

1. `https://hisoutenshi.uk/` 打不开：
   - 先用 DoH 确认解析是否正常（命令见下节）；应返回 Cloudflare IP（`104.x` / `172.67.x`）。
   - 若返回 52x / 526：检查 SSL/TLS 是否为 Full (strict)，以及 GitHub Pages 自定义域名证书是否 approved。
   - 解析正常仍打不开 → 去 **GitHub** 仓库 Actions / Pages 看构建是否失败，或看 `CNAME` 是否被误改。
2. 页面更新不同步：检查 `purge-cloudflare-cache` 工作流是否成功。
3. 需要换解析服务商：
   - 在 Cloudflare 面板导出/迁移 DNS 记录，改 NS 后回 GitHub Pages 重新保存一次自定义域名，等证书重签。

### 9. 查证用的命令（注意本地代理干扰）

本机开着 TUN / fake-ip 代理时，`nslookup` / `Resolve-DnsName` 会返回 `198.18.x.x` 之类的假地址，**不代表真实解析**。用 DoH 查权威结果：

PowerShell：

```powershell
Invoke-RestMethod -Uri 'https://cloudflare-dns.com/dns-query?name=hisoutenshi.uk&type=A' -Headers @{ accept = 'application/dns-json' } |
  Select-Object -ExpandProperty Answer
```

Bash（curl）：

```bash
curl -sH 'accept: application/dns-json' 'https://cloudflare-dns.com/dns-query?name=hisoutenshi.uk&type=A'
```

想看 NS，把 `type=A` 换成 `type=NS`：应返回 `hattie.ns.cloudflare.com` 与 `kipp.ns.cloudflare.com`。

### 10. 2026-12-21 核查快照

- `hisoutenshi.uk` NS：`hattie.ns.cloudflare.com`、`kipp.ns.cloudflare.com`（Cloudflare Registrar + Cloudflare DNS）。
- 解析：A 记录 4 条、AAAA 4 条、`www` CNAME → `Hisou-Tenshi.github.io`，全部 Proxied（橙云），边缘解析为 Cloudflare IP（`104.21.x` / `172.67.x`）。
- 缓存规则 3 条（见第 5 节）；SSL Full (strict) + Always Use HTTPS + TLS 1.2 + HSTS。
- 旧域名 `tenshi.qzz.io` / `www.tenshi.qzz.io` 301 → `https://hisoutenshi.uk`（保留路径与 query）。
- 邮件：`noreply@hisoutenshi.uk` 可正常发信进 Gmail 收件箱；`admin@hisoutenshi.uk` 通过 Email Routing 转发至 Gmail。
- 仓库 `CNAME` 内容：`hisoutenshi.uk`。

---

## 注意事项与小贴士

- BGM 目录：
  - 任何新歌均通过“新增文件夹 + 运行 `generate_playlist.py`”完成，无需修改前端代码。
  - 文件夹命名中的 `【】` 为解析 `name` / `artist` 的唯一依据，请保持格式。
- Staticrypt：
  - 密码通过环境变量传递；当前站点密钥为 `********`。
  - 明文源文件已 gitignore，只提交加密后的 `index.html`。
  - 保留并提交 `.staticrypt.json`，避免每次加密换 salt。
  - 加密输出务必先落到临时目录，再复制为 `index.html`，避免覆盖明文源。
  - 修改模板路径时，重点关注相对路径的起点目录。
- 本地预览：
  - 尽量通过 `http://localhost:PORT/` 访问，避免直接打开 `file://` 协议导致资源路径和脚本行为异常。

如需补充更多页面功能说明或运维细节，可在本 README 中继续扩展对应章节。

### 2026-11-12 细化：横向符卡与原作弹幕

- Home 的项目（当前 11 个，随 `repos.json` 数量自动调整）共用 `static/js/project-view.js` 渲染为三列 16:9 符卡；符卡颜色按彩虹色相 `i × 360 / N` 均匀取值并随数量自动重算，点开后的六角星（两个正三角形）弹窗沿用同一卡片配色，Tools 页符卡共用同一外观与展开样式。说明和 URL 留在 JSON 中，仅在展开后显示。修改项目文案仍从 `scripts/fetch-repos.mjs` 与 `static/data/repos.json` 入手，执行 `node scripts/render-archives.mjs` 同步静态 HTML。
- 角色为连续横向滚动列，悬停或键盘聚焦暂停；绘马使用 560ms 的正向／反向三维翻面，正反面采用独立木纹，背面的悬绳与绳头镜像；文字不反转。朱印统一右列先读。
- `static/js/danmaku.js` 为十一条路由配置不同 STG 作品的弹形和轨迹，采用多波或分阶段演出，该段记录的是早期画布方案，现已由下方 11 月 14 日的 GIF 播放方案取代；Home 不再有弹幕。映射及参考见 `DESIGN-SOURCES.md`；`check-shrine.mjs` 检查作品唯一性、资源接入与轨迹生命周期。
- Hero 原图右裁 2.5%，白色竖轴与天空小标题中点对齐；Hero 下缘新增醒目抽签入口，仍使用完整 128 番原签图。

本轮交互修正：弹幕仅在普通点击站内链接、进入目标页面后播放一次。首页直达与刷新保持安静；移除悬停、聚焦、章节滚动、符卡弹窗的重复发射。Tools / Privacy / Terms 的轨迹已按 THBWiki 原作截图重画，详情见视觉来源记录。

### 2026-11-13 弹幕全部转为原生 GIF

全站十一套弹幕现使用透明、单次播放 GIF，浏览器不再运行逐粒 Canvas 渲染。剩余八套均对照 THBWiki 原图重画；来源、图名和转译说明集中在 `static/data/danmaku-references.json` 及 `DESIGN-SOURCES.md`。继续保留“点击站内链接进页后播一次；首页直达、刷新、悬停、聚焦、章节滚动不播”的规则。

- `scripts/danmaku-source.cjs`：仅用于离线绘制的轨迹与弹形。
- `scripts/render-danmaku.mjs` + `scripts/encode-danmaku.py`：生成 360px、约 15fps、6.4 秒 GIF，自动合并重复帧，记录哈希和体积。
- `scripts/danmaku-player.template.js`：轻量原生图片播放器模板；页面使用自动生成的 `static/js/danmaku.js`。
- `static/data/danmaku.json`：生成资源清单。每次只加载当前页的一份，不预取其他页面 GIF。
- `node scripts/check-danmaku.mjs`：检查实际 GIF 容器的单次播放、时长、清底及哈希，已接入全站检查。

离线重画需要 Node 的 `@napi-rs/canvas` 与 Python/Pillow；仅开发时使用，访客不下载这些依赖。正常部署直接使用已生成资源，不运行生成器。可用 `DANMAKU_CANVAS_MODULE` 指定本机 canvas 模块路径、`DANMAKU_PYTHON` 指定 Python，然后执行 `node scripts/render-danmaku.mjs`；单页重生成可加 `--only=about`，最后运行 `node scripts/stamp-assets.mjs`。

### 2026-11-14 导航底边中心发射

Home 全部关闭弹幕，包括导航点击返回。Tools 根据用户指定的 `th10_ring_half_arc_pmp_v4.gif` 及生成脚本取正常速度的 1.8–8.2 秒片段，保持原压缩图像数据与 512×512 分辨率，统一为 6.4 秒演出，最后 650ms 淡出。其余九页保留原来的弹形、弹道、波次与颜色，只将离线绘制的发射中心固定在画布中心，移除整体弹出位移。

运行时以对应页签横向中心和导航栏实际底边作为发射点；图片上半部由裁切与导航层级共同隐藏，仅显示下半部。播放器不再把图片移入视口，也不为避开边缘而偏移发射中心。离线生成器保留用户提供的 Tools 素材，不再覆盖；Home 的旧资源只作存档，不进入播放目录。

补充：所有弹幕的矩形素材边缘原本都是硬裁切，现在统一采用 26px 原生 CSS 软遮罩，保持 GIF 外的背景透明。其余九页已有逐弹寿命淡出，保留原来的淡出节奏；只给 Tools 增加整场末尾淡出。GIF 的单比特透明度不负责软边，避免重新量化造成色边和画质损失。

### 2026-11-14 加载与资源维护

- Hero 的三个预加载区间与 CSS 背景断点一致，避免高分屏同时下载两张背景。
- 角色列在接近视口时载入剩余图片；首批图采用原生懒加载。`data-src`、灯箱地址与普通 `src` 统一内容版本，重复角色共享缓存。
- 全站共享脚本采用有序 `defer`；BGM、神签原图、页面弹幕和加密内容继续按原交互请求，不预取整套媒体。
- 绘马正反面及御札的内嵌材质已压缩为 WebP，仍为自包含 SVG；保留原图形结构、绳结方向及交互。
- 工房大图和展开预览直接读取 ACGMN-Grid 的 `master/public/example.webp`；该页提前连接图片来源，并优先请求主图。
- 莉莉网页光标覆盖 15 种状态，保留原 85 帧及速度，显示约 28px，热点同步缩放；触屏不启用，减少动态效果时使用静态回退。
- `scripts/subset-shrine-font.py --check` 检查当前中日文用字；重新生成需要完整 LXGW WenKai v1.530。
- `scripts/check-assets.mjs` 检查二进制指纹、嵌套资源更新及懒加载地址；已纳入 `check-shrine.mjs`。缓存清理会优先处理页面，再分批处理全部变更路径，不再截断于前 200 条。

### 2026-11-18 神社细节修订

视觉以 11 月 14 日的「云上造境」为准。共享导航改为居中的鸟居牌匾，首页用淡纸色和细边框整理五个章节。全站停用导航弹幕 GIF，生成素材与离线校验留作存档。

导航改用各场景的半透明底色，首页顶部不着色、不模糊，向下滚动后浮现磨砂底。鸟居图标取自用户提供的 SVG，随导航配色。藏书目录在单列断点改为竖向卷轴，宽屏保留摊开的书。莉莉光标资源留档，页面恢复系统指针。
