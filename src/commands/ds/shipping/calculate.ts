import {Args, Flags} from '@oclif/core'
import {type AE_Currency} from 'ae_sdk'
import {stringify} from 'yaml'

import {AliExpressCommand} from '../../../lib/aliexpress/aliexpress-command.js'
import {type CommandResult} from '../../../lib/base-command.js'

export default class DsShippingCalculate extends AliExpressCommand {
  static description = '计算 Dropshipping 商品运费'

  static examples = [
    '<%= config.bin %> <%= command.id %> 1005004043442825 --country-code US --send-goods-country-code CN',
  ]

  static args = {
    productId: Args.integer({description: '商品 ID', required: true}),
  }

  static flags = {
    'city-code': Flags.string({description: '目的城市代码'}),
    'country-code': Flags.string({description: '目的国家代码, 例如 US', required: true}),
    'price': Flags.string({description: '商品价格, 保持字符串以避免浮点精度转换'}),
    'price-currency': Flags.string({description: '商品价格币种, 例如 USD'}),
    'product-num': Flags.integer({default: 1, description: '商品数量'}),
    'province-code': Flags.string({description: '目的省份代码'}),
    'send-goods-country-code': Flags.string({description: '发货国家代码, 例如 CN', required: true}),
    'sku-id': Flags.string({description: '商品 SKU ID'}),
  }

  public async run(): Promise<CommandResult> {
    const {args, flags} = await this.parse(DsShippingCalculate)
    const client = this.createDropshipperClient()
    const shipping = await this.unwrapResult(client.shippingInfo({
      city_code: flags['city-code'],
      country_code: flags['country-code'],
      price: flags.price,
      price_currency: flags['price-currency'] as AE_Currency | undefined,
      product_id: args.productId,
      product_num: flags['product-num'],
      province_code: flags['province-code'],
      send_goods_country_code: flags['send-goods-country-code'],
      sku_id: flags['sku-id'],
    }))

    const result = shipping.aliexpress_logistics_buyer_freight_calculate_response.result
    if (!result.success) this.error(`运费计算失败: ${result.error_desc}`)

    this.log(stringify(shipping))
    return shipping
  }
}
