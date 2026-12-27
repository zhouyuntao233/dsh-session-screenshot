# Session screenshot / 会话截图

Adds **Create conversation screenshot** to the **More actions** menu in every
session header. It loads the complete history, turns the conversation into one
long PNG, and shows a preview with copy, download, and (when the browser
supports file sharing) system-share actions.

在会话标题栏的**更多操作**菜单中添加**生成会话截图**。点击后会加载全部历史消息，
把会话生成一张完整的 PNG 长图，并显示预览。可以复制图片、下载 PNG；浏览器支持
文件分享时也可以调用系统分享。

## Use / 使用

1. Open a session in the **Chat** view.
2. Open the session header's **More actions** menu and choose **Create conversation
   screenshot**. 在会话标题栏的“更多操作”菜单中选择“生成会话截图”。
3. The dialog first loads any older history pages, then renders the image locally.
4. Use **Copy image** to put the PNG on the clipboard for pasting into a chat, or
   **Download PNG** to save it. 复制或下载均在本机完成。

## Install for another DSH user / 给其他 DSH 用户安装

- **From GitHub / 从 GitHub 安装:** in DSH, open **Plugins → Add plugin →
  Install a third-party plugin** and paste this repository's URL:
  [`https://github.com/zhouyuntao233/dsh-session-screenshot`](https://github.com/zhouyuntao233/dsh-session-screenshot).
  在 DSH 侧边栏打开
  「插件 → 添加插件 → 安装第三方插件」，粘贴仓库地址并确认。
- **From a tarball / 从安装包安装:** send them the package tarball (for example
  as a GitHub Release asset), then paste the absolute path to that `.tgz` (or to
  an extracted local directory) in the same Add plugin dialog. 也可以把安装包
  `.tgz` 或解压后的目录绝对路径粘贴到同一个对话框。
- If the «Session screenshot / 会话截图» bundle is not enabled automatically,
  enable it on the Plugins page. 如未自动启用，在「插件」页启用「会话截图」。
- It is then available in every Session of that DSH profile. The bundled
  `client.js` is already built, so no npm or build step is needed.

This package intentionally has no `engines.dsh` declaration and no DSH peer
dependency, so DSH does not reject it when DSH is upgraded. The client surfaces
it uses were last verified against DSH 0.3.0-rc.5 and 0.4.0-rc.1. A future DSH
release may still change those surfaces; if that happens, update the plugin.
It is a local/private package and is not published to an npm registry.

## What the image contains / 截图内容

- The conversation transcript from the beginning of the Session to the latest
  message. It includes messages loaded after paging back to the beginning.
- The current expand/collapse state of folded turns, reasoning, and tool details.
  The plugin does not open folds for the screenshot.
- Floating in-conversation controls (the turn rail, the aside, and the
  back-to-bottom button) are left out of the image.
- The Session title row, mode badge, 对话 / 轨迹 tabs, header actions, and the
  composer are not included.
- 不包含：会话标题栏、模式与标签栏、侧边栏、输入区及草稿、会话内的悬浮导航／回到底部按钮、弹出菜单和浮层。

The screenshot is rendered from the page DOM in the browser and is never uploaded
by this plugin. A Session that is actively producing output may change while the
image is being generated.

## Limits / 限制

- The Chat view must be active. Trajectory and other views show an explanatory
  error instead of capturing a visually incomplete frame.
- A single PNG is capped at 30,000 px on either side and 100 megapixels. If the
  conversation needs a scale below 0.5x to fit, the plugin reports an error
  instead of returning a cropped or silently partial screenshot.
- If loading older history fails twice, the plugin reports an error instead of
  producing a partial image.
- Rendered with `modern-screenshot`; CSS counters, iframes, and cross-origin
  assets that refuse embedding can appear differently from the live page.

## Development / 开发

The checked-in `client.js` is the installed browser artifact. To rebuild it:

```sh
npm install --no-save esbuild@0.28.2 modern-screenshot@4.7.0
npm run build
npm test
```

Only the built `client.js` is loaded at runtime; the build tools are not runtime
dependencies. The DSH Host half is intentionally empty.

The browser artifact uses DSH's `sessionHeader` context-menu target, the
`shell.overlay` and `contextMenu.icon` slots, and reads the session header's
utilities anchor only to return focus to its More button. It reads theme tokens
and local DOM markers from `ui-conversation` and `ui-chat`; no DSH Client
package is imported as a runtime value.
