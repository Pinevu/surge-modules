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
| Surge | 高德地图去广告 | 开屏 / 首页 / 搜索 / 打车 / 地点推荐广告净化（Body Rewrite JQ + Map Local + 脚本） | [amap.sgmodule](https://raw.githubusercontent.com/Pinevu/surge-modules/main/amap/amap.sgmodule) |
| Loon | 高德地图去广告 | 同上（Loon 新版 rewrite 语法，jq 与 jq_file 自托管） | [amap.plugin](https://raw.githubusercontent.com/Pinevu/surge-modules/main/amap/amap.plugin) |

<details>
<summary>Surge 一键安装链接</summary>

```
surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FPinevu%2Fsurge-modules%2Fmain%2Fspark%2Fspark.sgmodule
surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FPinevu%2Fsurge-modules%2Fmain%2Freddit%2Freddit.sgmodule
surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FPinevu%2Fsurge-modules%2Fmain%2Famap%2Famap.sgmodule
```

</details>

## Reddit 自动翻译 · 可调参数

Surge：模块列表 → 点该模块的 `···` → 编辑参数（iOS 5.10+）
Loon：插件 → 点该插件 → 参数面板（开关 / 下拉）

| 参数 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `enable` | 开关 | `true` | 总开关，关掉后完全不注入请求头 |
| `seo` | 开关 | `true` | 是否连搜索结果页一起翻译 |
| `lang` | 下拉 | `zh-hans` | 目标语言：zh-hans / zh-hant / ja / ko / en / fr / de / ru |
| `debug` | 开关 | `false` | 在脚本日志里打印每次注入的头值 |

实际发出的请求头由这三项拼出来：`enabled` +（`seo` 开时加 `seo`）+ 语言代码。
例：默认 → `x-reddit-translations: enabled, seo, zh-hans`；关掉 seo、改日语 → `enabled, ja`。

## 文件结构

```
spark/
├── spark.sgmodule          # Surge 模块
├── spark.plugin            # Loon 插件
├── SparkMailProCrack.js    # 解锁脚本（Surge / Loon 共用同一份）
└── icon.png                # 图标

reddit/
├── reddit.sgmodule         # Surge 模块（带参数表）
├── reddit.plugin           # Loon 插件（带开关 / 下拉）
└── RedditTranslate.js      # 请求头注入脚本（Surge / Loon 共用同一份）

amap/
├── amap.sgmodule           # Surge 模块（Rule + Body Rewrite JQ + Map Local + Script）
├── amap.plugin             # Loon 插件（新版 rewrite：reject_dict / response.json.jq / delete）
├── Amap_remove_ads.js      # 响应改写脚本（Surge 用，自托管 2026-03-09 版）
├── jq/
│   ├── updatable.jq        # Loon 用的 jq（原 kelee.one 文件，已自托管）
│   └── search_poi_detail.jq
└── icon.png                # 图标
```

## 说明

- 需要开启 MITM 并信任证书（Surge 会提示），模块已用 `%APPEND%` 追加 hostname，不会覆盖你已有的 MITM 列表。
- 高德地图去广告：Surge 版用到 Body Rewrite（JQ），需 iOS 5.14+ / Mac 5.9+，`extended-matching,pre-matching` 也需 iOS 5.14+；Loon 版用新版 rewrite 语法，需 Loon 3.4.0(962)+（原插件标称）。
- 想改脚本：直接改对应目录下的 `.js` 后推送到 `main`，模块/插件用 raw 地址拉取，重新加载即生效（Surge / Loon 同时生效）。
- Reddit 翻译的语言建议直接用参数面板切换，不必改脚本；脚本里也兼容无参数直跑（默认 zh-hans）。
- 脚本源自 RavelloH 的 gist，此处仅做自托管、参数化与适配；解锁类脚本仅供学习交流，请勿用于商业用途，支持正版。
