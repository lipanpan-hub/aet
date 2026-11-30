import {existsSync} from 'node:fs'
import {stringify} from 'yaml'

import {BaseCommand, type CommandResult} from '../../lib/base-command.js'
import {type Config, ToolConfigManager} from '../../lib/config/index.js'

// --json 模式下 data 字段的结构
export interface ConfigShowResult {
  // 配置文件不存在时为 null
  config: Config | null
  configPath: string
}

// 展示配置时隐藏所有档案中的敏感认证值
function redactConfig(config: Config | null): Config | null {
  if (!config) return null

  return {
    ...config,
    profiles: config.profiles.map((profile) => {
      if (!profile.aliExpressAuth) return profile

      const aliExpressAuth = {...profile.aliExpressAuth}
      if (aliExpressAuth.appSecret) aliExpressAuth.appSecret = '[redacted]'
      if (aliExpressAuth.refreshToken) aliExpressAuth.refreshToken = '[redacted]'
      if (aliExpressAuth.session) aliExpressAuth.session = '[redacted]'
      return {...profile, aliExpressAuth}
    }),
  }
}

export default class ConfigShow extends BaseCommand {
  static aliases = ['cf:ls', 'cf:show']
  static description = '列出所有的配置'
  static examples = ['<%= config.bin %> <%= command.id %>']

  public async run(): Promise<CommandResult> {
    await this.parse(ConfigShow)
    const configManager = ToolConfigManager.fromConfigDir(this.config.configDir)
    const configPath = configManager.getConfigPath()
    this.log(`配置文件路径: ${configPath}`)

    if (!existsSync(configPath)) {
      this.log('配置文件不存在')
      return {config: null, configPath}
    }

    const config = configManager.readConfig()
    const redactedConfig = redactConfig(config)
    this.log(stringify(redactedConfig))
    return {config: redactedConfig, configPath}
  }
}
