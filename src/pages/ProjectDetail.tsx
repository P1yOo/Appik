import { useState, useRef } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { MoreHorizontal, FileText, Plus, ListPlus } from 'lucide-react'
import { Avatar, AvatarStack, Chip, Dots, Modal, Field, CardHeader, StatusBadge, Popover } from '../components/ui'
import CompareVersions from '../components/CompareVersions'
import { boardCols, projects, tasks } from '../data'

const tabs = ['Overview', 'List', 'Board', 'Calendar', 'Timeline', 'Files']

export default function ProjectDetail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const p = projects.find((x) => x.id === id) ?? projects[0]
  const initialTab = searchParams.get('tab')
  const [tab, setTab] = useState(initialTab && tabs.includes(initialTab) ? initialTab : 'Board')
  const [up, setUp] = useState(false)
  const [prev, setPrev] = useState<string | null>(null)
  const [cmp, setCmp] = useState(false)
  const [cm, setCm] = useState(0)
  const [sel, setSel] = useState<number | null>(14)
  const [cols, setCols] = useState(boardCols)
  const [dragged, setDragged] = useState<{ ci: number; ki: number } | null>(null)
  const [dragOver, setDragOver] = useState<number | null>(null)
  const lastSwap = useRef(0)

  const moveCard = (targetCi: number, targetKi?: number) => {
    if (!dragged) return
    if (dragged.ci === targetCi && (targetKi === undefined || dragged.ki === targetKi)) return
    const now = Date.now()
    if (now - lastSwap.current < 180) return
    lastSwap.current = now

    let nextKi = 0
    setCols((prev) => {
      const next = prev.map((c) => ({ ...c, cards: [...c.cards] }))
      const [moved] = next[dragged.ci].cards.splice(dragged.ki, 1)
      if (!moved) return prev
      if (targetKi !== undefined) {
        nextKi = targetKi
        next[targetCi].cards.splice(targetKi, 0, moved)
      } else {
        nextKi = next[targetCi].cards.length
        next[targetCi].cards.push(moved)
      }
      return next
    })
    setDragged({ ci: targetCi, ki: nextKi })
  }

  const handleDrop = () => {
    setDragged(null)
    setDragOver(null)
  }
  const [menuCol, setMenuCol] = useState<number | null>(null)
  const [newCardCol, setNewCardCol] = useState<number | null>(null)
  const [cardTitle, setCardTitle] = useState('')
  const [cardTag, setCardTag] = useState('Design')
  const [cardBy, setCardBy] = useState('EV')
  const [newListOpen, setNewListOpen] = useState(false)
  const [listName, setListName] = useState('')

  const handleCreateCard = () => {
    if (newCardCol === null || !cardTitle.trim()) return
    setCols((prev) => prev.map((c, idx) => idx === newCardCol ? {
      ...c,
      cards: [...c.cards, { tag: cardTag || 'Task', title: cardTitle.trim(), badge: 'Internal Review', by: cardBy || 'EV' }],
    } : c))
    setCardTitle('')
    setNewCardCol(null)
  }

  const handleCreateList = () => {
    if (!listName.trim()) return
    setCols((prev) => [...prev, { name: listName.trim(), cards: [] }])
    setListName('')
    setNewListOpen(false)
  }
  return (
    <div>
      <div className="label mb-3 flex flex-wrap items-center justify-between gap-2 text-mute">
        <span><Link to="/projects" className="hover:text-ink">Projects</Link> / {p.client} / PRJ-2026-04</span>
        <span className="flex gap-2"><Chip>Q4 Campaign</Chip><Chip dark>In Progress</Chip></span>
      </div>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-8 tracking-tightest md:text-[36px] md:leading-10">{p.name}</h1>
          <p className="mt-1 text-mute">Client: <b className="text-ink">{p.client}</b> · Editorial & paid social rollout</p>
        </div>
        <div className="card flex flex-wrap items-center gap-6 px-4 py-3">
          <Link to="/team" className="group block"><div className="label-sm text-mute">Project Manager</div><div className="mt-1 flex items-center gap-2 font-medium group-hover:underline"><Avatar initials="EV" size={24} dark />Elena Vance</div></Link>
          <Link to="/team" className="block hover:opacity-80"><div className="label-sm text-mute">Team</div><div className="mt-1"><AvatarStack list={p.team} /></div></Link>
          <div><div className="label-sm text-mute">Deadline</div><div className="label num mt-1.5">{p.due}</div></div>
          <div><div className="label-sm text-mute">Completion</div><div className="mt-1.5 flex items-center gap-2"><Dots value={p.progress} size={6} /><span className="label num">{p.progress}%</span></div></div>
        </div>
      </div>

      <div className="mb-4 flex gap-6 overflow-x-auto border-b border-line">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`-mb-px whitespace-nowrap border-b-2 px-1 pb-2.5 text-[14px] ${tab === t ? 'border-ink font-medium' : 'border-transparent text-mute hover:text-ink'}`}>{t}</button>
        ))}
      </div>

      {tab === 'Board' && (
        <div className="flex gap-4 overflow-x-auto rounded-card bg-muted/50 p-4">
          {cols.map((c, ci) => (
            <div
              key={`${c.name}-${ci}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(ci); if (dragged && dragged.ci !== ci) moveCard(ci) }}
              onDragLeave={() => setDragOver((prev) => prev === ci ? null : prev)}
              onDrop={handleDrop}
              className={`flex min-h-[420px] w-[240px] shrink-0 flex-col rounded-xl p-1 transition-colors duration-200 ${dragOver === ci ? 'bg-black/5 ring-1 ring-line' : ''}`}
            >
              <div className="relative mb-3 flex items-center justify-between">
                <span className="label">{c.name} <span className="ml-1 rounded-full bg-white px-1.5 py-0.5 text-mute">{c.cards.length}</span></span>
                <button
                  onClick={() => setMenuCol(menuCol === ci ? null : ci)}
                  className="rounded-lg p-1 text-mute hover:bg-white hover:text-ink"
                  aria-label={`Column ${c.name} actions`}
                >
                  <MoreHorizontal size={14} />
                </button>
                <Popover open={menuCol === ci} onClose={() => setMenuCol(null)} className="w-44 p-1.5">
                  <button
                    onClick={() => { setMenuCol(null); setNewCardCol(ci) }}
                    className="flex h-9 w-full items-center gap-2 rounded-xl px-3 text-[13px] hover:bg-canvas"
                  >
                    <Plus size={14} /> Create New Card
                  </button>
                  <button
                    onClick={() => { setMenuCol(null); setNewListOpen(true) }}
                    className="flex h-9 w-full items-center gap-2 rounded-xl px-3 text-[13px] hover:bg-canvas"
                  >
                    <ListPlus size={14} /> Create New List
                  </button>
                </Popover>
              </div>
              <div className="flex-1 space-y-3 pb-6">
                {c.cards.map((k, ki) => {
                  const matchedTask = tasks.find((t) => t.title.toLowerCase().includes(k.title.toLowerCase())) ?? tasks[0]
                  const isDragging = dragged?.ci === ci && dragged?.ki === ki
                  return (
                    <Link
                      key={`${k.title}-${ki}`}
                      to={`/tasks/${matchedTask.id}`}
                      draggable
                      onDragStart={() => setDragged({ ci, ki })}
                      onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(ci); moveCard(ci, ki) }}
                      onDrop={(e) => { e.preventDefault(); e.stopPropagation(); handleDrop() }}
                      onDragEnd={handleDrop}
                      className={`block cursor-grab rounded-xl border border-line bg-white p-3 transition-all duration-200 hover:border-ink active:cursor-grabbing ${isDragging ? 'scale-[0.97] opacity-35' : ''}`}
                    >
                      <div className="mb-2 flex items-center justify-between"><Chip>{k.tag}</Chip><span className="h-1.5 w-1.5 rounded-full bg-ink" /></div>
                      <div className="mb-3 font-medium leading-5">{k.title}</div>
                      <div className="flex items-center justify-between">
                        <span className={`label-sm rounded-full px-2 py-0.5 ${k.badge === 'Approved' ? 'bg-ink text-white' : 'border border-line'}`}>{k.badge}</span>
                        <Avatar initials={k.by} size={22} />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'List' && (
        <div className="card">
          {tasks.map((t) => (
            <Link to={`/tasks/${t.id}`} key={t.id} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0 hover:bg-canvas">
              <span className="h-4 w-4 rounded border border-mute" />
              <span className="flex-1">{t.title}</span>
              <Chip>{t.status}</Chip><span className="label num w-16 text-right text-mute">{t.due}</span>
            </Link>
          ))}
        </div>
      )}

      {tab === 'Files' && (
        <>
        <div className="mb-4 flex justify-end"><button className="btn-primary" onClick={() => setUp(true)}>Upload File</button></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['Brand_Guidelines_v2.4.pdf', 'Moodboard_Final.fig', 'Caption_Batch_1.docx', 'Reel_02_Cut.mp4'].map((f) => (
            <div key={f} className="relative"><button onClick={() => setPrev(f)} className="card p-4 text-left hover:bg-canvas"><div className="dot-grid mb-3 flex h-24 items-center justify-center rounded-xl bg-canvas"><FileText size={24} /></div><div className="truncate font-mono text-[13px]">{f}</div><div className="label-sm text-mute">Updated today</div></button>{f.endsWith('.pdf') && <button className="label-sm absolute right-3 top-3 rounded-full border border-line bg-white px-2 py-1 hover:bg-muted" onClick={() => setCmp(true)}>Compare</button>}</div>
          ))}
        </div>
        </>
      )}

      {tab === 'Overview' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="card lg:col-span-2"><CardHeader title="Project Summary" right="Overview" />
            <div className="space-y-4 p-4 text-[14px]"><p className="text-mute">{p.name} is in the {p.category.toLowerCase()} track. Current phase: concept refinement and internal review.</p>
              <div><div className="label-sm mb-2 text-mute">Progress · {p.progress}%</div><Dots value={p.progress} total={20} /></div>
              <div className="flex items-center gap-3"><StatusBadge s={p.status} /><span className="label text-mute">Due {p.due}</span></div></div></div>
          <div className="card"><CardHeader title="Team" right={<Link to="/team" className="hover:text-ink">{p.team.length} members</Link>} />
            {p.team.map((m, i) => <Link to="/team" key={m} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0 hover:bg-canvas"><Avatar initials={m} dark={i % 2 === 0} /><span className="text-[14px]">{m}</span></Link>)}</div>
        </div>
      )}

      {tab === 'Timeline' && (
        <div className="card overflow-x-auto"><CardHeader title="Timeline" right="Oct — Dec 2026" />
          <div className="min-w-[640px] p-4">
            <div className="label-sm mb-2 grid grid-cols-12 text-mute">{['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'].map((w) => <span key={w}>{w}</span>)}</div>
            {[['Discovery', 0, 2], ['Concept', 2, 3], ['Production', 4, 5], ['Review', 8, 2], ['Delivery', 10, 2]].map(([n, st, ln]: any, i) => (
              <div key={n} className="grid grid-cols-12 items-center border-t border-line py-2.5">
                <span className="col-span-12 mb-1 text-[13px]">{n}</span>
                <div style={{ gridColumnStart: st + 1, gridColumnEnd: `span ${ln}` }} className={`h-3 rounded-full ${i < 2 ? 'bg-ink' : 'bg-line'}`} />
              </div>))}
          </div></div>
      )}

      {tab === 'Calendar' && (() => {
        const ms: Record<number, string> = { 21: 'Concept review with client', 28: 'Final delivery', 4: 'Post-delivery retrospective', 14: 'Internal review checkpoint' }
        const names = ['October 2026', 'November 2026']
        const start = cm === 0 ? 3 : 6, days = cm === 0 ? 31 : 30
        const cells = Array.from({ length: Math.ceil((start + days) / 7) * 7 }, (_, i) => i - start + 1)
        return (<div className="card overflow-x-auto"><CardHeader title="Milestones" right={<span className="flex items-center gap-2"><button onClick={() => setCm(0)} disabled={cm === 0}>‹</button>{names[cm]}<button onClick={() => setCm(1)} disabled={cm === 1}>›</button></span>} />
          <div className="min-w-[640px]"><div className="grid grid-cols-7 border-b border-line bg-muted/60">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => <div key={d} className="label px-3 py-2 text-mute">{d}</div>)}</div>
          <div className="grid grid-cols-7">{cells.map((d, i) => { const ok = d >= 1 && d <= days; const m = ok ? ms[d] : undefined
            const mm = cm === 0 ? (d === 21 || d === 28 || d === 14) : d === 4
            return <button key={i} disabled={!ok} onClick={() => setSel(d)} className={`min-h-[84px] border-b border-r border-line p-2 text-left [&:nth-child(7n)]:border-r-0 ${ok ? 'hover:bg-canvas' : 'bg-canvas'} ${sel === d && ok ? 'bg-canvas ring-1 ring-inset ring-ink' : ''}`}>
              {ok && <><span className="label num text-mute">{String(d).padStart(2, '0')}</span>{m && mm && <div className="mt-1 rounded-lg bg-ink px-1.5 py-1 text-[11px] leading-4 text-white">{m}</div>}</>}</button> })}</div></div></div>)
      })()}

      <CompareVersions open={cmp} onClose={() => setCmp(false)} />
      <Modal open={up} onClose={() => setUp(false)} title="Upload File" footer={<><button className="btn-secondary" onClick={() => setUp(false)}>Cancel</button><button className="btn-primary" onClick={() => setUp(false)}>Upload</button></>}>
        <div className="space-y-3"><div className="dot-grid grid h-28 place-items-center rounded-card border border-dashed border-line bg-canvas text-[13px] text-mute">Drop files here or click to browse</div><Field label="Version note"><input className="input" placeholder="e.g. v2.5 — updated palette" /></Field></div>
      </Modal>
      <Modal open={!!prev} onClose={() => setPrev(null)} size="lg" title={prev ?? ''} footer={<button className="btn-primary" onClick={() => setPrev(null)}>Close</button>}>
        <div className="dot-grid grid h-72 place-items-center rounded-card bg-canvas"><FileText size={40} strokeWidth={1.25} /></div>
        <div className="label-sm mt-3 text-mute">Preview unavailable in demo · Updated today</div>
      </Modal>
      <Modal open={newCardCol !== null} onClose={() => setNewCardCol(null)} title={`New Card${newCardCol !== null ? ` · ${cols[newCardCol]?.name}` : ''}`} footer={<><button className="btn-secondary" onClick={() => setNewCardCol(null)}>Cancel</button><button className="btn-primary" onClick={handleCreateCard}>Create Card</button></>}>
        <div className="space-y-3">
          <Field label="Card Title"><input className="input" value={cardTitle} onChange={(e) => setCardTitle(e.target.value)} placeholder="e.g. Hero Banner Revision" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tag"><input className="input" value={cardTag} onChange={(e) => setCardTag(e.target.value)} placeholder="Design" /></Field>
            <Field label="Assignee Initials"><input className="input" value={cardBy} onChange={(e) => setCardBy(e.target.value.toUpperCase().slice(0, 2))} placeholder="EV" /></Field>
          </div>
        </div>
      </Modal>
      <Modal open={newListOpen} onClose={() => setNewListOpen(false)} size="sm" title="Create New List" footer={<><button className="btn-secondary" onClick={() => setNewListOpen(false)}>Cancel</button><button className="btn-primary" onClick={handleCreateList}>Create List</button></>}>
        <Field label="List Name"><input className="input" value={listName} onChange={(e) => setListName(e.target.value)} placeholder="e.g. QA Review" /></Field>
      </Modal>
    </div>
  )
}
