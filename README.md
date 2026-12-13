# dsh-share

简体中文 | [English](./README.en.md)

把 DeepSeek Harness 里的一段问答，做成可以直接发出去的图片、Markdown、HTML，或者一条机密 Gist。

![多轮问答选择：勾选框与底部操作栏](./assets/readme/share-selection.webp)

![生成图片：宽度、字号、过程开关与实时预览](./assets/readme/share-dialog.webp)

## 能做什么

**选**
- 从会话头部的分享按钮进入选择模式，默认全选；单轮的分享按钮只预选当前问答
- 问题与回答两侧联动勾选，点击正文也能整组选中，支持不连续选择
- 勾选框在长内容滚动时吸附，到当前分组末尾再让位

**出**
- 图片：手机 / 平板 / 电脑三档宽度，标准 / 大 / 超大字号，可勾选「不展示过程」只留问答
- 按完整问答分页，当前页达到 4096 CSS 像素后才换页；可翻页预览、复制或下载单页，也能一次导出全部页面的 ZIP，末尾过短的页会并入前页
- 默认 2 倍导出；图片过大时自动降到 1 倍或 0.5 倍以保住完整内容，仍失败会明确提示并建议改用 Markdown
- Markdown 与 HTML 走「下载」旁的格式菜单；HTML 自带主题配色快照，文字、代码、表格离线可读，图片尽量内嵌，取不到的资源留占位
- 文件名统一为 `dsh-对话标题`，多页追加 `-01`、`-02`；非法字符会被清理，过长截短，无标题时用时间戳

**分享**
- 一键发布为机密 Gist（Secret Gist），成功后自动把链接放进剪贴板
- 内容直接落在你自己的 GitHub 账号下，Token 只存在浏览器 LocalStorage，只要求 `gist` 权限，不经任何第三方服务器
- 内置「Gist 记录」面板：查看历史、复制链接、彻底删除（删除后链接立即 404）

日常聊天里只有分享按钮这点开销；选择处理与图片生成只在你真正分享时才启动。

## 安装

本仓库通过 **GitHub Release** 分发。npm 上的 `dsh-share` 停留在 0.5.0，不支持 DSH 0.3，请不要用 `add dsh-share` 安装。

```sh
dsh plugin --profile web add github:luckykong/dsh-share#v0.7.1
```

桌面端把 profile 换成 `desktop`：

```sh
dsh plugin --profile desktop add github:luckykong/dsh-share#v0.7.1
```

装完**重启 DSH**。客户端 bundle 在宿主启动时装载，只刷新页面不会生效。

其他方式：

```sh
# 指定其它版本
dsh plugin --profile web add github:luckykong/dsh-share#v0.7.0

# 本地源码（开发用）
dsh plugin --profile web add /absolute/path/to/dsh-share
```

改完源码先 `corepack pnpm build`，再用 `dsh plugin --profile web add --force /absolute/path/to/dsh-share` 刷新。

## 兼容性

| dsh-share | DeepSeek Harness | 说明 |
|---|---|---|
| 0.7.x | `^0.2.3-alpha.2 \|\| ^0.3.0-rc.1` | 随 DSH 一起跑 React 19，开发基线 `0.3.0-rc.1` |
| 0.6.x | `^0.1.7-rc.2 \|\| ^0.2.0-rc.2` | 老版本 DSH 用这一支，React 18 |

分享入口使用官方 `conversation.chat.assistant-actions` 与 `conversation.session.header.utilities` 插槽，不扫描也不改按钮栏 DOM。多选模式靠 `data-chat-flow-kind` 这类稳定的 `data-*` 属性插入勾选框，不依赖 CSS Module 生成的类名；DSH 改动对话结构后可能需要同步适配。

## 已知限制

- 复制图片要浏览器授予剪贴板权限，没权限时仍可下载
- 取不到的远程图片以透明占位跳过
- 只能选页面已加载的完整问答，更早的内容请先向上滚动加载
- 正在流式输出的回答也会被如实导出，分享前请等这一轮结束

## 开发

不依赖本机 DSH checkout 即可安装依赖、跑测试和构建：

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

一条命令跑完整检查：

```sh
corepack pnpm verify
```

`lib/` 是 DSH 直接加载的交付物，要和源码一起提交；改过 `src/` 后请重新构建并确认 `lib/` 已同步。

发版流程见 [RELEASING.md](./RELEASING.md)，发布前用 `corepack pnpm release:check` 校验包边界。

## 与上游的关系

本项目是 [hellodigua/dsh-share](https://github.com/hellodigua/dsh-share) 的二次开发：在原有架构上补了 GitHub Gist 分享与管理、Markdown/HTML 导出、分页导出，并跟进 DSH 0.2、0.3 的接口演进。上游的架构设计是这一切的起点，感谢 @hellodigua。

## License

[MIT](./LICENSE)。浏览器 bundle 内联依赖的许可证见 [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md)。

## 友情链接

已加入 [dshfind.com](https://dshfind.com) DSH 插件超市。
