import { useState } from 'react'
import { calendarUrl, displayDate } from './data'
import { webUrl } from './collection'
import calendar from './h2hCalendarEvents.json'
import { Heading, SourceLink } from './ui'

const categories: Record<string, string> = {
  birthday: '生日与纪念日',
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

const months = [...new Set(calendar.events.filter((event) => !event.yearly)
  .map((event) => event.date.slice(0, 7)))].sort()

function currentMonth() {
  const current = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit',
  }).format(new Date())
  return months.includes(current) ? current : calendar.snapshotDate.slice(0, 7)
}

export default function CalendarSchedule() {
  const [month, setMonth] = useState(currentMonth)
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const search = query.trim().toLocaleLowerCase()
  const events = calendar.events.flatMap((event) => {
    const date = event.yearly && month && month.slice(5) === event.date.slice(5, 7)
      ? month + event.date.slice(7)
      : event.date
    if ((month && !date.startsWith(month)) || (category && event.category !== category) ||
      !event.title.toLocaleLowerCase().includes(search)) return []
    return [{ ...event, date }]
  }).sort((first, second) => first.date.localeCompare(second.date) ||
    (first.time ?? '').localeCompare(second.time ?? '') || first.id - second.id)

  return <section className="archive-block" id="calendar" tabIndex={-1}>
    <div className="section-header">
      <Heading label="组合行程">H2H <i>Calendar</i></Heading>
      <SourceLink href={calendarUrl}>打开 H2H Calendar 原站</SourceLink>
    </div>
    <p className="muted calendar-credit">来源 S2U Philippines · 快照日期 {displayDate(calendar.snapshotDate)} · 共 {calendar.events.length} 条记录</p>
    <div className="filter-pills calendar-filters">
      <label>月份<select value={month} onChange={(event) => setMonth(event.target.value)}>
        <option value="">全部月份</option>
        {months.map((value) => <option key={value} value={value}>{value}</option>)}
      </select></label>
      <label>类别<select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">全部类别</option>
        {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select></label>
      <label>搜索活动<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    </div>
    <p className="muted calendar-count" role="status">{events.length ? `${events.length} 条活动` : '没有符合条件的活动。'}</p>
    <div className="timeline">
      <div className="timeline-year">
        <ol>{events.map((event) => {
          const source = event.source && webUrl(event.source)
          return <li key={event.id}>
            <span className="timeline-dot" aria-hidden="true" />
            <time dateTime={event.date}>{displayDate(event.date)}</time>
            <div>
              <span className="timeline-type">{categories[event.category] ?? event.category}</span>
              <h3>{event.title}</h3>
              {event.yearly ? <p>每年重复</p> : event.time && <p>{event.time} {event.timezone}</p>}
              <div className="panel-links timeline-sources">
                <SourceLink href={`${calendarUrl}?id=${event.id}`}>日历详情</SourceLink>
                {source && <SourceLink href={source}>活动出处</SourceLink>}
              </div>
            </div>
          </li>
        })}</ol>
      </div>
    </div>
  </section>
}
