import { readFileSync } from 'node:fs'
import { evaluatePluginCompatibility } from '@deepseek-ai/dsh-app-boot'
import { describe, expect, it } from 'vitest'

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const DSH_RANGE = '^0.2.3-alpha.2 || ^0.3.0-rc.1'

describe('DSH installation compatibility', () => {
  it.each(['0.2.3-alpha.2', '0.2.3-alpha.4', '0.3.0-rc.1', '0.3.0-rc.2', '0.3.0', '0.3.4'])('admits DSH %s without exemptions', (version) => {
    expect(evaluatePluginCompatibility(manifest, {}, version)).toBeUndefined()
  })

  it.each(['0.1.7-rc.2', '0.2.0-rc.2', '0.2.2-rc.5', '0.2.3-alpha.1', '0.3.0-alpha.1', '0.4.0'])('rejects unverified DSH %s', (version) => {
    expect(evaluatePluginCompatibility(manifest, {}, version)).toMatchObject({
      runtimeVersion: version,
      exempted: false,
      requirements: { 'engines.dsh': DSH_RANGE },
    })
  })

  it('decides through engines.dsh alone, so stale DSH peer ranges cannot reject the runtime', () => {
    const peerDependencies = Object.fromEntries(Object.entries(manifest.peerDependencies).map(([name, range]) => [
      name, name.startsWith('@deepseek-ai/dsh-') ? '^0.1.7-rc.2' : range,
    ]))
    expect(evaluatePluginCompatibility({ ...manifest, peerDependencies }, {}, '0.3.0-rc.1')).toBeUndefined()
  })
})
