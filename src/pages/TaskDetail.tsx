import { useState } from 'react'
import { Modal, Field } from '../components/ui'
import { Link, useParams } from 'react-router-dom'
import { Check, Calendar, FileText } from 'lucide-react'
import { Chip, CardHeader } from '../components/ui'
import { tasks } from '../data'

const stages = ['In Progress', 'Internal Review', 'Client Approval', 'Completed']

export default function TaskDetail() {
  const { id } = useParams()
  const t = tasks.find((x) => x.id === id) ?? tasks[0]
  const [stage, setStage] = useState(0)
  const [confirm, setConfirm] = useState(false)
  const [del, setDel] = useState(false)
  const [repOpen, setRepOpen] = useState(false)
  const [fileName, setFileName] = useState('Brand_Guidelines_v2.4_Final.pdf')
  const [savedMsg, setSavedMsg] = useState<string | null>(null)
  const notify = (msg: string) => { setSavedMsg(msg); setTimeout(() => setSavedMsg(null), 2500) }
  const [subs, setSubs] = useState([
    { l: 'Verify monochrome color tokens & contrast', d: true },
    { l: 'Export print-ready & web PDF', d: true },
    { l: 'Attach final Figma master link', d: false },
  ])
  const [note, setNote] = useState('Ready for internal review. Updated typography scale and spacing tokens.')
  const done = subs.filter((s) => s.d).length
  const pct = Math.round((done / subs.length) * 100)
  const details = [['Assignee', 'Raka Pratama'], ['Reviewer', 'Sinta Dewi'], ['Client', t.client], ['Project', 'Brand Identity Refresh'], ['Time logged', '6.5h / 8h']]
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="label text-mute"><Link to="/projects" className="hover:text-ink">Projects</Link> / <Link to="/projects/kerta-identity?tab=Overview" className="hover:text-ink">Brand Identity Refresh</Link> / <span className="text-ink">Task #{t.id}</span></div>
        <div className="flex gap-2">
          <select className="input !h-9 !w-auto !rounded-full text-[13px]" value={stage} onChange={(e) => setStage(+e.target.value)}>
            {stages.map((s, i) => <option key={s} value={i}>{s}</option>)}
          </select>
          <button className="btn-primary" onClick={() => setConfirm(true)}><Check size={14} />Mark as Complete</button>
        </div>
      </div>

      <div className="card mb-4 grid grid-cols-2 divide-x divide-line md:grid-cols-4">
        {stages.map((s, i) => (
          <div key={s} className="flex items-center gap-3 p-3">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full label-sm ${i <= stage ? 'bg-ink text-white' : 'bg-muted'}`}>{i + 1}</span>
            <div><div className="text-[13px] font-medium">{s}</div><div className="label-sm text-mute">{i < stage ? 'Done' : i === stage ? 'Active stage' : 'Pending'}</div></div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex gap-2"><Chip dark>{t.priority}</Chip><Chip>{t.id}</Chip></span>
              <span className="label flex items-center gap-1.5 text-mute"><Calendar size={13} />Due {t.due}</span>
            </div>
            <h1 className="text-[24px] font-semibold tracking-tight">Finalize Brand Guidelines v2.4 & Typography Scale</h1>
            <p className="mt-2 text-mute">Consolidate the updated monochrome color tokens, Swiss grid spacing rules, and Inter / IBM Plex Mono typographic hierarchy into the master brand book for {t.client}.</p>
          </div>

          <div className="card">
            <CardHeader title="Subtasks & Deliverables" right={`${done} of ${subs.length} completed (${pct}%)`} />
            <div className="h-1 bg-line"><div className="h-1 bg-ink transition-all" style={{ width: `${pct}%` }} /></div>
            {subs.map((s, i) => (
              <label key={s.l} className="flex cursor-pointer items-center gap-3 border-b border-line px-4 py-3 last:border-0">
                <input type="checkbox" className="h-4 w-4 accent-ink" checked={s.d} onChange={() => setSubs(subs.map((x, j) => j === i ? { ...x, d: !x.d } : x))} />
                <span className={`flex-1 ${s.d ? 'text-mute line-through' : ''}`}>{s.l}</span>
                <span className="label-sm text-mute">{s.d ? 'Done' : 'Pending'}</span>
              </label>
            ))}
          </div>

          <div className="card">
            <CardHeader title="Update Progress & Submit Deliverable" />
            <div className="space-y-3 p-4">
              <div className="flex items-center gap-3 rounded-xl border border-line p-3">
                <FileText size={18} />
                <div className="flex-1"><div className="font-mono text-[13px]">{fileName}</div><div className="label-sm text-mute">14.2 MB · Uploaded just now</div></div>
                <button className="btn-secondary !h-8" onClick={() => setRepOpen(true)}>Replace</button>
              </div>
              <div><div className="label mb-1.5 text-mute">Update note</div>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="w-full resize-none rounded-field border border-line bg-canvas p-3 outline-none focus:border-ink" /></div>
              {savedMsg && <div className="label-sm rounded-xl bg-ink px-3 py-2 text-white">{savedMsg}</div>}
              <div className="flex flex-wrap justify-end gap-2">
                <button className="btn-secondary" onClick={() => notify('Progress saved.')}>Save Progress</button>
                <button className="btn-secondary" onClick={() => { setStage(2); notify('Submitted for approval.') }}>Submit for Approval</button>
                <button className="btn-primary" onClick={() => setConfirm(true)}>Complete Task</button>
              </div>
            </div>
          </div>

          <div className="card">
            <CardHeader title="Activity & Revision Log" />
            {[['Raka Pratama', 'Today, 14:20', 'Attached Brand_Guidelines_v2.4_Final.pdf and checked off PDF export.'],
              ['Sinta Dewi', 'Yesterday, 17:45', '"Please ensure the IBM Plex Mono label-md tracking matches the 0.04em spec."'],
              ['System', 'Dec 14, 09:00', 'Task status moved to In Progress.']].map(([w, d, x]) => (
              <div key={d} className="flex gap-3 border-b border-line px-4 py-3 last:border-0">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" />
                <div><div><b>{w}</b> <span className="label-sm text-mute">· {d}</span></div><div className="text-mute">{x}</div></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card h-fit">
          <CardHeader title="Task Details" />
          <div className="divide-y divide-line">
            {details.map(([k, v]) => <div key={k} className="flex justify-between px-4 py-3"><span className="label text-mute">{k}</span><span className="font-medium">{v}</span></div>)}
            <div className="flex justify-between px-4 py-3"><span className="label text-mute">Tags</span><span className="flex gap-1.5"><Chip>Brand Design</Chip><Chip>Guidelines</Chip></span></div>
          </div>
        </div>
      </div>
      <Modal open={confirm} onClose={() => setConfirm(false)} size="sm" title="Mark as Complete" footer={<><button className="btn-secondary" onClick={() => setConfirm(false)}>Cancel</button><button className="btn-primary" onClick={() => { setStage(3); setConfirm(false); notify('Task marked as completed.') }}>Confirm</button></>}>
        <p className="text-[14px] text-mute">{t.title} will be moved to Completed. {pct < 100 ? `${subs.length - done} subtask(s) are still open.` : 'All subtasks are done.'}</p>
      </Modal>
      <Modal open={repOpen} onClose={() => setRepOpen(false)} size="sm" title="Replace Deliverable" footer={<><button className="btn-secondary" onClick={() => setRepOpen(false)}>Cancel</button><button className="btn-primary" onClick={() => { setRepOpen(false); notify('Deliverable replaced.') }}>Save File</button></>}>
        <Field label="File Name"><input className="input font-mono text-[13px]" value={fileName} onChange={(e) => setFileName(e.target.value)} /></Field>
      </Modal>
      <div className="mt-6 flex justify-end"><button className="btn-ghost text-danger" onClick={() => setDel(true)}>Delete task</button></div>
      <Modal open={del} onClose={() => setDel(false)} size="sm" title="Delete Task" footer={<><button className="btn-secondary" onClick={() => setDel(false)}>Cancel</button><Link to="/tasks" className="btn !bg-danger text-white">Delete</Link></>}>
        <p className="text-[14px] text-mute">This permanently removes {t.id} and its activity. This cannot be undone.</p>
      </Modal>
    </div>
  )
}
