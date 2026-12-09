import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, PlusCircle, CheckSquare, Calendar, Folder, Circle, UserRound } from 'lucide-react'
import { projects, tasks, team } from '../data'

type Item = { group: string; label: string; sub?: string; hint?: string; icon: any; go?: string; act?: string }

export default function CommandPalette({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: () => void }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const nav = useNavigate()
  const items = useMemo<Item[]>(() => [
    { group: 'Quick Actions', label: 'Create New Task', hint: 'C', icon: PlusCircle, act: 'create' },
    { group: 'Quick Actions', label: 'Go to My Tasks', hint: 'G then T', icon: CheckSquare, go: '/tasks' },
    { group: 'Quick Actions', label: 'Open Creative Calendar', hint: 'G then C', icon: Calendar, go: '/calendar' },
    ...projects.map((p) => ({ group: 'Projects', label: p.name.split(' — ')[0], sub: p.client, hint: p.status, icon: Folder, go: `/projects/${p.id}` })),
    ...tasks.map((t) => ({ group: 'Tasks', label: t.title, sub: t.code, hint: t.status, icon: Circle, go: `/tasks/${t.id}` })),
    ...team.map((m) => ({ group: 'Team & Clients', label: m.name, sub: m.role, hint: 'Team', icon: UserRound, go: '/team' })),
  ], [])
  const list = items.filter((i) => `${i.label} ${i.sub ?? ''}`.toLowerCase().includes(q.toLowerCase())).slice(0, 12)
  useEffect(() => { setIdx(0) }, [q])
  useEffect(() => { if (open) setQ('') }, [open])
  if (!open) return null
  const run = (i?: Item) => { if (!i) return; onClose(); i.act === 'create' ? onCreate() : i.go && nav(i.go) }
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((v) => Math.min(v + 1, list.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((v) => Math.max(v - 1, 0)) }
    if (e.key === 'Enter') run(list[idx])
    if (e.key === 'Escape') onClose()
  }
  let last = ''
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 p-4 pt-3.5" onClick={onClose}>
      <div role="dialog" aria-label="Command palette" className="w-full max-w-xl overflow-hidden rounded-card border border-line bg-white shadow-float" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={18} className="text-mute" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Search workspace..." className="flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-mute" />
          <kbd className="label-sm rounded bg-muted px-1.5 py-0.5">ESC</kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {list.length === 0 && <div className="p-6 text-center text-[14px] text-mute">No results for “{q}”</div>}
          {list.map((i, n) => {
            const head = i.group !== last ? <div className="label-sm px-3 pb-1 pt-3 text-mute">{i.group}</div> : null
            last = i.group
            return (
              <div key={i.group + i.label}>
                {head}
                <button onMouseEnter={() => setIdx(n)} onClick={() => run(i)} className={`flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[14px] ${n === idx ? 'bg-canvas' : ''}`}>
                  <i.icon size={16} className="shrink-0" />
                  <span className="truncate"><span className="font-medium">{i.label}</span>{i.sub && <span className="text-mute"> — {i.sub}</span>}</span>
                  {i.hint && <span className="label-sm ml-auto shrink-0 rounded-full bg-muted px-2 py-0.5">{i.hint}</span>}
                </button>
              </div>
            )
          })}
        </div>
        <div className="label-sm flex gap-4 border-t border-line bg-canvas px-4 py-2.5 text-mute"><span>↑↓ navigate</span><span>↵ select</span><span>ESC close</span><span className="ml-auto">APPIK ⌘K</span></div>
      </div>
    </div>
  )
}
