import { useState } from 'react'
import { Modal, Popover, Field, Dots } from '../components/ui'
import { Calendar, Download, CheckCircle2, Clock, RefreshCw, Target } from 'lucide-react'
import { PageHeader } from '../components/ui'

const bars = [[62, 50], [48, 40], [58, 44], [90, 76], [100, 82], [78, 66]]
const dept = [['Brand Design', 88], ['Content Production', 82], ['Motion & Video', 76], ['Copywriting', 70]] as const
const health = [
  ['Q3 Brand System Refresh', 'Vespera Studio', 38, '1.2', 'On Track'],
  ['Autumn Launch Campaign', 'Kinetix Labs', 44, '1.8', 'In Review'],
  ['Editorial Lookbook Production', 'Monolith Atelier', 32, '1.1', 'On Track'],
  ['Product Motion Guidelines', 'Nordic Audio', 28, '2.4', 'At Risk'],
]

export default function Reports() {
  const [range, setRange] = useState('Last 30 Days')
  const [rp, setRp] = useState(false)
  const [ex, setEx] = useState(false)
  const kpis = [['Deliverables Completed', '142', '+12% vs last month', CheckCircle2], ['Avg. Approval Time', '1.4 Days', '-0.3 days faster', Clock], ['Team Utilization', '84%', 'Optimal range', RefreshCw], ['On-Time Delivery', '94.2%', '+2.1%', Target]] as const
  return (
    <>
      <PageHeader title="Reports & Analytics" desc="Creative production velocity, approval turnaround, and team utilization."
        right={<div className="flex gap-2"><div className="relative"><button className="btn-secondary" onClick={() => setRp(!rp)}><Calendar size={14} />{range}</button><Popover open={rp} onClose={() => setRp(false)} className="w-44 p-1.5">{['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Year'].map((r) => <button key={r} onClick={() => { setRange(r); setRp(false) }} className={`flex h-9 w-full items-center rounded-xl px-3 text-[14px] hover:bg-canvas ${r === range ? 'font-medium' : ''}`}>{r}</button>)}</Popover></div><button className="btn-secondary" onClick={() => setEx(true)}><Download size={14} />Export</button></div>} />
      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map(([l, v, s, I]) => (
          <div key={l} className="card p-4">
            <div className="flex justify-between text-[13px]"><span>{l}</span><I size={16} /></div>
            <div className="mt-4 flex flex-wrap items-end gap-2"><span className="num text-[28px] font-semibold leading-8 tracking-tight">{v}</span><span className="label-sm rounded-full bg-muted px-2 py-0.5">{s}</span></div>
          </div>
        ))}
      </div>
      <div className="mb-4 grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="card p-4">
          <div className="mb-1 flex flex-wrap justify-between gap-2"><h3 className="text-[18px] font-semibold tracking-tight">Deliverable Velocity (Completed vs. Approved)</h3>
            <span className="label flex gap-3"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-ink" />Completed</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-mute" />Approved</span></span></div>
          <p className="text-[13px] text-mute">Weekly output across all active studio retainers</p>
          <div className="mt-6 flex h-52 items-end justify-around border-b border-line pb-3">
            {bars.map(([a, b], i) => {
              const fillA = Math.round(a / 10)
              const fillB = Math.round(b / 10)
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="flex items-end gap-2">
                    <div className="flex flex-col-reverse gap-1.5">
                      {Array.from({ length: 10 }, (_, d) => (
                        <span key={d} className={`h-2.5 w-2.5 rounded-full ${d < fillA ? 'bg-ink' : 'bg-line/60'}`} />
                      ))}
                    </div>
                    <div className="flex flex-col-reverse gap-1.5">
                      {Array.from({ length: 10 }, (_, d) => (
                        <span key={d} className={`h-2.5 w-2.5 rounded-full ${d < fillB ? 'bg-mute' : 'bg-line/60'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex justify-around pt-2">{bars.map((_, i) => <span key={i} className="label-sm text-mute">WK 0{i + 1}</span>)}</div>
        </div>
        <div className="card p-4">
          <h3 className="text-[18px] font-semibold tracking-tight">Capacity by Department</h3>
          <p className="mb-6 text-[13px] text-mute">Current billable allocation across studio teams</p>
          <div className="space-y-5">
            {dept.map(([n, v]) => (
              <div key={n}><div className="mb-1.5 flex justify-between text-[13px]"><span>{n}</span><span className="label num">{v}%</span></div>
                <Dots value={v} total={16} size={6} /></div>
            ))}
          </div>
        </div>
      </div>
      <div className="card overflow-x-auto">
        <div className="flex items-center justify-between p-4"><div><h3 className="text-[18px] font-semibold tracking-tight">Project Health & Turnaround</h3><p className="text-[13px] text-mute">Active client engagements and revision efficiency</p></div><span className="label text-mute">4 active projects</span></div>
        <table className="w-full min-w-[640px] text-left">
          <thead><tr className="border-y border-line bg-muted/60 label text-mute">
            <th className="px-4 py-3 font-medium">Project</th><th className="px-4 py-3 font-medium">Client</th><th className="px-4 py-3 text-right font-medium">Deliverables</th><th className="px-4 py-3 text-right font-medium">Avg. Revisions</th><th className="px-4 py-3 text-right font-medium">Status</th></tr></thead>
          <tbody>{health.map(([p, c, d, r, s]) => (
            <tr key={p} className="border-b border-line last:border-0 hover:bg-canvas">
              <td className="px-4 py-3 font-medium">{p}</td><td className="px-4 py-3 text-mute">{c}</td>
              <td className="label num px-4 py-3 text-right">{d}</td><td className="label num px-4 py-3 text-right">{r}</td>
              <td className="px-4 py-3 text-right"><span className={`label-sm rounded-full px-2.5 py-1 ${s === 'On Track' ? 'bg-ink text-white' : s === 'At Risk' ? 'border border-line text-danger' : 'bg-muted'}`}>{s}</span></td>
            </tr>))}</tbody>
        </table>
      </div>
      <Modal open={ex} onClose={() => setEx(false)} size="sm" title="Export Report" footer={<><button className="btn-secondary" onClick={() => setEx(false)}>Cancel</button><button className="btn-primary" onClick={() => setEx(false)}>Export</button></>}>
        <div className="space-y-3"><Field label="Format"><select className="input"><option>CSV</option><option>PDF</option><option>XLSX</option></select></Field><Field label="Range"><input className="input" value={range} readOnly /></Field></div>
      </Modal>
    </>
  )
}
