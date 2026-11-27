# Timeless Nascence — 设计语言

> 作用范围：DSH 客户端全站（侧栏、顶栏、会话、设置、弹窗）。
> 一句话：**深空底的极简神殿** —— 平面、发丝线、极克制的钴蓝，全屏只有一个装饰母题。

## 1. 三个原则

1. **平面优先**：用明度差 + 1px 发丝线分层，不用重阴影、不用玻璃模糊、不用扫描线、不用切角 bevel。
2. **一色点睛**：钴蓝只给焦点环、激活项、链接和高亮数字。一屏之内出现钴蓝的地方应当数得过来。
3. **留白即秩序**：间距靠 `16 / 24 / 32` 的节奏拉开层级，而不是靠加框、加底色、加投影。

## 2. 色彩令牌

全部定义在 `src/client.template.js` 的 `:root` 与浅色覆盖块里，前缀统一 `--tn-`。

| 令牌 | 深色（默认） | 浅色 | 语义 |
|---|---|---|---|
| `--tn-void` | `#05070f` | `#f6f7fb` | 应用底色 |
| `--tn-navy` | `#0b1430` | `#ffffff` | 面板 / 卡片 |
| `--tn-navy-2` | `#111c40` | `#eef1f8` | 抬升态、hover 底 |
| `--tn-line` | `rgba(232,238,255,.08)` | `rgba(11,20,48,.08)` | 发丝线 |
| `--tn-line-strong` | `rgba(232,238,255,.18)` | `rgba(11,20,48,.18)` | 需要更坚定的边界 |
| `--tn-text` | `#eef2ff` | `#0b1430` | 正文 |
| `--tn-text-dim` | `#8f9abb` | `#5b6480` | 次要信息、元数据 |
| `--tn-silver` | `#c9d1e6` | `#3a4466` | 介于正文与次要之间 |
| `--tn-accent` | `#3d6bff` | `#2148e8` | 焦点 / 激活 / 链接 |
| `--tn-accent-glow` | `rgba(61,107,255,.35)` | `rgba(33,72,232,.25)` | 焦点外发光（只此一处发光） |
| `--tn-btn-bg` / `--tn-btn-ink` | `#fff` / `#0b1430` | `#0b1430` / `#fff` | 主按钮反色 |
| `--tn-warn` | `#e9c46a` | `#a87a12` | 峰价、余额偏低 |
| `--tn-red` | `#ff6b7f` | `#d0384f` | 错误、失败 |

## 3. 光痕（唯一母题）

`--tn-streak` 是一道 1px 横向渐变：透明 → 钴蓝 → 白 → 钴蓝 → 透明，白点居中。

```css
--tn-streak: linear-gradient(90deg,
  transparent 0%, rgba(61,107,255,0) 12%,
  var(--tn-accent) 38%, #ffffff 50%, var(--tn-accent) 62%,
  rgba(61,107,255,0) 88%, transparent 100%);
```

只允许出现在两个位置：**标题栏下方**与**首屏 hero 的分隔线**。启动动画结束时的字标下划线是第三处，属于 splash 内部，不算破例。

## 4. 字体

| 角色 | 令牌 | 默认栈 |
|---|---|---|
| UI 正文 | `--tn-font` | `Inter, HarmonyOS Sans SC, PingFang SC, Microsoft YaHei UI, system-ui, sans-serif` |
| 等宽 / 代码 | `--tn-font-mono` | `JetBrains Mono, Cascadia Mono, Consolas, Microsoft YaHei UI, ui-monospace, monospace` |
| 小号标签 | `--tn-font-label` | 等宽 + `letter-spacing: var(--tn-track)`（`.12em`），字号 10–11px，大写 |

可选方案（设置项）：系统无衬线（默认）、等宽正文、像素（`TMLS Pixel` / `TMLS Pixel Mono`，基于 Fusion Pixel 12px）。像素字体只在整数倍渲染下才清晰，所以用它时字号取 12 的倍数。

顶栏 caption `Timeless Nascence`：字重 300、`letter-spacing: .35em`、白色、不做大写转换、居中。

## 5. 形状与间距

- 圆角：控件 `--tn-radius: 6px`，卡片 `--tn-radius-card: 10px`。没有胶囊、没有大圆角。
- 边框：一律 1px；需要强调时换 `--tn-line-strong`，不叠加第二层边框。
- 主按钮：实心反色（深色主题白底藏青字，浅色主题藏青底白字），hover 加钴蓝焦点环。
- 次按钮：透明底 + 发丝线边框，hover 只提亮边框与文字。
- 输入框：面板底色 + 发丝线，focus 时 `--tn-accent` 环 + 极淡 `--tn-accent-glow`。
- 侧栏激活项：左侧 2px 钴蓝竖条 + 面板提亮，不做整块高亮。

## 6. 启动动画（splash）

- 素材：`assets/splash.webm`，1440×480，约 3.9s，VP9 + Opus，由宿主路由 `/dsh-nascence-skin/assets/splash.webm` 提供并支持 Range。
- 来源：本项目自制（∞ 描边生长 + 星形闪现 + 轨道线，纯黑底），可重跑的源页面在 pet 仓库 `promo/src/splash.html`；
  早期版本是从参考视频裁的一段，已替换，不再包含任何第三方画面。
- 流程：全窗黑底 → 视频居中 `object-fit: cover` → 播放结束（或 4.2s 上限）→ 淡入 `Timeless Nascence` 字标 + 下方 `--tn-splash-streak` → 停留 0.6s → 整层淡出 0.5s。
- 可跳过：点击或 Esc；每个应用会话只播一次（`sessionStorage`）。视频加载失败则静默跳过。
- 声音默认静音，设置里可开。

## 7. 组件规范

| 组件 | 规范 |
|---|---|
| 卡片 | `--tn-navy` 底 + 1px `--tn-line`，`--tn-radius-card`，内边距 16–20px |
| 列表项 | 高 32–36px，hover 用 `--tn-navy-2`，不画分隔线（靠间距分组） |
| 开关 | 轨道 44×24、圆角 999px 仅限此控件；开启态 `--tn-accent`，关闭态 `--tn-line-strong` |
| 气泡（会话） | 用户消息 `--tn-navy-2`，助手消息透明 + 发丝线 |
| 代码块 | `--tn-void` 底、等宽、1px `--tn-line`，不发光 |
| 设置页 | 复用宿主原生控件结构，只做变量映射与必要的局部兜底，见 [host-tokens.md](host-tokens.md) |

## 8. Do / Don't

- ✅ 一层底色 + 一条线就够表达层级时，不要加第三层。
- ✅ 钴蓝只做「指示」，不做「装饰」。
- ✅ 新增颜色先问：能不能用现有令牌表达？不能就先扩展令牌，再写样式。
- ❌ 不要引入扫描线、CRT 发光、bevel 切角、像素边框 —— 那是上一代（Closure 终端风）的语言。
- ❌ 不要在正文区域使用投影制造浮起感。
- ❌ 不要覆盖 DSH 原生图标集；只保留本皮肤重绘的 ∞ 徽标与引导图。
