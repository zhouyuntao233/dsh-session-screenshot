<div align="center">

# Session Screenshot

**在 DeepSeek Harness 里，一键保存完整会话长图。**

[![Latest release](https://img.shields.io/github/v/release/zhouyuntao233/dsh-session-screenshot)](https://github.com/zhouyuntao233/dsh-session-screenshot/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)
[![Tested with DSH](https://img.shields.io/badge/DSH-0.4.0--rc.1%20%7C%200.3.0--rc.5-2ea44f)](#兼容性与平台)

在会话标题栏的「更多操作」菜单中加入「生成会话截图」：加载全部历史消息，把整段对话渲染成一张可复制、可下载、可分享的 PNG 长图。

[快速开始](#安装) · [使用说明](#使用) · [常见问题](#故障排查) · [参与开发](#开发)

</div>

![会话截图对话框](docs/screenshots/dialog.png)

<p align="center"><sub>截图加载完成后会显示完整预览和导出按钮；截图只包含会话正文。</sub></p>

## 功能

- **一键完整长图** — 自动向上加载全部历史消息，不遗漏较早的对话。
- **保留当前视图** — 折叠状态、表格、代码块和图片都按当前页面状态进入截图，不主动展开折叠内容。
- **多种导出方式** — 支持复制图片、下载 PNG；浏览器提供 Web Share 时还会显示系统分享。
- **本地生成** — 在浏览器内使用 DOM 渲染，截图不会由本插件上传到任何服务器。
- **长会话优化** — 跳过折叠隐藏节点、预加载懒加载图片，并针对长表格与行内代码处理换行细节。
- **纯 Client 插件** — 只包含浏览器端代码，`client.js` 已预构建，安装时不需要额外 npm 依赖或本地编译。

## 截图

| 「更多操作」菜单 | 预览与导出 |
| :---: | :---: |
| <img src="docs/screenshots/menu.png" alt="更多操作菜单中的生成会话截图" width="240"> | <img src="docs/screenshots/dialog.png" alt="会话截图预览对话框" width="680"> |

<p align="center"><sub>左：点击会话标题栏右侧的「更多操作」，再选择「生成会话截图」。右：加载全部历史后的预览与导出界面。</sub></p>

> README 中的截图只展示产品界面局部，已裁去侧边栏和本地路径；图中的会话标题已替换为「示例会话」，不包含手机号、用户名或其他个人隐私信息。

**生成的长图（示例，顶部节选）**

<img src="docs/screenshots/generated.webp" alt="生成的完整会话截图示例" width="420">

## 安装

### 从 GitHub 安装（推荐）

1. 打开 DSH 侧边栏的 **插件**。
2. 点击 **添加插件 → 安装第三方插件**。
3. 粘贴仓库地址并确认：

   ```text
   https://github.com/zhouyuntao233/dsh-session-screenshot
   ```

4. 如果安装后没有自动启用，在插件页启用 **会话截图**。

### 从 Release 安装包安装

从 [Releases](https://github.com/zhouyuntao233/dsh-session-screenshot/releases) 下载最新的
`dsh-session-screenshot-*.tgz`，在同一个「安装第三方插件」对话框中粘贴它的绝对路径（或解压后目录的绝对路径）。

安装完成后，该 DSH profile 的所有会话都可以使用「生成会话截图」。不需要安装 npm 依赖或重新构建。

## 使用

1. 打开任意会话，并确认当前处于 **对话（Chat）** 视图。
2. 在会话标题栏右侧打开 **更多操作**，选择 **生成会话截图**。
3. 插件会先加载全部历史消息，然后生成预览。
4. 使用 **复制图片**、**下载 PNG**；若浏览器支持，也可以使用 **系统分享**。
5. 按 `Esc` 可以关闭弹窗，焦点会回到「更多操作」按钮。

### 截图范围

包含：

- 从会话开头到最新消息的完整对话正文。
- 当前展开/折叠状态下的推理、工具调用和过程详情。
- Markdown 表格、代码块、图片等正文内容。

不包含：

- 会话标题栏、模式徽标、对话/轨迹标签和顶部操作按钮。
- 侧边栏、输入框及草稿。
- 会话内悬浮控件：回合导航条、侧栏浮层、回到底部按钮。
- 弹出菜单、提示浮层和对话框自身。

> 截图进行中如果会话仍在产生新输出，最终画面可能随之变化；建议等回复完成后再截图。

## 兼容性与平台

- **已在 DSH `0.3.0-rc.5` 和 `0.4.0-rc.1` 上验证**（macOS Desktop）。
- `package.json` 故意不声明 `engines.dsh`，也没有 DSH peer 依赖，因此 DSH 升级后不会仅因为版本范围拒绝加载插件。
- 未来 DSH 若更改本插件使用的 Client Slot、菜单或 DOM 标记，仍可能需要适配更新。
- 插件使用浏览器标准 API，没有 macOS 专用代码；Windows 版的 DSH Desktop 尚未实际测试（系统分享取决于 Web Share API 是否可用，缺失时会自动隐藏分享按钮）。

## 工作原理

这是一个只包含浏览器端的 DSH Client 插件：

1. 通过 `sessionHeader` context menu 注册「生成会话截图」入口。
2. 点击后反复调用 Session 的 `loadOlder()`，直到 `hasMore === false`。
3. 等待布局与懒加载图片就绪，测量 `[data-conversation-content]` 的完整内容尺寸。
4. 使用 `modern-screenshot` 在浏览器内克隆 DOM，并生成 PNG。
5. 用 `shell.overlay` 显示预览、复制、下载与分享操作。

实现上的几个细节：只复制有限的 CSS 属性以控制长会话性能；折叠的隐藏子树会被跳过；克隆表格时按实际列宽重新布局；行内代码和表格滚动条会单独处理。详细的实现见 [`src/client/capture.js`](src/client/capture.js)。

## 限制

- 只在 **对话（Chat）** 视图可用；轨迹等其他视图会提示切换，而不会截出画面不完整的图片。
- 单张 PNG 限制为边长 30,000 px、面积 1 亿像素。若为了容纳内容需要低于 0.5x 的缩放倍数，插件会报错，而不是静默裁剪。
- 加载历史消息连续失败两次时会报错并停止，不会生成残留的残缺截图。
- 基于 DOM 渲染；CSS counters、iframe，以及拒绝跨域嵌入的第三方资源可能与实际页面略有差异。

## 开发

仓库根目录就是插件包，已包含构建产物 `client.js`。修改源码后重新构建：

```sh
npm install --no-save esbuild@0.28.2 modern-screenshot@4.7.0
npm run build
npm test
```

测试使用 Node 内置测试运行器，不依赖浏览器；当前有 23 个测试。运行时只加载 `client.js`，不会加载构建工具。

| 路径 | 作用 |
| --- | --- |
| `src/client/index.jsx` | 菜单入口、预览弹窗和导出操作 |
| `src/client/capture.js` | 加载历史、清理和克隆 DOM、生成 PNG |
| `src/client/style-properties.js` | 截图时使用的 CSS 属性白名单 |
| `src/client/styles.js` | 弹窗与启动按钮样式 |
| `client.js` | 构建后的浏览器运行产物（已提交） |

## 故障排查

- **「更多操作」里没有「生成会话截图」** — 确认插件已启用，然后重新打开页面或刷新插件页。
- **没有「系统分享」按钮** — 当前浏览器/系统未暴露 Web Share API。使用复制或下载即可。
- **加载历史失败 / 生成失败** — 重试；如果会话过长，请保留较短的会话分支或等待页面稳定后再试。
- **提示会话过长** — 单张 PNG 超过尺寸限制，当前插件不会静默裁剪。

## 许可证

[MIT](LICENSE)。打包的 `modern-screenshot` 许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

### English summary

**Session Screenshot** adds a **Create conversation screenshot** action to the DeepSeek Harness
session **More actions** menu. It loads the full history, renders the conversation as one PNG,
and provides copy, download, and conditional system-share actions. Rendering is local to the
browser and does not upload the screenshot. Tested with DSH 0.3.0-rc.5 and 0.4.0-rc.1 on macOS;
Windows is not yet verified.
