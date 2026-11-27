# dsh-nascence-skin

适用于 DeepSeek Harness 的 **Timeless Nascence** 主题客户端皮肤——以深空暗蓝（Void / Deep）、钴蓝（Cobalt）、星金（Star-Gold）与吸积紫（Horizon）为核心配色，提供深/浅双主题、硬切角（bevel）控件、克制的扫描线、可选星野背景，以及多套中英文字体方案。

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

- **深/浅双色宇宙配色**：深色采用 Void/Deep 暗蓝玻璃面板、Cobalt 钴蓝主操作按钮、Cobalt-Hi 焦点环、Star-Gold 星金徽标/警示与 Horizon 吸积紫辉光；浅色采用银白面板与钴蓝点缀。
- **微妙扫描线与星野背景**：保留克制的 CRT 扫描线，并新增纯 CSS `radial-gradient` 点阵星野背景（默认开启）。
- **实时可调主题选项**：在 **设置 → Nascence 主题** 中随时切换字体方案、中文字体、扫描线与星野背景开关。
- **字标与文案定制**：顶栏字标 `TMLS-EVENT-HORIZON`，侧栏品牌名 `NASCENCE HARNESS`，首屏与运行态提示采用 Timeless Nascence 宇宙观测者语气。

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
