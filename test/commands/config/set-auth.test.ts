import {runCommand} from '@oclif/test'
import {expect} from 'chai'
import {mkdtempSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

import {ToolConfigManager} from '../../../src/lib/config/index.js'

describe('config auth commands', () => {
  const originalArgv = process.argv
  const originalConfigDir = process.env.AET_CONFIG_DIR
  let configDir: string
  let configManager: ToolConfigManager

  beforeEach(() => {
    configDir = mkdtempSync(join(tmpdir(), 'aet-config-test-'))
    process.env.AET_CONFIG_DIR = configDir
    configManager = ToolConfigManager.fromConfigDir(configDir)
    configManager.upsertProfile({documentsPath: join(configDir, 'documents'), name: 'default'}, true)
  })

  afterEach(() => {
    process.argv = originalArgv
    process.exitCode = undefined
    if (originalConfigDir === undefined) delete process.env.AET_CONFIG_DIR
    else process.env.AET_CONFIG_DIR = originalConfigDir
    rmSync(configDir, {force: true, recursive: true})
  })

  it('首次保存认证资源且不回显敏感值', async () => {
    const {error, stdout} = await runCommand([
      'config set-auth',
      '--app-key test-app-key',
      '--app-secret test-app-secret',
      '--session test-session',
      '--refresh-token test-refresh-token',
    ])

    expect(error).to.equal(undefined)
    const auth = configManager.getCurrentProfile()?.aliExpressAuth
    expect(auth).to.include({
      appKey: 'test-app-key',
      appSecret: 'test-app-secret',
      refreshToken: 'test-refresh-token',
      session: 'test-session',
    })
    expect(stdout).to.not.include('test-app-secret')
    expect(stdout).to.not.include('test-session')
    expect(stdout).to.not.include('test-refresh-token')
  })

  it('局部更新认证资源并保留其他配置', async () => {
    configManager.updateAliExpressAuth({appKey: 'old-key', appSecret: 'old-secret', session: 'old-session'})

    const {error} = await runCommand('config set-auth --session new-session')

    expect(error).to.equal(undefined)
    const profile = configManager.getCurrentProfile()
    expect(profile?.documentsPath).to.equal(join(configDir, 'documents'))
    expect(profile?.aliExpressAuth).to.include({appKey: 'old-key', appSecret: 'old-secret', session: 'new-session'})
  })

  it('首次缺少 app secret 时拒绝保存', async () => {
    const {error} = await runCommand('config set-auth --app-key only-key')

    expect(error?.message).to.include('必须同时提供 app key 和 app secret')
    expect(configManager.getCurrentProfile()?.aliExpressAuth).to.equal(undefined)
  })

  it('config show 普通输出和 JSON 输出均脱敏', async () => {
    configManager.updateAliExpressAuth({
      appKey: 'visible-app-key',
      appSecret: 'hidden-app-secret',
      refreshToken: 'hidden-refresh-token',
      session: 'hidden-session',
    })

    const plainResult = await runCommand('config show')
    expect(plainResult.error).to.equal(undefined)
    expect(plainResult.stdout).to.include('visible-app-key')
    expect(plainResult.stdout).to.not.include('hidden-app-secret')
    expect(plainResult.stdout).to.not.include('hidden-session')
    expect(plainResult.stdout).to.not.include('hidden-refresh-token')

    process.argv = [...originalArgv, '--json']
    const jsonResult = await runCommand('config show --json')
    expect(jsonResult.error).to.equal(undefined)
    const envelope: unknown = JSON.parse(jsonResult.stdout)
    expect(envelope).to.have.nested.property('data.config.profiles[0].aliExpressAuth.appSecret', '[redacted]')
    expect(jsonResult.stdout).to.not.include('hidden-app-secret')
    expect(jsonResult.stdout).to.not.include('hidden-session')
    expect(jsonResult.stdout).to.not.include('hidden-refresh-token')
  })
})
