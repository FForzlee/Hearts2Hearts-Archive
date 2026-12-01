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

const galleryVariant = { name: 'gallery-720', width: 720, quality: 88 }
const variants = process.argv.includes('--gallery-only') ? [galleryVariant] : [
  { name: '720', width: 720, quality: 88 },
  { name: '1200', width: 1200, quality: 84 },
  galleryVariant,
]

async function writeVariant(sourcePath, outPath, variant) {
  let image = sharp(sourcePath).rotate()
  if (variant === galleryVariant) {
    const ratio = 1.12 // Photo wall card aspect ratio.
    const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
    const { width, height, channels } = info
    const cropWidth = Math.min(width, Math.round(height * ratio))
    const cropHeight = Math.min(height, Math.round(width / ratio))
    image = sharp(data, { raw: { width, height, channels } }).extract({
      left: Math.round((width - cropWidth) / 2),
      top: Math.round((height - cropHeight) * 0.22), // Match the photo wall's object-position.
      width: cropWidth,
      height: cropHeight,
    })
  }
  await image.resize({ width: variant.width, withoutEnlargement: true })
    .webp({ quality: variant.quality, effort: 5, smartSubsample: variant === galleryVariant })
    .toFile(outPath)
}

async function main() {
  for (const variant of variants) {
    await fs.mkdir(path.join(mediaDir, 'members', variant.name), { recursive: true })
  }

  let totalSourceBytes = 0
  const totalVariantBytes = Object.fromEntries(variants.map(({ name }) => [name, 0]))

  for (const set of photoSets) {
    let setSourceBytes = 0
    const setVariantBytes = Object.fromEntries(variants.map(({ name }) => [name, 0]))

    for (const memberId of memberIds) {
      const baseName = `${set.prefix}${memberId}`
      const sourcePath = path.join(mediaDir, `${baseName}.${set.ext}`)
      const sourceStat = await fs.stat(sourcePath)
      setSourceBytes += sourceStat.size

      for (const variant of variants) {
        const outPath = path.join(mediaDir, 'members', variant.name, `${baseName}.webp`)
        await writeVariant(sourcePath, outPath, variant)
        const outStat = await fs.stat(outPath)
        setVariantBytes[variant.name] += outStat.size
      }
    }

    totalSourceBytes += setSourceBytes
    for (const { name } of variants) totalVariantBytes[name] += setVariantBytes[name]

    console.log(
      `${set.id.padEnd(9)} | orig ${(setSourceBytes / 1024 / 1024).toFixed(2)} MiB` +
      variants.map(({ name }) => ` | ${name} ${(setVariantBytes[name] / 1024).toFixed(1)} KiB`).join('')
    )
  }

  console.log(
    `TOTAL     | orig ${(totalSourceBytes / 1024 / 1024).toFixed(2)} MiB` +
    variants.map(({ name }) => ` | ${name} ${(totalVariantBytes[name] / 1024 / 1024).toFixed(2)} MiB`).join('')
  )

  const otherThumbnails = [
    'debut-group', 'group', 'rude-group', 'fancam-jiwoo', 'fancam-carmen',
    'chase', 'style', 'pretty', 'focus', 'focus-remixes', 'chase-remixes',
    'rude', 'rude-jp', 'rude-remixes', 'lemon', 'iconic', 'iconic-kr',
  ]
  const thumbnailDir = path.join(mediaDir, 'thumbs', '720')
  await fs.mkdir(thumbnailDir, { recursive: true })
  for (const name of otherThumbnails) {
    await sharp(path.join(mediaDir, `${name}.jpg`)).rotate().resize({ width: 720 })
      .webp({ quality: 88, effort: 5, smartSubsample: true })
      .toFile(path.join(thumbnailDir, `${name}.webp`))
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
