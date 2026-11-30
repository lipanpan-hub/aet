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
@lppx/aet/0.0.0 win32-x64 node-v24.22.2
$ aet --help [COMMAND]
USAGE
  $ aet COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`aet affiliate product search KEYWORDS`](#aet-affiliate-product-search-keywords)
* [`aet auth token generate`](#aet-auth-token-generate)
* [`aet auth token refresh`](#aet-auth-token-refresh)
* [`aet autocomplete [SHELL]`](#aet-autocomplete-shell)
* [`aet cf edit`](#aet-cf-edit)
* [`aet cf ls`](#aet-cf-ls)
* [`aet cf show`](#aet-cf-show)
* [`aet cf sw [NAME]`](#aet-cf-sw-name)
* [`aet cf use [NAME]`](#aet-cf-use-name)
* [`aet config edit`](#aet-config-edit)
* [`aet config set-auth`](#aet-config-set-auth)
* [`aet config show`](#aet-config-show)
* [`aet config switch [NAME]`](#aet-config-switch-name)
* [`aet ds order get ORDERID`](#aet-ds-order-get-orderid)
* [`aet ds product get PRODUCTID`](#aet-ds-product-get-productid)
* [`aet ds shipping calculate PRODUCTID`](#aet-ds-shipping-calculate-productid)
* [`aet help [COMMAND]`](#aet-help-command)
* [`aet version`](#aet-version)

## `aet affiliate product search KEYWORDS`

搜索可推广的速卖通联盟商品

```
USAGE
  $ aet affiliate product search KEYWORDS [--json] [--category-ids <value>] [--page-no <value>] [--page-size <value>]
    [--ship-to-country <value>] [--sort SALE_PRICE_ASC|SALE_PRICE_DESC|LAST_VOLUME_ASC|LAST_VOLUME_DESC]
    [--target-currency <value>] [--target-language <value>] [--tracking-id <value>]

ARGUMENTS
  KEYWORDS  商品搜索关键词

FLAGS
  --category-ids=<value>     逗号分隔的分类 ID 列表
  --page-no=<value>          [default: 1] 页码
  --page-size=<value>        [default: 20] 每页数量, 1-50
  --ship-to-country=<value>  目的国家代码, 例如 US
  --sort=<option>            排序方式
                             <options: SALE_PRICE_ASC|SALE_PRICE_DESC|LAST_VOLUME_ASC|LAST_VOLUME_DESC>
  --target-currency=<value>  目标币种, 例如 USD
  --target-language=<value>  目标语言, 例如 EN
  --tracking-id=<value>      联盟 tracking ID

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  搜索可推广的速卖通联盟商品

EXAMPLES
  $ aet affiliate product search "wireless earbuds" --ship-to-country US --target-currency USD
```

_See code: [src/commands/affiliate/product/search.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/affiliate/product/search.ts)_

## `aet auth token generate`

使用授权 code 生成速卖通 access token 并保存到当前配置档案

```
USAGE
  $ aet auth token generate --code <value> [--json] [--uuid <value>]

FLAGS
  --code=<value>  (required) 速卖通授权流程返回的授权 code
  --uuid=<value>  授权流程使用的可选 uuid

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  使用授权 code 生成速卖通 access token 并保存到当前配置档案

EXAMPLES
  $ aet auth token generate --code <authorization-code>
```

_See code: [src/commands/auth/token/generate.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/auth/token/generate.ts)_

## `aet auth token refresh`

刷新当前配置档案的速卖通 access token

```
USAGE
  $ aet auth token refresh [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  刷新当前配置档案的速卖通 access token

EXAMPLES
  $ aet auth token refresh
```

_See code: [src/commands/auth/token/refresh.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/auth/token/refresh.ts)_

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

## `aet cf edit`

编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

```
USAGE
  $ aet cf edit [--json] [-e]

FLAGS
  -e, --editor  交互式选择系统中可用的外部编辑器进行编辑

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

ALIASES
  $ aet cf edit

EXAMPLES
  $ aet cf edit

  $ aet cf edit --editor
```

## `aet cf ls`

列出所有的配置

```
USAGE
  $ aet cf ls [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ aet cf ls
  $ aet cf show

EXAMPLES
  $ aet cf ls
```

## `aet cf show`

列出所有的配置

```
USAGE
  $ aet cf show [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ aet cf ls
  $ aet cf show

EXAMPLES
  $ aet cf show
```

## `aet cf sw [NAME]`

切换配置文件中的默认(当前激活)配置档案

```
USAGE
  $ aet cf sw [NAME] [--json]

ARGUMENTS
  [NAME]  要切换到的配置档案名, 省略时进入交互式选择

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  切换配置文件中的默认(当前激活)配置档案

ALIASES
  $ aet cf sw
  $ aet cf use

EXAMPLES
  $ aet cf sw work

  $ aet cf sw
```

## `aet cf use [NAME]`

切换配置文件中的默认(当前激活)配置档案

```
USAGE
  $ aet cf use [NAME] [--json]

ARGUMENTS
  [NAME]  要切换到的配置档案名, 省略时进入交互式选择

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  切换配置文件中的默认(当前激活)配置档案

ALIASES
  $ aet cf sw
  $ aet cf use

EXAMPLES
  $ aet cf use work

  $ aet cf use
```

## `aet config edit`

编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

```
USAGE
  $ aet config edit [--json] [-e]

FLAGS
  -e, --editor  交互式选择系统中可用的外部编辑器进行编辑

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  编辑用户配置文件, 默认启动内置 TUI 编辑器, 也可选择系统中的外部编辑器

ALIASES
  $ aet cf edit

EXAMPLES
  $ aet config edit

  $ aet config edit --editor
```

_See code: [src/commands/config/edit.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/config/edit.ts)_

## `aet config set-auth`

保存或更新当前配置档案的速卖通认证资源

```
USAGE
  $ aet config set-auth [--json] [--app-key <value>] [--app-secret <value>] [--refresh-token <value>] [--session
    <value>]

FLAGS
  --app-key=<value>        速卖通应用的 app_key
  --app-secret=<value>     速卖通应用的 app_secret
  --refresh-token=<value>  用于刷新 access token 的 refresh token
  --session=<value>        速卖通授权流程取得的 access token

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  保存或更新当前配置档案的速卖通认证资源

EXAMPLES
  $ aet config set-auth --app-key <app-key> --app-secret <app-secret>

  $ aet config set-auth --session <access-token> --refresh-token <refresh-token>
```

_See code: [src/commands/config/set-auth.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/config/set-auth.ts)_

## `aet config show`

列出所有的配置

```
USAGE
  $ aet config show [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  列出所有的配置

ALIASES
  $ aet cf ls
  $ aet cf show

EXAMPLES
  $ aet config show
```

_See code: [src/commands/config/show.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/config/show.ts)_

## `aet config switch [NAME]`

切换配置文件中的默认(当前激活)配置档案

```
USAGE
  $ aet config switch [NAME] [--json]

ARGUMENTS
  [NAME]  要切换到的配置档案名, 省略时进入交互式选择

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  切换配置文件中的默认(当前激活)配置档案

ALIASES
  $ aet cf sw
  $ aet cf use

EXAMPLES
  $ aet config switch work

  $ aet config switch
```

_See code: [src/commands/config/switch.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/config/switch.ts)_

## `aet ds order get ORDERID`

查询 Dropshipping 订单详情

```
USAGE
  $ aet ds order get ORDERID [--json]

ARGUMENTS
  ORDERID  订单 ID

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查询 Dropshipping 订单详情

EXAMPLES
  $ aet ds order get 1234567890
```

_See code: [src/commands/ds/order/get.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/ds/order/get.ts)_

## `aet ds product get PRODUCTID`

查询 Dropshipping 商品详情

```
USAGE
  $ aet ds product get PRODUCTID [--json] [--ship-to-country <value>] [--target-currency <value>] [--target-language
    <value>]

ARGUMENTS
  PRODUCTID  商品 ID

FLAGS
  --ship-to-country=<value>  目的国家代码, 例如 US
  --target-currency=<value>  目标币种, 例如 USD
  --target-language=<value>  目标语言, 例如 EN

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  查询 Dropshipping 商品详情

EXAMPLES
  $ aet ds product get 1005004043442825 --ship-to-country US --target-currency USD
```

_See code: [src/commands/ds/product/get.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/ds/product/get.ts)_

## `aet ds shipping calculate PRODUCTID`

计算 Dropshipping 商品运费

```
USAGE
  $ aet ds shipping calculate PRODUCTID --country-code <value> --send-goods-country-code <value> [--json] [--city-code
    <value>] [--price <value>] [--price-currency <value>] [--product-num <value>] [--province-code <value>] [--sku-id
    <value>]

ARGUMENTS
  PRODUCTID  商品 ID

FLAGS
  --city-code=<value>                目的城市代码
  --country-code=<value>             (required) 目的国家代码, 例如 US
  --price=<value>                    商品价格, 保持字符串以避免浮点精度转换
  --price-currency=<value>           商品价格币种, 例如 USD
  --product-num=<value>              [default: 1] 商品数量
  --province-code=<value>            目的省份代码
  --send-goods-country-code=<value>  (required) 发货国家代码, 例如 CN
  --sku-id=<value>                   商品 SKU ID

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  计算 Dropshipping 商品运费

EXAMPLES
  $ aet ds shipping calculate 1005004043442825 --country-code US --send-goods-country-code CN
```

_See code: [src/commands/ds/shipping/calculate.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/ds/shipping/calculate.ts)_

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
