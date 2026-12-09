import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Plus } from 'lucide-react'
import { PageHeader, Tabs, Chip, Dots, Avatar, Modal, Drawer, Field } from '../components/ui'
import { team } from '../data'

export default function Team() {
  const nav = useNavigate()
  const [tab, setTab] = useState('All')
  const [sel, setSel] = useState<(typeof team)[number] | null>(null)
  const [inv, setInv] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [assignTitle, setAssignTitle] = useState('')
  const depts = ['All', 'Creative', 'Design', 'Content', 'Production', 'Account Management']
  const shown = team.filter((m) => tab === 'All' || m.dept === tab)
  return (
    <>
      <PageHeader title="Team." desc="Agency members, departments, and current creative workload."
        right={<div className="flex items-center gap-3">
          <span className="card label hidden !rounded-full px-4 py-2 text-mute sm:block">Total: 12 · Active: 10 · Guests: 02</span>
          <button className="btn-primary" onClick={() => setInv(true)}><Plus size={14} />Invite Member</button></div>} />
      <div className="mb-4"><Tabs items={depts} value={tab} onChange={setTab} /></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((m, i) => (
          <div key={m.email} onClick={() => setSel(m)} className="card cursor-pointer p-4 hover:bg-canvas">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar initials={m.name.split(' ').map((w) => w[0]).join('')} size={48} dark={i % 2 === 0} />
                <div><div className="text-[18px] font-semibold tracking-tight">{m.name}</div><div className="text-[13px] text-mute">{m.email}</div></div>
              </div>
              <MoreHorizontal size={16} className="text-mute" />
            </div>
            <div className="mt-3"><Chip>{m.role} · {m.dept}</Chip></div>
            <div className="mt-4 grid grid-cols-2 border-t border-line pt-3">
              <div><div className="label-sm text-mute">Active projects</div><div className="num text-[20px] font-semibold">{String(m.projects).padStart(2, '0')}</div></div>
              <div><div className="label-sm text-mute">Assigned tasks</div><div className="num text-[20px] font-semibold">{String(m.tasks).padStart(2, '0')}</div></div>
            </div>
            <div className="mt-3 border-t border-line pt-3">
              <div className="mb-2 flex justify-between"><span className="label-sm text-mute">Workload</span><span className="label-sm num">{m.load}% capacity</span></div>
              <Dots value={m.load} />
            </div>
          </div>
        ))}
      </div>
      <Drawer open={!!sel} onClose={() => setSel(null)} title="Member Detail">
        {sel && (<div className="space-y-4">
          <div className="flex items-center gap-3"><Avatar initials={sel.name.split(' ').map((w) => w[0]).join('')} size={56} dark /><div><div className="text-[18px] font-semibold">{sel.name}</div><div className="text-[13px] text-mute">{sel.role}</div></div></div>
          <div className="card divide-y divide-line text-[14px]">{[['Email', sel.email], ['Department', sel.dept], ['Projects', sel.projects], ['Tasks', sel.tasks]].map(([k, v]) => <div key={k as string} className="flex justify-between px-4 py-3"><span className="text-mute">{k}</span><span className="font-mono">{v}</span></div>)}</div>
          <div><div className="label-sm mb-2 text-mute">Workload · {sel.load}%</div><Dots value={sel.load} /></div>
          <div className="flex gap-2">
            <button className="btn-secondary flex-1" onClick={() => { setSel(null); nav('/inbox') }}>Message</button>
            <button className="btn-primary flex-1" onClick={() => setAssignOpen(true)}>Assign task</button>
          </div>
        </div>)}
      </Drawer>
      <Modal open={inv} onClose={() => setInv(false)} title="Invite Member" footer={<><button className="btn-secondary" onClick={() => setInv(false)}>Cancel</button><button className="btn-primary" onClick={() => setInv(false)}>Send Invite</button></>}>
        <div className="space-y-3"><Field label="Email"><input className="input" placeholder="name@studio.com" autoFocus /></Field><Field label="Department"><select className="input">{depts.slice(1).map((d) => <option key={d}>{d}</option>)}</select></Field></div>
      </Modal>
      <Modal open={assignOpen} onClose={() => setAssignOpen(false)} size="sm" title={`Assign Task · ${sel?.name ?? ''}`} footer={<><button className="btn-secondary" onClick={() => setAssignOpen(false)}>Cancel</button><button className="btn-primary" onClick={() => { setAssignTitle(''); setAssignOpen(false) }}>Assign</button></>}>
        <div className="space-y-3">
          <Field label="Task Title"><input className="input" value={assignTitle} onChange={(e) => setAssignTitle(e.target.value)} placeholder="e.g. Finalize Hero Banner" autoFocus /></Field>
          <Field label="Due Date"><input className="input" defaultValue="Nov 15" /></Field>
        </div>
      </Modal>
    </>
  )
}
