import {AffiliateClient, DropshipperClient, type Result} from 'ae_sdk'

import {BaseCommand} from '../base-command.js'
import {type AliExpressAuth, ToolConfigManager} from '../config/index.js'

interface AliExpressToken {
  access_token: string
  expire_time: number
  refresh_token: string
  refresh_token_valid_time: number
}

interface TokenSaveResult {
  expireTime: number
  profileName: string
  refreshTokenValidTime: number
}

// 共享认证、SDK 响应和 Token 持久化逻辑, 子类只实现具体业务调用
export abstract class AliExpressCommand extends BaseCommand {
  protected createAffiliateClient(): AffiliateClient {
    const auth = this.getAliExpressAuth(true)
    return new AffiliateClient({
      app_key: auth.appKey,
      app_secret: auth.appSecret,
      session: auth.session ?? '',
    })
  }

  protected createDropshipperClient(): DropshipperClient {
    const auth = this.getAliExpressAuth(true)
    return new DropshipperClient({
      app_key: auth.appKey,
      app_secret: auth.appSecret,
      session: auth.session ?? '',
    })
  }

  // ae_sdk 0.6.0 未导出 AESystemClient, 业务 Client 同样继承 Token 方法
  protected createTokenClient(): DropshipperClient {
    const auth = this.getAliExpressAuth()
    return new DropshipperClient({
      app_key: auth.appKey,
      app_secret: auth.appSecret,
      session: auth.session ?? '',
    })
  }

  protected getAliExpressAuth(requireSession = false): AliExpressAuth {
    const configManager = ToolConfigManager.fromConfigDir(this.config.configDir)
    const auth = configManager.getCurrentProfile()?.aliExpressAuth
    if (!auth?.appKey || !auth.appSecret || (requireSession && !auth.session)) {
      this.error('当前配置档案缺少完整的速卖通认证信息, 请先执行 aet config set-auth')
    }
    return auth
  }

  protected saveToken(token: AliExpressToken): TokenSaveResult {
    const configManager = ToolConfigManager.fromConfigDir(this.config.configDir)
    const result = configManager.updateAliExpressAuth({
      expireTime: token.expire_time,
      refreshToken: token.refresh_token,
      refreshTokenValidTime: token.refresh_token_valid_time,
      session: token.access_token,
    })
    return {
      expireTime: token.expire_time,
      profileName: result.profileName,
      refreshTokenValidTime: token.refresh_token_valid_time,
    }
  }

  protected async unwrapResult<T>(resultPromise: Result<T>): Promise<T> {
    const result = await resultPromise
    if (result.ok) return result.data

    const errorDetails = [result.message]
    if (result.error_response?.msg) errorDetails.push(result.error_response.msg)
    if (result.error_response?.sub_msg) errorDetails.push(result.error_response.sub_msg)
    if (result.error_response?.code) errorDetails.push(`code=${result.error_response.code}`)
    if (result.error_response?.sub_code) errorDetails.push(`sub_code=${result.error_response.sub_code}`)
    if (result.request_id) errorDetails.push(`request_id=${result.request_id}`)
    this.error(errorDetails.join('; '))
  }
}
