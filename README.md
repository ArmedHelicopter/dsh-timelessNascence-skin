# Timeless Nascence · DSH 主题皮肤

[DeepSeek Harness](https://deepseek.com)（DSH）的 **Timeless Nascence** 客户端皮肤：藏青 / 黑 / 白三色极简科技风 —— 平面表面、1px 发丝线、无衬线排版、标题栏与首屏的一道横向光痕，以及每次启动播放一次的启动动画。

<p>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-0b1430.svg"></a>
  <img alt="DSH" src="https://img.shields.io/badge/DSH-%E2%89%A50.2.0-3d6bff.svg">
</p>

> [!NOTE]
> 配套桌宠在另一个仓库：[**dsh-timelessNascence-pet**](https://github.com/ArmedHelicopter/dsh-timelessNascence-pet)。
> 本皮肤只换皮，不改 DSH 的任何交互逻辑。

宣传片：**[dsh-timelessNascence-pet · promo/timeless-nascence-promo.mp4](https://github.com/ArmedHelicopter/dsh-timelessNascence-pet/blob/main/promo/timeless-nascence-promo.mp4)**

---

## 目录

- [设计语言](#设计语言)
- [功能](#功能)
- [安装](#安装)
- [项目结构](#项目结构)
- [构建与预览](#构建与预览)
- [参考与致谢（参考仓库索引）](#参考与致谢参考仓库索引)
- [授权](#授权)

---

## 设计语言

一句话：**深空底的极简神殿**。深色主题是 `#05070f` 的 void 底 + 藏青面板 + 白字，浅色主题是 `#f6f7fb` 底 + 白面板 + 藏青字；钴蓝 `#3d6bff` 只出现在焦点、激活与链接上，全屏只有一道光痕和一个字标作为装饰。

| 令牌 | 深色 | 浅色 | 用途 |
|---|---|---|---|
| void | `#05070f` | `#f6f7fb` | 应用底色 |
| navy | `#0b1430` | `#ffffff` | 面板 |
| navy-2 | `#111c40` | — | 抬升 / hover |
| hairline | `rgba(232,238,255,.08)` | `rgba(11,20,48,.08)` | 1px 分隔 |
| text | `#eef2ff` | `#0b1430` | 正文 |
| text-dim | `#8f9abb` | `#5b6480` | 次要信息 |
| accent | `#3d6bff` | `#2148e8` | 焦点 / 激活 / 链接 |
| star-gold | `#f5d76e` | — | 极少量的强调（余额、警示） |

规则细节、字体栈与组件规范见 [docs/design-language.md](docs/design-language.md)；想改皮肤、接入新的宿主变量时看 [docs/host-tokens.md](docs/host-tokens.md)。

## 功能

- **深 / 浅双主题**：跟随宿主切换，两套都按同一套令牌收敛，不出现「半套皮肤」的割裂感。
- **横向光痕**：标题栏下方与首屏 hero 各一道 1px 渐变（透明 → 钴蓝 → 白 → 透明），是整套皮肤唯一的装饰母题。
- **启动动画**：`assets/splash.webm` 由 `/dsh-nascence-skin/assets/splash.webm` 提供（支持 Range），每次启动应用播放一次（手动刷新与插件热重载不重播），点击或 Esc 跳过；结束后淡入 `Timeless Nascence` 字标再整体淡出。
  - **本机自定义**：把你自己的 `splash.webm` 放到 `<DSH_HOME>/dsh-nascence-skin/splash.webm`（默认 `~/.dsh/dsh-nascence-skin/`），它会优先于包内的原创动画。该文件留在本机、不进入仓库——适合放私人剪辑等不能公开分发的素材。
- **设置页接入**：在 **设置 → Nascence 主题** 里切换字体方案（默认无衬线，像素可选）、中文字体、星野背景（默认关）、启动动画及其声音。
- **字标与文案**：顶栏 `Timeless Nascence`（字重 300、字距 .35em），侧栏 `TIMELESS NASCENCE`，首屏问候「来探索新的宇宙吧，管理员」。
- **不接管原生图标**：不覆盖 DSH 自己的图标集，只保留重绘的 ∞ 徽标与引导图。

## 安装

```json
{
  "dependencies": {
    "dsh-nascence-skin": "link:E:/path/to/dsh-timelessNascence-skin"
  },
  "dsh": {
    "profile": {
      "bundles": ["dsh-nascence-skin"]
    }
  }
}
```

> [!IMPORTANT]
> 首次安装、或更新了涉及字体 / splash 路由的服务端代码后，请**重启一次 DSH**，字体与视频路由才会生效。

## 项目结构

```text
├── cordis.patch.yml        # Cordis bundle 入口
├── lib/
│   ├── index.js            # 宿主装配：字体与 splash 静态路由、设置项注册
│   ├── client.js           # esbuild 打包产物（勿手改）
│   └── fonts/              # Fusion Pixel 12px（正/等宽）、Orbitron 900
├── src/
│   ├── client.template.js  # 客户端源码（打包进 lib/client.js）
│   └── icons/              # ∞ 徽标、引导图
├── assets/splash.webm      # 启动动画（1440×480，VP9 + Opus）
├── docs/                   # 设计语言与宿主变量说明
├── locale/                 # en / zh 文案
└── tools/build-client.mjs  # 打包脚本
```

## 构建与预览

改 `src/client.template.js` 之后重新生成 `lib/client.js`：

```sh
node tools/build-client.mjs
```

设置页渲染预览与校验（需要本地可用的 `playwright-core`）：

```sh
node tools/preview-settings.mjs out --verify
```

## 参考与致谢（参考仓库索引）

| # | 仓库 / 来源 | 在本项目中的作用 | 许可证 |
|---|---|---|---|
| 1 | [fengshiyangrouguan/dsh-closure-skin](https://github.com/fengshiyangrouguan/dsh-closure-skin) | **代码上游**：DSH 客户端皮肤骨架（注入方式、设置页、宿主变量映射） | MIT |
| 2 | [fengshiyangrouguan/dsh-closure-pet](https://github.com/fengshiyangrouguan/dsh-closure-pet) | 配套桌宠的上游（见 pet 仓库） | MIT |
| 3 | [TakWolf/fusion-pixel-font](https://github.com/TakWolf/fusion-pixel-font) | 正文与等宽像素字体 | OFL-1.1 |
| 4 | [theleagueof/orbitron](https://github.com/theleagueof/orbitron) | 顶栏 caption 字标（Orbitron Black） | OFL-1.1 |
| 5 | [DeepSeek Harness](https://deepseek.com) | 宿主平台与皮肤注入 API | — |
| 6 | [Bilibili · BV18zsm6EES5](https://www.bilibili.com/video/BV18zsm6EES5/) | 视觉基调与宣传片节奏参考 | — |

字体打包来源为 Fontsource 5.3.0（`@fontsource/fusion-pixel-12px-*`、`@fontsource/orbitron`），逐项来源见 [FONT-NOTICE.md](FONT-NOTICE.md)。

## 授权

代码采用 [MIT License](LICENSE)（派生自 `dsh-closure-skin`，Copyright (c) 2026 FSYRG）。
内置字体的授权见 [FONT-NOTICE.md](FONT-NOTICE.md) 与 [LICENSE-FONT](LICENSE-FONT)（SIL OFL 1.1）。
