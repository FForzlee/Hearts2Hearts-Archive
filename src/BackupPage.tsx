import { useEffect, useState } from 'react'
import { Download, FileUp } from 'lucide-react'
import { downloadBackup, planBackupRestore, previewBackup, readBackup, type BackupPreview, type RestoreMode } from './backup'
import { CollectionChangedError, countPresets, readEntries, restoreCollection, type CollectionKind, type Entry, type Rewatch } from './collection'
import { CollectionImage, Heading, Modal } from './ui'

function RewatchDescription({ rewatch, entries }: { rewatch: Rewatch; entries: Entry[] }) {
  function title(id: string, kind: CollectionKind) {
    return id ? entries.find((entry) => entry.id === id && entry.kind === kind)?.title ?? `引用 ${id}（当前列表中缺失）` : '未选择'
  }
  return <dl className="backup-differences">
    <div><dt>直拍</dt><dd>{title(rewatch.fancamId, 'fancam')}</dd></div>
    <div><dt>照片</dt><dd>{title(rewatch.photoId, 'photo')}</dd></div>
    <div><dt>一句推荐</dt><dd>{rewatch.note || '（空）'}</dd></div>
  </dl>
}

export function BackupPage() {
  const [preview, setPreview] = useState<BackupPreview | null>(null)
  const [mode, setMode] = useState<RestoreMode>('merge')
  const [useBackupEntries, setUseBackupEntries] = useState<ReadonlySet<string>>(new Set())
  const [useBackupRewatch, setUseBackupRewatch] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [localCount, setLocalCount] = useState<{ total: number; preset: number } | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const plan = preview && planBackupRestore(preview, mode, useBackupEntries, useBackupRewatch)
  const automaticCount = preview?.changes.filter(({ automatic }) => automatic).length ?? 0

  async function updateLocalCount() {
    const entries = await readEntries()
    setLocalCount({ total: entries.length, preset: countPresets(entries) })
  }

  useEffect(() => {
    updateLocalCount().catch(() => setError('无法读取此浏览器的本地收藏。'))
  }, [])

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    setMessage('')
    try { await action() } catch (problem) { setError(problem instanceof Error ? problem.message : '操作失败，请检查浏览器的存储空间后重试。') }
    finally { setBusy(false) }
  }

  function restore() {
    if (!preview || !plan) return
    void run(async () => {
      try {
        await restoreCollection(plan.write)
      } catch (problem) {
        if (problem instanceof CollectionChangedError) {
          setConfirm(false)
          const refreshed = await previewBackup(preview.backup)
          setPreview(refreshed)
          setUseBackupEntries(new Set())
          setUseBackupRewatch(false)
          setLocalCount({ total: refreshed.local.entries.length, preset: countPresets(refreshed.local.entries) })
        }
        throw problem
      }
      setPreview(null)
      setConfirm(false)
      const changes = `新增 ${plan.added} 项，更新 ${plan.updated} 项`
      const rewatch = plan.rewatchChanged ? '「最近重温」已更新。' : ''
      setMessage(mode === 'replace'
        ? `替换完成，现有 ${plan.write.entries.length} 项收藏（${changes}，移除 ${plan.removed} 项）。${rewatch}`
        : `${mode === 'migrate' ? '迁移' : '合并'}完成，${changes}，保留本地差异 ${plan.retained} 项。${rewatch}`)
      updateLocalCount().catch(() => setLocalCount(null))
    })
  }

  return <section className="interior-page">
    <Heading label="收藏备份" heading="h1" chineseFirst>Collection <i>Backup</i></Heading>
    <p className="page-description">把直拍、照片、原图、备注和「最近重温」一起备份到本机。</p>
    <div className="backup-grid">
      <section className="backup-panel"><Download size={23} aria-hidden="true" /><h2>导出收藏</h2>
        <p>{localCount === null ? '将本地收藏保存为 JSON 文件。' : `此浏览器中有 ${localCount.total} 项收藏 · 预置 ${localCount.preset} · 个人新增 ${localCount.total - localCount.preset}`}</p>
        <button type="button" className="button primary" disabled={busy || localCount === null} onClick={() => void run(async () => { await downloadBackup(); setMessage('已开始下载备份。') })}>下载备份</button>
      </section>
      <section className="backup-panel"><FileUp size={23} aria-hidden="true" /><h2>导入备份</h2><p>选择本站导出的 JSON 文件。文件验证后可以预览收藏。</p>
        <label className="backup-file">选择备份文件<input type="file" accept=".json,application/json" disabled={busy} onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ''
          if (file) void run(async () => {
            setPreview(null)
            setMode('merge')
            setUseBackupEntries(new Set())
            setUseBackupRewatch(false)
            setPreview(await previewBackup(await readBackup(file)))
          })
        }} /></label>
      </section>
    </div>
    {!confirm && error && <p role="alert" className="error-message">{error}</p>}
    {message && <p role="status" className="storage-note">{message}</p>}
    {preview && plan && <section className="backup-panel backup-preview">
      <h2>备份预览</h2>
      <p>{new Date(preview.backup.exportedAt).toLocaleString('zh-CN')} · {preview.backup.entries.filter((entry) => entry.kind === 'fancam').length} 条直拍 · {preview.backup.entries.filter((entry) => entry.kind === 'photo').length} 张照片</p>
      <p className="backup-comparison">新增 {preview.added.length} · 相同 {preview.same} · 同 ID 有差异 {preview.changes.length}</p>
      <fieldset className="backup-modes" disabled={busy}>
        <legend>恢复方式</legend>
        <label><input type="radio" name="mode" checked={mode === 'merge'} onChange={() => setMode('merge')} /> 合并，保留本地已有条目与重温设置</label>
        <label><input type="radio" name="mode" checked={mode === 'migrate'} onChange={() => setMode('migrate')} /> 换设备迁移，恢复预置条目里的个人设置并处理冲突</label>
        <label><input type="radio" name="mode" checked={mode === 'replace'} onChange={() => setMode('replace')} /> 替换本地收藏和「最近重温」</label>
      </fieldset>
      {mode === 'migrate' && preview.changes.length > 0 && <div className="backup-conflicts">
        <p>自动更新 {automaticCount} 项未编辑的预置条目。其余差异默认保留本地，可逐项改用备份版本。</p>
        {preview.changes.map(({ local, incoming, differences, imageChanged, automatic }) => <details className="backup-conflict" key={incoming.id}>
          <summary>{local.title} · {automatic ? '自动更新' : useBackupEntries.has(incoming.id) ? '使用备份' : '保留本地'}</summary>
          <dl className="backup-differences">
            {differences.map(({ label, local, backup }) => <div key={label}><dt>{label}</dt><dd>本地 · {local}</dd><dd>备份 · {backup}</dd></div>)}
          </dl>
          {imageChanged && <div className="backup-conflict-images">
            {local.imageFile && <figure><CollectionImage entry={local} size="thumb" /><figcaption>本地上传</figcaption></figure>}
            {incoming.imageFile && <figure><CollectionImage entry={incoming} size="thumb" /><figcaption>备份上传</figcaption></figure>}
          </div>}
          {!automatic && <label className="check-row"><input type="checkbox" disabled={busy} checked={useBackupEntries.has(incoming.id)} onChange={(event) => {
            const next = new Set(useBackupEntries)
            if (event.target.checked) next.add(incoming.id)
            else next.delete(incoming.id)
            setUseBackupEntries(next)
          }} /> 使用备份版本</label>}
        </details>)}
      </div>}
      {mode === 'migrate' && preview.rewatchConflict && preview.local.rewatch && <details className="backup-conflict">
        <summary>最近重温 · {useBackupRewatch ? '使用备份' : '保留本地'}</summary>
        <p>本地</p><RewatchDescription rewatch={preview.local.rewatch} entries={preview.local.entries} />
        <p>备份</p><RewatchDescription rewatch={preview.backup.rewatch} entries={preview.backup.entries} />
        <label className="check-row"><input type="checkbox" disabled={busy} checked={useBackupRewatch} onChange={(event) => setUseBackupRewatch(event.target.checked)} /> 使用备份的「最近重温」</label>
      </details>}
      <p className="backup-plan" aria-live="polite">将新增 {plan.added} 项，更新 {plan.updated} 项{mode === 'replace' ? `，移除 ${plan.removed} 项` : `，保留本地差异 ${plan.retained} 项`}。{plan.rewatchChanged && '将更新「最近重温」。'}</p>
      {plan.droppedReferences > 0 && <p>恢复后有 {plan.droppedReferences} 个重温引用找不到对应类别的收藏，将清除这些引用。</p>}
      <div className="hero-actions"><button className="button primary" type="button" disabled={busy} onClick={() => mode === 'replace' ? setConfirm(true) : restore()}>{mode === 'migrate' ? '迁移收藏' : mode === 'merge' ? '合并收藏' : '继续替换'}</button><button className="button secondary" type="button" disabled={busy} onClick={() => setPreview(null)}>取消导入</button></div>
    </section>}
    {confirm && <Modal title="替换本地收藏？" onClose={() => { if (!busy) setConfirm(false) }}>
      <p>当前浏览器中的收藏和「最近重温」将被备份中的内容替换。可先取消并下载当前备份。</p>
      {error && <p role="alert" className="error-message">{error}</p>}
      <div className="form-actions"><button className="button secondary" disabled={busy} onClick={() => setConfirm(false)}>取消</button><button className="button danger" disabled={busy} onClick={restore}>确认替换</button></div>
    </Modal>}
  </section>
}
