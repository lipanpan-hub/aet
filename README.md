@lppx/aet
=================

A developer-friendly multi-command CLI.


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/@lppx/aet.svg)](https://npmjs.org/package/@lppx/aet)
[![Downloads/week](https://img.shields.io/npm/dw/@lppx/aet.svg)](https://npmjs.org/package/@lppx/aet)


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
* [`aet hello PERSON`](#aet-hello-person)
* [`aet hello world`](#aet-hello-world)
* [`aet help [COMMAND]`](#aet-help-command)
* [`aet plugins`](#aet-plugins)
* [`aet plugins add PLUGIN`](#aet-plugins-add-plugin)
* [`aet plugins:inspect PLUGIN...`](#aet-pluginsinspect-plugin)
* [`aet plugins install PLUGIN`](#aet-plugins-install-plugin)
* [`aet plugins link PATH`](#aet-plugins-link-path)
* [`aet plugins remove [PLUGIN]`](#aet-plugins-remove-plugin)
* [`aet plugins reset`](#aet-plugins-reset)
* [`aet plugins uninstall [PLUGIN]`](#aet-plugins-uninstall-plugin)
* [`aet plugins unlink [PLUGIN]`](#aet-plugins-unlink-plugin)
* [`aet plugins update`](#aet-plugins-update)

## `aet hello PERSON`

Say hello

```
USAGE
  $ aet hello PERSON -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Who is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ aet hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [src/commands/hello/index.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/hello/index.ts)_

## `aet hello world`

Say hello world

```
USAGE
  $ aet hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ aet hello world
  hello world! (./src/commands/hello/world.ts)
```

_See code: [src/commands/hello/world.ts](https://github.com/lipanpan-hub/aet/blob/v0.0.0/src/commands/hello/world.ts)_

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

## `aet plugins`

List installed plugins.

```
USAGE
  $ aet plugins [--json] [--core]

FLAGS
  --core  Show core plugins.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ aet plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/index.ts)_

## `aet plugins add PLUGIN`

Installs a plugin into aet.

```
USAGE
  $ aet plugins add PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into aet.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the AET_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the AET_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ aet plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ aet plugins add myplugin

  Install a plugin from a github url.

    $ aet plugins add https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ aet plugins add someuser/someplugin
```

## `aet plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ aet plugins inspect PLUGIN...

ARGUMENTS
  PLUGIN...  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ aet plugins inspect myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/inspect.ts)_

## `aet plugins install PLUGIN`

Installs a plugin into aet.

```
USAGE
  $ aet plugins install PLUGIN... [--json] [-f] [-h] [-s | -v]

ARGUMENTS
  PLUGIN...  Plugin to install.

FLAGS
  -f, --force    Force npm to fetch remote resources even if a local copy exists on disk.
  -h, --help     Show CLI help.
  -s, --silent   Silences npm output.
  -v, --verbose  Show verbose npm output.

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Installs a plugin into aet.

  Uses npm to install plugins.

  Installation of a user-installed plugin will override a core plugin.

  Use the AET_NPM_LOG_LEVEL environment variable to set the npm loglevel.
  Use the AET_NPM_REGISTRY environment variable to set the npm registry.

ALIASES
  $ aet plugins add

EXAMPLES
  Install a plugin from npm registry.

    $ aet plugins install myplugin

  Install a plugin from a github url.

    $ aet plugins install https://github.com/someuser/someplugin

  Install a plugin from a github slug.

    $ aet plugins install someuser/someplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/install.ts)_

## `aet plugins link PATH`

Links a plugin into the CLI for development.

```
USAGE
  $ aet plugins link PATH [-h] [--install] [-v]

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help          Show CLI help.
  -v, --verbose
      --[no-]install  Install dependencies after linking the plugin.

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.


EXAMPLES
  $ aet plugins link myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/link.ts)_

## `aet plugins remove [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ aet plugins remove [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ aet plugins unlink
  $ aet plugins remove

EXAMPLES
  $ aet plugins remove myplugin
```

## `aet plugins reset`

Remove all user-installed and linked plugins.

```
USAGE
  $ aet plugins reset [--hard] [--reinstall]

FLAGS
  --hard       Delete node_modules and package manager related files in addition to uninstalling plugins.
  --reinstall  Reinstall all plugins after uninstalling.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/reset.ts)_

## `aet plugins uninstall [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ aet plugins uninstall [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ aet plugins unlink
  $ aet plugins remove

EXAMPLES
  $ aet plugins uninstall myplugin
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/uninstall.ts)_

## `aet plugins unlink [PLUGIN]`

Removes a plugin from the CLI.

```
USAGE
  $ aet plugins unlink [PLUGIN...] [-h] [-v]

ARGUMENTS
  [PLUGIN...]  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ aet plugins unlink
  $ aet plugins remove

EXAMPLES
  $ aet plugins unlink myplugin
```

## `aet plugins update`

Update installed plugins.

```
USAGE
  $ aet plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/5.5.2/src/commands/plugins/update.ts)_
<!-- commandsstop -->
