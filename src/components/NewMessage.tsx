import { useState } from 'react'
import { Paperclip } from 'lucide-react'
import { Modal, Field } from './ui'

export default function NewMessage({ open, onClose, onSend }: { open: boolean; onClose: () => void; onSend: (m: { to: string; task: string; body: string; client: boolean }) => void }) {
  const [to, setTo] = useState('Maya Putri (Kerta Living)')
  const [task, setTask] = useState('APP-204')
  const [body, setBody] = useState('')
  const [client, setClient] = useState(true)
  const send = () => { if (!body.trim()) return; onSend({ to, task, body, client }); setBody(''); onClose() }
  return (
    <Modal open={open} onClose={onClose} title="New Message"
      footer={<>
        <button className="btn-secondary mr-auto" aria-label="Attach"><Paperclip size={14} /> Attach</button>
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn-primary disabled:opacity-40" disabled={!body.trim()} onClick={send}>Send Message</button>
      </>}>
      <div className="space-y-3">
        <Field label="To"><select className="input w-full" value={to} onChange={(e) => setTo(e.target.value)}>
          {['Maya Putri (Kerta Living)', 'Raka Pratama', 'Sinta Dewi', 'Nadia Kusuma', 'Internal team'].map((o) => <option key={o}>{o}</option>)}</select></Field>
        <Field label="Related task"><select className="input w-full" value={task} onChange={(e) => setTask(e.target.value)}>
          {['APP-204', 'APP-198', 'APP-211', 'APP-402'].map((o) => <option key={o}>{o}</option>)}</select></Field>
        <Field label="Message"><textarea className="input min-h-[120px] w-full" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write your message…" /></Field>
        <button onClick={() => setClient(!client)} className="label flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
          <span className={`h-2 w-2 rounded-full ${client ? 'bg-ink' : 'bg-line'}`} />{client ? 'Visible to client' : 'Internal only'}</button>
      </div>
    </Modal>
  )
}
