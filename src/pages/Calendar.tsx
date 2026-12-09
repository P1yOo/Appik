import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PageHeader, Tabs, Popover } from '../components/ui'
import { calendarEvents, projects } from '../data'

// Oktober 2026 dimulai hari Kamis; grid mulai Senin
const cells = Array.from({ length: 35 }, (_, i) => {
  const d = i - 3 + 1
  return d < 1 ? { n: 30 + d - 0, out: true } : d > 31 ? { n: d - 31, out: true } : { n: d, out: false }
})

const months = ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026', 'October 2026', 'Nov 2026', 'Dec 2026']

export default function CalendarPage() {
  const [cat, setCat] = useState('All')
  const [view, setView] = useState('Monthly')
  const [monthIdx, setMonthIdx] = useState(9)
  const [selectedDay, setSelectedDay] = useState(14)
  const [pickerOpen, setPickerOpen] = useState(false)
  return (
    <>
      <PageHeader eyebrow="Content production / schedule" title="Creative Calendar."
        right={<div className="flex items-center gap-3">
          <div className="relative flex items-center gap-1 rounded-full border border-line bg-white px-2 py-1">
            <button onClick={() => setMonthIdx((m) => Math.max(0, m - 1))} className="rounded-full p-1 hover:bg-muted" aria-label="Previous month"><ChevronLeft size={16} /></button>
            <button onClick={() => setPickerOpen((v) => !v)} className="label min-w-[104px] rounded-full px-2 py-1 text-center hover:bg-muted">{months[monthIdx]}</button>
            <button onClick={() => setMonthIdx((m) => Math.min(months.length - 1, m + 1))} className="rounded-full p-1 hover:bg-muted" aria-label="Next month"><ChevronRight size={16} /></button>
            <Popover open={pickerOpen} onClose={() => setPickerOpen(false)} className="left-0 right-auto w-72 p-3">
              <div className="label-sm mb-2 text-mute">Select Month</div>
              <div className="mb-3 grid grid-cols-4 gap-1">
                {months.map((m, i) => (
                  <button key={m} onClick={() => setMonthIdx(i)} className={`label-sm rounded-lg px-2 py-1.5 ${monthIdx === i ? 'bg-ink text-white' : 'hover:bg-muted'}`}>{m.split(' ')[0].slice(0, 3)}</button>
                ))}
              </div>
              <div className="label-sm mb-2 text-mute">Select Date</div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <button key={d} onClick={() => { setSelectedDay(d); setPickerOpen(false) }} className={`label-sm num h-7 rounded-lg ${selectedDay === d ? 'bg-ink text-white' : 'hover:bg-muted'}`}>{d}</button>
                ))}
              </div>
            </Popover>
          </div>
          <div className="flex rounded-full border border-line bg-white p-0.5">
            {['Monthly', 'Weekly', 'Daily'].map((v) => <button key={v} onClick={() => setView(v)} className={`label rounded-full px-3 py-1.5 ${view === v ? 'bg-ink text-white' : 'text-mute hover:text-ink'}`}>{v}</button>)}
          </div></div>} />
      <div className="mb-4"><Tabs items={['All', 'Social Media', 'Photography', 'Videography', 'Campaigns', 'Graphic Design']} value={cat} onChange={setCat} /></div>
      {view === 'Monthly' && (
      <div className="card overflow-x-auto">
        <div className="min-w-[760px]">
          <div className="grid grid-cols-7 border-b border-line bg-muted/60">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <div key={d} className="label px-3 py-2 text-mute">{d}</div>)}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((c, i) => {
              const ev = !c.out ? calendarEvents[c.n] ?? [] : []
              const today = !c.out && c.n === 14
              const isSel = !c.out && c.n === selectedDay
              return (
                <div
                  key={i}
                  onClick={() => { if (!c.out) setSelectedDay(c.n) }}
                  className={`min-h-[116px] border-b border-r border-line p-2 [&:nth-child(7n)]:border-r-0 ${c.out ? 'bg-canvas' : 'cursor-pointer hover:bg-canvas/60'} ${isSel ? 'ring-1 ring-inset ring-ink bg-canvas/80' : ''}`}
                >
                  <div className="mb-1.5 flex justify-end">
                    <span className={`label num ${today ? 'rounded-full bg-ink px-2 py-0.5 text-white' : c.out ? 'text-line' : 'text-mute'}`}>{String(c.n).padStart(2, '0')}{today ? ' · Today' : ''}</span>
                  </div>
                  {ev.map((e) => {
                    const proj = projects.find((p) => e.title.toLowerCase().includes(p.client.toLowerCase())) ?? projects[0]
                    return (
                    <Link to={`/projects/${proj.id}?tab=Calendar`} key={e.title} onClick={(ev2) => ev2.stopPropagation()} className="block rounded-lg border border-line bg-white p-2 transition-colors hover:border-ink">
                      <div className="label-sm mb-1 text-mute">● {e.ch}</div>
                      <span className={`label-sm rounded-full px-1.5 py-0.5 ${e.badge === 'Approved' || e.badge === 'Published' ? 'bg-ink text-white' : 'bg-muted'}`}>{e.badge}</span>
                      <div className="mt-1 text-[12px] font-medium leading-4">{e.title}</div>
                    </Link>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      </div>
      )}
      {view === 'Weekly' && (
        <div className="card overflow-x-auto">
          <div className="grid min-w-[760px] grid-cols-7 divide-x divide-line">
            {Array.from({ length: 7 }, (_, i) => {
              const day = Math.min(31, Math.max(1, selectedDay - 3 + i))
              const ev = calendarEvents[day] ?? []
              return (
                <div key={i} className="min-h-[260px] p-3">
                  <div className="label num mb-3 text-mute">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]} · {String(day).padStart(2, '0')}</div>
                  <div className="space-y-2">
                    {ev.length ? ev.map((e) => (
                      <Link to="/projects/kerta-identity" key={e.title} className="block rounded-lg border border-line bg-white p-2.5 hover:border-ink">
                        <div className="label-sm text-mute">● {e.ch}</div>
                        <div className="mt-1 text-[12px] font-medium">{e.title}</div>
                      </Link>
                    )) : <div className="label-sm text-mute">No events</div>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
      {view === 'Daily' && (
        <div className="card p-5">
          <div className="label mb-3 text-mute">{months[monthIdx]} · Day {String(selectedDay).padStart(2, '0')}</div>
          <div className="space-y-3">
            {(calendarEvents[selectedDay] ?? []).length ? (calendarEvents[selectedDay] ?? []).map((e) => (
              <Link to="/projects/kerta-identity" key={e.title} className="flex items-center justify-between rounded-xl border border-line bg-white p-4 hover:border-ink">
                <div><div className="label-sm text-mute">● {e.ch}</div><div className="mt-1 font-medium">{e.title}</div></div>
                <span className={`label-sm rounded-full px-2.5 py-1 ${e.badge === 'Approved' || e.badge === 'Published' ? 'bg-ink text-white' : 'bg-muted'}`}>{e.badge}</span>
              </Link>
            )) : <div className="py-8 text-center text-[14px] text-mute">No scheduled content for Day {String(selectedDay).padStart(2, '0')}.</div>}
          </div>
        </div>
      )}
    </>
  )
}
