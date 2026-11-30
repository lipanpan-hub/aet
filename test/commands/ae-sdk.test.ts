import {runCommand} from '@oclif/test'
import {expect} from 'chai'
import {mkdtempSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

import {ToolConfigManager} from '../../src/lib/config/index.js'

describe('ae_sdk commands', () => {
  const originalConfigDir = process.env.AET_CONFIG_DIR
  const originalFetch = globalThis.fetch
  let apiResponse: unknown
  let configDir: string
  let configManager: ToolConfigManager
  let requestedUrls: string[]

  beforeEach(() => {
    configDir = mkdtempSync(join(tmpdir(), 'aet-sdk-test-'))
    process.env.AET_CONFIG_DIR = configDir
    configManager = ToolConfigManager.fromConfigDir(configDir)
    configManager.upsertProfile({
      aliExpressAuth: {
        appKey: 'test-app-key',
        appSecret: 'test-app-secret',
        refreshToken: 'old-refresh-token',
        session: 'test-session',
      },
      documentsPath: join(configDir, 'documents'),
      name: 'default',
    }, true)

    requestedUrls = []
    apiResponse = {}
    globalThis.fetch = (async (input: string | URL | Request) => {
      requestedUrls.push(String(input))
      return new Response(JSON.stringify(apiResponse), {
        headers: {'Content-Type': 'application/json'},
        status: 200,
      })
    }) as typeof fetch
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    process.exitCode = undefined
    if (originalConfigDir === undefined) delete process.env.AET_CONFIG_DIR
    else process.env.AET_CONFIG_DIR = originalConfigDir
    rmSync(configDir, {force: true, recursive: true})
  })

  it('查询 DS 商品并映射商品参数', async () => {
    apiResponse = {aliexpress_ds_product_get_response: {result: {product_id: 123}}}

    const {error, stdout} = await runCommand([
      'ds product get 123',
      '--ship-to-country US',
      '--target-currency USD',
      '--target-language EN',
    ])

    expect(error).to.equal(undefined)
    const url = new URL(requestedUrls[0])
    expect(url.searchParams.get('method')).to.equal('aliexpress.ds.product.get')
    expect(url.searchParams.get('product_id')).to.equal('123')
    expect(url.searchParams.get('ship_to_country')).to.equal('US')
    expect(stdout).to.include('product_id: 123')
  })

  it('查询 DS 订单并映射订单 ID', async () => {
    apiResponse = {aliexpress_trade_ds_order_get_response: {result: {order_status: 'FINISH'}}}

    const {error} = await runCommand('ds order get 456')

    expect(error).to.equal(undefined)
    const url = new URL(requestedUrls[0])
    expect(url.searchParams.get('method')).to.equal('aliexpress.trade.ds.order.get')
    expect(url.searchParams.get('order_id')).to.equal('456')
  })

  it('计算运费并序列化 SDK 要求的嵌套参数', async () => {
    apiResponse = {
      aliexpress_logistics_buyer_freight_calculate_response: {
        result: {aeop_freight_calculate_result_for_buyer_d_t_o_list: [], success: true},
      },
    }

    const {error} = await runCommand([
      'ds shipping calculate 123',
      '--country-code US',
      '--send-goods-country-code CN',
      '--product-num 2',
      '--price 10.50',
    ])

    expect(error).to.equal(undefined)
    const url = new URL(requestedUrls[0])
    const shippingParams = JSON.parse(url.searchParams.get('param_aeop_freight_calculate_for_buyer_d_t_o') ?? '{}') as unknown
    expect(shippingParams).to.deep.include({country_code: 'US', price: '10.50', product_id: 123, product_num: 2})
  })

  it('运费业务失败时返回错误', async () => {
    apiResponse = {
      aliexpress_logistics_buyer_freight_calculate_response: {
        result: {error_desc: 'destination unsupported', success: false},
      },
    }

    const {error} = await runCommand('ds shipping calculate 123 --country-code US --send-goods-country-code CN')

    expect(error?.message).to.include('destination unsupported')
  })

  it('搜索联盟商品并转换分页参数', async () => {
    apiResponse = {aliexpress_affiliate_product_query_response: {resp_result: {result: {products: []}}}}

    const {error} = await runCommand([
      'affiliate product search earbuds',
      '--page-no 2',
      '--page-size 30',
      '--tracking-id tracking',
      '--sort SALE_PRICE_ASC',
    ])

    expect(error).to.equal(undefined)
    const url = new URL(requestedUrls[0])
    expect(url.searchParams.get('method')).to.equal('aliexpress.affiliate.product.query')
    expect(url.searchParams.get('keywords')).to.equal('earbuds')
    expect(url.searchParams.get('page_no')).to.equal('2')
    expect(url.searchParams.get('page_size')).to.equal('30')
    expect(url.searchParams.get('tracking_id')).to.equal('tracking')
  })

  it('SDK 错误统一转换为命令错误', async () => {
    apiResponse = {error_response: {code: '500', msg: 'api failed', request_id: 'request-1'}}

    const {error} = await runCommand('ds product get 123')

    expect(error?.message).to.include('api failed')
    expect(error?.message).to.include('code=500')
  })

  it('生成 Token 成功后保存但不输出 Token', async () => {
    apiResponse = {
      access_token: 'new-access-token',
      expire_time: 1000,
      refresh_token: 'new-refresh-token',
      refresh_token_valid_time: 2000,
    }

    const {error, stdout} = await runCommand('auth token generate --code authorization-code')

    expect(error).to.equal(undefined)
    expect(new URL(requestedUrls[0]).pathname).to.match(/\/auth\/token\/create$/)
    expect(new URL(requestedUrls[0]).searchParams.get('code')).to.equal('authorization-code')
    expect(configManager.getCurrentProfile()?.aliExpressAuth).to.include({
      expireTime: 1000,
      refreshToken: 'new-refresh-token',
      refreshTokenValidTime: 2000,
      session: 'new-access-token',
    })
    expect(stdout).to.not.include('new-access-token')
    expect(stdout).to.not.include('new-refresh-token')
  })

  it('刷新 Token 使用已有 refresh token 并保存新值', async () => {
    apiResponse = {
      access_token: 'refreshed-access-token',
      expire_time: 3000,
      refresh_token: 'refreshed-refresh-token',
      refresh_token_valid_time: 4000,
    }

    const {error, stdout} = await runCommand('auth token refresh')

    expect(error).to.equal(undefined)
    const url = new URL(requestedUrls[0])
    expect(url.pathname).to.match(/\/auth\/token\/refresh$/)
    expect(url.searchParams.get('refresh_token')).to.equal('old-refresh-token')
    expect(configManager.getCurrentProfile()?.aliExpressAuth?.session).to.equal('refreshed-access-token')
    expect(stdout).to.not.include('refreshed-access-token')
    expect(stdout).to.not.include('refreshed-refresh-token')
  })
})
