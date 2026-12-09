import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Filter } from 'lucide-react'
import { PageHeader, Tabs, Dots, Chip, Popover } from '../components/ui'
import { tasks as seed } from '../data'

export default function MyTasks() {
  const [list, setList] = useState(seed.map((t) => ({ ...t, done: t.status === 'Completed' })))
  const [tab, setTab] = useState('All Tasks')
  const [fp, setFp] = useState(false)
  const [prio, setPrio] = useState('Any')
  const shown = list.filter((t) => (prio === 'Any' || t.priority === prio) && (tab === 'All Tasks' || (tab === 'Completed' ? t.done : !t.done && t.group === tab)))
  const pct = Math.round((list.filter((t) => t.done).length / list.length) * 100)
  const count = (g: string) => list.filter((t) => (g === 'Completed' ? t.done : !t.done && t.group === g)).length
  return (
    <>
      <PageHeader eyebrow="Studio ledger / personal queue" title="My Tasks." />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2"><Tabs items={['All Tasks', 'Today', 'Upcoming', 'Overdue', 'Completed']} value={tab} onChange={setTab} /><div className="relative"><button className="btn-secondary !h-7 label-sm" onClick={() => setFp(!fp)}>Filter{prio !== 'Any' ? `: ${prio}` : ''}</button><Popover open={fp} onClose={() => setFp(false)} className="left-0 right-auto w-44 p-1.5">{['Any', 'Urgent', 'High', 'Medium', 'Low'].map((x) => <button key={x} onClick={() => { setPrio(x); setFp(false) }} className="flex h-9 w-full items-center rounded-xl px-3 text-[14px] hover:bg-canvas">{x}</button>)}</Popover></div></div>
        <button className="btn-secondary" onClick={() => setFp(!fp)}><Filter size={14} /><span className="label">Filter</span></button>
      </div>
      <div className="mb-2 flex gap-4 label text-mute"><span>Today {count('Today')}</span><span>Upcoming {count('Upcoming')}</span><span>Overdue {count('Overdue')}</span></div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[820px] text-left">
          <thead><tr className="bg-muted/60 label text-mute">
            {['Task Title', 'Client / Project', 'Priority', 'Task Status', 'Creative Approval', 'Due Date'].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
          </tr></thead>
          <tbody>
            {shown.length === 0 && <tr><td colSpan={6} className="dot-grid p-16 text-center label text-mute">Nothing here yet</td></tr>}
            {shown.map((t) => (
              <tr key={t.id} className="border-t border-line hover:bg-canvas">
                <td className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    <button onClick={() => setList(list.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))}
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${t.done ? 'bg-ink' : 'border border-mute'}`}>
                      {t.done && <Check size={12} className="text-white" />}
                    </button>
                    <Link to={`/tasks/${t.id}`}>
                      <div className={`font-medium ${t.done ? 'text-mute line-through' : ''}`}>{t.title}</div>
                      <div className="label-sm mt-0.5 text-mute">{t.code} · {t.tag}</div>
                    </Link>
                  </div>
                </td>
                <td className="px-4 py-3"><span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-ink" />{t.client}</span></td>
                <td className="px-4 py-3"><Chip dark={t.priority === 'Urgent' || t.priority === 'High'}>{t.priority}</Chip></td>
                <td className="px-4 py-3"><Chip>{t.done ? 'Completed' : t.status}</Chip></td>
                <td className="px-4 py-3">
                  <span className={`label-sm rounded-full px-2.5 py-1 ${t.approval === 'Revision Requested' ? 'bg-danger-bg text-danger' : t.approval === 'Approved' ? 'bg-ink text-white' : 'border border-line'}`}>{t.approval}</span>
                </td>
                <td className={`label num px-4 py-3 ${t.group === 'Overdue' && !t.done ? 'text-danger' : ''}`}>{t.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <div className="dot-grid grid h-48 place-items-center bg-canvas"><span className="label rounded-full bg-white px-3 py-1.5 text-mute">No tasks here — you're all caught up</span></div>}
      </div>
      <div className="mt-4 flex items-center justify-between label text-mute">
        <span className="flex items-center gap-3">Sprint completion <Dots value={pct} size={7} /> <span className="num text-ink">{pct}%</span></span>
        <span>Last synced · local</span>
      </div>
    </>
  )
}
