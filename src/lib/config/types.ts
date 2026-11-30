// 配置文件类型定义

import type {ConfigFile, NamedProfile} from './config-manager.js'

// 速卖通认证资源: session 对应 SDK 的 access_token
export interface AliExpressAuth {
  appKey: string
  appSecret: string
  expireTime?: number
  refreshToken?: string
  refreshTokenValidTime?: number
  session?: string
}

export type AliExpressAuthPatch = Partial<AliExpressAuth>

// 单个配置档案: 在通用 NamedProfile 之上扩展本项目的工作参数(工作目录)
export interface Profile extends NamedProfile {
  aliExpressAuth?: AliExpressAuth
  documentsPath?: string
}

// 顶层配置: 通用多档案结构在本项目档案上的特化
export type Config = ConfigFile<Profile>
