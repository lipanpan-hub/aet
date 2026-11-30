@lppx/aet
=================

面向速卖通（AliExpress）开放平台的开发者命令行工具。

提供多配置档案管理、授权 token 生成与刷新，以及联盟商品搜索、Dropshipping 商品 / 订单 / 运费查询等常用开放 API 的快捷访问。


## 特性

- **多配置档案**：保存多套速卖通应用凭证，一键切换当前激活档案
- **认证管理**：通过授权 code 生成 access token，支持一键刷新，凭证自动持久化到配置档案（展示配置时敏感字段自动脱敏）
- **联盟推广**：按关键词搜索可推广的速卖通联盟商品
- **Dropshipping**：查询商品详情、订单详情与运费计算
- **脚本友好**：人性化终端输出，全局 `--json` 输出结构化数据，便于脚本与 AI Agent 集成
- **命令补全**：内置 autocomplete 插件，支持生成 shell 补全脚本

## 安装

要求 Node.js >= 18。

```sh-session
$ npm install -g @lppx/aet
```

## 快速开始

1. 保存速卖通应用凭证：

```sh-session
$ aet config set-auth --app-key <app-key> --app-secret <app-secret>
```

2. 使用授权 code 生成 access token（自动保存到当前档案）：

```sh-session
$ aet auth token generate --code <authorization-code>
```

3. 搜索可推广的联盟商品：

```sh-session
$ aet affiliate product search "wireless earbuds" --ship-to-country US --target-currency USD
```

## 命令总览

### 配置管理

- `aet config show` — 列出所有配置（别名：`cf:ls`、`cf:show`）
- `aet config edit` — 编辑配置文件，默认启动内置 TUI 编辑器，也可选择系统外部编辑器（别名：`cf:edit`）
- `aet config set-auth` — 保存或更新当前配置档案的认证资源
- `aet config switch [profile]` — 切换默认（当前激活）配置档案（别名：`cf:sw`、`cf:use`）

### 授权管理

- `aet auth token generate --code <authorization-code>` — 使用授权 code 生成 access token 并保存到当前配置档案
- `aet auth token refresh` — 刷新当前配置档案的 access token

### 速卖通联盟

- `aet affiliate product search <keywords>` — 搜索可推广的速卖通联盟商品，支持分类、排序、目的国家 / 币种 / 语言等过滤

### Dropshipping

- `aet ds product get <productId>` — 查询 Dropshipping 商品详情
- `aet ds order get <orderId>` — 查询 Dropshipping 订单详情
- `aet ds shipping calculate <productId> --country-code <country> --send-goods-country-code <country>` — 计算 Dropshipping 商品运费

<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g @lppx/aet
$ aet COMMAND
running command...
$ aet (--version)
@lppx/aet/0.0.0 linux-x64 node-v24.22.3
$ aet --help [COMMAND]
USAGE
  $ aet COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`aet autocomplete [SHELL]`](#aet-autocomplete-shell)
* [`aet help [COMMAND]`](#aet-help-command)
* [`aet version`](#aet-version)

## `aet autocomplete [SHELL]`

Display autocomplete installation instructions.

```
USAGE
  $ aet autocomplete [SHELL] [-r]

ARGUMENTS
  [SHELL]  (zsh|bash|powershell) Shell type

FLAGS
  -r, --refresh-cache  Refresh cache (ignores displaying instructions)

DESCRIPTION
  Display autocomplete installation instructions.

EXAMPLES
  $ aet autocomplete

  $ aet autocomplete bash

  $ aet autocomplete zsh

  $ aet autocomplete powershell

  $ aet autocomplete --refresh-cache
```

_See code: [@oclif/plugin-autocomplete](https://github.com/oclif/plugin-autocomplete/blob/v4.0.6/src/commands/autocomplete/index.ts)_

## `aet help [COMMAND]`

Display help for aet.

```
USAGE
  $ aet help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for aet.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/6.3.0/src/commands/help.ts)_

## `aet version`

```
USAGE
  $ aet version [--json] [--verbose]

FLAGS
  --verbose  Show additional information about the CLI.

GLOBAL FLAGS
  --json  Format output as json.

FLAG DESCRIPTIONS
  --verbose  Show additional information about the CLI.

    Additionally shows the architecture, node version, operating system, and versions of plugins that the CLI is using.
```

_See code: [@oclif/plugin-version](https://github.com/oclif/plugin-version/blob/3.0.11/src/commands/version.ts)_
<!-- commandsstop -->
