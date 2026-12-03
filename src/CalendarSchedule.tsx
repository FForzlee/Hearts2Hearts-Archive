import { useMemo, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { calendarUrl, displayDate } from './data'
import { webUrl } from './mediaCatalog'
import calendar from './h2hCalendarEvents.json'
import { Heading, SourceLink } from './ui'

const categories: Record<string, string> = {
  birthday: '纪念日',
  music: '音乐与周边发行',
  concert: '演唱会与见面会',
  award: '音乐节目、颁奖礼与音乐节',
  fansign: '签售与粉丝活动',
  social: '自制内容',
  tv: '电视节目与嘉宾出演',
  weverse: 'Weverse',
  radio: '电台与播客',
  ambassador: '品牌合作',
}

type CalendarEvent = typeof calendar.events[number]
type Filters = { month: string; category: string; query: string }

function isMemberBirthday(event: CalendarEvent) {
  return event.category === 'birthday' && event.title.toLocaleLowerCase().includes('birthday')
}

const scheduleEvents = calendar.events.filter((event) => !isMemberBirthday(event))

const batchSize = 30
const recurringGroup = 'recurring'
const snapshotMonth = calendar.snapshotDate.slice(0, 7)
const months = [...new Set([snapshotMonth, ...scheduleEvents.filter((event) => !event.yearly)
  .map((event) => event.date.slice(0, 7))])].sort()

function currentMonth() {
  const current = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit',
  }).format(new Date())
  return months.includes(current) ? current : snapshotMonth
}

function filterEvents({ month, category, query }: Filters) {
  const search = query.trim().toLocaleLowerCase()
  return scheduleEvents.flatMap((event) => {
    if ((category && event.category !== category) ||
      !event.title.toLocaleLowerCase().includes(search)) return []
    if (!month) return [event]
    if (!event.yearly) return event.date.startsWith(month) ? [event] : []
    if (month.slice(5) !== event.date.slice(5, 7)) return []
    const date = month + event.date.slice(7)
    if (date.endsWith('-02-29') && new Date(date).getUTCDate() !== 29) return []
    return [{ ...event, date }]
  }).sort((first, second) => {
    if (!month && !!first.yearly !== !!second.yearly) return Number(!!second.yearly) - Number(!!first.yearly)
    const date = !month && first.yearly ? first.date.slice(5).localeCompare(second.date.slice(5)) : first.date.localeCompare(second.date)
    return date || (first.time ?? '').localeCompare(second.time ?? '') || first.id - second.id
  })
}

function visibleGroups(events: CalendarEvent[], month: string, limit: number) {
  const groups = new Map<string, CalendarEvent[]>()
  for (const event of events.slice(0, limit)) {
    const key = !month && event.yearly ? recurringGroup : event.date.slice(0, 7)
    const group = groups.get(key)
    if (group) group.push(event)
    else groups.set(key, [event])
  }
  return [...groups]
}

function anniversary(date: string) {
  return `每年 ${Number(date.slice(5, 7))} 月 ${Number(date.slice(8))} 日`
}

function formatChineseDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return year && month && day ? `${year} 年 ${month} 月 ${day} 日` : displayDate(date)
}

export default function CalendarSchedule() {
  const [filters, setFilters] = useState<Filters>(() => ({ month: currentMonth(), category: '', query: '' }))
  const [limit, setLimit] = useState(batchSize)
  const focusEvent = useRef<number | undefined>(undefined)
  const { month, category, query } = filters
  const trimmedQuery = query.trim()
  const events = useMemo(() => filterEvents(filters), [filters])
  const groups = visibleGroups(events, month, limit)

  function updateFilters(values: Partial<Filters>) {
    setFilters((current) => ({ ...current, ...values }))
    setLimit(batchSize)
  }

  return <>
    <div className="section-header">
      <Heading label="组合行程" chineseFirst>H2H <i>Calendar</i></Heading>
      <SourceLink href={calendarUrl}>查看来源日历</SourceLink>
    </div>
    <p className="muted calendar-credit">
      来源 S2U Philippines · 共 {scheduleEvents.length} 条记录 · 本页收录的是 {formatChineseDate(calendar.snapshotDate)} 整理的行程。时间沿用各条活动标注的时区。临时调整请查看活动公告。
    </p>
    <div className="filter-pills calendar-filters">
      <label>月份<span className="select-wrap"><select value={month} onChange={(event) => updateFilters({ month: event.target.value })}>
        <option value="">全部月份</option>
        {months.map((value) => <option key={value} value={value}>{value}</option>)}
      </select><ChevronDown size={16} aria-hidden="true" /></span></label>
      <label>类别<span className="select-wrap"><select value={category} onChange={(event) => updateFilters({ category: event.target.value })}>
        <option value="">全部类别</option>
        {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select><ChevronDown size={16} aria-hidden="true" /></span></label>
      <label>搜索活动<input type="search" placeholder="搜索活动或成员，如 JUUN" value={query} onChange={(event) => updateFilters({ query: event.target.value })} /></label>
      {(month || category || query) && events.length > 0 && <button type="button" className="button secondary" onClick={() => updateFilters({ month: '', category: '', query: '' })}>清除筛选</button>}
    </div>
    <p className="muted calendar-search-hint">可搜活动原名或成员名，例如 JUUN。</p>
    <p className="muted calendar-count" role="status">{events.length ? `共 ${events.length} 条活动 · 已显示 ${Math.min(limit, events.length)} 条` : '共 0 条活动'}</p>
    {events.length === 0 && (
      <div className="empty-state calendar-empty">
        <p>
          {trimmedQuery
            ? `没有找到标题含「${trimmedQuery}」的活动。`
            : '当前筛选条件下暂无活动记录。'}
        </p>
        {(month || category || trimmedQuery) && (
          <button type="button" className="button secondary" onClick={() => updateFilters({ month: '', category: '', query: '' })}>
            清除筛选
          </button>
        )}
      </div>
    )}
    <div className="timeline calendar-results">
      {groups.map(([group, items]) => <div className="timeline-year" key={group}>
        <h3 className="calendar-month">{group === recurringGroup ? '年度活动' : group}</h3>
        <ol>{items.map((event) => {
          const source = event.source && webUrl(event.source)
          return <li key={event.id} tabIndex={-1} ref={focusEvent.current === event.id ? (item) => {
            if (item) {
              focusEvent.current = undefined
              item.focus()
            }
          } : undefined}>
            <span className="timeline-dot" aria-hidden="true" />
            {group === recurringGroup
              ? <span className="timeline-type">{anniversary(event.date)}</span>
              : <time dateTime={event.date}>{displayDate(event.date)}</time>}
            <div>
              <span className="timeline-type">{categories[event.category] ?? event.category}</span>
              <h4 className="calendar-event-title">{event.title}</h4>
              {event.yearly ? <p>每年重复</p> : event.time && <p>{event.time} {event.timezone}</p>}
              <div className="panel-links timeline-sources">
                <SourceLink href={`${calendarUrl}?id=${event.id}`}>日历详情</SourceLink>
                {source && <SourceLink href={source}>活动出处</SourceLink>}
              </div>
            </div>
          </li>
        })}</ol>
      </div>)}
    </div>
    {limit < events.length && <button className="button secondary calendar-more" type="button" onClick={() => {
      focusEvent.current = events[limit].id
      setLimit((shown) => shown + batchSize)
    }}>加载更多</button>}
  </>
}
