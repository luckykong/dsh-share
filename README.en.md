# dsh-share

[简体中文](./README.md) | English

Turn any exchange in DeepSeek Harness into something you can actually send: an image, Markdown, HTML, or a secret Gist.

![Selecting turns: checkboxes and the action bar](./assets/readme/share-selection.webp)

![Generate image: width, font size, process toggle, live preview](./assets/readme/share-dialog.webp)

## What it does

**Pick**
- Share from the session header to enter selection mode with everything selected; the per-turn button preselects just that exchange
- Question and answer sides stay in sync, clicking the body toggles the whole group, and non-contiguous selections work
- Checkboxes stick while long content scrolls, then step aside at the end of their group

**Produce**
- Images: phone / tablet / desktop widths, standard / large / extra-large text, and a "hide process" switch that keeps only the Q&A
- Pagination follows whole exchanges: a page grows until it passes 4096 CSS pixels, then breaks. Page through the preview, copy or download one page, or export every page as a ZIP; a short trailing page folds into the previous one
- 2× export by default; oversized images fall back to 1× or 0.5× to keep the content complete, and a genuine failure says so and suggests Markdown
- Markdown and HTML export live in the format menu next to Download. HTML carries a theme snapshot, keeps text, code and tables readable offline, inlines images when it can, and leaves placeholders for resources it cannot fetch
- Files are named `dsh-<title>`, with `-01`, `-02` appended for multiple pages; illegal characters are stripped, long titles trimmed, and untitled sessions fall back to a timestamp

**Share**
- One click publishes a secret Gist and copies the link
- The content lives in your own GitHub account; the token stays in browser LocalStorage, needs only the `gist` scope, and never passes through a third-party server
- A built-in Gist panel lists past shares, copies links, and deletes them for real (the URL 404s immediately)

Day-to-day cost is one share button per assistant turn; selection handling and image rendering only start when you actually share.

## Install

This repository ships through **GitHub Releases**. The `dsh-share` package on npm is stuck at 0.5.0 and does not support DSH 0.3, so do not install with `add dsh-share`.

```sh
dsh plugin --profile web add github:luckykong/dsh-share#v0.7.1
```

On desktop, use the `desktop` profile:

```sh
dsh plugin --profile desktop add github:luckykong/dsh-share#v0.7.1
```

Restart DSH afterwards. Client bundles are mounted when the host boots, so a page refresh is not enough.

Other options:

```sh
# a specific release
dsh plugin --profile web add github:luckykong/dsh-share#v0.7.0

# local source, for development
dsh plugin --profile web add /absolute/path/to/dsh-share
```

After editing the source, run `corepack pnpm build`, then `dsh plugin --profile web add --force /absolute/path/to/dsh-share`.

## Compatibility

| dsh-share | DeepSeek Harness | Notes |
|---|---|---|
| 0.7.x | `^0.2.3-alpha.2 \|\| ^0.3.0-rc.1` | Runs on React 19 alongside DSH; built against `0.3.0-rc.1` |
| 0.6.x | `^0.1.7-rc.2 \|\| ^0.2.0-rc.2` | For older DSH releases, on React 18 |

Share actions use the official `conversation.chat.assistant-actions` and `conversation.session.header.utilities` slots, and do not scan or modify the action bar DOM. Selection mode adds checkboxes through stable `data-*` attributes such as `data-chat-flow-kind`, and does not depend on CSS Module class names; changes to the conversation structure may require a plugin update.

## Known limitations

- Copying an image needs clipboard permission; without it you can still download the file
- Unreachable remote images are skipped as transparent placeholders
- Only fully loaded exchanges can be selected; scroll up first to load older content
- A reply that is still streaming is exported as it stands, so wait for the turn to finish before sharing

## Development

The project installs, tests, and builds without a local DSH checkout:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

Or run the whole check in one go:

```sh
corepack pnpm verify
```

`lib/` is what DSH loads, so it is committed alongside the source; rebuild and confirm `lib/` matches after touching `src/`.

The release procedure lives in [RELEASING.md](./RELEASING.md); run `corepack pnpm release:check` before publishing to validate the package boundary.

## Relationship to upstream

This project is a derivative of [hellodigua/dsh-share](https://github.com/hellodigua/dsh-share). It adds GitHub Gist sharing and management, Markdown/HTML export, paged exports, and follows the DSH 0.2 and 0.3 interface changes. The original architecture is where all of this started — thanks to @hellodigua.

## License

[MIT](./LICENSE). Licenses of dependencies inlined into the browser bundle are listed in [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md).

## Links

Listed in the [dshfind.com](https://dshfind.com) DSH plugin marketplace.
