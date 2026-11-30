import {type CommandResult} from '../../../lib/base-command.js'
import {AliExpressCommand} from '../../../lib/aliexpress/aliexpress-command.js'

export default class AuthTokenRefresh extends AliExpressCommand {
  static description = '刷新当前配置档案的速卖通 access token'
  static examples = ['<%= config.bin %> <%= command.id %>']

  public async run(): Promise<CommandResult> {
    await this.parse(AuthTokenRefresh)
    const auth = this.getAliExpressAuth()
    if (!auth.refreshToken) {
      this.error('当前配置档案缺少 refresh token, 请先执行 aet auth token generate 或 aet config set-auth')
    }

    const client = this.createTokenClient()
    const token = await this.unwrapResult(client.refreshToken({refresh_token: auth.refreshToken}))
    const result = this.saveToken(token)
    this.log(`已刷新并保存 access token 到配置档案 "${result.profileName}"`)
    return result
  }
}
