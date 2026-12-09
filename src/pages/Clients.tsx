import { useState } from 'react'
import { PageHeader, Tabs, Chip, Drawer, Field } from '../components/ui'
import { clients } from '../data'

export default function Clients() {
  const [tab, setTab] = useState('All')
  const [edit, setEdit] = useState<(typeof clients)[number] | null>(null)
  const shown = clients.filter((c) => tab === 'All' || c.status === tab)
  const active = clients.filter((c) => c.status === 'Active').length
  return (
    <>
      <PageHeader title="Clients." desc="Active studio partnerships, retainers, and brand engagements."
        right={<div className="card label flex gap-4 !rounded-full px-4 py-2 text-mute"><span>Total clients: <b className="text-ink">{String(clients.length).padStart(2, '0')}</b></span><span>Active: <b className="text-ink">{String(active).padStart(2, '0')}</b></span><span>On hold: <b className="text-ink">{String(clients.length - active).padStart(2, '0')}</b></span></div>} />
      <div className="dot-grid mb-4 h-5 rounded-lg bg-[length:12px_12px] opacity-60" />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Tabs items={['All', 'Active', 'On Hold']} value={tab} onChange={setTab} />
        <span className="label text-mute">Showing {String(shown.length).padStart(2, '0')} clients</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((c) => (
          <div key={c.id} onClick={() => setEdit(c)} className="card cursor-pointer p-4 transition-colors hover:bg-canvas">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl font-mono text-[14px] font-medium ${c.dark ? 'bg-ink text-white' : 'bg-muted'}`}>{c.initials}</span>
                <div><div className="text-[18px] font-semibold tracking-tight">{c.name}</div><Chip>{c.industry}</Chip></div>
              </div>
              <Chip dark={c.status === 'Active'}>{c.status}</Chip>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[13px]">
              <span className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted label-sm">{c.lead[0]}</span>{c.lead}</span>
              <span className="label num">{String(c.projects).padStart(2, '0')} Projects</span>
            </div>
          </div>
        ))}
      </div>
      <Drawer open={!!edit} onClose={() => setEdit(null)} title="Client Detail">
        {edit && (
          <div className="space-y-5" key={edit.id}>
            <div className="flex items-center gap-3">
              <span className={`flex h-14 w-14 items-center justify-center rounded-xl font-mono text-[16px] font-medium ${edit.dark ? 'bg-ink text-white' : 'bg-muted'}`}>{edit.initials}</span>
              <div>
                <div className="text-[20px] font-semibold tracking-tight">{edit.name}</div>
                <div className="mt-1 flex gap-2"><Chip>{edit.industry}</Chip><Chip dark={edit.status === 'Active'}>{edit.status}</Chip></div>
              </div>
            </div>
            <div className="card divide-y divide-line text-[14px]">
              <div className="flex justify-between px-4 py-3"><span className="text-mute">Account Lead</span><span className="font-medium">{edit.lead}</span></div>
              <div className="flex justify-between px-4 py-3"><span className="text-mute">Active Projects</span><span className="font-mono">{String(edit.projects).padStart(2, '0')}</span></div>
            </div>
            <div className="space-y-3 border-t border-line pt-4">
              <div className="label text-mute">Edit Client</div>
              <Field label="Name"><input className="input" defaultValue={edit.name} /></Field>
              <Field label="Industry"><input className="input" defaultValue={edit.industry} /></Field>
              <Field label="Status"><select className="input" defaultValue={edit.status}><option>Active</option><option>On Hold</option></select></Field>
            </div>
            <div className="flex gap-2 pt-2">
              <button className="btn-secondary flex-1" onClick={() => setEdit(null)}>Close</button>
              <button className="btn-primary flex-1" onClick={() => setEdit(null)}>Save Changes</button>
            </div>
          </div>
        )}
      </Drawer>
    </>
  )
}
