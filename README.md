# cookie-ui

[中文](#中文) · [English](#english)

## 中文

### 定位

`cookie-ui` 是一个给 AI 编码 agent 用的通用界面设计 skill。它让 agent 做页面、组件、动效、深浅主题、界面文案时，按可检查的判据工作：每条规则带数值或判据，能在代码、截图或 DevTools 里查到「是 / 否」。

结构是「通用核心 + 项目层契约」：

- **通用层**（本仓库）：设计原则、设计词汇表、组件 7 态配方、动效曲线与时长、光学对齐、微交互门禁、反 AI 模板味清单、流程与交互、图标设计、验收清单、demo 库。
- **项目层**（你的项目）：品牌、Token、组件原语、设计巡检命令。写在项目的 `DESIGN.md` 或项目自己的设计 skill 里；可覆盖的默认值（Token 值、字体、圆角、间距、动效参数等）冲突时项目层优先，但对比度、命中区、焦点可见、减少动态、键盘可达这类不可自动覆盖的底线只能收紧、不能自动放宽（确需例外必须有明确批准，并写明原因、适用范围和替代措施）。对接方式见 `skills/cookie-ui/references/project-contract.md`。

### 目录

```
skills/cookie-ui/
  SKILL.md              入口：识别项目层 → 查 demo 库 → 判活的类型 → 按任务加载细则
  references/           按需加载的细则，每份 ≤ 400 行
demos/
  <slug>/               index.html（单文件真源）、prompt.md、demo.json、preview.png、oneshot.png
  INDEX.md              给 agent 查的索引（生成）
  index.json            同一份数据给脚本（生成）
  index.html            静态画廊（生成，可挂 GitHub Pages）
sources/                吸收过的外部来源：许可证、取用条目、落点
inbox.md                待处理的链接和 demo 候选
scripts/
  check.mjs             结构门禁（pre-commit）
  build-index.mjs       生成 demo 索引和画廊
  install.sh            把 skill 软链进各 agent 的 skill 目录
```

### 安装

```bash
git clone https://github.com/cookiesen77-rgb/cookie-ui.git cookie-ui
cd cookie-ui
git config core.hooksPath .githooks
scripts/install.sh
```

`install.sh` 把 `skills/` 下的每个 skill 软链进 `~/.claude/skills`、`~/.agents/skills`、`~/.gemini/skills`，可重复执行。用 Claude Code、Codex、Gemini CLI、opencode 等支持 Agent Skills 的工具时，做界面相关的任务会自动触发。

想给自己的项目加项目层：在前端根目录按 `project-contract.md` §6 的模板写一份 `DESIGN.md`；或者建一个自己的设计 skill，入口第一句写「先加载 cookie-ui」，用 `node <cookie-ui>/scripts/check.mjs --repo <你的仓库>` 复用同一套门禁。

### Demo 流程

1. 做界面前，agent 先查 `demos/INDEX.md`，命中就从该 demo 起步，再换成项目 Token。
2. 想新增 demo：复制 `demos/_template/`，写单文件 `index.html`、`prompt.md`、`demo.json`，截 `preview.png`。
3. 用一个没有上下文的新 agent 只读 `prompt.md` 重做一遍，截图存 `oneshot.png`，两张对比，结果写进 `demo.json`。
4. 跑 `node scripts/build-index.mjs` 更新索引和画廊，再跑 `node scripts/check.mjs`。

完整规则见 `skills/cookie-ui/references/demo-library.md`。

### 贡献

- 只收跨项目成立的规则：换一个产品还成立吗？只对某个产品成立的写进那个产品的项目层。
- 规则写成可检查的句子，带数值或判据；不写「100%」「极致」「绝不」这类修饰。
- 同一个数值只在一处定义（如动效曲线只在 `motion-and-polish.md`），别处给指针。
- 吸收外部资料只取判据和数值，用自己的话写，在 `sources/` 记来源和许可证；不整段搬运。
- Demo 只收技法复刻和原创：代码自写、素材换占位、文案改写、注明出处，并通过 one-shot 验证。
- 提交前 `node scripts/check.mjs` 必须通过（pre-commit 会自动跑）。它检查篇幅、孤儿文件、引用和章节引用、demo 完整性与索引是否最新，以及泄漏门禁（本机路径、私有工作区路径、疑似密钥）。
- 欢迎提 PR，但不会在网页上合并：维护者把 PR 拉到本地，跑完包含私有词表的泄漏检查后，以变基方式推到 `main`。PR 页面上合并按钮显示不可用属于正常现象。
- skill 正文用中文；README 和 `demo.json` 中英双语。

### 第三方来源与致谢

本仓库的部分判据和数值提炼自下列公开资料，感谢各位作者。每个来源的作者、许可状态和取用条目见 [`sources/`](sources/README.md)。

| 来源 | 作者 | 对方许可 |
|---|---|---|
| [topinspo 设计词汇表](https://www.topinspo.design/vocabulary) | Ian | 未声明，按保留所有权利处理 |
| [vibedesign.tips](https://vibedesign.tips)、[kubaiicons.com](https://kubaiicons.com) | 枯白 Kubai | 网站未声明开放许可，按保留所有权利处理；图标 MIT |
| [oil-ux](https://ui.oiloil.org/ux/) | oil-oil | MIT |
| [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)、[react-view-transitions](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions) | Vercel Labs | MIT |
| [ui-skills](https://github.com/ibelick/ui-skills)、[skills](https://github.com/ibelick/skills) | ibelick | MIT |
| [userinterface-wiki](https://github.com/raphaelsalaja/userinterface-wiki) | Raphael Salaja | MIT |
| [frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Anthropic | Apache-2.0 |
| [impeccable](https://github.com/pbakaus/impeccable) | pbakaus | Apache-2.0 |
| [skills](https://github.com/emilkowalski/skills)、[文章](https://emilkowal.ski/ui) | Emil Kowalski | skill MIT；文章未声明 |
| [skills](https://github.com/jakubkrehel/skills)、[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | Jakub Krehel | MIT |

- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容；条目编号和标题只用于溯源。
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。

### 许可证

MIT，见 `LICENSE`。MIT 只覆盖本仓库自己写的内容；`sources/` 里列出的外部资料各自遵循其原许可证。

---

## English

### What it is

`cookie-ui` is a general-purpose UI design skill for AI coding agents. When an agent builds pages, components, motion, light/dark themes or interface copy, it works from checkable rules: every rule carries a number or a criterion you can verify as yes/no in code, a screenshot or DevTools.

It is split into a **general core** and a **project-layer contract**:

- **General layer** (this repo): design principles, a design vocabulary, 7-state component recipes, easing curves and durations, optical alignment, micro-interaction gates, an anti-AI-template checklist, flow and interaction, icon design, a pass/fail QA checklist and a demo library.
- **Project layer** (your project): brand, tokens, component primitives and design-lint commands, written in the project's `DESIGN.md` or in its own design skill. When overridable defaults (token values, fonts, radii, spacing, motion parameters) disagree, the project layer wins; non-overridable floors (contrast, hit targets, visible focus, reduced motion, keyboard reachability) can only be tightened and must never be relaxed automatically (any exception requires explicit approval documenting the reason, scope and fallback). See `skills/cookie-ui/references/project-contract.md`.

The skill body is written in Chinese; README and `demo.json` files are bilingual.

### Layout

```
skills/cookie-ui/
  SKILL.md              entry: detect the project layer → check demos → classify the task → load references
  references/           on-demand references, ≤ 400 lines each
demos/
  <slug>/               index.html (single-file source of truth), prompt.md, demo.json, preview.png, oneshot.png
  INDEX.md              index for agents (generated)
  index.json            same data for scripts (generated)
  index.html            static gallery (generated, GitHub Pages ready)
sources/                external sources absorbed: license, items taken, where they landed
inbox.md                links and demo candidates waiting to be processed
scripts/
  check.mjs             structure gate (pre-commit)
  build-index.mjs       builds the demo index and gallery
  install.sh            symlinks skills into each agent's skill folder
```

### Install

```bash
git clone https://github.com/cookiesen77-rgb/cookie-ui.git cookie-ui
cd cookie-ui
git config core.hooksPath .githooks
scripts/install.sh
```

`install.sh` symlinks every skill under `skills/` into `~/.claude/skills`, `~/.agents/skills` and `~/.gemini/skills`; it is safe to re-run. Tools that support Agent Skills (Claude Code, Codex, Gemini CLI, opencode and others) pick it up automatically for UI work.

To add a project layer, write a `DESIGN.md` in your frontend root from the template in `project-contract.md` §6, or create your own design skill whose entry starts with "load cookie-ui first", and reuse the same gate with `node <cookie-ui>/scripts/check.mjs --repo <your-repo>`.

### Demo workflow

1. Before building UI, the agent checks `demos/INDEX.md`; on a match it starts from that demo and swaps in project tokens.
2. To add a demo, copy `demos/_template/`, write a single-file `index.html`, `prompt.md` and `demo.json`, and capture `preview.png`.
3. Have a fresh agent with no context rebuild it from `prompt.md` alone, save its screenshot as `oneshot.png`, compare the two and record the result in `demo.json`.
4. Run `node scripts/build-index.mjs` to refresh the index and gallery, then `node scripts/check.mjs`.

Full rules: `skills/cookie-ui/references/demo-library.md`.

### Contributing

- Only rules that hold across products belong here. Ask: would this still be true for a different product? Product-specific rules go into that product's project layer.
- Write rules as checkable sentences with numbers or criteria; avoid words like "100%", "ultimate" or "never ever".
- Define each value once (easing curves live only in `motion-and-polish.md`) and point to it elsewhere.
- From external material take only criteria and numbers, in your own words, and record the source and its license in `sources/`. Do not copy passages.
- Demos accept technique reproductions and originals only: your own code, placeholder assets, rewritten copy, credited source, and a passing one-shot check.
- `node scripts/check.mjs` must pass before every commit (the pre-commit hook runs it). It checks length limits, orphan files, references and section references, demo completeness and index freshness, and a leak gate (local paths, private workspace paths, likely secrets).
- Pull requests are welcome but are not merged on the web: a maintainer pulls the PR locally, runs the full leak check (including a private word list) and pushes it to `main` as a rebase. A disabled merge button on the PR page is expected.

### Third-party sources & attribution

Some criteria and values in this repository are distilled from the public material below; thanks to the authors. Each source's author, license status and the items taken are recorded in [`sources/`](sources/README.md).

| Source | Author | Upstream license |
|---|---|---|
| [topinspo design vocabulary](https://www.topinspo.design/vocabulary) | Ian | none declared, treated as all rights reserved |
| [vibedesign.tips](https://vibedesign.tips), [kubaiicons.com](https://kubaiicons.com) | Kubai | websites declare no open license, treated as all rights reserved; icons MIT |
| [oil-ux](https://ui.oiloil.org/ux/) | oil-oil | MIT |
| [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines), [react-view-transitions](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions) | Vercel Labs | MIT |
| [ui-skills](https://github.com/ibelick/ui-skills), [skills](https://github.com/ibelick/skills) | ibelick | MIT |
| [userinterface-wiki](https://github.com/raphaelsalaja/userinterface-wiki) | Raphael Salaja | MIT |
| [frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Anthropic | Apache-2.0 |
| [impeccable](https://github.com/pbakaus/impeccable) | pbakaus | Apache-2.0 |
| [skills](https://github.com/emilkowalski/skills), [articles](https://emilkowal.ski/ui) | Emil Kowalski | skill MIT; articles none declared |
| [skills](https://github.com/jakubkrehel/skills), [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | Jakub Krehel | MIT |

- This repository restates criteria and values in its own words and contains no original passages, images, demo code, prompts or paid content; entry numbers and titles are cited only for traceability.
- If you hold rights to any of this material and want it removed or changed, open an issue in this repository and we will remove it.

### License

MIT, see `LICENSE`. The MIT license covers only the content written for this repository; external material listed in `sources/` keeps its own license.
