import pairs from '../tokens/contrast-pairs.json' with { type: 'json' }
import { contrastRatio } from '../app/lib/contrast.ts'
import { looks } from '../app/styles/generated/tokens.ts'

let failures = 0
for (const [look, tokens] of Object.entries(looks)) {
  const colours: Record<string, string> = tokens
  for (const { foreground, background, kind } of pairs) {
    const minimum = kind === 'ui' ? 3 : look.endsWith('hc') ? 7 : 4.5
    const [a, b] = [foreground, background].map((name) => {
      const value = colours[`color-${name}`]
      if (!/^#[0-9a-f]{6}$/i.test(value ?? '')) throw new Error(`${look}: bad colour ${name}`)
      return value
    })
    const ratio = contrastRatio(a, b)
    if (ratio < minimum) {
      failures++
      console.error(`✗ ${look}: ${foreground} on ${background} is ${ratio.toFixed(2)}, needs ${minimum}`)
    }
  }
}
console.log(`${pairs.length} pairs × 4 looks checked, ${failures} failed`)
process.exitCode = failures ? 1 : 0
