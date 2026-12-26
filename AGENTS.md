# cookie-ui

开源的通用设计 skill：任何 Web 项目做 UI / UX / 动效 / 前端设计时加载。结构是「通用核心 + 项目层契约」：本仓库只放跨项目成立的判据和默认值，项目专属的品牌、Token、原语、门禁放在各项目自己的设计 skill 或 `DESIGN.md` 里，按 `skills/cookie-ui/references/project-contract.md` 对接。

## 目录

- `skills/<name>/SKILL.md`：skill 入口，只做路由和底线，≤ 120 行。
- `skills/<name>/references/`：按需加载的细则，每份 ≤ 400 行，必须出现在本 skill 的 SKILL.md 路由表里。
- `demos/<slug>/`：demo 库；格式、入库标准、流程只写在 `skills/cookie-ui/references/demo-library.md`。
- `sources/<name>.md`：吸收过的外部来源：顶部统一的「声明 / Notice」（格式见 `sources/README.md`），再写取用条目、落到哪一节、没采用什么。
- `inbox.md`：待处理的链接和 demo 候选；每日进化先处理它，落地一条删一条。
- `.githooks/pre-push`：推送前校验根提交必须是公开首发，防止旧私有历史经 merge / rebase 混进公开仓库；`commit-msg` 与 pre-push 还按同一套泄漏规则查提交说明（说明和文件一样公开）。
- `scripts/check.mjs`：结构门禁，pre-commit 自动跑；`--repo <dir>` 检查别的 skill 仓库（项目层复用它，不复制）。
- `scripts/build-index.mjs`：从各 `demo.json` 生成 `demos/INDEX.md`、`demos/index.json`、`demos/index.html`；`--dir <目录>` 给别的仓库（如私有层）的 demo 目录生成。
- `scripts/install.sh`：把 skill 软链进 `~/.claude/skills`、`~/.agents/skills`、`~/.gemini/skills`；可传目录参数链接别的仓库的 skill。

## 门禁

`check.mjs` 对所有仓库都查：frontmatter（`name` 等于目录名、description ≤ 1024 字符）、篇幅、孤儿 reference、reference 引用（含跨 skill）、`` `x.md` §N `` 章节标题，及 `references` 的 `css` 代码块空声明（`prop: ;`）与残缺 `calc()`。`skill-check.json` 打开其余项：

| 字段 | 作用 |
|---|---|
| `public: true` | 泄漏门禁：查路径与前 8KB 无 NUL 的文本；默认工作树，`--staged` 暂存区，`--tree <rev>` 提交树 |
| `demos: "demos"` | demo 完整性、`demo.json`、索引、`assets/` 自带素材（webp、限额、出处、引用）、字体加载、CSS 空声明与残缺 `calc()`，以及等宽数字撑开分隔符（非等宽字体开 `tabular-nums` 且文字含「数字:数字」「数字,数字」；目视确认后在规则里写 `/* tnum-checked: 原因 */` 放行）；`index.html` 之外的 `index.<语言>.html` 同样检查 |
| `preview: [宽, 高]` | `preview.png` 像素尺寸，默认 `[1280, 800]`；整页模板这类大图展示的仓库写 `[2560, 1600]` |
| `workspace: { var, bareCode }` | 私有项目层用：校验 `$<var>` 工作区路径和裸代码路径真实存在 |

泄漏门禁规则（本仓库 `public: true`）：

1. 本机路径：`/Users/<名>`、`/home/<名>/`、盘符 + `\Users\`、`~/<目录>` 等。
2. 工作区路径变量：`$<名>/` 与 `${<名>}/`（`PWD`、`HOME`、`TMPDIR` 除外）。
3. 疑似密钥：`sk-`、`ghp_`、`github_pat_`、`AKIA` 开头的长串。
4. 私有词表：放 `<git-common-dir>/info/leak-denylist` 或由 `SKILL_LEAK_DENYLIST` 指定；`#` 为注释，字面量做 NFKC + 小写并视空白/连字符/下划线等价，`re:` 按正则加 `i`。默认缺词表只跑 1–3 条并提示；`--strict`、`COOKIE_UI_STRICT=1`、`--tree` 下缺词表即失败。钩子只对维护者（`git config cookie-ui.maintainer true`）开严格：pre-commit 加 `--strict`，commit-msg 跑 `--message-file`，pre-push 对推送的提交跑 `--tree` 和 `--messages <区间>`；外部贡献者不需要词表。

## 规矩

- 克隆后先 `git config core.hooksPath .githooks`，再跑 `scripts/install.sh`；维护者另设 `git config cookie-ui.maintainer true` 并装好私有词表。
- 本仓库只写跨项目成立的内容；只对某个项目成立的数值、组件名、路径写进那个项目的项目层。拿不准时问：换一个产品还成立吗？
- 规则写成可执行、可检查的句子，带数值或判据；不写「100%」「极致」「绝不」「旗舰」这类修饰。
- 同一个数值只在一处定义（动效曲线和时长只在 `motion-and-polish.md`），别处给指针。
- 颜色只写 Token 角色名（`project-contract.md` §4），不写某个项目的色值。
- 吸收外部来源只取判据和数值，不整段搬运；每个来源在 `sources/` 写声明、取用条目和落点，写完按 `sources/README.md` 的方法和原文逐句比对。
- 改章节编号会让别处的 `§N` 引用漂移，门禁会拦；改完跑 `node scripts/check.mjs`，必要时带 `--repo` 检查项目层仓库。
- 能写成脚本或 lint 的规则放进项目的设计巡检，skill 里只留指针。
- demo 配图要奇异古怪、有艺术感、反常识：先定一个不可能的画面（谁变成了什么、什么放错了地方或尺度），再给整组定同一种媒介和色调；不用图库式的风景、旅行照和标准头像。参照 `demos/bencho-carousel/`、`demos/bencho-image-accordion/`。图在 ego-browser 里用 Google Flow 生成（维护者账号已登录），`demo.json` 的 `assets.tool` 写 `Google Flow (<模型>)`，不用别的出图工具；技术限额见 `demo-library.md` §4。
- skill 正文用中文；README 和 `demo.json` 中英双语。
