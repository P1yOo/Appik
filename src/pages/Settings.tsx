import { useState } from 'react'
import { PageHeader, Tabs, CardHeader, Chip, Toggle, Field, Modal, Avatar } from '../components/ui'
import { team } from '../data'
import { Boxes, MessageSquare, Cloud, FileText, Plus } from 'lucide-react'

const tabs = ['General', 'Members & Roles', 'Billing & Plan', 'Integrations', 'Notifications']
const integ = [
  { n: 'Figma', d: 'Live frame embeds & version sync', i: Boxes, on: true },
  { n: 'Slack', d: 'Channel notifications & approval alerts', i: MessageSquare, on: true },
  { n: 'Google Drive', d: 'Attach deliverables & client assets', i: Cloud, on: false },
  { n: 'Notion', d: 'Link creative briefs & project wikis', i: FileText, on: false },
]
const roles = ['Owner', 'Admin', 'Editor', 'Viewer']

export default function Settings() {
  const [tab, setTab] = useState(tabs[0])
  const [approval, setApproval] = useState(true)
  const [archive, setArchive] = useState(false)
  const [invite, setInvite] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const [cfg, setCfg] = useState<string | null>(null)
  const [connected, setConnected] = useState<Record<string, boolean>>(Object.fromEntries(integ.map((x) => [x.n, x.on])))
  const [notif, setNotif] = useState<Record<string, boolean>>({ mention: true, assign: true, approval: true, digest: false, deadline: true, slack: true })
  const [saved, setSaved] = useState(false)
  const [dark, setDark] = useState(() => (localStorage.getItem('theme') ?? 'light') === 'dark')
  const toggleDark = (v: boolean) => {
    setDark(v)
    localStorage.setItem('theme', v ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', v)
  }

  const Integrations = (
    <div className="card">
      <CardHeader title="Connected Integrations" right={`${Object.values(connected).filter(Boolean).length} of 4 connected`} />
      <div className="grid gap-3 p-4 md:grid-cols-2">
        {integ.map((x) => (
          <div key={x.n} className="flex items-center gap-3 rounded-card border border-line p-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-canvas"><x.i size={18} /></span>
            <div className="min-w-0 flex-1"><div className="text-[14px] font-medium">{x.n}</div><div className="truncate text-[13px] text-mute">{x.d}</div></div>
            {connected[x.n]
              ? <button className="label-sm h-7 rounded-full bg-ink px-3 text-white" onClick={() => setCfg(x.n)}>Connected</button>
              : <button className="btn-secondary !h-7 !px-3 label-sm" onClick={() => setConnected({ ...connected, [x.n]: true })}>Connect</button>}
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <>
      <PageHeader title="Workspace Settings" desc="Manage your agency workspace, billing, and team preferences." />
      <div className="mb-6 border-b border-line pb-4"><Tabs items={tabs} value={tab} onChange={setTab} /></div>

      {tab === 'General' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card">
              <CardHeader title="Workspace Identity" right="Identity" />
              <div className="space-y-4 p-4">
                <div className="flex items-center justify-between rounded-card border border-line bg-canvas p-3">
                  <div><div className="text-[14px] font-medium">Dark Mode</div><div className="label-sm text-mute">Use dark theme across workspace</div></div>
                  <Toggle on={dark} onChange={toggleDark} label="Dark Mode" />
                </div>
                <div className="flex items-center gap-4 rounded-card bg-canvas p-4">
                  <div className="h-14 w-14 rounded-xl bg-white border border-line" />
                  <div className="flex-1"><div className="text-[14px] font-medium">Brand Logo</div><div className="label-sm text-mute">SVG or PNG, 128×128px</div></div>
                  <button className="btn-secondary">Upload</button>
                </div>
                <Field label="Workspace name"><input className="input" defaultValue="appik Studio" /></Field>
                <Field label="Workspace URL"><input className="input font-mono" defaultValue="https://appik.studio/workspace" /></Field>
                <div className="flex items-center justify-end gap-3">
                  {saved && <span className="label text-mute">Saved</span>}
                  <button className="btn-primary" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1800) }}>Save Changes</button>
                </div>
              </div>
            </div>
            <div className="card">
              <CardHeader title="Default Workflow & Approvals" right="Workflow" />
              <div className="p-4">
                {[['Require client approval before task completion', 'Tasks marked for external review cannot be closed without client sign-off.', approval, setApproval], ['Auto-archive approved deliverables after 30 days', 'Keeps active project boards focused on signed-off assets.', archive, setArchive]].map(([t, d, v, f]: any) => (
                  <div key={t} className="flex items-start justify-between gap-4 border-b border-line pb-4 mb-4">
                    <div><div className="text-[14px] font-medium">{t}</div><div className="text-[13px] text-mute">{d}</div></div>
                    <Toggle on={v} onChange={f} label={t} />
                  </div>
                ))}
                <Field label="Default project view"><select className="input"><option>Board</option><option>List</option><option>Timeline</option></select></Field>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-4"><span className="label-sm text-mute">Applies to all new projects</span><Chip>Auto-saved</Chip></div>
              </div>
            </div>
          </div>
          {Integrations}
        </div>
      )}

      {tab === 'Integrations' && Integrations}

      {tab === 'Members & Roles' && (
        <div className="card">
          <CardHeader title="Members & Roles" right={<button className="btn-primary !h-8" onClick={() => setInvite(true)}><Plus size={14} />Invite</button>} />
          {team.map((m, i) => (
            <div key={m.name} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0">
              <Avatar initials={m.name.split(' ').map((x) => x[0]).join('')} size={36} dark={i % 2 === 0} />
              <div className="min-w-0 flex-1"><div className="text-[14px] font-medium">{m.name}</div><div className="label-sm truncate text-mute">{m.email}</div></div>
              <Chip>{i === 0 ? 'Owner' : i < 3 ? 'Admin' : 'Editor'}</Chip>
              <button className="btn-secondary !h-8" onClick={() => setEditing(m.name)}>Edit</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'Billing & Plan' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <CardHeader title="Current Plan" right="Studio" />
            <div className="space-y-3 p-4">
              <div className="flex items-baseline gap-2"><span className="font-mono text-[40px] font-semibold tabular-nums tracking-tightest">$49</span><span className="label text-mute">/ month</span></div>
              <p className="text-[14px] text-mute">Up to 12 seats, unlimited projects, 500 GB file storage.</p>
              <div className="flex gap-2"><button className="btn-primary">Upgrade Plan</button><button className="btn-secondary">Cancel</button></div>
            </div>
          </div>
          <div className="card">
            <CardHeader title="Invoices" right="Last 3" />
            {[['Nov 01, 2026', '$49.00'], ['Oct 01, 2026', '$49.00'], ['Sep 01, 2026', '$49.00']].map(([d, a]) => (
              <div key={d} className="flex items-center justify-between border-b border-line px-4 py-3 text-[14px] last:border-0"><span className="font-mono tabular-nums text-mute">{d}</span><span className="font-mono tabular-nums">{a}</span><button className="btn-ghost !h-8">Download</button></div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Notifications' && (
        <div className="card max-w-2xl">
          <CardHeader title="Notification Preferences" right="Account" />
          {([['mention', 'Mentions', 'When someone @mentions you in a task or comment.'], ['assign', 'Assignments', 'When a task is assigned to you.'], ['approval', 'Approvals & revisions', 'Client feedback on deliverables.'], ['deadline', 'Deadline reminders', '24 hours before a task is due.'], ['digest', 'Daily email digest', 'A summary at 08:30 every weekday.'], ['slack', 'Slack alerts', 'Mirror alerts to connected channels.']] as const).map(([k, t, d]) => (
            <div key={k} className="flex items-center justify-between gap-4 border-b border-line px-4 py-3.5 last:border-0">
              <div><div className="text-[14px] font-medium">{t}</div><div className="text-[13px] text-mute">{d}</div></div>
              <Toggle on={notif[k]} onChange={(v) => setNotif({ ...notif, [k]: v })} label={t} />
            </div>
          ))}
        </div>
      )}

      <Modal open={invite} onClose={() => setInvite(false)} title="Invite Member" footer={<><button className="btn-secondary" onClick={() => setInvite(false)}>Cancel</button><button className="btn-primary" onClick={() => setInvite(false)}>Send Invite</button></>}>
        <div className="space-y-3"><Field label="Email"><input className="input" placeholder="name@studio.com" autoFocus /></Field><Field label="Role"><select className="input">{roles.slice(1).map((r) => <option key={r}>{r}</option>)}</select></Field></div>
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Role & Permissions" footer={<><button className="btn-secondary" onClick={() => setEditing(null)}>Cancel</button><button className="btn-primary" onClick={() => setEditing(null)}>Save</button></>}>
        <div className="space-y-3"><div className="text-[14px] font-medium">{editing}</div><Field label="Role"><select className="input">{roles.map((r) => <option key={r}>{r}</option>)}</select></Field>
          {['Manage projects', 'Approve deliverables', 'View billing'].map((p) => <label key={p} className="flex items-center gap-2 text-[14px]"><input type="checkbox" defaultChecked={p !== 'View billing'} className="accent-ink" />{p}</label>)}</div>
      </Modal>
      <Modal open={!!cfg} onClose={() => setCfg(null)} title={`Configure ${cfg}`} footer={<><button className="btn-secondary text-danger" onClick={() => { setConnected({ ...connected, [cfg!]: false }); setCfg(null) }}>Disconnect</button><button className="btn-primary" onClick={() => setCfg(null)}>Save</button></>}>
        <div className="space-y-3"><Field label="Workspace / team"><input className="input" defaultValue="appik-studio" /></Field><label className="flex items-center gap-2 text-[14px]"><input type="checkbox" defaultChecked className="accent-ink" />Sync new files automatically</label></div>
      </Modal>
    </>
  )
}
