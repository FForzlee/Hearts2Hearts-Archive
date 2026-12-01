import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const mediaDir = path.join(rootDir, 'public', 'media')

const memberIds = ['jiwoo', 'carmen', 'yuha', 'stella', 'juun', 'a-na', 'ian', 'ye-on']
const photoSets = [
  { id: 'official', prefix: '', ext: 'jpg' },
  { id: 'chase', prefix: 'chase-', ext: 'jpg' },
  { id: 'style', prefix: 'style-', ext: 'jpg' },
  { id: 'focus', prefix: 'focus-', ext: 'jpg' },
  { id: 'rude', prefix: 'rude-', ext: 'jpg' },
  { id: 'lemon', prefix: 'lemon-', ext: 'png' },
]

const variants = [
  { name: '480', width: 480, quality: 80 },
  { name: '1200', width: 1200, quality: 84 },
]

async function main() {
  for (const variant of variants) {
    await fs.mkdir(path.join(mediaDir, 'members', variant.name), { recursive: true })
  }

  let totalSourceBytes = 0
  const totalVariantBytes = { '480': 0, '1200': 0 }

  for (const set of photoSets) {
    let setSourceBytes = 0
    const setVariantBytes = { '480': 0, '1200': 0 }

    for (const memberId of memberIds) {
      const baseName = `${set.prefix}${memberId}`
      const sourcePath = path.join(mediaDir, `${baseName}.${set.ext}`)
      const sourceStat = await fs.stat(sourcePath)
      setSourceBytes += sourceStat.size

      for (const variant of variants) {
        const outPath = path.join(mediaDir, 'members', variant.name, `${baseName}.webp`)
        await sharp(sourcePath)
          .rotate()
          .resize({ width: variant.width, withoutEnlargement: true })
          .webp({ quality: variant.quality, effort: 5 })
          .toFile(outPath)
        const outStat = await fs.stat(outPath)
        setVariantBytes[variant.name] += outStat.size
      }
    }

    totalSourceBytes += setSourceBytes
    totalVariantBytes['480'] += setVariantBytes['480']
    totalVariantBytes['1200'] += setVariantBytes['1200']

    console.log(
      `${set.id.padEnd(9)} | orig ${(setSourceBytes / 1024 / 1024).toFixed(2)} MiB` +
      ` | 480px ${(setVariantBytes['480'] / 1024).toFixed(1)} KiB` +
      ` | 1200px ${(setVariantBytes['1200'] / 1024).toFixed(1)} KiB`
    )
  }

  console.log(
    `TOTAL     | orig ${(totalSourceBytes / 1024 / 1024).toFixed(2)} MiB` +
    ` | 480px ${(totalVariantBytes['480'] / 1024 / 1024).toFixed(2)} MiB` +
    ` | 1200px ${(totalVariantBytes['1200'] / 1024 / 1024).toFixed(2)} MiB`
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
