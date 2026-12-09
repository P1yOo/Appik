import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Paperclip, Plus, ArrowLeft, FileText } from 'lucide-react'
import { Tabs, Avatar } from '../components/ui'
import NewMessage from '../components/NewMessage'
import { inbox as seed } from '../data'

type Msg = { who: string; role: 'INTERNAL' | 'CLIENT'; time: string; text: string }
const thread = (i: (typeof seed)[number]): Msg[] => [
  { who: 'Sinta Dewi', role: 'INTERNAL', time: 'Dec 16, 14:20', text: `Updated files for ${i.target} per internal review notes and exported the print-ready version. Ready for final sign-off.` },
  { who: i.who.replace(' (Client)', ''), role: 'CLIENT', time: 'Today, 09:15', text: `${i.text[0].toUpperCase()}${i.text.slice(1)} ${i.target}. Could we double-check the details before approval? Everything else is good to go.` },
]
const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2)

export default function InboxPage() {
  const [items, setItems] = useState(seed)
  const [tab, setTab] = useState('All')
  const [sel, setSel] = useState<number>(seed[0].id)
  const [mobileDetail, setMobileDetail] = useState(false)
  const [nm, setNm] = useState(false)
  const [reply, setReply] = useState('')
  const [vis, setVis] = useState(true)
  const [extra, setExtra] = useState<Record<number, Msg[]>>({})
  const [archived, setArchived] = useState<number[]>([])
  const unread = items.filter((i) => i.unread).length
  const shown = items.filter((i) => !archived.includes(i.id) && (tab === 'All' || (tab === 'Unread' ? i.unread : i.type === tab)))
  const cur = items.find((i) => i.id === sel && !archived.includes(i.id))
  const open = (id: number) => { setSel(id); setMobileDetail(true); setItems((s) => s.map((x) => x.id === id ? { ...x, unread: false } : x)) }
  const send = () => {
    if (!reply.trim() || !cur) return
    setExtra((e) => ({ ...e, [cur.id]: [...(e[cur.id] ?? []), { who: 'You', role: 'INTERNAL', time: 'Just now', text: reply }] }))
    setReply('')
  }
  return (
    <>
      <div className="card flex h-[calc(100vh-9rem)] min-h-[520px] overflow-hidden">
        <aside className={`${mobileDetail ? 'hidden' : 'flex'} w-full flex-col border-r border-line md:flex md:w-[340px] md:shrink-0`}>
          <div className="border-b border-line p-4">
            <div className="mb-3 flex items-center justify-between">
              <h1 className="text-[20px] font-semibold tracking-tightest">Inbox <span className="label num ml-1 rounded-full bg-ink px-2 py-0.5 text-white">{String(unread).padStart(2, '0')}</span></h1>
              <div className="flex items-center gap-2">
                <button className="label text-mute hover:text-ink" onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))}>Mark all read</button>
                <button aria-label="New message" className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white hover:bg-ink-hover" onClick={() => setNm(true)}><Plus size={16} /></button>
              </div>
            </div>
            <div className="overflow-x-auto"><Tabs items={['All', 'Unread', 'Mentions', 'Assignments', 'Feedback']} value={tab} onChange={setTab} /></div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {shown.map((i) => (
              <button key={i.id} onClick={() => open(i.id)}
                className={`block w-full border-b border-l-2 border-b-line px-4 py-3.5 text-left hover:bg-canvas ${sel === i.id ? 'border-l-ink bg-canvas' : 'border-l-transparent'}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-2 font-medium">{i.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-ink" />}<span className="truncate">{i.who}</span></span>
                  <span className="label-sm shrink-0 text-mute">{i.time}</span>
                </div>
                <div className={`mt-1 line-clamp-2 text-[13px] ${i.unread ? '' : 'text-mute'}`}>{i.text} {i.target}</div>
                <div className="mt-2 flex flex-wrap gap-1.5"><span className="label-sm rounded-full bg-muted px-2 py-0.5">{i.meta}</span>
                  {i.tag && <span className={`label-sm rounded-full px-2 py-0.5 ${i.tag === 'Approved' ? 'bg-ink text-white' : 'bg-muted'}`}>{i.tag}</span>}</div>
              </button>
            ))}
            {shown.length === 0 && <div className="dot-grid p-16 text-center label text-mute">Inbox zero</div>}
          </div>
        </aside>
        <section className={`${mobileDetail ? 'flex' : 'hidden'} min-w-0 flex-1 flex-col bg-canvas md:flex`}>
          {cur ? (<>
            <div className="border-b border-line bg-white p-4 md:p-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <button className="label flex items-center gap-1 text-mute md:hidden" onClick={() => setMobileDetail(false)}><ArrowLeft size={14} /> Inbox</button>
                <span className="label hidden text-mute md:block">{cur.meta} / <b className="text-ink">APP-204</b></span>
                <span className="flex gap-2"><Link to="/tasks/APP-204" className="btn-secondary">Open Task →</Link>
                  <button className="btn-secondary" onClick={() => { setArchived([...archived, cur.id]); setMobileDetail(false) }}>Archive</button></span>
              </div>
              <h2 className="text-[20px] font-semibold leading-7 tracking-tightest md:text-[24px] md:leading-8">{cur.target}</h2>
              {cur.tag && <span className="label-sm mt-2 inline-block rounded-full bg-muted px-2.5 py-1 uppercase">{cur.tag}</span>}
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-4 md:p-5">
              <div className="card flex items-center gap-3 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-muted"><FileText size={18} /></span>
                <div className="min-w-0 flex-1"><div className="truncate font-medium">Brand_Guidelines_v2.4.pdf</div><div className="label-sm text-mute">14.2 MB · 12 pages</div></div>
                <Link to="/projects/kerta-identity?tab=Files" className="btn-secondary">Preview File</Link>
              </div>
              {[...thread(cur), ...(extra[cur.id] ?? [])].map((m, k) => (
                <div key={k} className="card p-4">
                  <div className="mb-2 flex items-center gap-2"><Avatar initials={initials(m.who)} size={28} dark={m.role === 'INTERNAL'} />
                    <b>{m.who}</b><span className="label-sm rounded-full bg-muted px-2 py-0.5">{m.role}</span><span className="label-sm num ml-auto text-mute">{m.time}</span></div>
                  <p className="text-[14px] leading-6">{m.text}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-line bg-white p-4">
              <div className="rounded-field border border-line focus-within:border-ink">
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply…" className="block min-h-[72px] w-full resize-none rounded-field bg-transparent p-3 text-[14px] outline-none" />
                <div className="flex items-center gap-2 border-t border-line p-2">
                  <button onClick={() => setVis(!vis)} className="label flex items-center gap-1.5 rounded-full border border-line px-3 py-1"><span className={`h-2 w-2 rounded-full ${vis ? 'bg-ink' : 'bg-line'}`} />{vis ? 'Visible to client' : 'Internal only'}</button>
                  <button aria-label="Attach" className="grid h-8 w-8 place-items-center rounded-full text-mute hover:bg-muted"><Paperclip size={15} /></button>
                  <button className="btn-primary ml-auto disabled:opacity-40" disabled={!reply.trim()} onClick={send}>Send Reply</button>
                </div>
              </div>
            </div>
          </>) : <div className="dot-grid grid flex-1 place-items-center label text-mute">Select a message</div>}
        </section>
      </div>
      <NewMessage open={nm} onClose={() => setNm(false)} onSend={(m) => {
        const id = Math.max(...items.map((i) => i.id)) + 1
        setItems([{ id, group: 'Today', who: 'You → ' + m.to, text: m.body.slice(0, 80), target: '', meta: m.task, time: 'Just now', tag: '', type: 'Mentions', unread: false }, ...items]); setSel(id)
      }} />
    </>
  )
}
