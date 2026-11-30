import {Args, Flags} from '@oclif/core'
import {type AE_Currency, type AE_Language, type AE_Sort_Filter} from 'ae_sdk'
import {stringify} from 'yaml'

import {AliExpressCommand} from '../../../lib/aliexpress/aliexpress-command.js'
import {type CommandResult} from '../../../lib/base-command.js'

export default class AffiliateProductSearch extends AliExpressCommand {
  static description = '搜索可推广的速卖通联盟商品'

  static examples = [
    '<%= config.bin %> <%= command.id %> "wireless earbuds" --ship-to-country US --target-currency USD',
  ]

  static args = {
    keywords: Args.string({description: '商品搜索关键词', required: true}),
  }

  static flags = {
    'category-ids': Flags.string({description: '逗号分隔的分类 ID 列表'}),
    'page-no': Flags.integer({default: 1, description: '页码'}),
    'page-size': Flags.integer({default: 20, description: '每页数量, 1-50'}),
    'ship-to-country': Flags.string({description: '目的国家代码, 例如 US'}),
    'sort': Flags.string({
      description: '排序方式',
      options: ['SALE_PRICE_ASC', 'SALE_PRICE_DESC', 'LAST_VOLUME_ASC', 'LAST_VOLUME_DESC'],
    }),
    'target-currency': Flags.string({description: '目标币种, 例如 USD'}),
    'target-language': Flags.string({description: '目标语言, 例如 EN'}),
    'tracking-id': Flags.string({description: '联盟 tracking ID'}),
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(AffiliateProductSearch)
    if ((flags['page-size'] < 1) || (flags['page-size'] > 50)) {
      this.error('--page-size 必须在 1-50 之间')
    }

    const client = this.createAffiliateClient()
    const products = await this.unwrapResult(client.queryProducts({
      category_ids: flags['category-ids'],
      keywords: args.keywords,
      page_no: String(flags['page-no']),
      page_size: String(flags['page-size']),
      ship_to_country: flags['ship-to-country'],
      sort: flags.sort as AE_Sort_Filter | undefined,
      target_currency: flags['target-currency'] as AE_Currency | undefined,
      target_language: flags['target-language'] as AE_Language | undefined,
      tracking_id: flags['tracking-id'],
    }))
    this.log(stringify(products))
    return products
  }
}
