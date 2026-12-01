import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { ChevronDown, Film, Heart, ImageIcon, Pencil, Pin, Play, Plus, Search, SlidersHorizontal, Trash2, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { displayDate, members, releases } from './data'
import { changeEntry, countPresets, imageTypes, maxImageBytes, readEntries, webUrl, type CollectionKind, type Entry, type MemberId } from './collection'
import { CollectionImage, Heading, Modal, PhotoLightbox } from './ui'

const settings = {
  fancam: { title: '直拍收藏', english: 'Stage', accent: 'Archive', thing: '直拍', description: '把喜欢的舞台链接和观看笔记收进自己的收藏夹。', icon: Film },
  photo: { title: '照片墙', english: 'Photo', accent: 'Wall', thing: '照片', description: '翻看宣传照与成员肖像，也可以上传照片或添加图片链接。', icon: ImageIcon },
}

function MemberSelect({ value, onChange, firstOption }: { value: string; onChange: (value: string) => void; firstOption: string }) {
  return <span className="select-wrap">
    <select aria-label="成员" value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">{firstOption}</option>
      {members.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
    </select>
    <ChevronDown aria-hidden="true" size={16} />
  </span>
}

function EntryEditor({ kind, initial, selectedMember, selectedRelease, onClose, onSave }: { kind: CollectionKind; initial: Entry | null; selectedMember: MemberId | ''; selectedRelease: string; onClose: () => void; onSave: (entry: Entry) => Promise<void> }) {
  const [member, setMember] = useState(initial?.member ?? selectedMember)
  const [clearImage, setClearImage] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { thing } = settings[kind]

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.currentTarget)
    const field = (key: string) => String(form.get(key) ?? '').trim()
    const title = field('title')
    const source = field('url')
    const image = field('imageUrl')
    const file = form.get('imageFile')
    const newFile = file instanceof File && file.size > 0 ? file : undefined
    const localImage = !clearImage && initial?.imageUrl.startsWith('/media/') ? initial.imageUrl : ''
    const imageUrl = webUrl(image) || (!image ? localImage : '')
    const imageFile = newFile ?? (!clearImage && (!image || image === initial?.imageUrl) ? initial?.imageFile : undefined)
    const url = webUrl(source)
    if (!title) return setError('请输入标题。')
    if ((source || kind === 'fancam') && !url) return setError('请输入有效的 HTTP 或 HTTPS 链接。')
    if (image && !imageUrl) return setError('请输入有效的图片链接。')
    if (newFile && (!imageTypes.includes(newFile.type) || newFile.size > maxImageBytes)) {
      return setError('请选择 12 MB 以内的 JPG、PNG、WebP、GIF 或 AVIF 图片。')
    }
    if (kind === 'photo' && !imageUrl && !imageFile) return setError('请上传一张照片或填写图片链接。')

    setBusy(true)
    setError('')
    try {
      await onSave({ id: initial?.id ?? crypto.randomUUID(), kind, title, member, date: field('date'), releaseId: field('release') || undefined, url, imageUrl, imageFile, note: field('note'), favorite: initial?.favorite ?? false, pinned: initial?.pinned, createdAt: initial?.createdAt ?? Date.now() })
    } catch {
      setError('保存失败。请检查浏览器的存储空间和权限后重试。')
      setBusy(false)
    }
  }

  return <Modal title={`${initial ? '编辑' : '添加'}${thing}`} onClose={() => { if (!busy) onClose() }}>
    <form className="entry-form" onSubmit={submit}>
      <label>标题<input name="title" required maxLength={100} defaultValue={initial?.title} placeholder={kind === 'photo' ? '例如：演出定格' : '例如：The Chase · Music Bank'} autoFocus /></label>
      <div className="form-columns">
        <label>成员<MemberSelect firstOption="团体 / 未指定" value={member} onChange={(value) => setMember(value as MemberId | '')} /></label>
        <label>{kind === 'fancam' ? '演出日期（选填）' : '照片日期（选填）'}<input name="date" type="date" defaultValue={initial?.date} /></label>
      </div>
      <label>所属回归<span className="select-wrap"><select name="release" defaultValue={initial ? initial.releaseId ?? '' : selectedRelease}><option value="">未指定</option>{releases.map((release) => <option key={release.id} value={release.id}>{release.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span></label>
      <label>{kind === 'fancam' ? '直拍链接' : '出处链接（选填）'}<input name="url" type="url" maxLength={16000} placeholder="https://…" required={kind === 'fancam'} defaultValue={initial?.url} /></label>
      <label>{kind === 'fancam' ? '封面图片链接（选填）' : '图片链接'}<input name="imageUrl" type="url" maxLength={16000} placeholder="https://…" defaultValue={initial?.imageUrl.startsWith('/media/') ? '' : initial?.imageUrl} /></label>
      <label>{kind === 'fancam' ? '或上传封面（选填）' : '或上传本地图片'}<input name="imageFile" type="file" accept={imageTypes.join(',')} /></label>
      {(initial?.imageFile || initial?.imageUrl.startsWith('/media/')) && <label className="check-row"><input type="checkbox" checked={clearImage} onChange={(event) => setClearImage(event.target.checked)} /> 移除原有图片</label>}
      <label>备注（选填）<textarea name="note" rows={3} maxLength={1000} defaultValue={initial?.note} placeholder="记录你想留住的细节" /></label>
      {error && <p className="error-message" role="alert">{error}</p>}
      <div className="form-actions"><button className="button secondary" type="button" disabled={busy} onClick={onClose}>取消</button><button className="button primary" type="submit" disabled={busy}>{busy ? '保存中…' : '保存'}</button></div>
    </form>
  </Modal>
}

export function CollectionPage({ kind }: { kind: CollectionKind }) {
  const content = settings[kind]
  const Icon = content.icon
  const [params, setParams] = useSearchParams()
  const member = members.find((person) => person.id === params.get('member'))?.id ?? ''
  const releaseId = releases.find((release) => release.id === params.get('release'))?.id ?? ''
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [actionEntry, setActionEntry] = useState<Entry | null>(null)
  const [editor, setEditor] = useState<{ entry: Entry | null } | null>(null)
  const [viewing, setViewing] = useState<string | null>(null)
  const [sort, setSort] = useState('added')
  const [removing, setRemoving] = useState<Entry | null>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const filterButton = useRef<HTMLButtonElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const actionTrigger = useRef<HTMLButtonElement | null>(null)
  const galleryTrigger = useRef<HTMLButtonElement | null>(null)
  const galleryHeading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    if (viewing || !galleryTrigger.current) return
    const trigger = galleryTrigger.current
    galleryTrigger.current = null
    const target = trigger.isConnected && trigger.getClientRects().length ? trigger : galleryHeading.current
    target?.focus({ preventScroll: true })
  }, [viewing])

  useEffect(() => {
    let active = true
    readEntries().then((result) => { if (active) setEntries(result) }).catch(() => {
      if (active) setError('无法打开本地收藏。请检查浏览器的存储权限。')
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (entries && params.get('add') === '1') {
      setEditor({ entry: null })
      const next = new URLSearchParams(params)
      next.delete('add')
      setParams(next, { replace: true })
    }
  }, [entries, params, setParams])

  useEffect(() => {
    if (actionEntry || editor || removing || pending || !actionTrigger.current) return
    const target = actionTrigger.current.isConnected ? actionTrigger.current : addButton.current
    actionTrigger.current = null
    target?.focus()
  }, [actionEntry, editor, removing, pending])

  const filtered = (entries ?? []).filter((entry) => {
    const person = members.find((item) => item.id === entry.member)?.name
    const searchable = `${entry.title} ${entry.note} ${person ?? ''}`.toLocaleLowerCase()
    return entry.kind === kind && (!member || entry.member === member) && (!releaseId || entry.releaseId === releaseId) && (!favorites || entry.favorite) && searchable.includes(query.trim().toLocaleLowerCase())
  })
  if (kind === 'fancam') {
    filtered.sort((first, second) => Number(!!second.pinned) - Number(!!first.pinned) ||
      (sort === 'date' ? second.date.localeCompare(first.date) : 0) || second.createdAt - first.createdAt)
  }
  const filterCount = Number(Boolean(member)) + Number(Boolean(releaseId)) + Number(favorites)
  const activeFilter = filterCount > 0 || Boolean(query.trim())
  const presetCount = countPresets(filtered)
  const viewingExists = filtered.some((entry) => entry.id === viewing)

  useEffect(() => {
    if (viewing && !viewingExists) setViewing(null)
  }, [viewing, viewingExists])

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  function clearFilters() {
    setQuery('')
    setFavorites(false)
    setSort('added')
    const next = new URLSearchParams(params)
    next.delete('member')
    next.delete('release')
    setParams(next, { replace: true })
    searchInput.current?.focus()
  }

  async function update(entry: Entry | string, message: string, scope?: 'favorite' | 'pinned') {
    const saved = await changeEntry(entry, scope)
    setEntries((current) => {
      const others = (current ?? []).filter((item) => item.id !== (typeof entry === 'string' ? entry : entry.id))
      return saved ? [...others, saved].sort((first, second) => second.createdAt - first.createdAt) : others
    })
    setStatus(message)
  }

  async function runAction(entry: Entry | string, message: string, scope?: 'favorite' | 'pinned') {
    setPending(true)
    setError('')
    try {
      await update(entry, message, scope)
      setRemoving(null)
    } catch {
      setError('保存更改时出错。请重试。')
    } finally {
      setPending(false)
    }
  }

  return <section className="interior-page collection-page">
    <div className="section-header collection-header">
      <div><Heading label={content.title} heading="h1" chineseFirst focusRef={kind === 'photo' ? galleryHeading : undefined}>{content.english} <i>{content.accent}</i></Heading><p className="page-description">{content.description}</p></div>
      <button className="button primary" ref={addButton} type="button" disabled={!entries} onClick={() => setEditor({ entry: null })}><Plus size={19} aria-hidden="true" /> 添加{content.thing}</button>
    </div>
    <div className="collection-tools" onKeyDown={(event) => {
      if (event.key === 'Escape' && filtersOpen && filterButton.current?.getClientRects().length) {
        setFiltersOpen(false)
        filterButton.current.focus()
      }
    }}>
      <label className="search-box"><Search aria-hidden="true" size={18} /><input ref={searchInput} type="search" aria-label={`搜索${content.thing}`} placeholder="搜索标题、成员或备注" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <button className="button secondary collection-filter-toggle" ref={filterButton} type="button" aria-expanded={filtersOpen} aria-controls="collection-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
        <SlidersHorizontal size={16} aria-hidden="true" /> 筛选{filterCount > 0 && ` (${filterCount})`}
      </button>
      <div className="collection-filter-fields" id="collection-filters" data-expanded={filtersOpen}>
        <MemberSelect firstOption="全部成员" value={member} onChange={(value) => setFilter('member', value)} />
        <span className="select-wrap"><select aria-label="按回归筛选" value={releaseId} onChange={(event) => setFilter('release', event.target.value)}><option value="">全部回归</option>{releases.map((release) => <option key={release.id} value={release.id}>{release.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span>
        {kind === 'fancam' && <span className="select-wrap"><select aria-label="直拍排序" value={sort} onChange={(event) => setSort(event.target.value)}><option value="added">最近添加</option><option value="date">演出日期</option></select><ChevronDown size={16} aria-hidden="true" /></span>}
        <button className="button secondary favorite-filter" type="button" aria-pressed={favorites} onClick={() => setFavorites(!favorites)}><Heart size={16} fill={favorites ? 'currentColor' : 'none'} aria-hidden="true" /> 仅看喜欢</button>
        {(activeFilter || sort !== 'added') && <button className="button secondary" type="button" onClick={clearFilters}>清除筛选</button>}
      </div>
      {entries && <span className="collection-count">{filtered.length} 项 · 预置 {presetCount} · 个人新增 {filtered.length - presetCount}</span>}
    </div>
    <span className="sr-only" role="status">{status}</span>
    {error && <p className="error-message" role="alert">{error}</p>}
    {!entries && !error && <p className="muted" role="status">正在读取收藏…</p>}
    {entries && filtered.length === 0 && <div className="empty-state"><Icon size={32} strokeWidth={1.5} aria-hidden="true" /><h2>{activeFilter ? '没有符合条件的收藏' : `还没有${content.thing}`}</h2>
      {activeFilter
        ? <button type="button" className="button secondary" onClick={clearFilters}><X size={16} aria-hidden="true" /> 清除筛选</button>
        : <button type="button" className="button primary" onClick={() => setEditor({ entry: null })}><Plus size={16} aria-hidden="true" /> 添加{content.thing}</button>}
    </div>}
    <div className={`collection-grid ${kind === 'photo' ? 'photo-grid' : ''}`}>
      {filtered.map((entry) => {
        const person = members.find((item) => item.id === entry.member)
        const release = releases.find((item) => item.id === entry.releaseId)
        return <article className="collection-card" key={entry.id}>
          {kind === 'fancam'
            ? <a className="collection-image" href={webUrl(entry.url)} target="_blank" rel="noreferrer" aria-label={`打开直拍：${entry.title}`}><CollectionImage entry={entry} /><span className="play-mark"><Play size={20} fill="currentColor" aria-hidden="true" /></span></a>
            : <button className="collection-image" type="button" onClick={(event) => {
              galleryTrigger.current = event.currentTarget
              setViewing(entry.id)
            }} aria-label={`查看照片：${entry.title}`}><CollectionImage entry={entry} size="gallery" /></button>}
          <div className="collection-info">
            <h2>{entry.pinned && <Pin className="pinned-label" size={14} aria-hidden="true" />}{entry.title}</h2>
            <p className="collection-meta">{person?.name ?? '团体 / 未指定'}{entry.date && <> · <time dateTime={entry.date}>{displayDate(entry.date)}</time></>}</p>
            {entry.note && <p className="collection-note">{entry.note}</p>}
            {release && <Link className="collection-era" to={`/timeline/${release.id}`}>{release.title}</Link>}
            <div className="card-actions">
              <button className="icon-button" type="button" disabled={pending} aria-label={`喜欢：${entry.title}`} aria-pressed={entry.favorite} onClick={() => void runAction(entry, '喜欢状态已更新', 'favorite')}><Heart size={18} fill={entry.favorite ? 'currentColor' : 'none'} /></button>
              <button className="button secondary collection-more" type="button" disabled={pending} aria-label={`更多操作：${entry.title}`} aria-haspopup="dialog" onClick={(event) => {
                actionTrigger.current = event.currentTarget
                setActionEntry(entry)
              }}>更多</button>
            </div>
          </div>
        </article>
      })}
    </div>
    <p className="storage-note">收藏与上传的图片保存在此浏览器中。 <Link className="text-link" to="/backup">备份与恢复</Link></p>
    {actionEntry && <Modal title={`更多操作：${actionEntry.title}`} className="collection-actions-dialog" onClose={() => setActionEntry(null)}>
      <div className="collection-action-options">
        {kind === 'fancam' && <button className="button secondary" type="button" onClick={() => {
          setActionEntry(null)
          void runAction(actionEntry, '置顶状态已更新', 'pinned')
        }}><Pin size={17} aria-hidden="true" /> {actionEntry.pinned ? '取消置顶' : '置顶'}</button>}
        <button className="button secondary" type="button" onClick={() => {
          setActionEntry(null)
          setEditor({ entry: actionEntry })
        }}><Pencil size={17} aria-hidden="true" /> 编辑</button>
        <button className="button secondary" type="button" onClick={() => {
          setActionEntry(null)
          setRemoving(actionEntry)
        }}><Trash2 size={17} aria-hidden="true" /> 删除</button>
      </div>
    </Modal>}
    {editor && <EntryEditor kind={kind} initial={editor.entry} selectedMember={member} selectedRelease={releaseId} onClose={() => setEditor(null)} onSave={async (entry) => { await update(entry, '收藏已保存'); setEditor(null) }} />}
    {viewing && <PhotoLightbox photos={filtered} selected={viewing} origin={galleryTrigger.current ?? undefined} onSelect={setViewing} onClose={() => setViewing(null)} />}
    {removing && <Modal title={`删除${content.thing}？`} onClose={() => { if (!pending) setRemoving(null) }}>
      <p>将从本地收藏移除「{removing.title}」。</p>
      {error && <p className="error-message" role="alert">{error}</p>}
      <div className="form-actions"><button className="button secondary" disabled={pending} onClick={() => setRemoving(null)}>取消</button><button className="button danger" disabled={pending} onClick={() => void runAction(removing.id, '收藏已删除')}>确认删除</button></div>
    </Modal>}
  </section>
}
