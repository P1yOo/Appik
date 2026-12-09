import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Filter, Plus, List, LayoutGrid, MoreHorizontal } from 'lucide-react'
import { PageHeader, Tabs, StatusBadge, AvatarStack, Chip, Dots, Popover, Modal, Field } from '../components/ui'
import { projects } from '../data'

export default function Projects() {
  const [searchParams] = useSearchParams()
  const statusParam = searchParams.get('status')
  const [tab, setTab] = useState(statusParam || 'All Projects (12)')
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [list, setList] = useState(projects)
  const [fp, setFp] = useState(false)
  const [cat, setCat] = useState('All')
  const [npOpen, setNpOpen] = useState(false)
  const [npName, setNpName] = useState('')
  const [npClient, setNpClient] = useState('Kerta Living')
  const [npCat, setNpCat] = useState('Brand Identity')
  const map: Record<string, string | null> = { 'All Projects (12)': null, 'On Track (8)': 'On Track', 'In Review (3)': 'In Review', 'At Risk (1)': 'At Risk' }
  const shown = list.filter((p) => (!map[tab] || p.status === map[tab]) && (cat === 'All' || p.category === cat))

  const handleCreateProject = () => {
    if (!npName.trim()) return
    const id = npName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
    setList((prev) => [{
      id,
      name: npName.trim(),
      client: npClient.trim() || 'Kerta Living',
      category: npCat,
      status: 'On Track',
      progress: 10,
      due: 'Nov 30',
      team: ['EV', 'ML'],
    }, ...prev])
    setNpName('')
    setNpOpen(false)
  }
  return (
    <>
      <PageHeader title="Projects." desc="Manage active studio engagements, timelines, and deliverables."
        right={<div className="flex items-center gap-2">
          <div className="relative">
            <button className="btn-secondary" onClick={() => setFp(!fp)}><Filter size={14} />{cat === 'All' ? 'Filter' : cat}</button>
            <Popover open={fp} onClose={() => setFp(false)} className="w-44 p-1.5">
              {['All', 'Brand Identity', 'Social Media', 'Campaign', 'Packaging'].map((c) => (
                <button key={c} onClick={() => { setCat(c); setFp(false) }} className={`flex h-9 w-full items-center rounded-xl px-3 text-[13px] hover:bg-canvas ${cat === c ? 'font-medium' : ''}`}>{c}</button>
              ))}
            </Popover>
          </div>
          <div className="flex rounded-full border border-line bg-white p-0.5">
            {([['list', List], ['grid', LayoutGrid]] as const).map(([v, I]) => (
              <button key={v} onClick={() => setView(v)} className={`flex h-8 w-8 items-center justify-center rounded-full ${view === v ? 'bg-ink text-white' : 'text-mute'}`}><I size={14} /></button>
            ))}
          </div>
          <button className="btn-primary" onClick={() => setNpOpen(true)}><Plus size={14} />New Project</button>
        </div>} />
      <div className="dot-grid mb-4 h-5 rounded-lg bg-[length:12px_12px] opacity-60" />
      <div className="mb-4"><Tabs items={Object.keys(map)} value={tab} onChange={setTab} /></div>
      {view === 'list' ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead><tr className="bg-muted/60 label text-mute">
              {['Project & Client', 'Category', 'Status', 'Progress', 'Due Date', 'Team', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
            </tr></thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id} className="border-t border-line hover:bg-canvas">
                  <td className="px-4 py-3"><Link to={`/projects/${p.id}`} className="block font-medium">{p.name}<div className="text-[12px] font-normal text-mute">Client: {p.client}</div></Link></td>
                  <td className="px-4 py-3"><Chip>{p.category}</Chip></td>
                  <td className="px-4 py-3"><StatusBadge s={p.status} /></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="h-1 w-24 rounded bg-line"><div className="h-1 rounded bg-ink" style={{ width: `${p.progress}%` }} /></div><span className="label num">{p.progress}%</span></div></td>
                  <td className="label num px-4 py-3 text-mute">{p.due}</td>
                  <td className="px-4 py-3"><AvatarStack list={p.team} /></td>
                  <td className="px-4 py-3 text-mute"><MoreHorizontal size={16} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="card block p-4 hover:bg-canvas">
              <div className="mb-3 flex justify-between"><Chip>{p.category}</Chip><StatusBadge s={p.status} /></div>
              <div className="font-semibold">{p.name}</div>
              <div className="mb-3 text-[12px] text-mute">Client: {p.client}</div>
              <Dots value={p.progress} />
              <div className="mt-3 flex items-center justify-between"><AvatarStack list={p.team} /><span className="label num text-mute">{p.due}</span></div>
            </Link>
          ))}
        </div>
      )}
      <Modal open={npOpen} onClose={() => setNpOpen(false)} title="New Project" footer={<><button className="btn-secondary" onClick={() => setNpOpen(false)}>Cancel</button><button className="btn-primary" onClick={handleCreateProject}>Create Project</button></>}>
        <div className="space-y-3">
          <Field label="Project Name"><input className="input" value={npName} onChange={(e) => setNpName(e.target.value)} placeholder="e.g. Kerta Holiday Campaign" autoFocus /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Client"><input className="input" value={npClient} onChange={(e) => setNpClient(e.target.value)} placeholder="Kerta Living" /></Field>
            <Field label="Category"><select className="input" value={npCat} onChange={(e) => setNpCat(e.target.value)}>{['Brand Identity', 'Social Media', 'Campaign', 'Packaging'].map((c) => <option key={c}>{c}</option>)}</select></Field>
          </div>
        </div>
      </Modal>
    </>
  )
}
