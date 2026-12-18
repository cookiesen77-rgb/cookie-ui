# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。

做一个单文件 HTML（无依赖），页面正中一个「更多操作」按钮，点开右对齐的下拉菜单：

- 菜单 `transform-origin` 对准触发钮右上角，入场 150ms ease-out、从 `scale(.96)` + 上移 4px 出现；退场 100ms，比入场快。
- 菜单宽 200px，外层内边距 6px、圆角 12px；菜单项高 34px、圆角 8px；最后一项「删除」用危险色，上方一条发丝分隔线。
- 再点一次触发钮干脆收起；点外部、按 Esc 关闭（Esc 后焦点回到触发钮；输入法组字时不响应）。
- 跟随系统深浅主题，深色用表面亮度分层；`prefers-reduced-motion: reduce` 时去掉缩放和位移，只留透明度。
