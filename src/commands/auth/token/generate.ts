import {Flags} from '@oclif/core'

import {type CommandResult} from '../../../lib/base-command.js'
import {AliExpressCommand} from '../../../lib/aliexpress/aliexpress-command.js'

export default class AuthTokenGenerate extends AliExpressCommand {
  static description = '使用授权 code 生成速卖通 access token 并保存到当前配置档案'

  static examples = ['<%= config.bin %> <%= command.id %> --code <authorization-code>']

  static flags = {
    code: Flags.string({description: '速卖通授权流程返回的授权 code', required: true}),
    uuid: Flags.string({description: '授权流程使用的可选 uuid'}),
  }

  public async run(): Promise<CommandResult> {
    const {flags} = await this.parse(AuthTokenGenerate)
    const client = this.createTokenClient()
    const token = await this.unwrapResult(client.generateToken({code: flags.code, uuid: flags.uuid}))
    const result = this.saveToken(token)
    this.log(`已生成并保存 access token 到配置档案 "${result.profileName}"`)
    return result
  }
}
