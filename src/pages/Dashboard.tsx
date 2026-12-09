import { Link } from 'react-router-dom'
import { Users, Folder, CheckSquare, CheckCircle2 } from 'lucide-react'
import { Dots, CardHeader, Chip } from '../components/ui'
import { projects, tasks } from '../data'

export default function Dashboard() {
  const stats = [
    ['Clients', '08', '+2 this month', Users, '/clients'], ['Projects', '12', '04 active', Folder, '/projects'],
    ['Tasks', '34', '06 due today', CheckSquare, '/tasks'], ['Completed', '21', '61.7% rate', CheckCircle2, '/tasks'],
  ] as const
  const pipe = [
    ['Planning', '04', '/projects?status=On Track (8)'], ['In Production', '05', '/projects?status=On Track (8)'],
    ['In Review', '02', '/projects?status=In Review (3)'], ['Approved', '01', '/tasks'], ['Delivered', '09', '/projects'],
  ] as const
  return (
    <div className="space-y-4">
      <div className="card dot-grid relative overflow-hidden bg-[length:14px_14px] p-6">
        <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-white via-white to-transparent" />
        <div className="relative">
          <div className="label text-mute">Make work neat.</div>
          <h1 className="mt-1 text-[34px] font-semibold leading-9 tracking-tightest md:text-[48px] md:leading-[52px]">Overview.</h1>
          <p className="mt-1 text-[15px] text-mute md:text-[16px]">Your creative workspace at a glance.</p>
        </div>
        <span className="label relative mt-3 inline-block rounded-full bg-muted px-3 py-1.5 md:absolute md:bottom-6 md:right-6 md:mt-0">Q3 / Week 08</span>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([l, v, s, I, to]) => (
          <Link to={to} key={l} className="card block p-4 transition-colors hover:bg-canvas">
            <div className="flex justify-between"><span className="label text-mute">{l}</span><I size={16} /></div>
            <div className="mt-4 flex items-end justify-between"><span className="num text-[40px] font-semibold leading-10 tracking-tightest">{v}</span><span className="label-sm text-mute">{s}</span></div>
          </Link>
        ))}
      </div>

      <div className="card">
        <CardHeader title="Creative Production Overview" right={<Link to="/projects">Pipeline status</Link>} />
        <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-5">
          {pipe.map(([l, v, to], i) => (
            <Link to={to} key={l} className={`block rounded-xl border p-3 transition-opacity hover:opacity-85 ${i === 4 ? 'border-ink bg-ink text-white' : 'border-line bg-canvas hover:border-ink'}`}>
              <div className="label-sm opacity-70">{l}</div>
              <div className="num mt-2 text-[28px] font-semibold leading-8 tracking-tight">{v}</div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card min-w-0">
          <CardHeader title="Active Projects" right={<Link to="/projects">View all</Link>} />
          {projects.slice(0, 3).map((p) => (
            <Link to={`/projects/${p.id}`} key={p.id} className="block border-b border-line px-4 py-4 last:border-0 hover:bg-canvas">
              <div className="flex justify-between"><span className="font-medium">{p.name.replace(' — ', ' — ')}</span><span className="label num">{p.progress}%</span></div>
              <div className="mt-2"><Dots value={p.progress} /></div>
            </Link>
          ))}
        </div>
        <div className="card min-w-0">
          <CardHeader title="Upcoming Deadlines & My Tasks" right="03 priority" />
          {tasks.filter((t) => t.group !== 'Completed').slice(0, 4).map((t) => (
            <Link to={`/tasks/${t.id}`} key={t.id} className="flex items-center gap-3 border-b border-line px-4 py-3.5 last:border-0 hover:bg-canvas">
              <span className="h-4 w-4 shrink-0 rounded border border-mute" />
              <span className="flex-1 truncate">{t.title}</span>
              <span className="hidden sm:block"><Chip>{t.client}</Chip></span>
              <Chip dark={t.priority === 'High' || t.priority === 'Urgent'}>{t.priority === 'Medium' ? 'Med' : t.priority}</Chip>
              <span className="label num w-14 text-right text-mute">{t.due}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
