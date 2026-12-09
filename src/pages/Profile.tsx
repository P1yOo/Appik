import { useState } from 'react'
import { PageHeader, CardHeader, Row, Avatar, Chip, Dots, Toggle, Modal, Field } from '../components/ui'
import { Pencil, CheckCircle2, MessageSquareText } from 'lucide-react'

export default function Profile() {
  const [twofa, setTwofa] = useState(true)
  const [edit, setEdit] = useState(false)
  const [pw, setPw] = useState(false)
  const [name, setName] = useState('Raka Pratama')
  return (
    <>
      <PageHeader title="My Profile" desc="Personal details, availability status, and notification preferences." />
      <div className="card mb-6 flex flex-wrap items-center gap-5 p-6">
        <Avatar initials="RP" size={80} dark />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><h2 className="text-[24px] font-semibold tracking-tight">{name}</h2><Chip><span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-ink" />Available • In studio</Chip></div>
          <div className="text-[14px]">Creative Director</div><div className="label text-mute">raka@appik.studio</div>
        </div>
        <button className="btn-secondary" onClick={() => setEdit(true)}><Pencil size={14} />Edit Profile</button>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="card"><CardHeader title="Personal Information" right="Identity" />
            <Row label="Full Name">{name}</Row><Row label="Role / Title">Creative Director</Row><Row label="Department">Creative & Design</Row><Row label="Timezone"><span className="font-mono">Asia/Jakarta (GMT+7)</span></Row></div>
          <div className="card"><CardHeader title="Security & Password" right="Access" />
            <div className="flex items-center justify-between border-b border-line px-4 py-3.5"><div><div className="text-[14px] font-medium">Password</div><div className="label-sm text-mute">Last changed 14 days ago</div></div><button className="btn-secondary" onClick={() => setPw(true)}>Update</button></div>
            <div className="flex items-center justify-between px-4 py-3.5"><div><div className="flex items-center gap-2 text-[14px] font-medium">Two-Factor Authentication {twofa && <Chip dark>Enabled</Chip>}</div><div className="text-[13px] text-mute">Authenticator app verification on new sign-ins</div></div><Toggle on={twofa} onChange={setTwofa} label="Two-factor authentication" /></div></div>
        </div>
        <div className="space-y-6">
          <div className="card"><CardHeader title="Work Preferences" right="Schedule" />
            <Row label={<div>Weekly Capacity<div className="mt-1"><Dots value={80} total={5} size={7} /></div></div>}><span className="font-mono tabular-nums">40 hrs/week</span></Row>
            <Row label="Focus Hours"><span className="font-mono tabular-nums">09:00 - 12:00</span></Row>
            <Row label="Email Digest"><Chip>Daily • 08:30</Chip></Row></div>
          <div className="card"><CardHeader title="Recent Activity" right="Log" />
            {[[CheckCircle2, 'Approved Brand Identity Guidelines v2.4', 'Brand Identity', '2h ago'], [MessageSquareText, 'Reviewed Q3 Social Campaign Key Visuals', 'Social Campaign', 'Yesterday'], [CheckCircle2, 'Signed off Studio Shoot Cutdown Deliverables', 'Content Production', '2d ago']].map(([I, t, p, w]: any) => (
              <div key={t} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0"><I size={18} /><div className="min-w-0 flex-1"><div className="truncate text-[14px]">{t}</div><div className="label-sm text-mute">{p}</div></div><span className="label-sm text-mute">{w}</span></div>
            ))}</div>
        </div>
      </div>
      <Modal open={edit} onClose={() => setEdit(false)} title="Edit Profile" footer={<><button className="btn-secondary" onClick={() => setEdit(false)}>Cancel</button><button className="btn-primary" onClick={() => setEdit(false)}>Save</button></>}>
        <div className="space-y-3"><Field label="Full name"><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></Field><Field label="Role"><input className="input" defaultValue="Creative Director" /></Field></div>
      </Modal>
      <Modal open={pw} onClose={() => setPw(false)} title="Update Password" footer={<><button className="btn-secondary" onClick={() => setPw(false)}>Cancel</button><button className="btn-primary" onClick={() => setPw(false)}>Update</button></>}>
        <div className="space-y-3">{['Current password', 'New password', 'Confirm new password'].map((l) => <Field key={l} label={l}><input type="password" className="input" /></Field>)}</div>
      </Modal>
    </>
  )
}
