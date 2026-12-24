# Surge / Loon Modules

自托管的 Surge 模块与 Loon 插件集合。**脚本、图标全部放在本仓库内**，不引用任何第三方 CDN / 外库，上游删库也不会失效。

## 安装方式

- **Surge**：首页 → 模块 → 安装新模块 → 粘贴模块地址（或用下方 install 链接）
- **Loon**：配置 → 插件 → 右上角 `+` → 添加远程插件 → 粘贴插件地址

## 模块列表

| 客户端 | 模块 | 说明 | 地址 |
|---|---|---|---|
| Surge | Spark Mail 解锁会员 | 伪造 RevenueCat 订阅响应，解锁 Spark Mail Premium | [spark.sgmodule](https://raw.githubusercontent.com/Pinevu/surge-modules/main/spark/spark.sgmodule) |
| Loon | Spark Mail 解锁会员 | 同上（Loon 写法，共用同一份脚本） | [spark.plugin](https://raw.githubusercontent.com/Pinevu/surge-modules/main/spark/spark.plugin) |
| Surge | Reddit 自动翻译 | 注入 `x-reddit-translations` 请求头，开启 Reddit App 内置翻译 | [reddit.sgmodule](https://raw.githubusercontent.com/Pinevu/surge-modules/main/reddit/reddit.sgmodule) |
| Loon | Reddit 自动翻译 | 同上（Loon 写法，共用同一份脚本） | [reddit.plugin](https://raw.githubusercontent.com/Pinevu/surge-modules/main/reddit/reddit.plugin) |

<details>
<summary>Surge 一键安装链接</summary>

```
surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FPinevu%2Fsurge-modules%2Fmain%2Fspark%2Fspark.sgmodule
surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FPinevu%2Fsurge-modules%2Fmain%2Freddit%2Freddit.sgmodule
```

</details>

## 文件结构

```
spark/
├── spark.sgmodule          # Surge 模块
├── spark.plugin            # Loon 插件
├── SparkMailProCrack.js    # 解锁脚本（Surge / Loon 共用同一份）
└── icon.png                # 图标

reddit/
├── reddit.sgmodule         # Surge 模块
├── reddit.plugin           # Loon 插件
└── RedditTranslate.js      # 请求头注入脚本（Surge / Loon 共用同一份）
```

## 说明

- 需要开启 MITM 并信任证书（Surge 会提示），模块已用 `%APPEND%` 追加 hostname，不会覆盖你已有的 MITM 列表。
- 想改脚本：直接改对应目录下的 `.js` 后推送到 `main`，模块/插件用 raw 地址拉取，重新加载即生效（Surge / Loon 同时生效）。
- Reddit 翻译的语言在 `reddit/RedditTranslate.js` 最后一行改（默认 `zh-hans`），改成 `zh-hant` / `ja` / `ko` 等即可。
- 脚本源自 RavelloH 的 gist，此处仅做自托管与适配；解锁类脚本仅供学习交流，请勿用于商业用途，支持正版。
