# dsh-zolin

DeepSeek Harness 插件集。按需安装：

- [Zephyr](packages/dsh-zephyr)：精简编码工具集，提供 `uv_run` 与 TinyFish `web_search` / `web_fetch`
- [Accounts](packages/dsh-accounts)：登录 Codex、OpenCode Go、CommandCode Go，并存放 TinyFish 密钥
- [CodeTime](packages/dsh-codetime)：配置 token，将 Harness 编码活动上报至 codetime.dev

## 构建

Node.js ≥22.19，pnpm 11.28.5，Harness `>=0.4.0-rc.1 <0.5.0`（宿主需要 Node.js `^24.22.3 || >=26.13.1`）

```sh
pnpm install --frozen-lockfile
pnpm build
```

在 Plugin Manager 安装对应 `packages/` 子目录
