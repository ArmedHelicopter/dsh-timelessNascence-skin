# 宿主变量与设置页接入

> 作用范围：`[data-shortcut-modal='settings']` 与全局 `--dsw-*` 变量层。
> 这份文档写给要改皮肤的人：说明皮肤怎么和 DSH 宿主对齐，以及哪些地方刻意不接管。

## 1. 核心取舍：复用宿主控件，不做整页重绘

设置页内部**沿用 DSH 原生控件结构**，皮肤只介入四层视觉：

1. **色彩映射** —— 通过 `body` 级的 `--dsw-*` 变量族驱动明 / 暗两套配色；
2. **面板层次** —— 卡片、浮层、tooltip 的底色与发丝线；
3. **字体方案** —— 跟随 `--tn-font` / `--tn-font-mono`；
4. **自有控件** —— 只有开关 / 滑块是皮肤自己的实现。

窗口外框、标题栏、左侧导航与关闭按钮属于全局视觉体系，由全局规则统一处理。

**为什么不重绘**：早期版本试过整套接管并重画设置页控件，结果大量控件仍保留宿主 DOM 结构，视觉割裂成「半套皮肤」；而且每覆盖一类控件，都要在宿主升级后重新对齐，维护成本持续放大。复用原生结构、只做必要桥接，是长期可维护的那条路。

## 2. 必须映射的变量族

宿主的部分原生组件直接读 `--dsw-specific-*`、`--dsw-alias-*`、`--dsw-static-neutral-*`，而不是只依赖 `bg-base` / `layer-1` / `layer-2`。漏映射的后果是局部控件露出宿主默认灰。

在 `body` 作用域下按明 / 暗两套主题批量映射：

| 变量族 | 覆盖的对象 |
|---|---|
| `--dsw-alias-card-fill`、`-card-fill-hover`、`-card-tile-fill` | 卡片、磁贴 |
| `--dsw-specific-selector`、`-menu`、`-tip`、`--dsw-alias-menu-group-header-fill`、`-hovercard-bg`、`-tooltip-bg`、`-toast-bg` | 选择器、菜单、气泡提示 |
| `--dsw-alias-button-elevated-fill`、`-floating-fill`、`-floating-hover`、`-ghost-active-fill`、`-ghost-hover-fill`、`-ghost-hover-border`、`-tool-bar-fill`、`-tool-bar-hover`、`--dsw-alias-interactive-bg-hover`、`-active`、`-hover-accent`、`-hover-solid` | 按钮与各种交互态 |
| `--dsw-alias-bg-layer-3`、`--dsw-alias-bg-module-platform`、`--dsw-alias-bg-multi-select`、`--dsw-alias-border-l2`、`-l3`、`--dsw-alias-switch-thumb` | 层级、边框、开关滑块 |
| `--dsw-static-neutral-00` … `-1000`（含 `-bluish-*` 引用） | 中性色阶：统一收敛到藏青灰阶，避免露出宿主默认中性灰 |

映射时直接引用 `--tn-*` 令牌，不要写死颜色，否则浅色主题会失配。

## 3. 包裹层不要用近黑实色

宿主会自动生成一些包裹容器（搜索行外层、`.5px` 描边的容器等）。把 `--dsw-alias-bg-base` 设成近黑实色，这些容器会变成生硬的色块；正确的做法是低对比半透明 + 柔和描边：

```css
[settings] {
  --dsw-alias-bg-base: rgba(11, 20, 48, 0.42);
  --dsw-alias-border-l2: var(--tn-line);
  --dsw-alias-border-l3: var(--tn-line-strong);
}

body:not([data-ds-dark-theme]) [settings] {
  --dsw-alias-bg-base: rgba(255, 255, 255, 0.5);
}
```

圆角统一收敛到皮肤令牌（控件 6px / 卡片 10px），不再使用切角：

```css
[settings] {
  --dsw-radius-xs: 4px;
  --dsw-radius-sm: 6px;
  --dsw-radius-md: 6px;
  --dsw-radius-lg: 10px;
  --dsw-radius-xl: 10px;
  --dsw-radius-panel: 10px;
}
```

## 4. 主操作按钮

设置页里的主操作（`primary` / `recharge` 一类类名）复用主按钮反色 + 钴蓝焦点环的规则；`danger` 类操作不参与，避免把危险动作做成视觉重点。

## 5. 局部兜底的边界

宿主升级或换主题后，个别控件可能出现对比度不足（深底上的浅输入框之类）。处理原则：

**只针对该控件补 1–2 条颜色声明，不扩大成整类控件重绘。** 兜底规则统一放在 `src/client.template.js` 的设置内容区块，并写明原因。

## 6. 改完怎么验证

```sh
node tools/build-client.mjs
node tools/preview-settings.mjs out --verify   # 需要本地 playwright-core
```

预览会渲染设置页并做基础校验；视觉上的最终判断仍以 DSH 里实际加载为准（重启一次 DSH，让字体与 splash 路由生效）。
