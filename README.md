# dsh-nascence-skin

适用于 DeepSeek Harness 的 **Timeless Nascence** 主题客户端皮肤——以藏青 / 黑 / 白为核心、钴蓝点缀的极简科技风：平面表面、1px 发丝线、无衬线字体、标题栏与首屏的横向光痕纹样，以及每次启动播放一次的启动动画（设置可关、可开声音）。

> [!NOTE]
> 本皮肤代码基于 `dsh-closure-skin`（MIT License，致谢原作者 FSYRG）改造，遵循 [MIT 许可证](LICENSE)；内置字体（Fusion Pixel 12px 与 Orbitron 900）均遵循 SIL OFL 1.1，详见 `FONT-NOTICE.md` 与 `LICENSE-FONT`。

---

## 快速开始

### 本地开发安装

编辑对应 profile 的 `package.json`，将依赖指向本地目录并将插件名加入 `dsh.profile.bundles`：

```json
{
  "dependencies": {
    "dsh-nascence-skin": "link:<本地路径>/skin"
  },
  "dsh": {
    "profile": {
      "bundles": ["dsh-nascence-skin"]
    }
  }
}
```

> [!IMPORTANT]
> 首次安装或更新涉及字体路由的服务端部分后，请重启一次 DSH 以确保字体服务生效。

---

## 核心功能

- **深/浅双主题**：深色 void #05070f 底 + navy 面板 + 白字；浅色 #f6f7fb 底 + 白面板 + 藏青字；钴蓝只用于焦点、激活与链接。
- **启动动画**：`assets/splash.webm` 由 `/dsh-nascence-skin/assets/splash.webm` 路由提供（支持 Range），每个应用会话播放一次，点击或 Esc 跳过；可选极淡星野背景（默认关闭）。
- **实时可调主题选项**：在 **设置 → Nascence 主题** 中切换字体方案（默认无衬线，像素为可选）、中文字体、星野背景、启动动画及其声音。
- **字标与文案定制**：顶栏字标 `Timeless Nascence`，侧栏品牌名 `TIMELESS NASCENCE`，首屏与运行态提示采用 Timeless Nascence 宇宙管理员语气。

---

## 构建与预览

修改 `src/client.template.js` 后，重新生成 `lib/client.js`（勿手改 `lib/client.js`）：

```sh
node tools/build-client.mjs
```

如需运行设置页渲染预览与校验（需要本地可用 `playwright-core`）：

```sh
node tools/preview-settings.mjs out --verify
```

---

## 许可证

代码部分采用 [MIT License](LICENSE)（衍生自 `dsh-closure-skin`，MIT License，致谢 FSYRG）；内置字体授权详见 [`FONT-NOTICE.md`](FONT-NOTICE.md) 与 [`LICENSE-FONT`](LICENSE-FONT)。
