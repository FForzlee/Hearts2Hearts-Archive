import { useEffect, useState } from 'react'
import { Download, FileUp } from 'lucide-react'
import { downloadBackup, readBackup } from './backup'
import { readEntries, restoreCollection } from './collection'
import { Heading, Modal } from './ui'

export function BackupPage() {
  const [preview, setPreview] = useState<Awaited<ReturnType<typeof readBackup>> | null>(null)
  const [mode, setMode] = useState<'merge' | 'replace'>('merge')
  const [confirm, setConfirm] = useState(false)
  const [localCount, setLocalCount] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    readEntries().then((entries) => setLocalCount(entries.length)).catch(() => setError('无法读取此浏览器的本地收藏。'))
  }, [])

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    setMessage('')
    try { await action() } catch (problem) { setError(problem instanceof Error ? problem.message : '操作失败，请检查浏览器的存储空间后重试。') }
    finally { setBusy(false) }
  }

  function restore() {
    if (!preview) return
    void run(async () => {
      const count = await restoreCollection(preview.entries, preview.rewatch, mode)
      setPreview(null)
      setConfirm(false)
      setMessage(mode === 'replace' ? `恢复完成，现有 ${count} 项收藏。` : `合并完成，添加了 ${count} 项收藏。`)
      readEntries().then((entries) => setLocalCount(entries.length)).catch(() => setLocalCount(null))
    })
  }

  return <section className="interior-page">
    <Heading label="收藏管理" heading="h1">Collection <i>Backup</i></Heading>
    <p className="page-description">把直拍、照片、原图、备注和「最近重温」一起备份到本机。</p>
    <div className="backup-grid">
      <section className="backup-panel"><Download size={23} aria-hidden="true" /><h2>导出收藏</h2>
        <p>{localCount === null ? '将本地收藏保存为 JSON 文件。' : `此浏览器中有 ${localCount} 项收藏。`}</p>
        <button type="button" className="button primary" disabled={busy || localCount === null} onClick={() => void run(async () => { await downloadBackup(); setMessage('已开始下载备份。') })}>下载备份</button>
      </section>
      <section className="backup-panel"><FileUp size={23} aria-hidden="true" /><h2>导入备份</h2><p>选择本站导出的 JSON 文件。文件验证后可以预览收藏。</p>
        <label className="backup-file">选择备份文件<input type="file" accept=".json,application/json" disabled={busy} onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ''
          if (file) void run(async () => { setPreview(null); setMode('merge'); setPreview(await readBackup(file)) })
        }} /></label>
      </section>
    </div>
    {!confirm && error && <p role="alert" className="error-message">{error}</p>}
    {message && <p role="status" className="storage-note">{message}</p>}
    {preview && <section className="backup-panel backup-preview">
      <h2>备份预览</h2>
      <p>{new Date(preview.exportedAt).toLocaleString('zh-CN')} · {preview.entries.filter((entry) => entry.kind === 'fancam').length} 条直拍 · {preview.entries.filter((entry) => entry.kind === 'photo').length} 张照片</p>
      <ul>{preview.entries.slice(0, 5).map((entry) => <li key={entry.id}>{entry.title}</li>)}</ul>
      {preview.entries.length > 5 && <p>另有 {preview.entries.length - 5} 项</p>}
      <fieldset className="backup-modes">
        <legend>恢复方式</legend>
        <label><input type="radio" name="mode" checked={mode === 'merge'} onChange={() => setMode('merge')} /> 合并，保留本地已有条目与重温设置</label>
        <label><input type="radio" name="mode" checked={mode === 'replace'} onChange={() => setMode('replace')} /> 替换本地收藏和「最近重温」</label>
      </fieldset>
      <div className="hero-actions"><button className="button primary" type="button" disabled={busy} onClick={() => mode === 'replace' ? setConfirm(true) : restore()}>{mode === 'merge' ? '合并收藏' : '继续替换'}</button><button className="button secondary" type="button" disabled={busy} onClick={() => setPreview(null)}>取消导入</button></div>
    </section>}
    {confirm && <Modal title="替换本地收藏？" onClose={() => { if (!busy) setConfirm(false) }}>
      <p>当前浏览器中的收藏和「最近重温」将被备份中的内容替换。可先取消并下载当前备份。</p>
      {error && <p role="alert" className="error-message">{error}</p>}
      <div className="form-actions"><button className="button secondary" disabled={busy} onClick={() => setConfirm(false)}>取消</button><button className="button danger" disabled={busy} onClick={restore}>确认替换</button></div>
    </Modal>}
  </section>
}
