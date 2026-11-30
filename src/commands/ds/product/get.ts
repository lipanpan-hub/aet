import {Args, Flags} from '@oclif/core'
import {type AE_Currency, type AE_Language} from 'ae_sdk'
import {stringify} from 'yaml'

import {AliExpressCommand} from '../../../lib/aliexpress/aliexpress-command.js'
import {type CommandResult} from '../../../lib/base-command.js'

export default class DsProductGet extends AliExpressCommand {
  static description = '查询 Dropshipping 商品详情'

  static examples = [
    '<%= config.bin %> <%= command.id %> 1005004043442825 --ship-to-country US --target-currency USD',
  ]

  static args = {
    productId: Args.integer({description: '商品 ID', required: true}),
  }

  static flags = {
    'ship-to-country': Flags.string({description: '目的国家代码, 例如 US'}),
    'target-currency': Flags.string({description: '目标币种, 例如 USD'}),
    'target-language': Flags.string({description: '目标语言, 例如 EN'}),
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(DsProductGet)
    const client = this.createDropshipperClient()
    const product = await this.unwrapResult(client.productDetails({
      product_id: args.productId,
      ship_to_country: flags['ship-to-country'],
      target_currency: flags['target-currency'] as AE_Currency | undefined,
      target_language: flags['target-language'] as AE_Language | undefined,
    }))
    this.log(stringify(product))
    return product
  }
}
