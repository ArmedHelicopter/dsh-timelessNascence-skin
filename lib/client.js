// dsh-nascence-skin — 浏览器半边（模板：由 tools/build-client.mjs 注入素材 data URI 后生成 lib/client.js）
//
// 设计语言（Timeless Nascence）：藏青 / 黑 / 白，极简、科技、神圣。
//   · 深色：void #05070f 底 / navy #0b1430 面板 / navy-2 #111c40 抬升，1px 发丝线分隔，白字
//   · 浅色：#f6f7fb 底 / 白面板 / 藏青字
//   · 钴蓝 (#3d6bff / 浅色 #2148e8) 只用于焦点、激活、链接与唯一一处辉光
//   · 唯一的签名纹样：一条 1px 横向光痕（透明 → 钴蓝 → 白 → 透明），在标题栏下沿与首屏标题下方
// 纪律：只做表现层；规则挂 html[data-dsh-nascence-skin]；主题直接用宿主 body[data-ds-dark-theme]；
//      背景画在 body 级 .tn-scene 上（z 0），#root 提到 z 1；装饰不拦点击。
//      不替换宿主原生图标，只保留品牌徽记 logo-glow / guide-hero。
window.__ModuleLoader__.load({
  id: 'dsh-nascence-skin',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const LOGO = 'data:image/png;base64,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'
    const ICON_GUIDE_HERO = 'data:image/png;base64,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'
    // 顶栏居中的字标；侧栏品牌位用全大写的正式名
    const CAPTION_BRAND = 'Timeless Nascence'
    const BRAND_NAME = 'TIMELESS NASCENCE'
    // 启动动画：由宿主侧 lib/index.js 的 /dsh-nascence-skin/assets 前缀路由提供（与字体同源）
    const SPLASH_URL = '/dsh-nascence-skin/assets/splash.webm'

    const CSS = `@font-face {
font-family: 'TMLS Pixel';
src: url('/dsh-nascence-skin/fonts/proportional.woff2') format('woff2');
font-weight: 400;
font-style: normal;
font-display: swap;
}
@font-face {
font-family: 'TMLS Pixel Mono';
src: url('/dsh-nascence-skin/fonts/monospaced.woff2') format('woff2');
font-weight: 400;
font-style: normal;
font-display: swap;
}
html[data-dsh-nascence-skin] {
--tn-font: 'Inter', 'HarmonyOS Sans SC', 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif;
--tn-font-mono: 'JetBrains Mono', 'Cascadia Mono', Consolas, 'Microsoft YaHei UI', ui-monospace, monospace;
--tn-font-label: 'JetBrains Mono', 'Cascadia Mono', monospace;
--tn-track: 0.12em;
--tn-radius: 6px;
--tn-radius-card: 10px;
}
html[data-dsh-nascence-skin] body {
--tn-void: #05070f;
--tn-navy: #0b1430;
--tn-navy-2: #111c40;
--tn-line: rgba(232, 238, 255, 0.08);
--tn-line-strong: rgba(232, 238, 255, 0.18);
--tn-text: #eef2ff;
--tn-text-dim: #8f9abb;
--tn-white: #ffffff;
--tn-silver: #c9d1e6;
--tn-accent: #3d6bff;
--tn-accent-glow: rgba(61, 107, 255, 0.35);
--tn-panel: var(--tn-navy);
--tn-raised: var(--tn-navy-2);
--tn-bg: var(--tn-void);
--tn-btn-bg: #ffffff;
--tn-btn-ink: #0b1430;
--tn-red: #ff6b7f;
--tn-warn: #e9c46a;
--tn-streak: linear-gradient(90deg, transparent 0%, rgba(61, 107, 255, 0.0) 12%, var(--tn-accent) 38%, #ffffff 50%, var(--tn-accent) 62%, rgba(61, 107, 255, 0.0) 88%, transparent 100%);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) {
--tn-void: #f6f7fb;
--tn-navy: #ffffff;
--tn-navy-2: #eef1f8;
--tn-line: rgba(11, 20, 48, 0.08);
--tn-line-strong: rgba(11, 20, 48, 0.18);
--tn-text: #0b1430;
--tn-text-dim: #5b6480;
--tn-white: #ffffff;
--tn-silver: #3a4466;
--tn-accent: #2148e8;
--tn-accent-glow: rgba(33, 72, 232, 0.25);
--tn-btn-bg: #0b1430;
--tn-btn-ink: #ffffff;
--tn-red: #d0384f;
--tn-warn: #a87a12;
--tn-streak: linear-gradient(90deg, transparent 0%, rgba(33, 72, 232, 0.0) 12%, var(--tn-accent) 38%, #0b1430 50%, var(--tn-accent) 62%, rgba(33, 72, 232, 0.0) 88%, transparent 100%);
}
html[data-dsh-nascence-skin][data-tn-font='mono'] {
--tn-font: 'Cascadia Mono', 'DengXian', '等线', 'Microsoft YaHei UI', 'Microsoft YaHei', ui-monospace, monospace;
}
html[data-dsh-nascence-skin][data-tn-font='mono'][data-tn-cjk='yahei'] {
--tn-font: 'Cascadia Mono', 'Microsoft YaHei UI', 'Microsoft YaHei', ui-monospace, monospace;
}
html[data-dsh-nascence-skin][data-tn-font='system'] {
--tn-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei UI', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}
html[data-dsh-nascence-skin][data-tn-font='pixel'] {
--tn-font: 'TMLS Pixel', 'Cascadia Mono', 'JetBrains Mono', Consolas, 'Microsoft YaHei', ui-monospace, monospace;
--tn-font-mono: 'TMLS Pixel Mono', 'Cascadia Mono', 'JetBrains Mono', Consolas, ui-monospace, monospace;
}
html[data-dsh-nascence-skin] body {
--dsw-alias-bg-base: transparent;
--dsw-alias-bg-layer-1: var(--tn-navy);
--dsw-alias-bg-layer-2: var(--tn-navy-2);
--dsw-alias-bg-layer-3: var(--tn-navy-2);
--dsw-alias-bg-overlay: var(--tn-navy);
--dsw-alias-bg-module-platform: var(--tn-navy);
--dsw-alias-bg-multi-select: var(--tn-navy-2);
--dsw-specific-sidebar-fill: color-mix(in srgb, var(--tn-navy) 45%, var(--tn-void));
--dsw-specific-input-major: var(--tn-navy);
--dsw-specific-selector: var(--tn-navy);
--dsw-specific-menu: var(--tn-navy);
--dsw-specific-tip: var(--tn-navy);
--dsw-alias-card-fill: var(--tn-navy);
--dsw-alias-card-fill-hover: var(--tn-navy-2);
--dsw-alias-card-tile-fill: var(--tn-navy-2);
--dsw-alias-menu-group-header-fill: var(--tn-navy);
--dsw-alias-button-elevated-fill: var(--tn-navy-2);
--dsw-alias-button-floating-fill: var(--tn-navy);
--dsw-alias-button-floating-hover: var(--tn-navy-2);
--dsw-alias-button-ghost-active-fill: var(--tn-navy-2);
--dsw-alias-button-ghost-active-hover: var(--tn-navy-2);
--dsw-alias-button-ghost-active-border: var(--tn-line-strong);
--dsw-alias-button-tool-bar-fill: transparent;
--dsw-alias-button-tool-bar-hover: var(--tn-navy-2);
--dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--tn-text) 6%, transparent);
--dsw-alias-interactive-bg-active: color-mix(in srgb, var(--tn-text) 10%, transparent);
--dsw-alias-interactive-bg-hover-accent: color-mix(in srgb, var(--tn-accent) 14%, transparent);
--dsw-alias-interactive-bg-hover-solid: var(--tn-navy-2);
--dsw-alias-border-l1: var(--tn-line);
--dsw-alias-border-l2: var(--tn-line-strong);
--dsw-alias-border-l3: color-mix(in srgb, var(--tn-text) 28%, transparent);
--dsw-alias-border-selected: var(--tn-accent);
--dsw-alias-switch-thumb: #ffffff;
--dsw-alias-hovercard-bg: var(--tn-navy);
--dsw-alias-tooltip-bg: var(--tn-navy);
--dsw-alias-toast-bg: var(--tn-navy);
--dsw-alias-brand-primary: var(--tn-accent);
--dsw-alias-state-business-primary: var(--tn-accent);
--dsw-alias-state-error-primary: var(--tn-red);
--dsw-alias-state-warn-primary: var(--tn-warn);
--dsw-alias-state-success-primary: var(--tn-accent);
--tn-surface-strong: var(--tn-navy);
--dsw-static-neutral-00: #ffffff;
--dsw-static-neutral-50: #eef2ff;
--dsw-static-neutral-60: #e6eaf5;
--dsw-static-neutral-75: #dce1ee;
--dsw-static-neutral-100: #c9d1e6;
--dsw-static-neutral-150: #b6bfd6;
--dsw-static-neutral-200: #a3adc8;
--dsw-static-neutral-250: #8f9abb;
--dsw-static-neutral-300: #7c87a8;
--dsw-static-neutral-400: #646f90;
--dsw-static-neutral-500: #4f5a7a;
--dsw-static-neutral-550: #454f6e;
--dsw-static-neutral-600: #3a4466;
--dsw-static-neutral-700: #2a3354;
--dsw-static-neutral-750: #222b4a;
--dsw-static-neutral-800: #1a2342;
--dsw-static-neutral-850: #141d3a;
--dsw-static-neutral-875: #111c40;
--dsw-static-neutral-900: #0e1734;
--dsw-static-neutral-950: #0b1430;
--dsw-static-neutral-1000: #05070f;
--dsw-static-neutral-bluish-00: var(--dsw-static-neutral-00);
--dsw-static-neutral-bluish-50: var(--dsw-static-neutral-50);
--dsw-static-neutral-bluish-55: var(--dsw-static-neutral-50);
--dsw-static-neutral-bluish-60: var(--dsw-static-neutral-60);
--dsw-static-neutral-bluish-75: var(--dsw-static-neutral-75);
--dsw-static-neutral-bluish-90: var(--dsw-static-neutral-75);
--dsw-static-neutral-bluish-100: var(--dsw-static-neutral-100);
--dsw-static-neutral-bluish-150: var(--dsw-static-neutral-150);
--dsw-static-neutral-bluish-200: var(--dsw-static-neutral-200);
--dsw-static-neutral-bluish-300: var(--dsw-static-neutral-300);
--dsw-static-neutral-bluish-310: var(--dsw-static-neutral-300);
--dsw-static-neutral-bluish-400: var(--dsw-static-neutral-400);
--dsw-static-neutral-bluish-500: var(--dsw-static-neutral-500);
--dsw-static-neutral-bluish-600: var(--dsw-static-neutral-600);
--dsw-static-neutral-bluish-700: var(--dsw-static-neutral-700);
--dsw-static-neutral-bluish-750: var(--dsw-static-neutral-750);
--dsw-static-neutral-bluish-800: var(--dsw-static-neutral-800);
--dsw-static-neutral-bluish-850: var(--dsw-static-neutral-850);
--dsw-static-neutral-bluish-875: var(--dsw-static-neutral-875);
--dsw-static-neutral-bluish-900: var(--dsw-static-neutral-900);
--dsw-static-neutral-bluish-950: var(--dsw-static-neutral-950);
--dsw-static-neutral-bluish-1000: var(--dsw-static-neutral-1000);
--dsw-font-family: var(--tn-font) !important;
--dsh-font-family-text: var(--tn-font) !important;
--dsh-font-family-text-default: var(--tn-font) !important;
--dsw-font-family-brand: var(--tn-font) !important;
--dsw-font: var(--tn-font) !important;
--dsw-font-mono: var(--tn-font-mono) !important;
--dsh-font-mono: var(--tn-font-mono) !important;
--ds-font-family-code: var(--tn-font-mono) !important;
--dsh-font-family-code: var(--tn-font-mono) !important;
--dsw-font-markdown-code-block: var(--tn-font-mono) !important;
font-family: var(--tn-font) !important;
letter-spacing: 0.005em;
background-color: var(--tn-void);
}
html[data-dsh-nascence-skin] :is(dialog, [role='dialog'], [role='alertdialog']) {
--dsw-alias-bg-base: var(--tn-surface-strong);
}
html[data-dsh-nascence-skin] body[data-ds-dark-theme] select {
color-scheme: dark;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) select {
color-scheme: light;
}
html[data-dsh-nascence-skin] body :is(option, optgroup) {
background-color: var(--tn-navy) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] :is(button, input, textarea, select, option) {
font-family: var(--tn-font) !important;
}
html[data-dsh-nascence-skin] :is(code, pre, kbd, samp),
html[data-dsh-nascence-skin] :is(code, pre, kbd, samp) :where(*),
html[data-dsh-nascence-skin] :is([data-terminal], .xterm, .monaco-editor),
html[data-dsh-nascence-skin] :is([data-terminal], .xterm, .monaco-editor) :where(*),
html[data-dsh-nascence-skin] :is([class*='codeBlock'], [class*='CodeBlock'], [class*='inlineCode'], [class*='mono'], [class*='Mono'], [class*='json'], [class*='Json']) {
font-family: var(--tn-font-mono) !important;
}
html[data-dsh-nascence-skin] button[class*='_primary'] {
background: var(--tn-btn-bg) !important;
color: var(--tn-btn-ink) !important;
border: 1px solid var(--tn-btn-bg) !important;
border-radius: var(--tn-radius) !important;
box-shadow: none !important;
transition: box-shadow 140ms ease, opacity 140ms ease;
}
html[data-dsh-nascence-skin] :is(button, a)[class*='_primary'] :is(svg, span, path) {
color: var(--tn-btn-ink) !important;
fill: currentColor;
}
html[data-dsh-nascence-skin] button[class*='_primary']:hover:not(:disabled) {
box-shadow: 0 0 0 1px var(--tn-accent), 0 0 0 4px var(--tn-accent-glow) !important;
}
html[data-dsh-nascence-skin] button[class*='_primary']:disabled {
opacity: 0.4;
}
html[data-dsh-nascence-skin] :is(button, a, input, select, textarea, [role='switch'], [tabindex]):focus-visible {
outline: 1px solid var(--tn-accent) !important;
outline-offset: 2px;
}
html[data-dsh-nascence-skin] a:not([class]) {
color: var(--tn-accent);
}
html[data-dsh-nascence-skin] .tn-scene {
position: fixed;
inset: 0;
z-index: 0;
pointer-events: none;
background: var(--tn-void);
}
html[data-dsh-nascence-skin] .tn-scene::before {
content: '';
position: absolute;
inset: 0;
display: none;
pointer-events: none;
background-image:
radial-gradient(1px 1px at 23px 37px, rgba(255, 255, 255, 0.35) 50%, transparent 100%),
radial-gradient(1px 1px at 118px 92px, rgba(255, 255, 255, 0.22) 50%, transparent 100%),
radial-gradient(1px 1px at 194px 154px, rgba(201, 209, 230, 0.28) 50%, transparent 100%),
radial-gradient(1px 1px at 67px 176px, rgba(255, 255, 255, 0.18) 50%, transparent 100%);
background-size: 211px 211px, 293px 293px, 251px 251px, 173px 173px;
opacity: 0.5;
}
html[data-dsh-nascence-skin][data-tn-starfield='on'] .tn-scene::before {
display: block;
}
html[data-dsh-nascence-skin][data-tn-starfield='on'] body:not([data-ds-dark-theme]) .tn-scene::before {
background-image:
radial-gradient(1px 1px at 23px 37px, rgba(11, 20, 48, 0.2) 50%, transparent 100%),
radial-gradient(1px 1px at 118px 92px, rgba(11, 20, 48, 0.14) 50%, transparent 100%),
radial-gradient(1px 1px at 194px 154px, rgba(11, 20, 48, 0.16) 50%, transparent 100%);
background-size: 211px 211px, 293px 293px, 251px 251px;
}
html[data-dsh-nascence-skin] [id='root'] {
position: relative;
z-index: 1 !important;
background: transparent !important;
}
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol']) {
background: transparent;
}
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='centerCol'] {
background: transparent;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body > span[style*='--dsw-specific-sidebar-fill'] {
background-color: var(--tn-void) !important;
color: var(--tn-text) !important;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body > [data-windows-menu] {
--dsw-alias-label-primary: var(--tn-text) !important;
--dsw-alias-label-secondary: var(--tn-text-dim) !important;
--dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--tn-text) 8%, transparent) !important;
--dsw-alias-state-business-primary: var(--tn-accent) !important;
}
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol'])::before {
content: '';
position: absolute;
top: 0;
left: 0;
right: 0;
height: var(--dsh-windows-titlebar-height, 40px);
background:
var(--tn-streak) left bottom / 100% 1px no-repeat,
linear-gradient(var(--tn-line), var(--tn-line)) left bottom / 100% 1px no-repeat,
var(--tn-void);
}
html[data-windows-titlebar][data-dsh-nascence-skin] .tn-caption-controls {
position: fixed;
top: 10px;
right: 138px;
width: 1px;
height: calc(var(--dsh-windows-titlebar-height, 40px) - 20px);
pointer-events: none;
z-index: 41;
background: var(--tn-line-strong);
}
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol'])::after {
content: '${CAPTION_BRAND}';
position: absolute;
top: 0;
left: 0;
right: 0;
height: var(--dsh-windows-titlebar-height, 40px);
display: flex;
align-items: center;
justify-content: center;
padding-left: 0.35em;
z-index: 1;
pointer-events: none;
font-family: var(--tn-font);
font-size: 13px;
font-weight: 300;
letter-spacing: 0.35em;
text-transform: none;
white-space: nowrap;
color: #ffffff;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='frame']:has(> [class*='centerCol'])::after {
color: var(--tn-text);
}
@media (max-width: 760px) {
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol'])::after {
display: none;
}
}
html[data-windows-titlebar][data-dsh-nascence-skin] [data-slot='sidebar'] button:is([data-sidebar-toggle], [class*='toggle']) {
color: var(--tn-text);
border-radius: var(--tn-radius);
}
html[data-dsh-nascence-skin] .tn-brand {
display: inline-flex;
align-items: center;
justify-content: center;
}
html[data-dsh-nascence-skin] .tn-brand img {
display: block;
height: 26px;
width: auto;
margin: -3px 0;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) :is(.tn-brand img, .tn-hero-logo) {
filter: invert(1) hue-rotate(180deg);
}
html[data-dsh-nascence-skin] .tn-name {
font-family: var(--tn-font-label);
font-size: 11px;
font-weight: 500;
letter-spacing: 0.22em;
text-transform: uppercase;
color: var(--tn-text) !important;
white-space: nowrap;
}
html[data-dsh-nascence-skin] .tn-hero-logo {
display: block;
height: 64px;
width: auto;
margin: -8px 0;
opacity: 0.96;
filter: drop-shadow(0 0 14px var(--tn-accent-glow));
}
html[data-dsh-nascence-skin] [data-composer-card] + div[class*='dock'] {
position: relative;
isolation: isolate;
}
html[data-dsh-nascence-skin] [data-composer-card] + div[class*='dock']::before {
content: '';
position: absolute;
left: calc(-1 * var(--tn-dock-bleed-l, 48px));
right: calc(-1 * var(--tn-dock-bleed-r, 48px));
top: 0;
bottom: -2px;
z-index: -1;
pointer-events: none;
background: var(--tn-void);
}
html[data-dsh-nascence-skin] [data-composer-card] {
position: relative !important;
border: 1px solid var(--tn-line-strong) !important;
border-radius: var(--tn-radius-card) !important;
background: var(--tn-navy) !important;
box-shadow: none !important;
transition: border-color 140ms ease, box-shadow 140ms ease;
}
html[data-dsh-nascence-skin] [data-composer-card]:focus-within {
border-color: var(--tn-accent) !important;
box-shadow: 0 0 0 3px var(--tn-accent-glow) !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_primary'] {
border-radius: var(--tn-radius) !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_add'] {
border: 1px solid var(--tn-line-strong) !important;
background: transparent !important;
color: var(--tn-text) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_add']:hover:not(:disabled) {
background: var(--tn-navy-2) !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tab'] {
padding: 4px 8px !important;
border: 0 !important;
border-radius: 0 !important;
background: transparent !important;
color: var(--tn-text-dim) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tab']:hover {
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tabActive'] {
color: var(--tn-text) !important;
box-shadow: inset 0 -1px 0 var(--tn-accent) !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tabActive']::after {
display: none !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button [class*='_tabLabel'] {
margin: 0 !important;
padding: 0 !important;
border: 0 !important;
background-color: transparent !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] button[class*='newSession'] {
border: 1px solid var(--tn-line-strong) !important;
border-radius: var(--tn-radius) !important;
background: transparent !important;
color: var(--tn-text) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] button[class*='newSession']:hover {
background: var(--tn-navy-2) !important;
}
html[data-dsh-nascence-skin] [data-action-card],
html[data-dsh-nascence-skin] [data-tool] [class*='_card']:not([class*='cardBody']):not([class*='cardHeader']):not([class*='cardFooter']),
html[data-dsh-nascence-skin] [data-changed-files],
html[data-dsh-nascence-skin] [data-presented-file],
html[data-dsh-nascence-skin] [class*='cr4P6W_card'] {
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius-card) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='sessionRow'][class*='selected'],
html[data-dsh-nascence-skin] [data-slot='sidebar'] [data-row-key][aria-selected='true'],
html[data-dsh-nascence-skin] [class*='panelList'] button[aria-current]:not([aria-current='false']):not([data-index]) {
position: relative;
border: 0 !important;
border-radius: var(--tn-radius) !important;
background: var(--tn-navy-2) !important;
box-shadow: inset 2px 0 0 var(--tn-accent) !important;
color: var(--tn-text) !important;
--dsw-alias-label-primary: var(--tn-text);
}
html[data-dsh-nascence-skin] div:has(> [class*='hoverContent']),
html[data-dsh-nascence-skin] div:has(> div > [class*='hoverContent']) {
background-color: transparent !important;
border: 0 !important;
border-radius: 0 !important;
box-shadow: none !important;
padding: 0 !important;
overflow: visible !important;
}
html[data-dsh-nascence-skin] [class*='hoverTitle'] {
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [class*='hoverPath'] {
color: var(--tn-text-dim) !important;
font-family: var(--tn-font-mono);
}
html[data-dsh-nascence-skin] :is([class*='hoverTime'], [class*='hoverStatus']) {
color: var(--tn-text-dim) !important;
font-family: var(--tn-font-label);
letter-spacing: var(--tn-track);
text-transform: uppercase;
font-size: 10.5px;
}
html[data-dsh-nascence-skin] :is([role='menu'], [role='listbox'], [role='tooltip'], [class*='hoverContent']) {
box-sizing: border-box;
border: 1px solid var(--tn-line-strong) !important;
border-radius: var(--tn-radius-card) !important;
background: var(--tn-navy) !important;
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [role='tooltip'] {
border-radius: var(--tn-radius) !important;
}
html[data-dsh-nascence-skin] [class*='hoverContent'] {
padding: 8px 10px !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) :is([role='menu'], [role='listbox'], [role='tooltip'], [class*='hoverContent']) {
box-shadow: 0 8px 24px rgba(11, 20, 48, 0.1) !important;
}
html[data-dsh-nascence-skin] :is([role='option'], [role='menuitem']) {
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] :is([role='menu'], [role='listbox']) :is([role='menuitem'], [role='menuitemcheckbox'], [role='menuitemradio'], [role='option']):is(:hover, :focus-visible, [data-highlighted], [aria-selected='true']) {
border-radius: var(--tn-radius) !important;
background: var(--tn-navy-2) !important;
box-shadow: inset 2px 0 0 var(--tn-accent) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] :is([role='option'], [role='treeitem'], [role='row'], [role='gridcell'], [role='listitem'])[aria-selected='true']:not([data-slot='sidebar'] [data-row-key]),
html[data-dsh-nascence-skin] [data-row-key][aria-selected='true']:not([data-slot='sidebar'] [data-row-key]) {
border-radius: var(--tn-radius) !important;
background: var(--tn-navy-2) !important;
box-shadow: inset 2px 0 0 var(--tn-accent) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [role='tab'][aria-selected='true'],
html[data-dsh-nascence-skin] [role='tablist'] :is(button, a)[aria-current]:not([aria-current='false']):not([data-index]),
html[data-dsh-nascence-skin] :is(nav, [role='navigation']) :is(button, a)[aria-current]:not([aria-current='false']):not([data-index]) {
border-radius: var(--tn-radius) !important;
background: var(--tn-navy-2) !important;
color: var(--tn-text) !important;
box-shadow: inset 2px 0 0 var(--tn-accent) !important;
}
html[data-dsh-nascence-skin] [data-message-bubble] {
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius-card) !important;
background: var(--tn-navy-2) !important;
color: var(--tn-text) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [class*='codeBlock']:not(pre),
html[data-dsh-nascence-skin] .md-code-block {
position: relative;
overflow: hidden;
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius-card) !important;
background: color-mix(in srgb, var(--tn-navy) 55%, var(--tn-void)) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [class*='codeBlock']:not(pre) > :is([class*='header'], [class*='toolbar']),
html[data-dsh-nascence-skin] .md-code-block :is([class*='header'], [data-code-block-banner]) {
min-height: 30px;
border-bottom: 1px solid var(--tn-line) !important;
border-radius: 0 !important;
background: transparent !important;
color: var(--tn-text-dim) !important;
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='header'], [data-code-block-banner]) {
padding: 6px 12px !important;
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='language'], [class*='infostring']) {
color: var(--tn-text-dim) !important;
font-family: var(--tn-font-label) !important;
font-size: 10.5px !important;
letter-spacing: var(--tn-track) !important;
text-transform: uppercase;
}
html[data-dsh-nascence-skin] :is([class*='codeBlock']:not(pre) > :is([class*='header'], [class*='toolbar']), .md-code-block :is([class*='header'], [data-code-block-banner])) button {
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius) !important;
background: transparent !important;
color: var(--tn-text-dim) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] :is([class*='codeBlock']:not(pre) > :is([class*='header'], [class*='toolbar']), .md-code-block :is([class*='header'], [data-code-block-banner])) button:hover {
border-color: var(--tn-line-strong) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [class*='codeBlock'] pre,
html[data-dsh-nascence-skin] .md-code-block pre {
border: 0 !important;
border-radius: 0 !important;
background: transparent !important;
color: var(--tn-text) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] pre:not([class*='codeBlock']):not(.md-code-block pre) {
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius-card) !important;
background: color-mix(in srgb, var(--tn-navy) 55%, var(--tn-void)) !important;
color: var(--tn-text) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] :not(pre) > code:not([class]) {
border: 1px solid var(--tn-line);
border-radius: 4px;
background: var(--tn-navy-2);
}
html[data-dsh-nascence-skin] .md-code-block {
--dsl-code-block-line-white-space: pre;
}
html[data-dsh-nascence-skin] .md-code-block :where(pre) {
overflow-x: auto !important;
overflow-y: hidden !important;
}
html[data-dsh-nascence-skin] .md-code-block :where(pre, code),
html[data-dsh-nascence-skin] .md-code-block :where(pre) code > .line {
white-space: pre !important;
overflow-wrap: normal !important;
word-break: normal !important;
}
html[data-dsh-nascence-skin] .md-code-block,
html[data-dsh-nascence-skin] .md-code-block :where(pre, code) {
letter-spacing: 0 !important;
font-family: var(--tn-font-mono) !important;
font-variant-numeric: tabular-nums;
}
html[data-dsh-nascence-skin] .md-code-block :where(pre) code > .line::before {
font-family: var(--tn-font-mono) !important;
letter-spacing: 0 !important;
font-variant-numeric: tabular-nums;
white-space: nowrap;
}
html[data-dsh-nascence-skin] [class*='hE4tRW_root'] {
border-bottom: 1px solid var(--tn-line) !important;
}
html[data-dsh-nascence-skin] hr {
height: 1px !important;
border: 0 !important;
background: var(--tn-line) !important;
}
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child {
position: relative;
color: transparent !important;
-webkit-text-fill-color: transparent !important;
font-size: 0 !important;
max-width: min(760px, 82vw) !important;
line-height: 1.3 !important;
white-space: normal !important;
}
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child::before {
content: var(--tn-hero-label, '');
display: inline-block;
font-family: var(--tn-font);
font-size: clamp(20px, 2.2vw, 26px);
font-weight: 300;
letter-spacing: 0.08em;
line-height: 1.3;
color: var(--tn-text);
-webkit-text-fill-color: currentColor;
text-align: center;
}
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child::after {
content: '';
position: absolute;
left: 50%;
bottom: -16px;
width: min(420px, 70vw);
height: 1px;
transform: translateX(-50%);
background: var(--tn-streak);
pointer-events: none;
opacity: 0;
transition: opacity 600ms ease;
}
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child[data-tn-hero-title]:not([data-tn-hero-typing])::after {
opacity: 1;
}
html[data-dsh-nascence-skin] [class*='runningText'] {
position: relative;
color: transparent !important;
-webkit-text-fill-color: transparent !important;
background: none !important;
}
html[data-dsh-nascence-skin] [class*='runningText'] * {
color: transparent !important;
-webkit-text-fill-color: transparent !important;
background: none !important;
}
html[data-dsh-nascence-skin] [class*='runningText']::before {
content: var(--tn-running-label, '深度求索中') var(--tn-running-suffix, '');
position: absolute;
left: 0;
top: 50%;
transform: translateY(-50%);
font-size: var(--dsh-content-font-size-secondary, 13px);
line-height: 1.4;
color: var(--dsw-alias-label-deep-diving, var(--tn-accent));
-webkit-text-fill-color: currentColor;
white-space: nowrap;
pointer-events: none;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] {
box-sizing: border-box !important;
overflow: hidden !important;
border: 1px solid var(--tn-line-strong) !important;
border-radius: var(--tn-radius-card) !important;
background: var(--tn-navy) !important;
box-shadow: 0 16px 48px rgba(0, 0, 0, 0.35) !important;
--dsw-alias-bg-base: var(--tn-navy);
--dsw-radius-xs: 4px;
--dsw-radius-sm: 6px;
--dsw-radius-md: 6px;
--dsw-radius-lg: 10px;
--dsw-radius-xl: 10px;
--dsw-radius-panel: 10px;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] {
box-shadow: 0 16px 48px rgba(11, 20, 48, 0.12) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='header'] {
border-bottom: 1px solid var(--tn-line);
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navTitle'] {
color: var(--tn-text) !important;
font-weight: 500;
letter-spacing: 0.04em;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='close'] {
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius) !important;
background: transparent !important;
color: var(--tn-text-dim) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='close']:hover {
border-color: var(--tn-line-strong) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] nav {
background: color-mix(in srgb, var(--tn-navy) 50%, var(--tn-void));
border-right: 1px solid var(--tn-line);
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell'] {
border-radius: var(--tn-radius) !important;
color: var(--tn-text-dim) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell']:hover {
background: color-mix(in srgb, var(--tn-text) 5%, transparent) !important;
color: var(--tn-text) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell'][class*='active' i],
html[data-dsh-nascence-skin] [class*='navCell'][class*='active' i] {
border: 0 !important;
border-radius: var(--tn-radius) !important;
background: var(--tn-navy-2) !important;
color: var(--tn-text) !important;
box-shadow: inset 2px 0 0 var(--tn-accent) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] {
background: transparent !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] :is(input, textarea, select) {
border-radius: var(--tn-radius) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] :is([class*='tag' i], [class*='badge' i]) {
color: var(--tn-silver);
border: 1px solid var(--tn-line-strong);
border-radius: 4px;
background: transparent;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] :is(button, a):is([class*='primary' i], [class*='recharge' i]) {
border: 1px solid var(--tn-btn-bg) !important;
border-radius: var(--tn-radius) !important;
background: var(--tn-btn-bg) !important;
color: var(--tn-btn-ink) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] :is(button, a):is([class*='primary' i], [class*='recharge' i]):hover {
box-shadow: 0 0 0 1px var(--tn-accent), 0 0 0 4px var(--tn-accent-glow) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch'] {
position: relative !important;
width: 36px !important;
height: 20px !important;
padding: 0 !important;
border: 1px solid var(--tn-line-strong) !important;
border-radius: 999px !important;
background: var(--tn-void) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch'] > *:last-child:empty,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:not(:has(> *))::after {
content: '' !important;
position: absolute !important;
top: 2px !important;
left: 2px !important;
width: 14px !important;
height: 14px !important;
border: 0 !important;
border-radius: 50% !important;
background: var(--tn-text-dim) !important;
box-shadow: none !important;
transition: transform 140ms ease, background-color 140ms ease;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:is([aria-checked='true'], [aria-pressed='true']) {
background: var(--tn-accent) !important;
border-color: var(--tn-accent) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:is([aria-checked='true'], [aria-pressed='true']) > *:last-child:empty,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:not(:has(> *)):is([aria-checked='true'], [aria-pressed='true'])::after {
background: #ffffff !important;
transform: translateX(16px);
}
.tnsk-page {
display: flex;
flex-direction: column;
gap: 16px;
width: 100%;
padding: 0 0 24px;
box-sizing: border-box;
}
.tnsk-head { display: flex; flex-direction: column; gap: 6px; }
.tnsk-kicker {
font-family: var(--tn-font-label, monospace);
font-size: 10.5px;
letter-spacing: var(--tn-track, 0.12em);
text-transform: uppercase;
color: var(--tn-text-dim, inherit);
}
.tnsk-heading {
font-size: 16px;
font-weight: 500;
color: var(--tn-text, inherit);
}
.tnsk-sub {
font-size: 12px;
color: var(--tn-text-dim, inherit);
}
.tnsk-card {
background: var(--tn-navy, transparent);
border: 1px solid var(--tn-line, rgba(255, 255, 255, 0.08));
border-radius: var(--tn-radius-card, 10px);
overflow: hidden;
}
.tnsk-row {
display: flex;
align-items: center;
justify-content: space-between;
gap: 16px;
padding: 14px 16px;
border-bottom: 1px solid var(--tn-line, rgba(255, 255, 255, 0.08));
}
.tnsk-row:last-child { border-bottom: 0; }
.tnsk-text { display: flex; flex-direction: column; gap: 2px; }
.tnsk-title {
font-size: 13px;
color: var(--tn-text, inherit);
}
.tnsk-desc {
font-size: 12px;
color: var(--tn-text-dim, inherit);
}
.tnsk-select {
flex: 0 0 auto;
min-width: 168px;
padding: 6px 10px;
font: inherit;
font-size: 13px;
color: var(--tn-text, inherit);
background: var(--tn-navy, transparent);
border: 1px solid var(--tn-line-strong, rgba(255, 255, 255, 0.18));
border-radius: var(--tn-radius, 6px);
outline: none;
}
.tnsk-select:focus-visible {
border-color: var(--tn-accent, #3d6bff);
box-shadow: 0 0 0 3px var(--tn-accent-glow, rgba(61, 107, 255, 0.35));
}
.tnsk-select:disabled { opacity: 0.45; }
.tnsk-switch {
flex: 0 0 auto;
position: relative;
width: 36px;
height: 20px;
padding: 0;
border: 1px solid var(--tn-line-strong, rgba(255, 255, 255, 0.18));
border-radius: 999px;
background: var(--tn-void, #05070f);
cursor: pointer;
transition: background-color 140ms ease, border-color 140ms ease;
}
.tnsk-switch:disabled { opacity: 0.45; cursor: default; }
.tnsk-switch.is-on {
border-color: var(--tn-accent, #3d6bff);
background: var(--tn-accent, #3d6bff);
}
.tnsk-knob {
position: absolute;
top: 2px;
left: 2px;
width: 14px;
height: 14px;
border-radius: 50%;
background: var(--tn-text-dim, #8f9abb);
transition: transform 140ms ease, background-color 140ms ease;
}
.tnsk-switch.is-on .tnsk-knob {
transform: translateX(16px);
background: #ffffff;
}
html[data-dsh-nascence-skin] [data-dockkit-pane] {
background: var(--tn-void) !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-open] {
background: color-mix(in srgb, var(--tn-navy) 45%, var(--tn-void)) !important;
border-left: 1px solid var(--tn-line);
}
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='更多操作'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='More actions'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='その他の操作'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='Más acciones'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='Autres actions'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='Weitere Aktionen'] {
visibility: hidden !important;
pointer-events: none !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] {
box-sizing: border-box;
position: relative;
overflow: auto;
width: 100% !important;
max-width: none !important;
min-height: 100% !important;
height: 100% !important;
margin: 0 !important;
padding: 28px 24px !important;
gap: 12px !important;
border: 0 !important;
border-radius: 0 !important;
background: transparent !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] :has(> [data-sidebar-right-guide]) {
padding: 0 !important;
background: transparent !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [class*='hero'] {
display: block !important;
width: 64px !important;
height: 64px !important;
margin: 0 auto 14px !important;
background: url('${ICON_GUIDE_HERO}') center / contain no-repeat;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-guide] [class*='hero'] {
filter: invert(1) hue-rotate(180deg);
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [class*='hero'] > * {
display: none !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [data-sidebar-right-guide-entry],
html[data-dsh-nascence-skin] [data-sidebar-right-guide] button[aria-haspopup='menu']:not([data-sidebar-right-guide-entry] *) {
border: 1px solid var(--tn-line) !important;
border-radius: var(--tn-radius-card) !important;
background: var(--tn-navy) !important;
color: var(--tn-text) !important;
box-shadow: none !important;
transform: none !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [data-sidebar-right-guide-entry]:is(:hover, :focus-visible),
html[data-dsh-nascence-skin] [data-sidebar-right-guide] button[aria-haspopup='menu']:not([data-sidebar-right-guide-entry] *):is(:hover, :focus-visible) {
border-color: var(--tn-line-strong) !important;
background: var(--tn-navy-2) !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] kbd {
border: 1px solid var(--tn-line-strong) !important;
border-radius: 4px !important;
background: transparent !important;
color: var(--tn-text-dim) !important;
font-family: var(--tn-font-label) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab]) {
box-sizing: border-box;
border: 0 !important;
border-radius: 0 !important;
background: transparent !important;
box-shadow: none !important;
color: var(--tn-text-dim) !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab]):is([aria-selected='true'], [data-dockkit-tab-active]) {
color: var(--tn-text) !important;
box-shadow: inset 0 -1px 0 var(--tn-accent) !important;
}
html[data-dsh-nascence-skin] nav button[data-index]::before {
height: 2px !important;
border-radius: 1px !important;
}
html[data-dsh-nascence-skin] nav button[data-index][aria-current='true']::before,
html[data-dsh-nascence-skin] nav button[data-index]:is(:hover, :focus-visible)::before {
background: var(--tn-accent) !important;
box-shadow: none !important;
}
html[data-dsh-nascence-skin] :is(textarea, input, [contenteditable]:not([contenteditable='false'])):not([data-composer-chip-selected]) {
caret-color: var(--tn-accent) !important;
}
.tn-splash {
position: fixed;
inset: 0;
z-index: 2147483000;
display: flex;
align-items: center;
justify-content: center;
background: #000000;
opacity: 1;
cursor: pointer;
transition: opacity 500ms ease;
--tn-splash-streak: linear-gradient(90deg, transparent 0%, rgba(61, 107, 255, 0) 12%, #3d6bff 38%, #ffffff 50%, #3d6bff 62%, rgba(61, 107, 255, 0) 88%, transparent 100%);
}
.tn-splash.is-leaving {
opacity: 0;
pointer-events: none;
}
.tn-splash.is-skipping {
transition-duration: 250ms;
}
.tn-splash-video {
position: absolute;
inset: 0;
width: 100%;
height: 100%;
object-fit: contain;
background: #000000;
transition: opacity 500ms ease;
}
.tn-splash.is-caption .tn-splash-video {
opacity: 0.32;
}
.tn-splash-caption {
position: relative;
z-index: 1;
display: flex;
flex-direction: column;
align-items: center;
gap: 18px;
padding-left: 0.35em;
font-family: 'Inter', 'HarmonyOS Sans SC', 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif;
font-size: clamp(18px, 2.4vw, 30px);
font-weight: 300;
letter-spacing: 0.35em;
color: #ffffff;
white-space: nowrap;
opacity: 0;
transition: opacity 500ms ease;
pointer-events: none;
}
.tn-splash-caption::after {
content: '';
width: min(420px, 60vw);
height: 1px;
margin-left: -0.35em;
background: var(--tn-splash-streak);
transform: scaleX(0);
transition: transform 700ms cubic-bezier(.2, .7, .2, 1);
}
.tn-splash.is-caption .tn-splash-caption {
opacity: 1;
}
.tn-splash.is-caption .tn-splash-caption::after {
transform: scaleX(1);
}
@media (prefers-reduced-motion: reduce) {
.tn-splash, .tn-splash-video, .tn-splash-caption, .tn-splash-caption::after {
transition-duration: 1ms !important;
}
}`

    function BrandMark() {
      return h('span', { className: 'tn-brand', 'aria-hidden': true },
        h('img', { src: LOGO, alt: '', draggable: false }))
    }

    function BrandName() {
      return h('span', { className: 'tn-name' }, BRAND_NAME)
    }

    function HeroLogo() {
      return h('img', { className: 'tn-hero-logo', src: LOGO, alt: BRAND_NAME, draggable: false })
    }

    // ———— 皮肤设置：字体方案 / 中文字体 / 星野背景 / 启动动画 ————
    // v2：默认字体改为无衬线，扫描线移除；旧键（v1）不再读取，避免旧默认 mono 被沿用。
    const SETTINGS_KEY = 'dshtn-nascence-skin-settings-v2'
    const FONT_CHOICES = ['sans', 'mono', 'pixel', 'system']
    const DEFAULT_SETTINGS = { font: 'sans', cjk: 'dengxian', starfield: false, splash: true, splashSound: false }

    function normalizeSkinSettings(value) {
      const v = value && typeof value === 'object' ? value : {}
      return {
        font: FONT_CHOICES.includes(v.font) ? v.font : DEFAULT_SETTINGS.font,
        cjk: v.cjk === 'yahei' ? 'yahei' : 'dengxian',
        starfield: v.starfield === true,
        splash: v.splash !== false,
        splashSound: v.splashSound === true,
      }
    }

    function readSkinSettings() {
      try {
        const raw = localStorage.getItem(SETTINGS_KEY)
        if (!raw) return { ...DEFAULT_SETTINGS }
        return normalizeSkinSettings(JSON.parse(raw))
      } catch (err) {
        return { ...DEFAULT_SETTINGS }
      }
    }

    function applySkinSettings(settings, persist) {
      const root = document.documentElement
      root.dataset.tnFont = settings.font
      root.dataset.tnCjk = settings.cjk
      root.dataset.tnStarfield = settings.starfield ? 'on' : 'off'
      if (persist) {
        try {
          localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
        } catch (err) {}
      }
    }

    function NascenceSettingRow(title, description, control) {
      return h('div', { className: 'tnsk-row' },
        h('div', { className: 'tnsk-text' },
          h('div', { className: 'tnsk-title' }, title),
          h('div', { className: 'tnsk-desc' }, description)),
        control)
    }

    function NascenceSelect(props) {
      return h('select', {
        className: 'tnsk-select',
        value: props.value,
        disabled: props.disabled === true,
        onChange: (event) => { props.onChange(event.target.value) },
      }, props.options.map(([value, label]) => h('option', { key: value, value }, label)))
    }

    function NascenceSwitch(props) {
      return h('button', {
        type: 'button',
        className: props.checked ? 'tnsk-switch is-on' : 'tnsk-switch',
        role: 'switch',
        'aria-checked': props.checked,
        disabled: props.disabled === true,
        onClick: () => { props.onChange(!props.checked) },
      }, h('span', { className: 'tnsk-knob', 'aria-hidden': true }))
    }

    function NascenceSettings() {
      const [state, setState] = React.useState(readSkinSettings)
      const update = (patch) => {
        const next = { ...state, ...patch }
        setState(next)
        applySkinSettings(next, true)
      }
      return h('div', { className: 'tnsk-page' },
        h('div', { className: 'tnsk-head' },
          h('div', { className: 'tnsk-kicker' }, 'Timeless Nascence'),
          h('div', { className: 'tnsk-heading' }, 'Nascence 主题'),
          h('div', { className: 'tnsk-sub' }, '字体、背景与启动动画只作用于这套主题，设置保存在本机。')),
        h('div', { className: 'tnsk-card' },
          NascenceSettingRow('字体方案', '默认无衬线（Inter / HarmonyOS Sans / 微软雅黑）。', NascenceSelect({
            value: state.font,
            onChange: (font) => { update({ font }) },
            options: [
              ['sans', '无衬线（默认）'],
              ['mono', '等宽（Cascadia Mono + 中文）'],
              ['pixel', '像素（Fusion Pixel）'],
              ['system', '系统默认'],
            ],
          })),
          NascenceSettingRow('中文字体', '仅等宽方案生效。', NascenceSelect({
            value: state.cjk,
            onChange: (cjk) => { update({ cjk }) },
            disabled: state.font !== 'mono',
            options: [
              ['dengxian', '等线 DengXian'],
              ['yahei', '微软雅黑'],
            ],
          })),
          NascenceSettingRow('星野背景', '极淡的星点背景，默认关闭。', NascenceSwitch({
            checked: state.starfield,
            onChange: (starfield) => { update({ starfield }) },
          }))
        ),
        h('div', { className: 'tnsk-card' },
          NascenceSettingRow('启动动画', '每次启动应用时播放一次；点击或按 Esc 跳过。', NascenceSwitch({
            checked: state.splash,
            onChange: (splash) => { update({ splash }) },
          })),
          NascenceSettingRow('启动动画声音', '默认静音。', NascenceSwitch({
            checked: state.splashSound,
            disabled: !state.splash,
            onChange: (splashSound) => { update({ splashSound }) },
          }))
        )
      )
    }

    // ———— 启动动画：每个应用会话（sessionStorage）只播一次 ————
    // 视频结束（或最长 4.2s）后淡入字标与光痕，停 0.6s，再整体 0.5s 淡出；点击 / Esc 跳过；
    // 视频加载失败直接静默移除。返回 dispose。
    const SPLASH_SESSION_KEY = 'dshtn-nascence-splash-shown'
    const SPLASH_MAX_MS = 5600
    const SPLASH_LOAD_TIMEOUT_MS = 2500
    const SPLASH_CAPTION_MS = 500
    const SPLASH_HOLD_MS = 600
    const SPLASH_FADE_MS = 500

    function installSplash(settings) {
      if (!settings.splash) return null
      // Electron 会把 sessionStorage 落盘并在下次启动时恢复，单纯的「本会话已播」标记会让
      // 启动动画只在第一次安装后出现一次。改为记下「播放时页面的 timeOrigin」：每次应用启动
      // 都是新页面（timeOrigin 变了）→ 播；插件热重载是同一页面（timeOrigin 不变）→ 不播；
      // 用户手动刷新（navigation type = reload）→ 不播。
      try {
        const origin = String(Math.round(performance.timeOrigin || 0))
        const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0]
        if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === origin) return null
        window.sessionStorage.setItem(SPLASH_SESSION_KEY, origin)
        if (nav && nav.type === 'reload') return null
      } catch (err) {
        return null
      }
      if (!document.body) return null

      const timers = new Set()
      const later = (fn, ms) => {
        const id = window.setTimeout(() => { timers.delete(id); fn() }, ms)
        timers.add(id)
        return id
      }
      let phase = 'video' // video → caption → leaving → done

      const overlay = document.createElement('div')
      overlay.className = 'tn-splash'
      overlay.setAttribute('role', 'presentation')
      overlay.setAttribute('aria-hidden', 'true')

      const video = document.createElement('video')
      video.className = 'tn-splash-video'
      video.muted = true
      video.defaultMuted = true
      video.playsInline = true
      video.autoplay = true
      video.preload = 'auto'
      video.setAttribute('muted', '')
      video.setAttribute('playsinline', '')

      const caption = document.createElement('div')
      caption.className = 'tn-splash-caption'
      caption.textContent = CAPTION_BRAND

      overlay.appendChild(video)
      overlay.appendChild(caption)

      function cleanup() {
        for (const id of timers) window.clearTimeout(id)
        timers.clear()
        window.removeEventListener('keydown', onKey, true)
        overlay.removeEventListener('click', onClick)
        try { video.pause() } catch (err) {}
        try { video.removeAttribute('src'); video.load() } catch (err) {}
        try { if (overlay.parentNode) overlay.parentNode.removeChild(overlay) } catch (err) {}
      }

      function finish(skip) {
        if (phase === 'leaving' || phase === 'done') return
        phase = 'leaving'
        if (skip) overlay.classList.add('is-skipping')
        overlay.classList.add('is-leaving')
        later(() => { phase = 'done'; cleanup() }, skip ? 260 : SPLASH_FADE_MS + 20)
      }

      function fail() {
        // 加载失败：不显示字标，直接静默移除
        if (phase === 'done') return
        phase = 'done'
        cleanup()
      }

      function showCaption() {
        if (phase !== 'video') return
        phase = 'caption'
        overlay.classList.add('is-caption')
        later(() => finish(false), SPLASH_CAPTION_MS + SPLASH_HOLD_MS)
      }

      function onKey(event) {
        if (event.key === 'Escape' || event.key === 'Esc') {
          event.stopPropagation()
          finish(true)
        }
      }
      function onClick() { finish(true) }

      let loaded = false
      video.addEventListener('loadeddata', () => { loaded = true }, { once: true })
      video.addEventListener('ended', showCaption, { once: true })
      video.addEventListener('error', fail, { once: true })
      overlay.addEventListener('click', onClick)
      window.addEventListener('keydown', onKey, true)

      video.src = SPLASH_URL + '?t=' + Math.round(performance.timeOrigin || Date.now())
      document.body.appendChild(overlay)

      const play = () => {
        try {
          const p = video.play()
          return p && typeof p.then === 'function' ? p : Promise.resolve()
        } catch (err) {
          return Promise.reject(err)
        }
      }
      if (settings.splashSound) {
        video.muted = false
        video.defaultMuted = false
        video.removeAttribute('muted')
      }
      play().catch(() => {
        // 有声自动播放被拦：退回静音再试；静音也失败则静默跳过
        if (phase !== 'video') return
        if (!video.muted) {
          video.muted = true
          play().catch(fail)
        } else {
          fail()
        }
      })

      later(() => { if (!loaded && phase === 'video') fail() }, SPLASH_LOAD_TIMEOUT_MS)
      later(showCaption, SPLASH_MAX_MS)

      return () => {
        phase = 'done'
        cleanup()
      }
    }

    // —— 状态行胶囊：横向对齐输入框卡片，底部不再额外下探 ——
    function installComposerCapsule() {
      let frame = 0
      let timer = 0
      let lastL = ''
      let lastR = ''

      function apply() {
        frame = 0
        const card = document.querySelector('[data-composer-card]')
        const dock = card !== null ? card.nextElementSibling : null
        if (dock === null) return
        if (!String(dock.className || '').includes('dock')) return
        const c = card.getBoundingClientRect()
        const d = dock.getBoundingClientRect()
        if (c.width < 1 || d.width < 1) return
        const ls = Math.max(0, Math.round(d.left - c.left)) + 'px'
        const rs = Math.max(0, Math.round(c.right - d.right)) + 'px'
        if (ls !== lastL) {
          lastL = ls
          dock.style.setProperty('--tn-dock-bleed-l', ls)
        }
        if (rs !== lastR) {
          lastR = rs
          dock.style.setProperty('--tn-dock-bleed-r', rs)
        }
      }

      function schedule() {
        if (frame !== 0) return
        frame = window.requestAnimationFrame(apply)
      }

      window.addEventListener('resize', schedule)
      timer = window.setInterval(apply, 2000)
      schedule()
      window.setTimeout(schedule, 300)

      return () => {
        if (frame !== 0) window.cancelAnimationFrame(frame)
        if (timer !== 0) window.clearInterval(timer)
        window.removeEventListener('resize', schedule)
        const card = document.querySelector('[data-composer-card]')
        const dock = card !== null ? card.nextElementSibling : null
        if (dock !== null) {
          dock.style.removeProperty('--tn-dock-bleed-l')
          dock.style.removeProperty('--tn-dock-bleed-r')
        }
      }
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        const root = document.documentElement
        root.setAttribute('data-dsh-nascence-skin', '')
        root.setAttribute('data-dsh-nascence-mood', 'normal')
        const initialSettings = readSkinSettings()
        applySkinSettings(initialSettings, false)

        const style = document.createElement('style')
        style.setAttribute('data-plugin', 'dsh-nascence-skin')
        style.textContent = CSS
        document.head.appendChild(style)

        // 启动动画：样式挂上后立即铺遮罩，尽量早于首帧界面
        let splashDispose = null
        try {
          splashDispose = installSplash(initialSettings)
        } catch (err) {
          splashDispose = null
        }

        // 原生窗口按钮的 preload 探针在 head 变更 / head load 时重采样；
        // 样式挂上后主动触发一次，让 caption 立即跟上皮肤配色。
        try {
          const resampleCaption = () => {
            try { document.head.dispatchEvent(new Event('load')) } catch (err) {}
          }
          if (typeof window.requestIdleCallback === 'function') {
            window.requestIdleCallback(resampleCaption, { timeout: 1500 })
          } else {
            window.setTimeout(resampleCaption, 0)
          }
        } catch (err) {}

        // 背景场景层：body 级 fixed，z 0；#root 在 z 1（CSS 里）
        let sceneEl = null
        try {
          sceneEl = document.createElement('div')
          sceneEl.className = 'tn-scene'
          sceneEl.setAttribute('aria-hidden', 'true')
          document.body.appendChild(sceneEl)
        } catch (err) {
          sceneEl = null
        }

        // 右侧系统按钮组左侧的发丝线（仅 Windows titlebar 显示）
        let controlsEl = null
        try {
          controlsEl = document.createElement('div')
          controlsEl.className = 'tn-caption-controls'
          controlsEl.setAttribute('aria-hidden', 'true')
          document.body.appendChild(controlsEl)
        } catch (err) {
          controlsEl = null
        }

        // 状态行底衬：横向按实际布局对齐到输入框卡片
        let composerCapsuleDispose = null
        try {
          composerCapsuleDispose = installComposerCapsule()
        } catch (err) {
          composerCapsuleDispose = null
        }

        let disposed = false
        let timer = 0
        let pollDelay = 5000

        // 情绪通道：只轮询桌宠状态；主题不再猜，直接用 body[data-ds-dark-theme]
        // 桌宠没装/路由没起时失败退避到 30s，别每 3s 打一次 404。
        async function poll() {
          try {
            const res = await fetch('/dsh-nascence/state', { cache: 'no-store' })
            if (!res.ok) throw new Error('no state')
            const s = await res.json()
            if (disposed) return
            let mood = 'normal'
            if (s && s.balance && s.balance.low) mood = 'sad'
            else if (s && s.period === 'peak') mood = 'peak'
            if (root.getAttribute('data-dsh-nascence-mood') !== mood) {
              root.setAttribute('data-dsh-nascence-mood', mood)
            }
            pollDelay = 5000
          } catch (err) {
            pollDelay = Math.min(pollDelay * 2, 30000)
            if (!disposed && root.getAttribute('data-dsh-nascence-mood') !== 'normal') {
              root.setAttribute('data-dsh-nascence-mood', 'normal')
            }
          }
          if (!disposed) timer = window.setTimeout(poll, pollDelay)
        }
        poll()

        // 深度求索中的随机台词：按已用时分三档，每 6 秒换一句
        const RUNNING_LINES = {
          0: [
            '正在校准星轨...',
            '让我透过引力透镜看看...',
            '星尘正在向视界汇聚...',
          ],
          1: [
            '好宇宙…正在推演轨道...',
            '吸积盘加速旋转中...',
            'Nascence 正在整理星图...',
            '正在观测事件视界内的波动...',
            '把思路放进轨道转两圈...',
            '星尘正在缓慢坍缩成答案...',
          ],
          2: [
            '星尘坍缩中，请稍候，管理员...',
            '这条星轨比预想的深邃一些...',
            '正在穿越引力奇点...',
            '管理员，这次的推演消耗了不少星尘哦...',
            '再给我一点时间，马上就能穿出视界...',
          ],
        }
        const runningState = new WeakMap()

        function runningSeconds(text) {
          let match = text.match(/用时\s*(\d+)\s*分\s*(\d+)\s*秒/)
          if (match) return Number(match[1]) * 60 + Number(match[2])
          match = text.match(/用时\s*(\d+)\s*秒/)
          if (match) return Number(match[1])
          match = text.match(/用时\s*(\d+)\s*分/)
          if (match) return Number(match[1]) * 60
          return null
        }

        function pickRunningLine(tier, previous) {
          const lines = RUNNING_LINES[tier]
          if (lines.length === 1) return lines[0]
          let next = previous
          while (next === previous) next = lines[Math.floor(Math.random() * lines.length)]
          return next
        }

        function renderRunningLabel(el, state) {
          const text = el.textContent || ''
          const index = text.indexOf('深度求索中')
          const suffix = index >= 0 ? text.slice(index + '深度求索中'.length) : (state.suffix || '')
          state.suffix = suffix
          if (state.renderedLabel !== state.line) {
            state.renderedLabel = state.line
            el.style.setProperty('--tn-running-label', JSON.stringify(state.line))
          }
          if (state.renderedSuffix !== suffix) {
            state.renderedSuffix = suffix
            el.style.setProperty('--tn-running-suffix', JSON.stringify(suffix))
          }
        }

        // 只缓存当前运行中的元素：没有就每秒重查，有就复用；10s 或元素断开时重查一次
        let runningCache = []
        let runningCacheAt = 0

        function updateRunningStatuses() {
          const now = Date.now()
          if (runningCache.length === 0 || now - runningCacheAt > 10000 || runningCache.some((el) => !el.isConnected)) {
            runningCache = Array.from(document.querySelectorAll('[class*="runningText"]'))
            runningCacheAt = now
          }
          for (const el of runningCache) {
            const text = el.textContent || ''
            let state = runningState.get(el)
            if (!state) {
              if (!text.includes('深度求索中')) continue
              const parsed = runningSeconds(text)
              state = {
                startedAt: now - (parsed === null ? 0 : parsed * 1000),
                line: '',
                suffix: '',
                tier: -1,
                swappedAt: 0,
              }
              runningState.set(el, state)
            }
            if (!text.includes('深度求索中') && state.line === '') continue
            const parsed = runningSeconds(text)
            const elapsed = parsed === null ? Math.max(0, (now - state.startedAt) / 1000) : parsed
            const tier = elapsed < 10 ? 0 : elapsed < 45 ? 1 : 2
            if (state.tier !== tier || state.line === '' || now - state.swappedAt > 6000) {
              state.line = pickRunningLine(tier, state.line)
              state.tier = tier
              state.swappedAt = now
            }
            renderRunningLabel(el, state)
          }
        }

        updateRunningStatuses()
        const runningTimer = window.setInterval(updateRunningStatuses, 1000)

        // 新会话首屏标题：随机替换“探索未至之境”
        const HERO_LINES = [
          '来探索新的宇宙吧，管理员',
        ]
        let lastHeroLine = ''
        let heroVisible = false
        let heroTypeState = null

        function stopHeroTyping() {
          if (heroTypeState !== null && heroTypeState.timer) window.clearInterval(heroTypeState.timer)
          if (heroTypeState !== null && heroTypeState.el) heroTypeState.el.removeAttribute('data-tn-hero-typing')
          heroTypeState = null
        }

        function startHeroTyping(title, phrase) {
          stopHeroTyping()
          title.setAttribute('data-tn-hero-title', '')
          title.setAttribute('data-tn-hero-typing', '')
          title.style.setProperty('--tn-hero-label', JSON.stringify(phrase.slice(0, 1)))
          const state = { el: title, phrase, index: 1, timer: 0 }
          heroTypeState = state
          state.timer = window.setInterval(() => {
            if (!state.el.isConnected) {
              stopHeroTyping()
              return
            }
            state.index += 1
            state.el.style.setProperty('--tn-hero-label', JSON.stringify(state.phrase.slice(0, state.index)))
            if (state.index >= state.phrase.length) {
              window.clearInterval(state.timer)
              state.timer = 0
              state.el.removeAttribute('data-tn-hero-typing')
              if (heroTypeState === state) heroTypeState = null
            }
          }, 80)
        }

        function pickHeroLine() {
          if (HERO_LINES.length === 1) return HERO_LINES[0]
          let next = lastHeroLine
          while (next === lastHeroLine) next = HERO_LINES[Math.floor(Math.random() * HERO_LINES.length)]
          lastHeroLine = next
          return next
        }

        function replaceHeroTitle() {
          const root = document.querySelector('[data-phase="hero"]')
          if (!root) {
            stopHeroTyping()
            heroVisible = false
            return false
          }
          const title = root.querySelector('[class*="titleGroup"] > span:first-child')
          if (!title) return false
          if (!heroVisible) {
            heroVisible = true
            stopHeroTyping()
            title.removeAttribute('data-tn-hero-title')
            title.style.removeProperty('--tn-hero-label')
          }
          if (!title.hasAttribute('data-tn-hero-title')) {
            startHeroTyping(title, pickHeroLine())
          }
          return true
        }

        replaceHeroTitle()
        const heroTimer = window.setInterval(replaceHeroTitle, 2000)

        ctx.effect(() => () => {
          disposed = true
          stopHeroTyping()
          if (timer) window.clearTimeout(timer)
          if (runningTimer) window.clearInterval(runningTimer)
          if (heroTimer) window.clearInterval(heroTimer)
          try { style.remove() } catch (err) {}
          try { if (sceneEl && sceneEl.parentNode) sceneEl.parentNode.removeChild(sceneEl) } catch (err) {}
          try { if (controlsEl && controlsEl.parentNode) controlsEl.parentNode.removeChild(controlsEl) } catch (err) {}
          try { if (composerCapsuleDispose !== null) composerCapsuleDispose() } catch (err) {}
          try { if (splashDispose !== null) splashDispose() } catch (err) {}
          composerCapsuleDispose = null
          splashDispose = null
          root.removeAttribute('data-dsh-nascence-skin')
          root.removeAttribute('data-dsh-nascence-mood')
          root.removeAttribute('data-tn-font')
          root.removeAttribute('data-tn-cjk')
          root.removeAttribute('data-tn-starfield')
        })

        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
          name: 'sidebar.brand.mark', id: 'nascence-brand',
        }, BrandMark))

        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name', id: 'nascence-brand-name',
        }, BrandName))

        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark', id: 'nascence-hero-logo',
        }, HeroLogo))

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'nascence-skin',
          order: 100,
          label: () => (document.documentElement.lang || '').toLowerCase().startsWith('zh') ? 'Nascence 主题' : 'Nascence Theme',
        }, NascenceSettings))
      },
    }
  },
})
