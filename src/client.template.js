// dsh-nascence-skin — 浏览器半边（模板：由 tools/build-client.mjs 注入素材 data URI 后生成 lib/client.js）
//
// 风格参照（Timeless Nascence）：
//   · 深色底 = void (#0a0e24) / deep (#111842) + 钴蓝 (#2446e0) / 吸积紫 (#8c6bff) 晕光 + 可选星野点阵
//   · 浅色底 = 银白 (#e8ecf8 / #ffffff) + 钴蓝 (#2446e0) 强调
//   · 警示 / 徽标 / 低潮高光 = 星金 (#f5d76e)
// 纪律：只做表现层；规则挂 html[data-dsh-nascence-skin]；主题直接用宿主 body[data-ds-dark-theme]；
//      背景画在 body 级 .tn-scene 上（z 0），#root 提到 z 1；装饰不拦点击。
window.__ModuleLoader__.load({
  id: 'dsh-nascence-skin',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const LOGO = '__ASSET_LOGO__'
    // 顶边居中的是菜单名；左侧品牌位才是正式名字
    const CAPTION_BRAND = 'TMLS-EVENT-HORIZON'
    const BRAND_NAME = 'NASCENCE HARNESS'
    // 像素图标：build-client.mjs 会把占位符替换成 data URI，CSS 里再插值
    const ICON_PLUGIN = '__ICON_PLUGIN__'
    const ICON_BOT = '__ICON_BOT__'
    const ICON_MORE = '__ICON_MORE__'
    const ICON_SPINNER = '__ICON_SPINNER__'
    const ICON_FOLDER_CLOSED = '__ICON_FOLDER_CLOSED__'
    const ICON_FOLDER_OPEN = '__ICON_FOLDER_OPEN__'
    const ICON_PIN = '__ICON_PIN__'
    const ICON_ARCHIVE = '__ICON_ARCHIVE__'
    const ICON_RUNNING_TAIL = '__ICON_RUNNING_TAIL__'
    const ICON_WIRELINE = '__ICON_WIRELINE__'
    const ICON_PLUS = '__ICON_PLUS__'
    const ICON_RANK_A = '__ICON_RANK_A__'
    const ICON_RANK_S = '__ICON_RANK_S__'
    const ICON_RANK_SS = '__ICON_RANK_SS__'
    const ICON_RANK_SSS = '__ICON_RANK_SSS__'
    const ICON_PERM_LOCK = '__ICON_PERM_LOCK__'
    const ICON_PERM_UNLOCK = '__ICON_PERM_UNLOCK__'
    const ICON_PERM_FULL = '__ICON_PERM_FULL__'
    const ICON_REFRESH_REPLAY = '__ICON_REFRESH_REPLAY__'
    const ICON_GUIDE_HERO = '__ICON_GUIDE_HERO__'
    const ICON_PLUGIN_GLOW = '__ICON_PLUGIN_GLOW__'
    const ICON_BOT_GLOW = '__ICON_BOT_GLOW__'
    const ICON_MORE_GLOW = '__ICON_MORE_GLOW__'
    const ICON_PIN_GLOW = '__ICON_PIN_GLOW__'
    const ICON_ARCHIVE_GLOW = '__ICON_ARCHIVE_GLOW__'
    const ICON_REFRESH_GLOW = '__ICON_REFRESH_GLOW__'
    const ICON_REFRESH_LIGHT_GLOW = '__ICON_REFRESH_LIGHT_GLOW__'
    const ICON_FOLDER_CLOSED_GLOW = '__ICON_FOLDER_CLOSED_GLOW__'
    const ICON_FOLDER_CLOSED_LIGHT_GLOW = '__ICON_FOLDER_CLOSED_LIGHT_GLOW__'
    const ICON_FOLDER_OPEN_GLOW = '__ICON_FOLDER_OPEN_GLOW__'
    const ICON_FOLDER_OPEN_LIGHT_GLOW = '__ICON_FOLDER_OPEN_LIGHT_GLOW__'
    const ICON_PERM_LOCK_LIGHT = '__ICON_PERM_LOCK_LIGHT__'
    const ICON_PERM_UNLOCK_LIGHT = '__ICON_PERM_UNLOCK_LIGHT__'
    const ICON_PERM_FULL_LIGHT = '__ICON_PERM_FULL_LIGHT__'

    const CSS = `
/* Fusion Pixel 12px（缝合像素字体）由宿主侧 /dsh-nascence-skin/fonts 路由提供。
   比例版给 UI，等宽版给代码/终端；字体缺失时回退到原等宽栈。 */
@font-face {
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
/* Orbitron Black：只给顶栏 caption 字标，正文不参与 */
@font-face {
  font-family: 'TMLS Display';
  src: url('/dsh-nascence-skin/fonts/orbitron-900.woff2') format('woff2');
  font-weight: 900;
  font-style: normal;
  font-display: swap;
}

html[data-dsh-nascence-skin] {
  --tn-void: #0a0e24;
  --tn-deep: #111842;
  --tn-blue: #2446e0;
  --tn-blue-deep: #162d9e;
  --tn-blue-hi: #5b7bff;
  --tn-violet: #8c6bff;
  --tn-silver: #e8ecf8;
  --tn-mist: #6e83c7;
  --tn-magenta: #8c6bff;
  --tn-pink: #5b7bff;
  --tn-red: #f05d7a;
  --tn-gold: #f5d76e;
  --tn-cyan: #5b7bff;
  --tn-ink: #141a3a;
  --tn-accent: var(--tn-blue);
  --tn-font: 'Cascadia Mono', 'DengXian', '等线', 'Microsoft YaHei UI', 'Microsoft YaHei', ui-monospace, monospace;
  --tn-font-mono: 'Cascadia Mono', 'Consolas', 'DengXian', '等线', 'Microsoft YaHei UI', 'Microsoft YaHei', ui-monospace, monospace;
  --tn-icon: #e8ecf8;
  --tn-icon-glow: rgba(91, 123, 255, 0.55);
  --tn-spin: #f5d76e;
  --tn-spin-glow: rgba(245, 215, 110, 0.52);
  --tn-px-line: rgba(91, 123, 255, 0.52);
  --tn-px-outer: #0a0e24;
  --tn-px-fill: rgba(17, 24, 66, 0.92);
  --tn-px-fill-2: rgba(10, 14, 36, 0.96);
  --tn-px-shadow: rgba(10, 14, 36, 0.52);
  --tn-composer-fill: #111842;
  --tn-composer-fill-2: #0c1233;
  --tn-composer-add-glow: rgba(91, 123, 255, 0.5);
  --tn-tool-line: rgba(245, 215, 110, 0.55);
  --tn-tool-glow: rgba(245, 215, 110, 0.14);
  --tn-run-line: rgba(140, 107, 255, 0.5);
  --tn-run-glow: rgba(140, 107, 255, 0.16);
  --tn-retro-window-border: rgba(91, 123, 255, 0.68);
  --tn-retro-window-surface: linear-gradient(180deg, rgba(17, 24, 66, 0.98), rgba(10, 14, 36, 0.99));
  --tn-retro-titlebar:
    repeating-linear-gradient(90deg, rgba(232, 236, 248, 0.06) 0 2px, transparent 2px 8px),
    linear-gradient(180deg, #3c5eff 0%, #2446e0 55%, #162d9e 100%);
  --tn-retro-nav-surface:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.025) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #111842 0%, #0e1438 50%, #0a0e24 100%);
  --tn-retro-content-surface:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.022) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #111842 0%, #141c4a 36%, #0d1336 72%, #0a0e24 100%);
  --tn-retro-card-border: rgba(91, 123, 255, 0.34);
  --tn-retro-card-top: #5b7bff;
  --tn-retro-card-surface:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.025) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, rgba(36, 70, 224, 0.16), rgba(140, 107, 255, 0.1));
  --tn-retro-card-shadow:
    inset 0 0 0 1px rgba(140, 107, 255, 0.18),
    3px 3px 0 rgba(10, 14, 36, 0.48);
  /* 选中语言：列表选中行 / 导航单元格 / 页签 / 浮层高亮项共用一套钴蓝+星银色 */
  --tn-sel-edge: rgba(91, 123, 255, 0.82);
  --tn-sel-surface:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.06) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, rgba(59, 93, 255, 0.72), rgba(36, 70, 224, 0.72) 55%, rgba(22, 45, 158, 0.78) 100%);
  --tn-sel-ink: #e8ecf8;
  --tn-sel-ink-soft: #b6c4f6;
  --tn-sel-sheen: rgba(140, 107, 255, 0.2);
  --tn-sel-shadow:
    0 0 0 1px #0a0e24,
    0 0 14px rgba(91, 123, 255, 0.32),
    inset 0 0 14px rgba(140, 107, 255, 0.14);
  /* 轮次导航条刻度：深色用星金，浅色用钴蓝 */
  --tn-turn-ink: #f5d76e;
  --tn-turn-ink-glow: rgba(245, 215, 110, 0.45);
  /* 输入框光标：深色用钴蓝高亮，浅色用钴蓝 */
  --tn-caret-ink: #5b7bff;
}

/* 字体方案由设置页切换：data-tn-cjk / data-tn-font */
html[data-dsh-nascence-skin][data-tn-cjk='yahei'] {
  --tn-font: 'Cascadia Mono', 'Microsoft YaHei UI', 'Microsoft YaHei', ui-monospace, monospace;
  --tn-font-mono: 'Cascadia Mono', 'Consolas', 'Microsoft YaHei UI', 'Microsoft YaHei', ui-monospace, monospace;
}
html[data-dsh-nascence-skin][data-tn-font='system'] {
  --tn-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei UI', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --tn-font-mono: 'SF Mono', 'Cascadia Mono', 'Consolas', 'Microsoft YaHei UI', 'Microsoft YaHei', monospace;
}
html[data-dsh-nascence-skin][data-tn-font='pixel'] {
  --tn-font: 'TMLS Pixel', 'Cascadia Mono', 'JetBrains Mono', Consolas, 'Microsoft YaHei', ui-monospace, monospace;
  --tn-font-mono: 'TMLS Pixel Mono', 'Cascadia Mono', 'JetBrains Mono', Consolas, ui-monospace, monospace;
}

/* ———— 底色/表面：交给 .tn-scene 画，这里只把宿主表面调成半透明 ———— */
/* 深色：Void (#0a0e24) / Deep (#111842) + 钴蓝与吸积紫边框 */
html[data-dsh-nascence-skin] body[data-ds-dark-theme] {
  --dsw-alias-bg-base: transparent;
  --dsw-alias-bg-layer-1: rgba(17, 24, 66, 0.8);
  --dsw-alias-bg-layer-2: rgba(21, 30, 80, 0.86);
  --dsw-alias-bg-overlay: rgba(10, 14, 36, 0.95);
  --dsw-specific-sidebar-fill: rgba(12, 17, 46, 0.88);
  --dsw-specific-input-major: rgba(17, 24, 66, 0.92);
  --dsw-alias-border-l1: rgba(91, 123, 255, 0.24);
  /* —— 控件表面 —— */
  --dsw-alias-bg-layer-3: rgba(24, 35, 92, 0.88);
  --dsw-alias-bg-module-platform: rgba(17, 24, 66, 0.92);
  --dsw-alias-bg-multi-select: rgba(20, 29, 78, 0.9);
  --dsw-alias-card-fill: rgba(17, 24, 66, 0.9);
  --dsw-alias-card-fill-hover: rgba(24, 35, 92, 0.94);
  --dsw-alias-card-tile-fill: rgba(232, 236, 248, 0.04);
  --dsw-specific-selector: rgba(22, 32, 86, 0.92);
  --dsw-specific-menu: rgba(13, 19, 52, 0.97);
  --dsw-specific-tip: rgba(17, 24, 66, 0.97);
  --dsw-alias-menu-group-header-fill: rgba(20, 29, 78, 0.95);
  --dsw-alias-button-elevated-fill: rgba(26, 39, 102, 0.92);
  --dsw-alias-button-floating-fill: rgba(21, 31, 84, 0.94);
  --dsw-alias-button-floating-hover: rgba(32, 48, 126, 0.96);
  --dsw-alias-button-ghost-active-fill: rgba(36, 70, 224, 0.24);
  --dsw-alias-button-ghost-active-hover: rgba(91, 123, 255, 0.32);
  --dsw-alias-button-ghost-active-border: rgba(91, 123, 255, 0.5);
  --dsw-alias-button-tool-bar-fill: rgba(22, 32, 86, 0.62);
  --dsw-alias-button-tool-bar-hover: rgba(36, 70, 224, 0.45);
  --dsw-alias-interactive-bg-hover: rgba(91, 123, 255, 0.14);
  --dsw-alias-interactive-bg-active: rgba(36, 70, 224, 0.24);
  --dsw-alias-interactive-bg-hover-accent: rgba(140, 107, 255, 0.22);
  --dsw-alias-interactive-bg-hover-solid: rgba(28, 42, 110, 0.92);
  --dsw-alias-border-l2: rgba(91, 123, 255, 0.34);
  --dsw-alias-border-l3: rgba(91, 123, 255, 0.48);
  --dsw-alias-border-selected: #5b7bff;
  --dsw-alias-switch-thumb: #e8ecf8;
  --dsw-alias-hovercard-bg: rgba(12, 17, 46, 0.96);
  --dsw-alias-tooltip-bg: rgba(17, 24, 66, 0.97);
  --dsw-alias-toast-bg: rgba(20, 29, 78, 0.97);
  --tn-surface-strong: #0a0e24;
  --tn-icon: #e8ecf8;
  --tn-icon-glow: rgba(91, 123, 255, 0.72);
}

/* 浅色：Silver (#e8ecf8) / 白色面板 + Cobalt (#2446e0) 强调 */
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) {
  --dsw-alias-bg-base: transparent;
  --dsw-alias-bg-layer-1: rgba(244, 246, 252, 0.88);
  --dsw-alias-bg-layer-2: rgba(232, 236, 248, 0.92);
  --dsw-alias-bg-overlay: rgba(255, 255, 255, 0.97);
  --dsw-specific-sidebar-fill: rgba(232, 236, 248, 0.92);
  --dsw-specific-input-major: rgba(255, 255, 255, 0.92);
  --dsw-alias-border-l1: rgba(36, 70, 224, 0.18);
  /* —— 控件表面 —— */
  --dsw-alias-bg-layer-3: rgba(232, 236, 248, 0.94);
  --dsw-alias-bg-module-platform: rgba(245, 247, 253, 0.94);
  --dsw-alias-bg-multi-select: rgba(240, 244, 252, 0.94);
  --dsw-alias-card-fill: rgba(255, 255, 255, 0.92);
  --dsw-alias-card-fill-hover: rgba(255, 255, 255, 0.98);
  --dsw-alias-card-tile-fill: rgba(232, 236, 248, 0.55);
  --dsw-specific-selector: rgba(255, 255, 255, 0.94);
  --dsw-specific-menu: rgba(250, 251, 255, 0.98);
  --dsw-specific-tip: rgba(255, 255, 255, 0.98);
  --dsw-alias-menu-group-header-fill: rgba(244, 246, 252, 0.96);
  --dsw-alias-button-elevated-fill: rgba(255, 255, 255, 0.92);
  --dsw-alias-button-floating-fill: rgba(255, 255, 255, 0.96);
  --dsw-alias-button-floating-hover: rgba(238, 242, 253, 0.98);
  --dsw-alias-button-ghost-active-fill: rgba(36, 70, 224, 0.1);
  --dsw-alias-button-ghost-active-hover: rgba(36, 70, 224, 0.16);
  --dsw-alias-button-ghost-active-border: rgba(36, 70, 224, 0.28);
  --dsw-alias-button-tool-bar-fill: rgba(255, 255, 255, 0.65);
  --dsw-alias-button-tool-bar-hover: rgba(232, 236, 248, 0.85);
  --dsw-alias-interactive-bg-hover: rgba(36, 70, 224, 0.08);
  --dsw-alias-interactive-bg-active: rgba(36, 70, 224, 0.14);
  --dsw-alias-interactive-bg-hover-accent: rgba(140, 107, 255, 0.14);
  --dsw-alias-interactive-bg-hover-solid: rgba(232, 236, 248, 0.94);
  --dsw-alias-border-l2: rgba(36, 70, 224, 0.24);
  --dsw-alias-border-l3: rgba(36, 70, 224, 0.36);
  --dsw-alias-border-selected: #2446e0;
  --dsw-alias-switch-thumb: #ffffff;
  --dsw-alias-hovercard-bg: rgba(255, 255, 255, 0.98);
  --dsw-alias-tooltip-bg: rgba(255, 255, 255, 0.98);
  --dsw-alias-toast-bg: rgba(244, 246, 252, 0.98);
  --tn-surface-strong: #eef1fa;
  --tn-icon: #2446e0;
  --tn-icon-glow: rgba(36, 70, 224, 0.35);
  --tn-cyan: #2446e0;
  --tn-gold: #b8860b;
  --tn-spin: #c4900a;
  --tn-spin-glow: rgba(196, 144, 10, 0.42);
  --tn-px-line: rgba(36, 70, 224, 0.38);
  --tn-px-outer: rgba(20, 26, 58, 0.16);
  --tn-px-fill: rgba(255, 255, 255, 0.94);
  --tn-px-fill-2: rgba(244, 246, 252, 0.96);
  --tn-px-shadow: rgba(20, 26, 58, 0.14);
  --tn-composer-fill: #ffffff;
  --tn-composer-fill-2: #f2f5fc;
  --tn-composer-add-glow: rgba(36, 70, 224, 0.35);
  --tn-tool-line: rgba(184, 134, 11, 0.45);
  --tn-tool-glow: rgba(245, 215, 110, 0.16);
  --tn-run-line: rgba(107, 76, 230, 0.4);
  --tn-run-glow: rgba(140, 107, 255, 0.12);
  --tn-retro-window-border: rgba(36, 70, 224, 0.42);
  --tn-retro-window-surface: linear-gradient(180deg, rgba(252, 253, 255, 0.99), rgba(238, 242, 252, 0.99));
  --tn-retro-nav-surface:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.025) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #eff2fb, #e5eaf8);
  --tn-retro-content-surface:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.022) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #f9fafe 0%, #eef2fb 52%, #e6ecfa 100%);
  --tn-retro-card-border: rgba(36, 70, 224, 0.24);
  --tn-retro-card-top: #2446e0;
  --tn-retro-card-surface:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.02) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(238, 242, 252, 0.82));
  --tn-retro-card-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.8),
    3px 3px 0 rgba(20, 26, 58, 0.1);
  --tn-sel-edge: rgba(36, 70, 224, 0.65);
  --tn-sel-surface:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.05) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #dce5ff 0%, #cad8ff 55%, #b8cbff 100%);
  --tn-sel-ink: #141a3a;
  --tn-sel-ink-soft: #2a4099;
  --tn-sel-sheen: rgba(36, 70, 224, 0.12);
  --tn-sel-shadow:
    0 0 0 1px rgba(36, 70, 224, 0.18),
    0 0 12px rgba(91, 123, 255, 0.18),
    inset 0 0 12px rgba(91, 123, 255, 0.08);
  --tn-turn-ink: #2446e0;
  --tn-turn-ink-glow: rgba(36, 70, 224, 0.35);
  --tn-caret-ink: #2446e0;
}

/* 对话框/设置页的底不能被 base: transparent 穿透 */
html[data-dsh-nascence-skin] :is(dialog, [role='dialog'], [role='alertdialog']) {
  --dsw-alias-bg-base: var(--tn-surface-strong);
}

/* 宿主部分抽屉/浮层在深色主题下仍是浅底，文字却继承成浅色 → 对比不足。
   统一复用语言下拉那套深色浮层：
   1) 原生 <select> 用 color-scheme: dark 让系统弹出列表也变深，option 颜色对齐；
   2) listbox / menu / tooltip 这类自定义浮层直接用皮肤的浮层底与主文字色。 */
html[data-dsh-nascence-skin] body[data-ds-dark-theme] select {
  color-scheme: dark;
}
html[data-dsh-nascence-skin] body[data-ds-dark-theme] option,
html[data-dsh-nascence-skin] body[data-ds-dark-theme] optgroup {
  background-color: var(--dsw-alias-bg-overlay) !important;
  color: var(--dsw-alias-label-primary) !important;
}
html[data-dsh-nascence-skin] body[data-ds-dark-theme] :is([role='listbox'], [role='menu'], [role='tooltip']) {
  background-color: var(--dsw-alias-bg-overlay) !important;
  color: var(--dsw-alias-label-primary) !important;
}
html[data-dsh-nascence-skin] body[data-ds-dark-theme] :is([role='option'], [role='menuitem']) {
  color: var(--dsw-alias-label-primary) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) select {
  color-scheme: light;
}

html[data-dsh-nascence-skin] body {

  /* —— 静态中性色阶：换成冷调星银-深空蓝灰 ——
     宿主组件大量直接引用 --dsw-static-neutral-*，不换会露出原生绿灰。 */
  --dsw-static-neutral-00: #f6f8fe;
  --dsw-static-neutral-50: #e8ecf8;
  --dsw-static-neutral-60: #e2e7f6;
  --dsw-static-neutral-75: #d8dff3;
  --dsw-static-neutral-100: #cbd4ee;
  --dsw-static-neutral-150: #bcc8e7;
  --dsw-static-neutral-200: #aab8dd;
  --dsw-static-neutral-250: #97a7d2;
  --dsw-static-neutral-300: #8596c4;
  --dsw-static-neutral-400: #6d7fb0;
  --dsw-static-neutral-500: #596999;
  --dsw-static-neutral-550: #4f5e8c;
  --dsw-static-neutral-600: #45527d;
  --dsw-static-neutral-700: #364169;
  --dsw-static-neutral-750: #2f385c;
  --dsw-static-neutral-800: #262f52;
  --dsw-static-neutral-850: #1f2747;
  --dsw-static-neutral-875: #1a2242;
  --dsw-static-neutral-900: #141a3a;
  --dsw-static-neutral-950: #111842;
  --dsw-static-neutral-1000: #0a0e24;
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
  --dsw-alias-brand-primary: var(--tn-accent);
  --dsw-alias-state-business-primary: var(--tn-accent);
  --dsw-alias-border-l2: var(--tn-blue);
  --dsw-alias-state-error-primary: var(--tn-red);
  --dsw-alias-state-warn-primary: var(--tn-gold);
  --dsw-alias-state-success-primary: var(--tn-cyan);
  /* 宿主的字体入口全部改到像素字体；品牌的 Montserrat 也一并覆盖。 */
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
  letter-spacing: 0.012em;
}

/* 主色（紫底）按钮：文字与图标统一白色 —— 插件页的「添加插件」等都走这一条 */
html[data-dsh-nascence-skin] :is(button, a)[class*='_primary'] {
  color: #ffffff !important;
}
html[data-dsh-nascence-skin] :is(button, a)[class*='_primary'] :is(svg, span, path) {
  color: #ffffff !important;
  fill: currentColor;
}

/* 字体兜底：宿主大部分组件读 --dsw-font-family / --ds-font-family-code，
   已经在 body 上改掉；剩下的表单控件和代码类组件再显式接管。
   不要用 body * 的 !important 通配，否则会把宿主用代码变量声明的块也改成比例字体。 */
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

/* ———— 背景场景层：body 级 fixed、z 0，位于 #root 之下 ———— */
html[data-dsh-nascence-skin] .tn-scene {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-color: #0a0e24;
  background-image:
    radial-gradient(135% 88% at 50% 114%, rgba(36, 70, 224, 0.26) 0%, rgba(36, 70, 224, 0) 68%),
    radial-gradient(85% 60% at 84% 10%, rgba(140, 107, 255, 0.14) 0%, rgba(140, 107, 255, 0) 70%),
    radial-gradient(55% 45% at 14% 22%, rgba(91, 123, 255, 0.1) 0%, rgba(91, 123, 255, 0) 72%),
    linear-gradient(180deg, rgba(17, 24, 66, 0.42) 0%, rgba(10, 14, 36, 0) 54%, rgba(10, 14, 36, 0.32) 100%);
}
/* 可选星野背景：三层错位 radial-gradient 点阵（默认开启，设置页可关） */
html[data-dsh-nascence-skin] .tn-scene::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(1px 1px at 23px 37px, rgba(232, 236, 248, 0.42) 50%, transparent 100%),
    radial-gradient(1.2px 1.2px at 118px 92px, rgba(245, 215, 110, 0.34) 50%, transparent 100%),
    radial-gradient(1px 1px at 194px 154px, rgba(91, 123, 255, 0.36) 50%, transparent 100%),
    radial-gradient(1px 1px at 67px 176px, rgba(232, 236, 248, 0.28) 50%, transparent 100%),
    radial-gradient(1.2px 1.2px at 261px 58px, rgba(140, 107, 255, 0.3) 50%, transparent 100%);
  background-size: 211px 211px, 293px 293px, 251px 251px, 173px 173px, 337px 337px;
  opacity: 0.72;
}
html[data-dsh-nascence-skin][data-tn-starfield='off'] .tn-scene::before {
  display: none;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .tn-scene {
  background-color: #eef1fa;
  background-image:
    radial-gradient(135% 88% at 50% 114%, rgba(36, 70, 224, 0.1) 0%, rgba(36, 70, 224, 0) 68%),
    radial-gradient(80% 58% at 84% 10%, rgba(140, 107, 255, 0.09) 0%, rgba(140, 107, 255, 0) 70%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(238, 241, 250, 0) 56%, rgba(224, 230, 247, 0.55) 100%);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .tn-scene::before {
  background-image:
    radial-gradient(1px 1px at 23px 37px, rgba(36, 70, 224, 0.22) 50%, transparent 100%),
    radial-gradient(1.2px 1.2px at 118px 92px, rgba(184, 134, 11, 0.22) 50%, transparent 100%),
    radial-gradient(1px 1px at 194px 154px, rgba(140, 107, 255, 0.2) 50%, transparent 100%),
    radial-gradient(1px 1px at 67px 176px, rgba(36, 70, 224, 0.14) 50%, transparent 100%);
  background-size: 211px 211px, 293px 293px, 251px 251px, 173px 173px;
  opacity: 0.5;
}

/* ———— 让 #root 和宿主各列透出场景 ———— */
html[data-dsh-nascence-skin] [id='root'] {
  position: relative;
  z-index: 1 !important;
  background: transparent !important;
}
/* Windows：frame 与 centerCol 会被宿主各刷一层底色，显式还原成分层 */
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol']) {
  background: transparent;
}
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='centerCol'] {
  background: transparent;
}

/* ———— 更克制的扫描线 + 暗角（不拦点击，低于宿主菜单 100） ———— */
html[data-dsh-nascence-skin]::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    radial-gradient(130% 110% at 50% 0%, transparent 65%, rgba(10, 14, 36, 0.22) 100%),
    repeating-linear-gradient(to bottom, rgba(232, 236, 248, 0.006) 0 1px, rgba(10, 14, 36, 0.006) 1px 3px);
}
html[data-dsh-nascence-skin]:has(body:not([data-ds-dark-theme]))::after {
  background:
    radial-gradient(130% 110% at 50% 0%, transparent 70%, rgba(36, 70, 224, 0.08) 100%),
    repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.006) 0 1px, rgba(20, 26, 58, 0.005) 1px 3px);
}
html[data-dsh-nascence-skin][data-tn-scanlines='off']::after {
  display: none;
}

/* ———— 情绪通道：星金（低余额）/ 吸积紫（潮汐高峰） ———— */
html[data-dsh-nascence-skin][data-dsh-nascence-mood='sad'] { --tn-accent: #f5d76e; }
html[data-dsh-nascence-skin][data-dsh-nascence-mood='peak'] { --tn-accent: #8c6bff; }

/* ———— 宿主原生窗口按钮：只重新着色，几何/悬停/点击保持原生 ———— */
html[data-windows-titlebar][data-dsh-nascence-skin] body > span[style*='--dsw-specific-sidebar-fill'] {
  background-color: #2446e0 !important;
  color: #e8ecf8 !important;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) > span[style*='--dsw-specific-sidebar-fill'] {
  background-color: #eef1fa !important;
  color: #141a3a !important;
}
/* 左上角「应用 / 编辑」在 body > [data-windows-menu] 的 open shadow root 里；
   外部只能通过继承 token 影响它。 */
html[data-windows-titlebar][data-dsh-nascence-skin] body > [data-windows-menu] {
  --dsw-alias-label-primary: #e8ecf8 !important;
  --dsw-alias-label-secondary: #bcc8e7 !important;
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--tn-blue-hi) 26%, transparent) !important;
  --dsw-alias-state-business-primary: var(--tn-blue-hi) !important;
  font-weight: 700 !important;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) > [data-windows-menu] {
  --dsw-alias-label-primary: #141a3a !important;
  --dsw-alias-label-secondary: #364169 !important;
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--tn-blue) 12%, transparent) !important;
}

/* ———— 顶部花纹：直接画宿主自己的 40px caption 拖拽条（frame::before） ———— */
html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol'])::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: var(--dsh-windows-titlebar-height, 40px);
  background:
    repeating-linear-gradient(90deg, rgba(232, 236, 248, 0.08) 0 2px, transparent 2px 8px),
    linear-gradient(to bottom, #3c5eff 0%, var(--tn-blue) 48%, var(--tn-blue-deep) 100%);
  border-bottom: 2px solid rgba(91, 123, 255, 0.85);
  box-shadow: inset 0 1px 0 rgba(232, 236, 248, 0.28);
}

html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='frame']:has(> [class*='centerCol'])::before {
  background:
    repeating-linear-gradient(90deg, rgba(36, 70, 224, 0.05) 0 2px, transparent 2px 8px),
    linear-gradient(to bottom, #ffffff 0%, #eef1fa 100%);
  border-bottom: 2px solid rgba(36, 70, 224, 0.45);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92);
}

/* 右侧三个系统窗口按钮：只在左侧放一条淡淡的像素虚线 */
html[data-windows-titlebar][data-dsh-nascence-skin] .tn-caption-controls {
  position: fixed;
  top: 0;
  right: 138px;
  width: 2px;
  height: var(--dsh-windows-titlebar-height, 40px);
  pointer-events: none;
  z-index: 41;
  background: repeating-linear-gradient(
    to bottom,
    rgba(232, 236, 248, 0.4) 0 2px,
    rgba(232, 236, 248, 0.08) 2px 4px
  );
  image-rendering: pixelated;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .tn-caption-controls {
  background: repeating-linear-gradient(
    to bottom,
    rgba(36, 70, 224, 0.3) 0 2px,
    rgba(36, 70, 224, 0.06) 2px 4px
  );
}

/* caption 居中的菜单名：TMLS-EVENT-HORIZON */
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
  z-index: 1;
  pointer-events: none;
  font-family: 'TMLS Display', var(--tn-font);
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 0.2em;
  transform: scale(1.06, 0.72);
  transform-origin: center center;
  text-transform: uppercase;
  white-space: nowrap;
  color: #e8ecf8;
  text-shadow: 0 0 10px rgba(140, 107, 255, 0.85), 0 1px 0 rgba(10, 14, 36, 0.45);
}
html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='frame']:has(> [class*='centerCol'])::after {
  color: #2446e0;
  text-shadow: none;
}
/* 窄窗口时菜单名会和左侧「应用/编辑」抢位置，直接收起 */
@media (max-width: 760px) {
  html[data-windows-titlebar][data-dsh-nascence-skin] [class*='frame']:has(> [class*='centerCol'])::after {
    display: none;
  }
}

/* 左上角侧栏 toggle：宿主 fixed 在 caption 行里，只重新着色 */
html[data-windows-titlebar][data-dsh-nascence-skin] [data-slot='sidebar'] button:is([data-sidebar-toggle], [class*='toggle']) {
  color: #ffffff;
  border-radius: 2px;
}
html[data-windows-titlebar][data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-slot='sidebar'] button:is([data-sidebar-toggle], [class*='toggle']) {
  color: var(--tn-blue);
}

/* ———— 品牌位 / 字标 ———— */
html[data-dsh-nascence-skin] .tn-brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
html[data-dsh-nascence-skin] .tn-brand img {
  display: block;
  height: 34px;
  width: auto;
  margin: -5px 0;
  image-rendering: pixelated;
  filter: hue-rotate(-32deg) saturate(1.15) drop-shadow(0 0 6px rgba(91, 123, 255, 0.45));
}
html[data-dsh-nascence-skin] .tn-name {
  font-family: var(--tn-font);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--tn-blue-hi) !important;
  white-space: nowrap;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .tn-name {
  color: var(--tn-blue) !important;
}
html[data-dsh-nascence-skin] .tn-hero-logo {
  display: block;
  height: 74px;
  margin: -11px 0;
  width: auto;
  image-rendering: pixelated;
  opacity: 0.95;
  filter: hue-rotate(-32deg) saturate(1.15) drop-shadow(0 0 12px rgba(140, 107, 255, 0.45));
}

/* ———— 像素图标：保留宿主 SVG 的尺寸/交互，只替换绘制 ———— */
/* 侧栏面板图标：插件 = 电视，自动化任务 = 图2，更多 = 三菱形。
   用 mask 取形状，深色白、浅色紫，带自发光。 */
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-plugin-pinwheel']),
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-clock']),
html[data-dsh-nascence-skin] [data-slot='sidebar'] button[aria-haspopup='menu'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-apps-add']) {
  width: 28px !important;
  height: 28px !important;
  margin: -4px;
  background-color: var(--tn-icon);
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-plugin-pinwheel']) {
  -webkit-mask-image: url('${ICON_PLUGIN_GLOW}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_PLUGIN_GLOW}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-clock']) {
  -webkit-mask-image: url('${ICON_BOT_GLOW}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_BOT_GLOW}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}
html[data-dsh-nascence-skin] [data-slot='sidebar'] button[aria-haspopup='menu'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-apps-add']) {
  -webkit-mask-image: url('${ICON_MORE_GLOW}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_MORE_GLOW}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
}
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-plugin-pinwheel']) svg,
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-clock']) svg,
html[data-dsh-nascence-skin] [data-slot='sidebar'] button[aria-haspopup='menu'] [class*='panelGlyph']:has(svg[data-icon^='dsw-icon-apps-add']) svg {
  opacity: 0 !important;
}

/* 所有「更多 / ...」：三菱形 */
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-ellipsis'] {
  width: 24px !important;
  height: 24px !important;
  margin: -4px;
  color: transparent !important;
  background-color: var(--tn-icon);
  -webkit-mask-image: url('${ICON_MORE_GLOW}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_MORE_GLOW}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-ellipsis'] > * {
  opacity: 0 !important;
}

/* 刷新：回放箭头图标（用户提供的素材），不旋转 */
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-refresh'] {
  width: 22px !important;
  height: 22px !important;
  margin: -3px;
  color: transparent !important;
  background: url('${ICON_REFRESH_GLOW}') center / contain no-repeat;
  image-rendering: pixelated;
  animation: none !important;
  transform: none !important;
}
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-refresh'] > * {
  opacity: 0 !important;
}
@keyframes tn-icon-spin {
  to { transform: rotate(360deg); }
}

/* 加载中：同一个像素圆点环，黄色，转得更快 */
html[data-dsh-nascence-skin] svg[data-state='ongoing'],
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-loading'] {
  color: transparent !important;
  background-color: var(--tn-spin);
  -webkit-mask-image: url('${ICON_SPINNER}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_SPINNER}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  image-rendering: pixelated;
  animation: tn-icon-spin 0.9s steps(8) infinite !important;
  transform-origin: 50% 50%;
}
/* 浅色底上淡蓝图标会糊掉，压暗一档 */
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) svg[data-icon^='dsw-icon-refresh'] {
  background: url('${ICON_REFRESH_LIGHT_GLOW}') center / contain no-repeat;
}
/* 刷新按钮处于 ongoing 时也保持同一个静止图标：加载环只留给真正的加载图标 */
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-refresh'] {
  animation: none !important;
  transform: none !important;
  -webkit-mask-image: none !important;
  mask-image: none !important;
  background-color: transparent !important;
  background: url('${ICON_REFRESH_GLOW}') center / contain no-repeat !important;
}html[data-dsh-nascence-skin] svg[data-state='ongoing'] > *,
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-loading'] > * {
  opacity: 0 !important;
}

/* 文件夹：关闭 = 图6，打开 = 图7 */
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-folder-close'] {
  width: 19px !important;
  height: 19px !important;
  margin: -1.5px;
  background: url('${ICON_FOLDER_CLOSED_GLOW}') center / contain no-repeat;
  image-rendering: pixelated;
}
/* 浅色底上白色文件夹会糊进背景：压暗 + 紫色描边 */
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) svg[data-icon^='dsw-icon-folder-close'] {
  background: url('${ICON_FOLDER_CLOSED_LIGHT_GLOW}') center / contain no-repeat;
}
/* 黄色文件夹同样加描边，但不压暗 */
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) svg[data-icon^='dsw-icon-folder-open'] {
  background: url('${ICON_FOLDER_OPEN_LIGHT_GLOW}') center / contain no-repeat;
}
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-folder-open'] {
  width: 19px !important;
  height: 19px !important;
  margin: -1.5px;
  background: url('${ICON_FOLDER_OPEN_GLOW}') center / contain no-repeat;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-folder-close'] > *,
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-folder-open'] > * {
  opacity: 0 !important;
}

/* 置顶：用户提供的像素箭头 */
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-pin'] {
  width: 24px !important;
  height: 24px !important;
  margin: -4px;
  color: transparent !important;
  background-color: var(--tn-icon);
  -webkit-mask-image: url('${ICON_PIN_GLOW}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_PIN_GLOW}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-pin'] > * {
  opacity: 0 !important;
}

/* ———— 权限预设图标：锁 / 解锁 / 蝙蝠 ————
   跟之前「完全权限」那版一样：换的是图标容器（triggerIcon / itemIcon）的背景，
   原 svg 直接隐藏，不再用轮询给 svg 打标记，所以不会闪。
   外面（触发按钮）额外按 aria-label / title 文案兜底，纯 CSS 就能对上。 */
html[data-dsh-nascence-skin] :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm] {
  width: 18px;
  height: 18px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm] > * {
  display: none !important;
}
html[data-dsh-nascence-skin] :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm='read-only'],
html[data-dsh-nascence-skin] button[aria-label*='仅可查看'] [class*='triggerIcon'],
html[data-dsh-nascence-skin] button[title*='仅可查看'] [class*='triggerIcon'] {
  background-image: url('${ICON_PERM_LOCK}');
}
html[data-dsh-nascence-skin] :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm='workspace-write'],
html[data-dsh-nascence-skin] button[aria-label*='工作区内修改'] [class*='triggerIcon'],
html[data-dsh-nascence-skin] button[title*='工作区内修改'] [class*='triggerIcon'] {
  background-image: url('${ICON_PERM_UNLOCK}');
}
html[data-dsh-nascence-skin] :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm='full-access'],
html[data-dsh-nascence-skin] button[aria-label*='完全权限'] [class*='triggerIcon'],
html[data-dsh-nascence-skin] button[title*='完全权限'] [class*='triggerIcon'] {
  background-image: url('${ICON_PERM_FULL}');
}
/* 浅色底上白/淡色图标会糊掉，压暗一档 */
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm='read-only'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[aria-label*='仅可查看'] [class*='triggerIcon'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[title*='仅可查看'] [class*='triggerIcon'] {
  background-image: url('${ICON_PERM_LOCK_LIGHT}');
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm='workspace-write'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[aria-label*='工作区内修改'] [class*='triggerIcon'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[title*='工作区内修改'] [class*='triggerIcon'] {
  background-image: url('${ICON_PERM_UNLOCK_LIGHT}');
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) :is([class*='triggerIcon'], [class*='itemIcon'])[data-tn-perm='full-access'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[aria-label*='完全权限'] [class*='triggerIcon'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[title*='完全权限'] [class*='triggerIcon'] {
  background-image: url('${ICON_PERM_FULL_LIGHT}');
}

/* 归档 / 取消归档：同风格像素盒 */
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-archive'],
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-unarchive'] {
  width: 24px !important;
  height: 24px !important;
  margin: -4px;
  color: transparent !important;
  background-color: var(--tn-icon);
  -webkit-mask-image: url('${ICON_ARCHIVE_GLOW}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: 120%;
  mask-image: url('${ICON_ARCHIVE_GLOW}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: 120%;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-archive'] > *,
html[data-dsh-nascence-skin] svg[data-icon^='dsw-icon-unarchive'] > * {
  opacity: 0 !important;
}

/* ———— 像素弹窗：输入框 / 发送 / 标签 / 新建会话 / 卡片 ———— */
/* 状态行底衬：抄 dsh-deep-whale 的做法——在 composer dock 上铺一层独立的
   ::before 背板（渐变两端淡出、胶囊圆角），不碰卡片本身，也不加全屏层。
   颜色取 .tn-scene 底部合成色：深色 #11102d，浅色 #e9e2ef。 */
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
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(13, 19, 52, 0.96) 10%,
    rgba(13, 19, 52, 0.96) 90%,
    transparent
  );
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme])
  [data-composer-card] + div[class*='dock']::before {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(232, 236, 248, 0.96) 10%,
    rgba(232, 236, 248, 0.96) 90%,
    transparent
  );
}

html[data-dsh-nascence-skin] [data-composer-card] {
  position: relative !important;
  border: 2px solid var(--tn-px-line) !important;
  border-radius: 9px !important;
  corner-shape: bevel;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.014) 0 2px, transparent 2px 4px),
    linear-gradient(180deg, #141d4f 0 22%, #111842 22% 45%, #0e1438 45% 70%, #0c1233 70%) !important;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    4px 4px 0 var(--tn-px-shadow),
    inset 0 0 0 1px rgba(91, 123, 255, 0.1) !important;
  overflow: visible !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-composer-card] {
  background:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.02) 0 2px, transparent 2px 4px),
    linear-gradient(180deg, #ffffff 0 22%, #fafbfe 22% 45%, #f5f7fd 45% 70%, #eff2fb 70%) !important;
}
html[data-dsh-nascence-skin] [data-composer-card]::before,
html[data-dsh-nascence-skin] [data-composer-card]::after {
  content: '';
  position: absolute;
  z-index: 2;
  pointer-events: none;
}
html[data-dsh-nascence-skin] [data-composer-card]::before {
  right: -16px;
  left: auto;
  bottom: 16px;
  width: 16px;
  height: 24px;
  background: var(--tn-px-line);
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
html[data-dsh-nascence-skin] [data-composer-card]::after {
  right: -11px;
  left: auto;
  bottom: 20px;
  width: 11px;
  height: 16px;
  background: var(--tn-composer-fill-2);
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_primary'] {
  border: 2px solid #5b7bff !important;
  border-radius: 4px !important;
  corner-shape: bevel;
  background: linear-gradient(180deg, #4b6eff 0 34%, #2446e0 34% 68%, #162d9e 68%) !important;
  color: #ffffff !important;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    3px 3px 0 var(--tn-px-shadow),
    0 0 14px rgba(91, 123, 255, 0.42) !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_primary'] svg {
  color: #ffffff !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_add'] {
  box-sizing: border-box;
  display: grid !important;
  place-items: center !important;
  padding: 0 !important;
  line-height: 0 !important;
  border: 2px solid rgba(91, 123, 255, 0.82) !important;
  border-radius: 50% !important;
  corner-shape: round;
  background: #1d35a8 !important;
  color: #e8ecf8 !important;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    0 0 10px var(--tn-composer-add-glow) !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_add']:hover:not(:disabled) {
  background: #2446e0 !important;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    0 0 14px rgba(140, 107, 255, 0.5) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-composer-card] [class*='_add'] {
  border-color: rgba(36, 70, 224, 0.45) !important;
  background: #e2e8fc !important;
  color: #2446e0 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-composer-card] [class*='_add']:hover:not(:disabled) {
  background: #d3ddfc !important;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_add'] svg {
  display: block !important;
  margin: 0 !important;
  /* 宿主那颗加号换成像素加号：保留 SVG 尺寸与交互，只替换绘制 */
  color: transparent !important;
  background-color: #e8ecf8;
  -webkit-mask-image: url('${ICON_PLUS}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  mask-image: url('${ICON_PLUS}');
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] [data-composer-card] [class*='_add'] svg > * {
  opacity: 0 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-composer-card] [class*='_add'] svg {
  background-color: #2446e0;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tab'] {
  padding: 4px 8px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  color: #8f9fcb !important;
  line-height: 18px !important;
  box-shadow: none !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tab']:hover {
  background: transparent !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tabActive'] {
  color: #f5d76e !important;
  background-color: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  text-shadow: 0 0 8px rgba(245, 215, 110, 0.35);
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button[class*='_tabActive']::after {
  display: none !important;
}
html[data-dsh-nascence-skin] [data-conversation-tabs] button [class*='_tabLabel'] {
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  box-shadow: none !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-conversation-tabs] button[class*='_tab'] {
  border: 0 !important;
  background: transparent !important;
  color: #4f5e8c !important;
  box-shadow: none !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-conversation-tabs] button[class*='_tabActive'] {
  color: #2446e0 !important;
  text-shadow: none;
  background-color: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
html[data-dsh-nascence-skin] [class*='newSessionRow'] button[class*='newSession'],
html[data-dsh-nascence-skin] [data-slot='sidebar'] button[class*='newSession'],
html[data-dsh-nascence-skin] button[class*='newSession'] {
  border: 2px solid var(--tn-px-line) !important;
  border-radius: 12px !important;
  corner-shape: bevel;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.04) 0 2px, transparent 2px 4px),
    linear-gradient(180deg, #3254eb 0 25%, #2446e0 25% 50%, #1b36b8 50% 75%, #14288c 75%) !important;
  color: #e8ecf8 !important;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    3px 3px 0 var(--tn-px-shadow),
    0 0 14px rgba(91, 123, 255, 0.28) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) button[class*='newSession'] {
  background:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.03) 0 2px, transparent 2px 4px),
    linear-gradient(180deg, #f6f8fe 0 25%, #ecf0fc 25% 50%, #e0e7fb 50% 75%, #d3def9 75%) !important;
  color: #141a3a !important;
}
html[data-dsh-nascence-skin] [data-action-card],
html[data-dsh-nascence-skin] [data-tool] [class*='_card']:not([class*='cardBody']):not([class*='cardHeader']):not([class*='cardFooter']) {
  border: 2px solid var(--tn-tool-line) !important;
  border-radius: 6px !important;
  corner-shape: bevel;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    3px 3px 0 var(--tn-px-shadow),
    0 0 12px var(--tn-tool-glow) !important;
}
html[data-dsh-nascence-skin] [data-changed-files],
html[data-dsh-nascence-skin] [data-presented-file] {
  border: 2px solid var(--tn-tool-line) !important;
  border-radius: 6px !important;
  corner-shape: bevel;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    3px 3px 0 var(--tn-px-shadow),
    0 0 12px var(--tn-tool-glow) !important;
}
html[data-dsh-nascence-skin] [data-tool] [class*='cr4P6W_card'],
html[data-dsh-nascence-skin] [class*='cr4P6W_card'] {
  border: 2px solid var(--tn-run-line) !important;
  border-radius: 6px !important;
  corner-shape: bevel;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    3px 3px 0 var(--tn-px-shadow),
    0 0 12px var(--tn-run-glow) !important;
}

/* ———— 选中会话 / 会话信息浮窗 ———— */
html[data-dsh-nascence-skin] [data-slot='sidebar'] [class*='sessionRow'][class*='selected'],
html[data-dsh-nascence-skin] [data-slot='sidebar'] [data-row-key][aria-selected='true'] {
  --dsw-alias-label-primary: #e8ecf8;
  --dsw-alias-label-secondary: #bcc8f5;
  --dsw-alias-label-tertiary: #96a8e8;
  --dsw-alias-label-caption: #96a8e8;
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(91, 123, 255, 0.85) !important;
  border-radius: 999px !important;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.06) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #3c5eff 0%, #2446e0 55%, #162d9e 100%) !important;
  box-shadow:
    0 0 0 1px #0a0e24,
    0 0 16px rgba(91, 123, 255, 0.36),
    inset 0 0 16px rgba(140, 107, 255, 0.16) !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-slot='sidebar'] [class*='sessionRow'][class*='selected'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-slot='sidebar'] [data-row-key][aria-selected='true'] {
  --dsw-alias-label-primary: #141a3a;
  --dsw-alias-label-secondary: #2a4099;
  --dsw-alias-label-tertiary: #45527d;
  --dsw-alias-label-caption: #45527d;
  border-color: rgba(36, 70, 224, 0.58) !important;
  background:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.05) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #dce5ff 0%, #cad8ff 55%, #b8cbff 100%) !important;
  box-shadow:
    0 0 0 1px rgba(36, 70, 224, 0.14),
    0 0 12px rgba(91, 123, 255, 0.2),
    inset 0 0 12px rgba(91, 123, 255, 0.08) !important;
  color: #141a3a !important;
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
html[data-dsh-nascence-skin] [class*='hoverContent'] {
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(91, 123, 255, 0.62) !important;
  border-radius: 6px !important;
  corner-shape: bevel;
  padding: 8px 10px !important;
  background:
    linear-gradient(rgba(91, 123, 255, 0.07) 1px, transparent 1px) 0 0 / 100% 6px,
    linear-gradient(90deg, rgba(91, 123, 255, 0.07) 1px, transparent 1px) 0 0 / 6px 100%,
    linear-gradient(180deg, rgba(17, 24, 66, 0.98), rgba(10, 14, 36, 0.99)) !important;
  box-shadow:
    0 0 0 1px #0a0e24,
    4px 4px 0 rgba(10, 14, 36, 0.5),
    0 0 18px rgba(140, 107, 255, 0.24) !important;
  color: #e8ecf8;
}
html[data-dsh-nascence-skin] [class*='hoverContent']::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.035) 0 1px, transparent 1px 3px);
  opacity: 0.32;
}
html[data-dsh-nascence-skin] [class*='hoverTitle'] {
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] [class*='hoverPath'] {
  color: #8c6bff !important;
  font-family: var(--tn-font-mono);
}
html[data-dsh-nascence-skin] [class*='hoverTime'],
html[data-dsh-nascence-skin] [class*='hoverStatus'] {
  color: #f5d76e !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='hoverContent'] {
  border-color: rgba(36, 70, 224, 0.42) !important;
  background:
    linear-gradient(rgba(36, 70, 224, 0.05) 1px, transparent 1px) 0 0 / 100% 6px,
    linear-gradient(90deg, rgba(36, 70, 224, 0.05) 1px, transparent 1px) 0 0 / 6px 100%,
    linear-gradient(180deg, #ffffff, #eef2fb) !important;
  color: #141a3a;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='hoverTitle'] {
  color: #141a3a !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='hoverPath'] {
  color: #2446e0 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='hoverTime'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='hoverStatus'] {
  color: #6b4ce6 !important;
}

/* ———— 用户消息：无边框、外发光、深空蓝、像素切角 ———— */
html[data-dsh-nascence-skin] [data-message-bubble] {
  border: 0 !important;
  border-radius: 10px !important;
  corner-shape: bevel;
  background: #1a2459 !important;
  color: #e8ecf8 !important;
  box-shadow:
    0 0 8px rgba(91, 123, 255, 0.22),
    0 0 14px rgba(140, 107, 255, 0.22),
    0 0 28px rgba(36, 70, 224, 0.14) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-message-bubble] {
  background: #e4eafb !important;
  color: #141a3a !important;
  box-shadow:
    0 0 8px rgba(36, 70, 224, 0.18),
    0 0 14px rgba(140, 107, 255, 0.2),
    0 0 28px rgba(36, 70, 224, 0.1) !important;
}

/* 代码块沿用设置窗口结构：窄标题栏负责命令按钮，正文保持深空终端。 */
html[data-dsh-nascence-skin] [class*='codeBlock']:not(pre) {
  overflow: hidden;
  border: 1px solid var(--tn-retro-window-border) !important;
  border-radius: 0 !important;
  background: var(--tn-retro-window-surface) !important;
  box-shadow:
    inset 0 0 0 1px rgba(91, 123, 255, 0.16),
    3px 3px 0 rgba(10, 14, 36, 0.42) !important;
}
html[data-dsh-nascence-skin] [class*='codeBlock']:not(pre) > :is([class*='header'], [class*='toolbar']) {
  min-height: 34px;
  border-bottom: 1px solid var(--tn-retro-window-border) !important;
  border-radius: 0 !important;
  background: var(--tn-retro-titlebar) !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] [class*='codeBlock']:not(pre) > :is([class*='header'], [class*='toolbar']) button {
  border: 1px solid rgba(91, 123, 255, 0.48) !important;
  border-radius: 0 !important;
  background: rgba(10, 14, 36, 0.72) !important;
  color: #e8ecf8 !important;
  box-shadow: 1px 1px 0 rgba(10, 14, 36, 0.48) !important;
}
html[data-dsh-nascence-skin] [class*='codeBlock'] pre,
html[data-dsh-nascence-skin] pre:not([class*='codeBlock']) {
  border: 0 !important;
  border-radius: 0 !important;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.018) 0 1px, transparent 1px 4px),
    linear-gradient(180deg, rgba(10, 14, 36, 0.98), rgba(14, 20, 52, 0.98)) !important;
  color: #e8ecf8 !important;
  box-shadow:
    inset 4px 0 0 #2446e0,
    inset 0 1px 0 rgba(91, 123, 255, 0.22) !important;
}
html[data-dsh-nascence-skin] pre:not([class*='codeBlock']) {
  border: 1px solid rgba(91, 123, 255, 0.42) !important;
}

/* ———— 代码块：跟提交栏同一套倒角/描边 ———— */
html[data-dsh-nascence-skin] .md-code-block {
  position: relative;
  border: 2px solid var(--tn-px-line) !important;
  border-radius: 9px !important;
  corner-shape: bevel;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.014) 0 2px, transparent 2px 4px),
    linear-gradient(180deg, #141d4f 0 22%, #111842 22% 45%, #0e1438 45% 70%, #0a0e24 70%) !important;
  box-shadow:
    0 0 0 1px var(--tn-px-outer),
    4px 4px 0 var(--tn-px-shadow),
    inset 0 0 0 1px rgba(91, 123, 255, 0.08) !important;
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='header'], [data-code-block-banner]) {
  min-height: 30px;
  padding: 6px 12px !important;
  border-bottom: 1px solid rgba(91, 123, 255, 0.28) !important;
  border-radius: 9px 9px 0 0 !important;
  corner-shape: bevel;
  background: linear-gradient(180deg, rgba(91, 123, 255, 0.08), rgba(91, 123, 255, 0.02)) !important;
  color: #a9b8e0 !important;
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='language'], [class*='infostring']) {
  display: inline-flex !important;
  align-items: center;
  gap: 6px;
  color: #97a7d2 !important;
  font-size: 10.5px !important;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='language'], [class*='infostring'])::before {
  content: '';
  width: 4px;
  height: 4px;
  flex: none;
  background: rgba(245, 215, 110, 0.72);
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='header'], [data-code-block-banner]) button {
  border: 1px solid rgba(91, 123, 255, 0.35) !important;
  border-radius: 3px !important;
  background: transparent !important;
  color: #a9b8e0 !important;
  box-shadow: none !important;
}
html[data-dsh-nascence-skin] .md-code-block :is([class*='header'], [data-code-block-banner]) button:hover {
  border-color: rgba(91, 123, 255, 0.7) !important;
  background: rgba(91, 123, 255, 0.12) !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] .md-code-block pre {
  border: 0 !important;
  border-radius: 0 0 9px 9px !important;
  corner-shape: bevel;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.014) 0 1px, transparent 1px 4px),
    linear-gradient(180deg, #0d1334, #0a0e24) !important;
  color: #e8ecf8 !important;
  box-shadow: none !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block {
  background:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.018) 0 2px, transparent 2px 4px),
    linear-gradient(180deg, #ffffff 0 22%, #fafbfe 22% 45%, #f4f6fc 45% 70%, #eef1fa 70%) !important;
  box-shadow:
    0 0 0 1px rgba(36, 70, 224, 0.14),
    4px 4px 0 rgba(20, 26, 58, 0.1),
    inset 0 0 0 1px rgba(255, 255, 255, 0.8) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block :is([class*='header'], [data-code-block-banner]) {
  border-bottom-color: rgba(36, 70, 224, 0.22) !important;
  background: linear-gradient(180deg, rgba(36, 70, 224, 0.04), rgba(36, 70, 224, 0.01)) !important;
  color: #45527d !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block :is([class*='language'], [class*='infostring']) {
  color: #4f5e8c !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block :is([class*='language'], [class*='infostring'])::before {
  background: rgba(36, 70, 224, 0.55);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block :is([class*='header'], [data-code-block-banner]) button {
  border-color: rgba(36, 70, 224, 0.3) !important;
  color: #4f5e8c !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block :is([class*='header'], [data-code-block-banner]) button:hover {
  border-color: rgba(36, 70, 224, 0.55) !important;
  background: rgba(36, 70, 224, 0.08) !important;
  color: #141a3a !important;
}
/* 代码块：长行在卡片内横向滚动，不折行（宿主默认 pre-wrap） */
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
/* 行号槽：字体必须等宽、去掉字距，否则 4 位以上行号会超出 ch 宽度而换行 */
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
}html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) .md-code-block pre {
  background:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.015) 0 1px, transparent 1px 4px),
    linear-gradient(180deg, #f8faff, #eef2fb) !important;
  color: #141a3a !important;
  box-shadow: none !important;
}

/* ———— 像素分割线：完成状态行 / markdown hr ———— */
html[data-dsh-nascence-skin] [class*='hE4tRW_root'] {
  position: relative !important;
  border-bottom: 0 !important;
}
html[data-dsh-nascence-skin] [class*='hE4tRW_root']::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  pointer-events: none;
  background: repeating-linear-gradient(90deg, var(--tn-px-line) 0 9px, transparent 9px 10px);
  opacity: 0.9;
}
html[data-dsh-nascence-skin] [data-slot='conversation'] hr,
html[data-dsh-nascence-skin] hr {
  height: 2px !important;
  border: 0 !important;
  background: repeating-linear-gradient(90deg, var(--tn-px-line) 0 6px, transparent 6px 7px) !important;
  opacity: 0.9;
}

/* ———— 新会话首屏标题：先隐藏宿主文本，再用伪元素显示随机句 ———— */
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child {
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
  font-size: clamp(20px, 2.2vw, 26px);
  line-height: 1.3;
  color: var(--dsw-alias-label-primary);
  -webkit-text-fill-color: currentColor;
  text-align: center;
}
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child::after {
  content: '▍';
  font-size: clamp(20px, 2.2vw, 26px);
  line-height: 1.3;
  color: var(--dsw-alias-label-primary);
  -webkit-text-fill-color: currentColor;
  opacity: 0;
}
html[data-dsh-nascence-skin] [class*='titleGroup'] > span:first-child[data-tn-hero-typing]::after {
  opacity: 1;
  animation: tn-hero-caret 0.8s steps(2) infinite;
}
@keyframes tn-hero-caret {
  50% { opacity: 0; }
}

/* ———— 深度求索中：绝对定位覆盖，保持单行并沿用宿主蓝色 ———— */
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
  color: var(--dsw-alias-label-deep-diving, var(--tn-blue));
  -webkit-text-fill-color: currentColor;
  white-space: nowrap;
  pointer-events: none;
}
html[data-dsh-nascence-skin] [class*='runningIcon'] {
  width: 26px !important;
  height: 26px !important;
  background: url('${ICON_RUNNING_TAIL}') center / contain no-repeat;
  filter: hue-rotate(-30deg) saturate(1.15);
}
html[data-dsh-nascence-skin] [class*='runningIcon'] > * {
  opacity: 0 !important;
}

/* ———— 顶面板暗纹：线缆图 alpha 遮罩，低透明度覆盖 ———— */
html[data-dsh-nascence-skin] [class*='an3WzG_header']:not([class*='headerBlank']) {
  position: relative;
}
html[data-dsh-nascence-skin] [class*='an3WzG_header']:not([class*='headerBlank'])::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(91, 123, 255, 0.24), rgba(140, 107, 255, 0.08));
  -webkit-mask-image: url('${ICON_WIRELINE}');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: right -18px center;
  -webkit-mask-size: 220px auto;
  mask-image: url('${ICON_WIRELINE}');
  mask-repeat: no-repeat;
  mask-position: right -18px center;
  mask-size: 220px auto;
  opacity: 0.36;
}
html[data-dsh-nascence-skin] [class*='an3WzG_header']:not([class*='headerBlank']) > * {
  position: relative;
  z-index: 1;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='an3WzG_header']:not([class*='headerBlank'])::before {
  background: linear-gradient(180deg, rgba(36, 70, 224, 0.16), rgba(36, 70, 224, 0.05));
  opacity: 0.38;
}

/* ———— 设置面板：钴蓝标题栏 + 深空外框 ———— */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] {
  box-sizing: border-box !important;
  position: relative !important;
  overflow: hidden !important;
  border: 1px solid var(--tn-retro-window-border) !important;
  border-radius: 0 !important;
  background: var(--tn-retro-window-surface) !important;
  box-shadow:
    inset 0 0 0 1px rgba(91, 123, 255, 0.38),
    0 0 0 1px rgba(10, 14, 36, 0.92),
    0 0 22px rgba(140, 107, 255, 0.22) !important;
  --dsw-alias-bg-layer-1: rgba(17, 24, 66, 0.78);
  --dsw-alias-bg-layer-2: rgba(12, 17, 46, 0.92);
  --dsw-alias-border-l1: rgba(91, 123, 255, 0.24);
  --dsw-alias-border-l2: rgba(91, 123, 255, 0.36);
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings']::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 54px;
  z-index: 0;
  pointer-events: none;
  background: var(--tn-retro-titlebar);
  border-bottom: 1px solid var(--tn-retro-window-border);
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] > * {
  position: relative;
  z-index: 1;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navTitle'] {
  color: #e8ecf8 !important;
  font-weight: 600;
  letter-spacing: 0.06em;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='close'] {
  width: 22px !important;
  height: 22px !important;
  min-width: 22px !important;
  padding: 0 !important;
  border: 2px solid #f5d76e !important;
  border-radius: 0 !important;
  background: #2446e0 !important;
  color: #f5d76e !important;
  box-shadow:
    2px 2px 0 #0a0e24,
    inset 0 0 0 1px rgba(232, 236, 248, 0.18) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='close']:hover {
  background: #3c5eff !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='close'] svg {
  width: 12px;
  height: 12px;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='actions'] button {
  border: 1px solid rgba(232, 236, 248, 0.28) !important;
  border-radius: 0 !important;
  background: rgba(232, 236, 248, 0.08) !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] nav {
  background: var(--tn-retro-nav-surface);
  border-right: 1px solid rgba(91, 123, 255, 0.26);
  padding: 10px 8px 16px;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell'] {
  color: #bcc8e7 !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell']:hover {
  background: rgba(91, 123, 255, 0.12) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell'][class*='active'] {
  color: #e8ecf8 !important;
  background: linear-gradient(180deg, rgba(59, 93, 255, 0.52), rgba(22, 45, 158, 0.88)) !important;
  border: 1px solid rgba(91, 123, 255, 0.65);
  box-shadow:
    inset 0 0 0 1px rgba(140, 107, 255, 0.2),
    2px 2px 0 #0a0e24 !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] {
  background: transparent;
  padding-top: 18px !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] {
  border-color: var(--tn-retro-window-border) !important;
  background: var(--tn-retro-window-surface) !important;
  box-shadow:
    inset 0 0 0 1px rgba(91, 123, 255, 0.3),
    0 0 0 1px rgba(36, 70, 224, 0.14),
    0 0 26px rgba(91, 123, 255, 0.16) !important;
  --dsw-alias-bg-layer-1: rgba(255, 255, 255, 0.86);
  --dsw-alias-bg-layer-2: rgba(238, 242, 252, 0.96);
  --dsw-alias-border-l1: rgba(36, 70, 224, 0.16);
  --dsw-alias-border-l2: rgba(36, 70, 224, 0.24);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] nav {
  background: var(--tn-retro-nav-surface);
  border-right-color: rgba(36, 70, 224, 0.18);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] [class*='navCell'] {
  color: #141a3a !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] [class*='navCell']:hover {
  background: rgba(36, 70, 224, 0.08) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] [class*='navCell'][class*='active'] {
  color: #141a3a !important;
  background: linear-gradient(180deg, #dce5ff, #c8d7ff) !important;
  border-color: rgba(36, 70, 224, 0.45) !important;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.8),
    2px 2px 0 rgba(20, 26, 58, 0.12) !important;
}

/* 右栏里每个标签页的承载格（dockkit pane）也补一层不透明底 */
html[data-dsh-nascence-skin] [data-dockkit-pane] {
  background: #0c1130 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-dockkit-pane] {
  background: #eef1fa !important;
}
/* 右栏整列的不透明底 */
html[data-dsh-nascence-skin] [data-sidebar-right-open] {
  background: linear-gradient(180deg, #111842 0%, #0d1336 42%, #0a0e24 100%) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-open] {
  background: linear-gradient(180deg, #f8faff 0%, #eef1fa 48%, #e4eaf8 100%) !important;
}
/* 右栏全屏时，对话头部那一排按钮本来就被盖在下面了：
   这里把「更多操作」这类头部动作直接藏掉，避免它浮在右栏之上。 */
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='更多操作'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='More actions'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='その他の操作'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='Más acciones'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='Autres actions'],
html[data-dsh-nascence-skin]:has([data-sidebar-right-panel='fullscreen']) [aria-label*='Weitere Aktionen'] {
  visibility: hidden !important;
  pointer-events: none !important;
}
/* 开始页：复用设置页的内容表面，但直接铺满整个右栏（不再是浮起来的卡片） */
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
  background: var(--tn-retro-content-surface) !important;
  box-shadow: none !important;
}
/* 开始页顶部的大图标：换成用户提供的立体方块图（隐藏原来的罗盘 svg） */
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [class*='hero'] {
  display: block !important;
  width: 72px !important;
  height: 64px !important;
  margin: 0 auto 14px !important;
  background: url('${ICON_GUIDE_HERO}') center / contain no-repeat;
  image-rendering: pixelated;
  filter: hue-rotate(-32deg) saturate(1.1) drop-shadow(0 0 10px rgba(91, 123, 255, 0.45));
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [class*='hero'] > * {
  display: none !important;
}
/* 它外层那一格也要铺上同一张底，否则栏边会露出下面一层的画面 */
html[data-dsh-nascence-skin] :has(> [data-sidebar-right-guide]) {
  padding: 0 !important;
  background: var(--tn-retro-content-surface) !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] > * {
  position: relative;
  z-index: 1;
}
/* 用宿主的 data-sidebar-right-guide-entry 定位入口按钮：不依赖类名与前缀层级，
   宿主换类名/包一层容器都不会失效 */
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [data-sidebar-right-guide-entry],
html[data-dsh-nascence-skin] [data-sidebar-right-guide] button[aria-haspopup='menu']:not([data-sidebar-right-guide-entry] *) {
  min-height: 86px !important;
  border: 1px solid var(--tn-retro-card-border) !important;
  border-top: 3px solid var(--tn-retro-card-top) !important;
  border-radius: 0 !important;
  background: var(--tn-retro-card-surface) !important;
  color: #e8ecf8 !important;
  box-shadow: var(--tn-retro-card-shadow) !important;
  transform: none !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] [data-sidebar-right-guide-entry]:is(:hover, :focus-visible),
html[data-dsh-nascence-skin] [data-sidebar-right-guide] button[aria-haspopup='menu']:not([data-sidebar-right-guide-entry] *):is(:hover, :focus-visible) {
  border-color: rgba(91, 123, 255, 0.65) !important;
  border-top-color: #f5d76e !important;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.035) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, rgba(36, 70, 224, 0.24), rgba(140, 107, 255, 0.2)) !important;
}
html[data-dsh-nascence-skin] [data-sidebar-right-guide] kbd {
  border: 1px solid rgba(245, 215, 110, 0.55) !important;
  border-radius: 0 !important;
  background: rgba(10, 14, 36, 0.78) !important;
  color: #f5d76e !important;
  box-shadow: inset 0 0 0 1px rgba(91, 123, 255, 0.26) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-guide] {
  box-shadow:
    inset 0 0 0 1px rgba(36, 70, 224, 0.2),
    4px 4px 0 rgba(20, 26, 58, 0.1) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-guide] [data-sidebar-right-guide-entry],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-guide] button[aria-haspopup='menu']:not([data-sidebar-right-guide-entry] *) {
  color: #141a3a !important;
}
@media (min-width: 768px) {
  html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] {
    grid-template-rows: 40px minmax(0, 1fr) !important;
  }
  html[data-dsh-nascence-skin] [data-shortcut-modal='settings']::before {
    height: 40px;
  }
  html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navTitle'] {
    padding: 10px 12px 6px 20px !important;
    font-size: 15px !important;
    line-height: 22px !important;
  }
  html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='header'] {
    height: 40px !important;
    padding: 8px 12px 6px 10px !important;
    align-items: center !important;
  }
}

/* ———— 设置内容：回归宿主默认组件 ————
   皮肤只负责：内容区背景、配色（由 body 级 --dsw-* token 继承）、字体，
   以及开关/滑块的像素样式；卡片 / 按钮 / 输入框 / 下拉 / 标签一律跟随宿主原生。 */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] {
  background: var(--tn-retro-content-surface) !important;
}

/* —— 开关（滑块）：保留像素轨道 + 方块钮，配色改为钴蓝/吸积紫/星金 —— */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] {
  --tn-sw-line: rgba(91, 123, 255, 0.36);
  --tn-sw-line-hover: rgba(91, 123, 255, 0.65);
  --tn-sw-bg: linear-gradient(180deg, #111842, #0a0e24);
  --tn-sw-bg-on: linear-gradient(180deg, #3c5eff, #2446e0);
  --tn-sw-knob: linear-gradient(135deg, #ffffff 0%, #e8ecf8 45%, #aab8dd 100%);
  --tn-sw-knob-on: linear-gradient(180deg, #fff5c8 0%, #f5d76e 100%);
  --tn-sw-shadow: rgba(10, 14, 36, 0.45);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] {
  --tn-sw-line: rgba(36, 70, 224, 0.28);
  --tn-sw-line-hover: rgba(36, 70, 224, 0.5);
  --tn-sw-bg: linear-gradient(180deg, #ffffff, #e8ecf8);
  --tn-sw-bg-on: linear-gradient(180deg, #5b7bff, #2446e0);
  --tn-sw-knob: linear-gradient(135deg, #ffffff, #eff2fb 45%, #c5d1f0);
  --tn-sw-knob-on: linear-gradient(180deg, #ffffff, #f5d76e);
  --tn-sw-shadow: rgba(20, 26, 58, 0.14);
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch'] {
  position: relative !important;
  width: 44px !important;
  height: 24px !important;
  padding: 0 !important;
  border: 1px solid var(--tn-sw-line) !important;
  border-radius: 0 !important;
  background: var(--tn-sw-bg) !important;
  box-shadow: 2px 2px 0 var(--tn-sw-shadow) !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch'] > *:last-child:empty,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:not(:has(> *))::after {
  content: '' !important;
  position: absolute !important;
  top: 2px !important;
  left: 2px !important;
  width: 18px !important;
  height: 18px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: var(--tn-sw-knob) !important;
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.7), inset -1px -1px 0 rgba(80, 50, 120, 0.45) !important;
  transition: transform 120ms ease-out;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:is([aria-checked='true'], [aria-pressed='true']) {
  background: var(--tn-sw-bg-on) !important;
  border-color: #5b7bff !important;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:is([aria-checked='true'], [aria-pressed='true']) > *:last-child:empty {
  background: var(--tn-sw-knob-on) !important;
  transform: translateX(20px);
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch']:not(:has(> *)):is([aria-checked='true'], [aria-pressed='true'])::after {
  background: var(--tn-sw-knob-on) !important;
  transform: translateX(20px);
}

/* 本插件自己的设置卡片：按宿主原生设置卡片的样子画，只保留开关滑块的像素样式 */
.tnsk-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  padding: 0 0 24px;
  box-sizing: border-box;
}
.tnsk-head { display: flex; flex-direction: column; gap: 4px; }
.tnsk-heading {
  font-size: 16px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, inherit);
}
.tnsk-sub {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, inherit);
}
.tnsk-card {
  background: var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1));
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-xl, 12px);
  overflow: hidden;
}
.tnsk-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.08));
}
.tnsk-row:last-child { border-bottom: 0; }
.tnsk-text { display: flex; flex-direction: column; gap: 2px; }
.tnsk-title {
  font-size: 13px;
  color: var(--dsw-alias-label-primary, inherit);
}
.tnsk-desc {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, inherit);
}
.tnsk-select {
  flex: 0 0 auto;
  min-width: 160px;
  padding: 6px 10px;
  font: inherit;
  font-size: 13px;
  color: var(--dsw-alias-label-primary, inherit);
  background: var(--dsw-specific-selector, var(--dsw-alias-bg-layer-2));
  border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.12));
  border-radius: 8px;
  outline: none;
}
.tnsk-select:focus-visible {
  border-color: var(--dsw-alias-border-selected, #5b7bff);
  box-shadow: 0 0 0 2px rgba(91, 123, 255, 0.35);
}
.tnsk-select:disabled { opacity: 0.5; }
.tnsk-switch {
  flex: 0 0 auto;
  position: relative;
  width: 44px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--tn-sw-line, rgba(91, 123, 255, 0.36));
  border-radius: 0;
  background: var(--tn-sw-bg, #111842);
  box-shadow: 2px 2px 0 var(--tn-sw-shadow, rgba(10, 14, 36, 0.45));
  cursor: pointer;
}
.tnsk-switch.is-on {
  border-color: #5b7bff;
  background: var(--tn-sw-bg-on, #2446e0);
}
.tnsk-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border: 0;
  border-radius: 0;
  background: var(--tn-sw-knob, #e8ecf8);
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.72), inset -1px -1px 0 rgba(20, 26, 58, 0.45);
  transition: transform 120ms ease-out, background-color 120ms ease-out;
}
.tnsk-switch.is-on .tnsk-knob {
  transform: translateX(20px);
  background: var(--tn-sw-knob-on, #f5d76e);
}

/* ———— 设置页控件：圆角统一换成「小半径 + 直线硬倒角（bevel）」 ————
   只改形状，不新增边框/底色/阴影。用逗号列表而不是 :is()，避免不同元素互相抬特异性。 */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] button,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='button'],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] select,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] input,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] textarea,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='tag' i],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='chip' i],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='badge' i],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='pill' i],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='stepper'],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='themeCube' i] {
  border-radius: var(--dsw-radius-sm, 3px) !important;
  corner-shape: bevel;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='card' i],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='tile' i],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='search' i] {
  border-radius: var(--dsw-radius-lg, 6px) !important;
  corner-shape: bevel;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [role='switch'],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] button.tnsk-switch {
  border-radius: var(--dsw-radius-xs, 2px) !important;
  corner-shape: bevel;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell'] {
  corner-shape: bevel;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='actions'] button {
  border-radius: var(--dsw-radius-sm, 3px) !important;
  corner-shape: bevel;
}
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='card' i] button,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='card' i] [role='button'],
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='card' i] select,
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] [class*='card' i] input {
  border-radius: var(--dsw-radius-xs, 2px) !important;
}

/* ———— 设置弹窗内部：给 bg-base 一个低对比兜底 ————
   弹窗自己的底由 --tn-retro-window-surface 负责；
   内部组件（如插件市场的搜索行包裹层）如果用 --dsw-alias-bg-base 铺底，
   这里给一个半透明的同色系薄纱，让它和内容区背景只差一点点，
   而不是一块近黑、直角的硬板。 */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] {
  /* 宿主圆角 token：整族收小，所有用 var(--dsw-radius-*) 的组件自动跟上 */
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 3px;
  --dsw-radius-md: 4px;
  --dsw-radius-lg: 6px;
  --dsw-radius-xl: 8px;
  --dsw-radius-panel: 10px;
  --tn-sel-solid: #2446e0;
  /* 选中态导航项的圆角：交给同一族 token */
  --tn-sel-radius: var(--dsw-radius-md, 4px);
  --dsw-alias-bg-base: rgba(17, 24, 66, 0.65);
  --dsw-alias-border-l2: rgba(91, 123, 255, 0.22);
  --dsw-alias-border-l3: rgba(91, 123, 255, 0.32);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] {
  --tn-sel-solid: #cad8ff;
  --dsw-alias-bg-base: rgba(255, 255, 255, 0.6);
  --dsw-alias-border-l2: rgba(36, 70, 224, 0.16);
  --dsw-alias-border-l3: rgba(36, 70, 224, 0.24);
}
/* 设置页徽标/标签使用星金强调，焦点环统一使用 cobalt-hi */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] :is([class*='tag' i], [class*='badge' i]) {
  color: #f5d76e;
  border: 1px solid rgba(245, 215, 110, 0.34);
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-shortcut-modal='settings'] [class*='options'] :is([class*='tag' i], [class*='badge' i]) {
  color: #8f6500;
  border: 1px solid rgba(184, 134, 11, 0.34);
  background: rgba(245, 215, 110, 0.22);
}
html[data-dsh-nascence-skin] :is(button, a, input, select, textarea, [role='switch'], [tabindex]):focus-visible {
  outline: 2px solid #5b7bff !important;
  outline-offset: 1px;
}

/* 市场搜索行的外层包裹：跟随控件的小倒角，避免直角硬块 */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] *:has(> [class*='tabSearchRow']) {
  border-radius: var(--dsw-radius-lg, 6px) !important;
  corner-shape: bevel;
}

/* ———— 主操作按钮：钴蓝实底 + bevel 切角 ———— */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='options'] :is(button, a):is(
  [class*='primary' i], [class*='recharge' i]
) {
  border: 1px solid var(--tn-sel-edge) !important;
  background-color: var(--tn-sel-solid, #2446e0) !important;
  background-image: var(--tn-sel-surface) !important;
  color: var(--tn-sel-ink) !important;
  box-shadow: var(--tn-sel-shadow) !important;
}

/* 设置页侧边栏选中项：与主按钮完全同一套填充 */
html[data-dsh-nascence-skin] [data-shortcut-modal='settings'] [class*='navCell'][class*='active' i] {
  background-color: var(--tn-sel-solid, #2446e0) !important;
  background-image: var(--tn-sel-surface) !important;
  border-color: var(--tn-sel-edge) !important;
  color: var(--tn-sel-ink) !important;
  box-shadow: var(--tn-sel-shadow) !important;
}

/* ———— 通用浮层 / 选中行 / 导航选中 ———— */
html[data-dsh-nascence-skin] :is([role='menu'], [role='tooltip'], [class*='hoverContent']) {
  box-sizing: border-box;
  border: 2px solid rgba(91, 123, 255, 0.62) !important;
  border-radius: 6px !important;
  corner-shape: bevel;
  background:
    linear-gradient(rgba(91, 123, 255, 0.07) 1px, transparent 1px) 0 0 / 100% 6px,
    linear-gradient(90deg, rgba(91, 123, 255, 0.07) 1px, transparent 1px) 0 0 / 6px 100%,
    var(--tn-retro-window-surface) !important;
  box-shadow:
    0 0 0 1px #0a0e24,
    4px 4px 0 rgba(10, 14, 36, 0.5),
    0 0 18px rgba(140, 107, 255, 0.24) !important;
  color: #e8ecf8;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) :is([role='menu'], [role='tooltip'], [class*='hoverContent']) {
  border-color: rgba(36, 70, 224, 0.42) !important;
  background:
    linear-gradient(rgba(36, 70, 224, 0.04) 1px, transparent 1px) 0 0 / 100% 6px,
    linear-gradient(90deg, rgba(36, 70, 224, 0.04) 1px, transparent 1px) 0 0 / 6px 100%,
    var(--tn-retro-window-surface) !important;
  box-shadow:
    0 0 0 1px rgba(36, 70, 224, 0.14),
    4px 4px 0 rgba(20, 26, 58, 0.12),
    0 0 18px rgba(91, 123, 255, 0.16) !important;
  color: #141a3a;
}
/* 浮层里的高亮项：左侧青条 + 品红底 */
html[data-dsh-nascence-skin] :is([role='menu'], [role='listbox']) :is([role='menuitem'], [role='menuitemcheckbox'], [role='menuitemradio'], [role='option']):is(:hover, :focus-visible, [data-highlighted], [aria-selected='true']) {
  border-radius: 0 !important;
  background: var(--tn-sel-sheen) !important;
  box-shadow: inset 2px 0 0 var(--tn-sel-edge) !important;
  color: var(--tn-sel-ink) !important;
}

/* ———— 推理等级菜单：按等级次序挂评级徽标（A / S / SS / SSS） ————
   等级项是 [role='menu'] 下那个 groups 容器里的 button[role='menuitemradio']，
   宿主按升序给出（Off → Low → High → Max），所以按位置对应徽标。 */
html[data-dsh-nascence-skin] [role='menu'] [class*='groups']:not([role]) > button[role='menuitemradio'] [class*='optionCopy'] {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
}
html[data-dsh-nascence-skin] [role='menu'] [class*='groups']:not([role]) > button[role='menuitemradio'] [class*='optionCopy']::before {
  content: '';
  flex: none;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  image-rendering: pixelated;
}
html[data-dsh-nascence-skin] [role='menu'] [class*='groups']:not([role]) > button[role='menuitemradio']:nth-child(1) [class*='optionCopy']::before {
  background-image: url('${ICON_RANK_A}');
}
html[data-dsh-nascence-skin] [role='menu'] [class*='groups']:not([role]) > button[role='menuitemradio']:nth-child(2) [class*='optionCopy']::before {
  background-image: url('${ICON_RANK_S}');
}
html[data-dsh-nascence-skin] [role='menu'] [class*='groups']:not([role]) > button[role='menuitemradio']:nth-child(3) [class*='optionCopy']::before {
  background-image: url('${ICON_RANK_SS}');
}
html[data-dsh-nascence-skin] [role='menu'] [class*='groups']:not([role]) > button[role='menuitemradio']:nth-child(4) [class*='optionCopy']::before {
  background-image: url('${ICON_RANK_SSS}');
}

/* 选中行：列表 / 树 / 表格里的选中项；侧栏会话行保留自己的胶囊样式 */
html[data-dsh-nascence-skin] :is([role='option'], [role='treeitem'], [role='row'], [role='gridcell'], [role='listitem'])[aria-selected='true']:not([data-slot='sidebar'] [data-row-key]),
html[data-dsh-nascence-skin] [data-row-key][aria-selected='true']:not([data-slot='sidebar'] [data-row-key]) {
  position: relative;
  border: 1px solid var(--tn-sel-edge) !important;
  border-left-width: 3px !important;
  border-radius: 0 !important;
  background: var(--tn-sel-surface) !important;
  box-shadow: var(--tn-sel-shadow) !important;
  color: var(--tn-sel-ink) !important;
}
html[data-dsh-nascence-skin] :is([role='option'], [role='treeitem'], [role='row'])[aria-selected='true']:not([data-slot='sidebar'] [data-row-key]) :is([class*='subtitle' i], [class*='secondary' i], small) {
  color: var(--tn-sel-ink-soft) !important;
}

/* 导航选中：页签 / 导航区里的 aria-current 条目 / 左栏单元格。
   排除 [data-index]：那是会话轮次导航条里的虚拟化刻度，不要选中包裹。 */
html[data-dsh-nascence-skin] [role='tab'][aria-selected='true'],
html[data-dsh-nascence-skin] [role='tablist'] :is(button, a)[aria-current]:not([aria-current='false']):not([data-index]),
html[data-dsh-nascence-skin] :is(nav, [role='navigation'], [class*='nav' i]) :is(button, a)[aria-current]:not([aria-current='false']):not([data-index]),
html[data-dsh-nascence-skin] [class*='navCell'][class*='active' i] {
  border: 1px solid var(--tn-sel-edge) !important;
  border-radius: var(--tn-sel-radius, 0) !important;
  background: var(--tn-sel-surface) !important;
  box-shadow: var(--tn-sel-shadow) !important;
  color: var(--tn-sel-ink) !important;
  letter-spacing: 0.04em;
}

/* 侧栏面板导航（插件 / 自动化任务 / 更多）的选中态：复用会话行那套选中效果 */
html[data-dsh-nascence-skin] [class*='panelList'] button[aria-current]:not([aria-current='false']):not([data-index]) {
  --dsw-alias-label-primary: #e8ecf8;
  --dsw-alias-label-secondary: #bcc8f5;
  --dsw-alias-label-tertiary: #96a8e8;
  --dsw-alias-label-caption: #96a8e8;
  border: 2px solid rgba(91, 123, 255, 0.85) !important;
  border-radius: 999px !important;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.06) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #3c5eff 0%, #2446e0 55%, #162d9e 100%) !important;
  box-shadow:
    0 0 0 1px #0a0e24,
    0 0 16px rgba(91, 123, 255, 0.36),
    inset 0 0 16px rgba(140, 107, 255, 0.16) !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [class*='panelList'] button[aria-current]:not([aria-current='false']):not([data-index]) {
  --dsw-alias-label-primary: #141a3a;
  --dsw-alias-label-secondary: #2a4099;
  --dsw-alias-label-tertiary: #45527d;
  --dsw-alias-label-caption: #45527d;
  border-color: rgba(36, 70, 224, 0.58) !important;
  background:
    repeating-linear-gradient(180deg, rgba(36, 70, 224, 0.05) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, #dce5ff 0%, #cad8ff 55%, #b8cbff 100%) !important;
  box-shadow:
    0 0 0 1px rgba(36, 70, 224, 0.14),
    0 0 12px rgba(91, 123, 255, 0.2),
    inset 0 0 12px rgba(91, 123, 255, 0.08) !important;
  color: #141a3a !important;
}

/* ———— 右栏（开始页）标签条 ———— */
html[data-dsh-nascence-skin] [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab]) {
  box-sizing: border-box;
  border: 1px solid var(--tn-retro-card-border) !important;
  border-top: 3px solid var(--tn-retro-card-top) !important;
  border-radius: 0 !important;
  background: var(--tn-retro-card-surface) !important;
  box-shadow: var(--tn-retro-card-shadow) !important;
  color: #bcc8e7 !important;
  letter-spacing: 0.02em;
}
html[data-dsh-nascence-skin] [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab])[aria-selected='true'],
html[data-dsh-nascence-skin] [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab])[data-dockkit-tab-active] {
  border-top-color: #f5d76e !important;
  background:
    repeating-linear-gradient(180deg, rgba(232, 236, 248, 0.04) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, rgba(36, 70, 224, 0.26), rgba(140, 107, 255, 0.2)) !important;
  color: #e8ecf8 !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab]) {
  color: #45527d !important;
  background: linear-gradient(180deg, #ffffff 0 22%, #fafbfe 22% 45%, #f4f6fc 45% 70%, #eef1fa 70%) !important;
}
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab])[aria-selected='true'],
html[data-dsh-nascence-skin] body:not([data-ds-dark-theme]) [data-sidebar-right-open] :is([role='tab'], [data-dockkit-tab])[data-dockkit-tab-active] {
  border-top-color: #2446e0 !important;
  background: linear-gradient(180deg, #e8eeff 0%, #dce5ff 55%, #d0ddff 100%) !important;
  color: #141a3a !important;
}

/* ———— 会话轮次导航条：去掉选中包裹，只留一根更粗的刻度 ————
   结构是 nav > div > div > button[data-index]，刻度画在按钮的 ::before 上；
   浅色模式刻度用紫、深色模式用青，横向加粗后仍然右对齐。 */
html[data-dsh-nascence-skin] nav button[data-index]::before {
  width: 24px !important;
  height: 3px !important;
  border-radius: 2px !important;
}
html[data-dsh-nascence-skin] nav button[data-index][aria-current='true']::before,
html[data-dsh-nascence-skin] nav button[data-index]:is(:hover, :focus-visible)::before {
  background: var(--tn-turn-ink) !important;
  box-shadow: 0 0 6px var(--tn-turn-ink-glow) !important;
}

/* ———— 输入框光标：深色青 / 浅色紫（原生形状，只改颜色） ———— */
html[data-dsh-nascence-skin] :is(textarea, input, [contenteditable]:not([contenteditable='false'])):not([data-composer-chip-selected]) {
  caret-color: var(--tn-caret-ink) !important;
}
`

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

    // ———— 皮肤设置：字体方案 / 中文字体 / 扫描线 / 星野背景 ————
    const SETTINGS_KEY = 'dshtn-nascence-skin-settings'
    const DEFAULT_SETTINGS = { font: 'mono', cjk: 'dengxian', scanlines: true, starfield: true }

    function readSkinSettings() {
      try {
        const raw = localStorage.getItem(SETTINGS_KEY)
        if (!raw) return { ...DEFAULT_SETTINGS }
        const value = JSON.parse(raw)
        return {
          font: value && (value.font === 'pixel' || value.font === 'system') ? value.font : 'mono',
          cjk: value && value.cjk === 'yahei' ? 'yahei' : 'dengxian',
          scanlines: !(value && value.scanlines === false),
          starfield: !(value && value.starfield === false),
        }
      } catch (err) {
        return { ...DEFAULT_SETTINGS }
      }
    }

    function applySkinSettings(settings, persist) {
      const root = document.documentElement
      root.dataset.tnFont = settings.font
      root.dataset.tnCjk = settings.cjk
      root.dataset.tnScanlines = settings.scanlines ? 'on' : 'off'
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
        'aria-pressed': props.checked,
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
          h('div', { className: 'tnsk-heading' }, 'Nascence 主题'),
          h('div', { className: 'tnsk-sub' }, '字体与外观只作用于这套主题，设置保存在本机。')),
        h('div', { className: 'tnsk-card' },
          NascenceSettingRow('字体方案', '英文 Cascadia Mono；中文默认等线。', NascenceSelect({
            value: state.font,
            onChange: (font) => { update({ font }) },
            options: [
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
          NascenceSettingRow('扫描线', '柔和的 CRT 扫描线与暗角。', NascenceSwitch({
            checked: state.scanlines,
            onChange: (scanlines) => { update({ scanlines }) },
          })),
          NascenceSettingRow('星野背景', '柔和的深空星尘点阵背景。', NascenceSwitch({
            checked: state.starfield,
            onChange: (starfield) => { update({ starfield }) },
          }))
        )
      )
    }

    // —— 权限预设图标 ——
    // 三个权限图标是纯 <svg>，没有 data-icon；按 path 指纹给「图标容器」打 data-tn-perm。
    // 只在 DOM 变动后的下一帧同步刷新（rAF 早于绘制），因此没有轮询带来的闪烁。
    function installPermissionGlyphs() {
      const FINGERPRINTS = [
        ['read-only', 'M5.08545'],
        ['workspace-write', 'M6.4209'],
        ['full-access', 'M6.59624'],
      ]
      const CONTAINERS = "[class*='triggerIcon'], [class*='itemIcon']"

      function refresh(element) {
        const svg = element.querySelector('svg')
        let id = null
        if (svg !== null) {
          const markup = svg.innerHTML
          for (const [key, marker] of FINGERPRINTS) {
            if (markup.includes(marker)) {
              id = key
              break
            }
          }
        }
        if (id === null) {
          if (element.hasAttribute('data-tn-perm')) element.removeAttribute('data-tn-perm')
          return
        }
        if (element.getAttribute('data-tn-perm') !== id) element.setAttribute('data-tn-perm', id)
      }

      function sweep(scope) {
        const list = scope !== undefined ? scope : document
        if (list.matches && list.matches(CONTAINERS)) refresh(list)
        for (const element of list.querySelectorAll(CONTAINERS)) refresh(element)
      }

      // 只扫本次 DOM 变动涉及的子树；流式输出时不再每帧全文档 querySelectorAll
      const pending = new Set()
      let frame = 0
      function flush() {
        frame = 0
        const nodes = Array.from(pending)
        pending.clear()
        for (const node of nodes) sweep(node)
      }
      const observer = new window.MutationObserver((records) => {
        for (const record of records) {
          if (record.type === 'childList') {
            for (const node of record.addedNodes) if (node.nodeType === 1) pending.add(node)
          } else if (record.target && record.target.nodeType === 1) {
            pending.add(record.target)
          }
        }
        if (pending.size !== 0 && frame === 0) frame = window.requestAnimationFrame(flush)
      })
      if (!document.body) return () => {}
      observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label', 'title'] })
      sweep()
      // 兜底：菜单复用旧节点、只换内部结构时低频补扫（3s，成本可忽略）
      const safety = window.setInterval(() => sweep(), 3000)
      return () => {
        observer.disconnect()
        if (frame !== 0) window.cancelAnimationFrame(frame)
        window.clearInterval(safety)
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
        applySkinSettings(readSkinSettings(), false)

        const style = document.createElement('style')
        style.setAttribute('data-plugin', 'dsh-nascence-skin')
        style.textContent = CSS
        document.head.appendChild(style)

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

        // 右侧系统按钮组的 L 形边线（仅 Windows titlebar 显示）
        let controlsEl = null
        try {
          controlsEl = document.createElement('div')
          controlsEl.className = 'tn-caption-controls'
          controlsEl.setAttribute('aria-hidden', 'true')
          document.body.appendChild(controlsEl)
        } catch (err) {
          controlsEl = null
        }

        // 权限图标：菜单行按需渲染，所以用轮询贴标记。
        let permissionGlyphsDispose = null
        try {
          permissionGlyphsDispose = installPermissionGlyphs()
        } catch (err) {
          permissionGlyphsDispose = null
        }

        // 状态行胶囊：横向按实际布局对齐到输入框卡片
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
            '星尘坍缩中，请稍候，观测者...',
            '这条星轨比预想的深邃一些...',
            '正在穿越引力奇点...',
            '观测者，这次的推演消耗了不少星尘哦...',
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
          '视界已展开，观测者。',
          '欢迎回到星轨观测台，观测者。',
          '今天的星尘流向很平静，想从哪里开始？',
          '吸积盘运转正常，随时可以启程。',
          '咔嚓——先把此刻的灵感框进视界吧。',
          '引力场已校准，把问题交给我吧，观测者。',
          '在时间静止的角落里，慢慢想也没关系。',
          '今天想观测哪一片未知星域？',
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
          try { if (permissionGlyphsDispose !== null) permissionGlyphsDispose() } catch (err) {}
          try { if (composerCapsuleDispose !== null) composerCapsuleDispose() } catch (err) {}
          permissionGlyphsDispose = null
          root.removeAttribute('data-dsh-nascence-skin')
          root.removeAttribute('data-dsh-nascence-mood')
          root.removeAttribute('data-tn-font')
          root.removeAttribute('data-tn-cjk')
          root.removeAttribute('data-tn-scanlines')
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
