import {Flags} from '@oclif/core'

import {BaseCommand, type CommandResult} from '../../lib/base-command.js'
import {type AliExpressAuthPatch, ToolConfigManager} from '../../lib/config/index.js'

export default class ConfigSetAuth extends BaseCommand {
  static description = '保存或更新当前配置档案的速卖通认证资源'

  static examples = [
    '<%= config.bin %> <%= command.id %> --app-key <app-key> --app-secret <app-secret>',
    '<%= config.bin %> <%= command.id %> --session <access-token> --refresh-token <refresh-token>',
  ]

  static flags = {
    'app-key': Flags.string({description: '速卖通应用的 app_key'}),
    'app-secret': Flags.string({description: '速卖通应用的 app_secret'}),
    'refresh-token': Flags.string({description: '用于刷新 access token 的 refresh token'}),
    session: Flags.string({description: '速卖通授权流程取得的 access token'}),
  }

  public async run(): Promise<CommandResult> {
    const {flags} = await this.parse(ConfigSetAuth)
    const authPatch: AliExpressAuthPatch = {}

    if (flags['app-key'] !== undefined) authPatch.appKey = flags['app-key']
    if (flags['app-secret'] !== undefined) authPatch.appSecret = flags['app-secret']
    if (flags['refresh-token'] !== undefined) authPatch.refreshToken = flags['refresh-token']
    if (flags.session !== undefined) authPatch.session = flags.session

    if (Object.keys(authPatch).length === 0) {
      this.error('请至少提供一个认证选项: --app-key, --app-secret, --session, --refresh-token')
    }

    const configManager = ToolConfigManager.fromConfigDir(this.config.configDir)
    const result = configManager.updateAliExpressAuth(authPatch)
    this.log(`已更新配置档案 "${result.profileName}" 的认证字段: ${result.updatedFields.join(', ')}`)
    return result
  }
}
