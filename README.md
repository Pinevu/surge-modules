# Surge Modules

自托管的 Surge 模块集合。**脚本、图标全部放在本仓库内**，不引用任何第三方 CDN / 外库，上游删库也不会失效。

## 安装方式

Surge → 首页 → 模块 → 安装新模块 → 粘贴对应链接。

或直接在浏览器 / Surge 里点安装链接：

```
surge:///install-module?url=<下面表格的模块地址>
```

## 模块列表

| 模块 | 说明 | 模块地址 |
|---|---|---|
| Spark Mail 解锁会员 | 伪造 RevenuCat 订阅响应，解锁 Spark Mail Premium | [spark.sgmodule](https://raw.githubusercontent.com/Pinevu/surge-modules/main/spark/spark.sgmodule) |

<details>
<summary>安装链接（Spark Mail）</summary>

```
surge:///install-module?url=https%3A%2F%2Fraw.githubusercontent.com%2FPinevu%2Fsurge-modules%2Fmain%2Fspark%2Fspark.sgmodule
```

</details>

## 文件结构

```
spark/
├── spark.sgmodule          # 模块本体
├── SparkMailProCrack.js    # 解锁脚本（已反混淆，行为与上游一致）
└── icon.png                # 模块图标
```

## 说明

- 需要开启 MITM 并信任证书（Surge 会提示），模块已用 `%APPEND%` 追加 hostname，不会覆盖你已有的 MITM 列表。
- 想改脚本：直接改 `spark/SparkMailProCrack.js` 后推送到 `main`，模块用 raw 地址拉取，Surge 重新加载模块即生效。
- 解锁类脚本仅供学习交流，请勿用于商业用途，支持正版。
