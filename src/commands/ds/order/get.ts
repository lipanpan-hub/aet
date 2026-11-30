import {Args} from '@oclif/core'
import {stringify} from 'yaml'

import {AliExpressCommand} from '../../../lib/aliexpress/aliexpress-command.js'
import {type CommandResult} from '../../../lib/base-command.js'

export default class DsOrderGet extends AliExpressCommand {
  static description = '查询 Dropshipping 订单详情'
  static examples = ['<%= config.bin %> <%= command.id %> 1234567890']

  static args = {
    orderId: Args.integer({description: '订单 ID', required: true}),
  }

  public async run(): Promise<CommandResult> {
    const {args} = await this.parse(DsOrderGet)
    const client = this.createDropshipperClient()
    const order = await this.unwrapResult(client.orderDetails({order_id: args.orderId}))
    this.log(stringify(order))
    return order
  }
}
