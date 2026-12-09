import { useState, useEffect } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutGrid, CheckSquare, Inbox, Users, Folder, Calendar, UserRound, BarChart3, Settings, User, Search, Plus, Bell, Menu, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { Logo, Modal, Avatar, Popover, Tabs, Field } from './ui'
import CommandPalette from './CommandPalette'
import { inbox } from '../data'

const nav = [
  { to: '/', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/tasks', label: 'My Tasks', icon: CheckSquare },
  { to: '/inbox', label: 'Inbox', icon: Inbox, badge: '04' },
  { to: '/clients', label: 'Clients', icon: Users },
  { to: '/projects', label: 'Projects', icon: Folder },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
  { to: '/team', label: 'Team', icon: UserRound },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]
const link = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-full px-3 h-10 text-[14px] transition-colors ${isActive ? 'bg-muted font-medium' : 'text-ink/80 hover:bg-canvas'}`

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [quick, setQuick] = useState(false)
  const [qtab, setQtab] = useState('Task')
  const [cmd, setCmd] = useState(false)
  const [notif, setNotif] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const theme = localStorage.getItem('theme') ?? 'light'
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const h = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd((v) => !v) } }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])
  const { pathname } = useLocation()
  const day = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()

  const side = (
    <aside className={`relative flex h-full flex-col border-r border-line bg-white py-5 transition-all duration-300 ${collapsed ? 'w-[72px] px-2.5' : 'w-60 px-4'}`}>
      <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-14 bg-[length:12px_12px] opacity-40 transition-opacity duration-300" />
      <div className={`relative mb-6 flex items-center ${collapsed ? 'justify-center' : 'justify-between px-2'}`}>
        {!collapsed && <Link to="/"><Logo /></Link>}
        <button onClick={() => setCollapsed((v) => !v)} className="hidden h-8 w-8 items-center justify-center rounded-full text-mute hover:bg-muted hover:text-ink lg:flex" aria-label="Toggle sidebar">
          {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
        </button>
      </div>
      {!collapsed && <div className="label mb-2 px-3 text-mute">Workspace</div>}
      <nav className="space-y-1" onClick={() => setOpen(false)}>
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `${link({ isActive })} ${collapsed ? 'justify-center px-0' : ''}`} title={collapsed ? n.label : undefined}>
            <n.icon size={18} strokeWidth={1.75} className="shrink-0" />
            {!collapsed && <span className="flex-1">{n.label}</span>}
            {!collapsed && n.badge && <span className="label-sm rounded-full bg-muted px-2 py-0.5">{n.badge}</span>}
          </NavLink>
        ))}
      </nav>
      {!collapsed && <div className="label mb-2 mt-6 px-3 text-mute">Projects</div>}
      <div className={`space-y-1 ${collapsed ? 'mt-4' : ''}`}>
        {[['Brand Identity', 'kerta-identity'], ['Social Campaign', 'sora-launch'], ['Content Production', 'monolith-issue09']].map(([n, id]) => (
          <Link key={id} to={`/projects/${id}`} onClick={() => setOpen(false)} title={collapsed ? n : undefined} className={`flex h-9 items-center gap-3 text-[14px] text-ink/80 hover:text-ink ${collapsed ? 'justify-center px-0' : 'px-3'}`}>
            <span className="h-2 w-2 shrink-0 rounded-full bg-mute" />{!collapsed && n}
          </Link>
        ))}
      </div>
      <div className="mt-auto space-y-1 border-t border-line pt-4" onClick={() => setOpen(false)}>
        <NavLink to="/settings" title={collapsed ? 'Settings' : undefined} className={({ isActive }) => `${link({ isActive })} ${collapsed ? 'justify-center px-0' : ''}`}><Settings size={18} strokeWidth={1.75} className="shrink-0" />{!collapsed && 'Settings'}</NavLink>
        <NavLink to="/profile" title={collapsed ? 'Profile' : undefined} className={({ isActive }) => `${link({ isActive })} ${collapsed ? 'justify-center px-0' : ''}`}><User size={18} strokeWidth={1.75} className="shrink-0" />{!collapsed && 'Profile'}</NavLink>
      </div>
    </aside>
  )

  return (
    <div className="flex h-full overflow-x-hidden">
      <div className="hidden lg:block">{side}</div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-ink/30" />
          <div className="relative h-full w-60" onClick={(e) => e.stopPropagation()}>{side}</div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <header className="flex h-[62px] shrink-0 items-center gap-3 border-b border-line bg-white px-4 md:px-6">
          <button className="btn-ghost !px-2 lg:hidden" onClick={() => setOpen(true)}><Menu size={20} /></button>
          <div className="label hidden text-mute sm:block">{day} / <span className="text-ink">Workspace 01</span></div>
          <button onClick={() => setCmd(true)} className="relative ml-auto hidden h-10 w-full max-w-[320px] items-center rounded-full bg-canvas pl-9 pr-3 text-left text-[14px] text-mute md:flex">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" />Search tasks, clients...<kbd className="label-sm ml-auto rounded bg-white px-1.5">⌘K</kbd>
          </button>
          <button onClick={() => setQuick(true)} className="btn-primary ml-auto md:ml-0"><Plus size={16} /><span className="label">Quick Create</span></button>
          <div className="relative">
            <button aria-label="Notifications" onClick={() => { setNotif(!notif); setMenu(false) }} className="relative btn-ghost !px-2"><Bell size={18} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-ink" /></button>
            <Popover open={notif} onClose={() => setNotif(false)} className="w-[340px]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3"><h3 className="text-[16px] font-semibold">Notifications</h3><Link to="/inbox" onClick={() => setNotif(false)} className="label text-mute hover:text-ink">View all</Link></div>
              {inbox.slice(0, 4).map((n) => (
                <Link key={n.id} to="/inbox" onClick={() => setNotif(false)} className="flex gap-3 border-b border-line px-4 py-3 last:border-0 hover:bg-canvas">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? 'bg-ink' : 'bg-line'}`} />
                  <div className="min-w-0 text-[13px]"><span className="font-medium">{n.who}</span> {n.text} <span className="font-medium">{n.target}</span><div className="label-sm mt-0.5 text-mute">{n.time}</div></div>
                </Link>
              ))}
            </Popover>
          </div>
          <div className="relative">
            <button aria-label="Account menu" onClick={() => { setMenu(!menu); setNotif(false) }}><Avatar initials="RP" size={36} dark /></button>
            <Popover open={menu} onClose={() => setMenu(false)} className="w-56 p-1.5">
              <div className="px-3 py-2"><div className="text-[14px] font-medium">Raka Pratama</div><div className="label-sm text-mute">raka@appik.studio</div></div>
              <div className="my-1 border-t border-line" />
              {[['/profile', 'Profile'], ['/settings', 'Settings']].map(([to, l]) => <Link key={to} to={to} onClick={() => setMenu(false)} className="flex h-9 items-center rounded-xl px-3 text-[14px] hover:bg-canvas">{l}</Link>)}
              <Link to="/login" className="flex h-9 items-center rounded-xl px-3 text-[14px] hover:bg-canvas">Sign out</Link>
            </Popover>
          </div>
        </header>
        <main key={pathname} className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1440px] p-4 md:p-6"><Outlet /></div>
        </main>
      </div>

      <CommandPalette open={cmd} onClose={() => setCmd(false)} onCreate={() => setQuick(true)} />
      <Modal open={quick} onClose={() => setQuick(false)} title="Quick Create" footer={<><button className="btn-secondary" onClick={() => setQuick(false)}>Cancel</button><button className="btn-primary" onClick={() => setQuick(false)}>Create {qtab}</button></>}>
        <div className="space-y-3">
          <Tabs items={['Task', 'Project', 'Deliverable']} value={qtab} onChange={setQtab} />
          <Field label="Title"><input className="input" placeholder={`${qtab} title`} autoFocus /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Client"><select className="input"><option>Kerta Living</option><option>Nusa Coffee</option><option>Studio Aura</option></select></Field>
            <Field label="Due date"><input type="date" className="input font-mono" /></Field>
          </div>
          {qtab !== 'Project' && <Field label="Priority"><select className="input"><option>Medium</option><option>High</option><option>Urgent</option><option>Low</option></select></Field>}
          <Field label="Description"><textarea className="input !h-20 py-2" placeholder="Add context..." /></Field>
        </div>
      </Modal>
    </div>
  )
}
