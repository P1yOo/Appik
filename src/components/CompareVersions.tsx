import { useState } from 'react'
import { ArrowLeft, ArrowLeftRight, ChevronDown, FileText } from 'lucide-react'
import { Modal } from './ui'

const versions = [
  { id: 'v1', label: 'v1', date: 'Oct 18', by: 'Maya Lin', note: 'First pass, wide tracking', weight: 1, track: 0.5 },
  { id: 'v2', label: 'v2', date: 'Oct 21', by: 'Maya Lin', note: 'Initial kerning & thin stroke weight', weight: 1.5, track: 0.38 },
  { id: 'v3', label: 'v3 (Current)', date: 'Oct 24', by: 'Raka Pratama', note: 'Adjusted optical kerning + heavier mark weight', weight: 2.4, track: 0.28 },
]

function Mark({ v }: { v: (typeof versions)[number] }) {
  return (
    <div className="flex items-center gap-3 text-ink">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth={v.weight}>
        <rect x="3" y="3" width="28" height="28" rx="3" /><line x1="3" y1="17" x2="31" y2="17" />
      </svg>
      <span className="text-[26px] font-medium" style={{ letterSpacing: `${v.track}em` }}>KERTA</span>
    </div>
  )
}

function Select({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="input w-full appearance-none rounded-full py-2 pl-4 pr-9 text-[13px]">
        {versions.map((v) => <option key={v.id} value={v.id}>{v.label} — {v.date} · {v.by}</option>)}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
    </div>
  )
}

export default function CompareVersions({ open, onClose, file = 'Kerta_Logo_Variations.pdf' }: { open: boolean; onClose: () => void; file?: string }) {
  const [a, setA] = useState('v3')
  const [b, setB] = useState('v2')
  const [mode, setMode] = useState<'Side by Side' | 'Overlay'>('Side by Side')
  const [kept, setKept] = useState('v3')
  const A = versions.find((v) => v.id === a)!
  const B = versions.find((v) => v.id === b)!
  const [old, cur] = A.id > B.id ? [B, A] : [A, B]
  const diff = Math.round(((cur.weight - old.weight) / old.weight) * 100)
  const Panel = ({ v, hi }: { v: typeof A; hi?: boolean }) => (
    <div className="min-w-0 flex-1">
      <div className="mb-2 flex items-center justify-between">
        <span className={`label-sm rounded-full px-2.5 py-1 ${hi ? 'bg-ink text-white' : 'bg-muted'}`}>{v.label} · {v.date}</span>
        <span className="label-sm text-mute">{v.by}</span>
      </div>
      <div className={`dot-grid relative grid h-56 place-items-center rounded-card border bg-canvas ${hi ? 'border-ink' : 'border-line'}`}>
        <Mark v={v} />
        <span className="label-sm num absolute bottom-3 right-4 text-mute">SCALE 1:1 · 1200×800</span>
      </div>
      <p className="mt-2 text-[13px] text-mute">{v.note}</p>
    </div>
  )
  return (
    <Modal open={open} onClose={onClose} size="lg" title={`Compare Versions · ${file}`}
      footer={<>
        <button className="btn-secondary mr-auto" onClick={onClose}><ArrowLeft size={14} /> Back to Version History</button>
        <button className="btn-secondary" onClick={() => { setKept(old.id) }}>Restore {old.id}</button>
        <button className="btn-primary" onClick={onClose}>Keep {kept} {kept === 'v3' ? '(Current)' : ''}</button>
      </>}>
      <div className="-mx-4 -mt-4 mb-4 flex flex-wrap items-center gap-2 border-b border-line bg-canvas px-4 py-3">
        <div className="min-w-[160px] flex-1"><Select value={a} onChange={setA} /></div>
        <button aria-label="Swap" className="grid h-8 w-8 place-items-center rounded-full border border-line bg-white hover:bg-muted" onClick={() => { setA(b); setB(a) }}><ArrowLeftRight size={14} /></button>
        <div className="min-w-[160px] flex-1"><Select value={b} onChange={setB} /></div>
        <div className="flex rounded-full border border-line bg-white p-0.5">
          {(['Side by Side', 'Overlay'] as const).map((m) => <button key={m} onClick={() => setMode(m)} className={`label rounded-full px-3 py-1.5 ${mode === m ? 'bg-ink text-white' : 'text-mute'}`}>{m}</button>)}
        </div>
      </div>
      {mode === 'Side by Side' ? (
        <div className="flex flex-col gap-4 sm:flex-row"><Panel v={old} /><Panel v={cur} hi /></div>
      ) : (
        <div className="dot-grid relative grid h-64 place-items-center rounded-card border border-ink bg-canvas">
          <div className="absolute opacity-40"><Mark v={old} /></div><div className="absolute opacity-80"><Mark v={cur} /></div>
          <span className="label-sm absolute bottom-3 right-4 text-mute">{old.label} 40% · {cur.label} 80%</span>
        </div>
      )}
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-canvas px-4 py-3 text-[13px]">
        <FileText size={16} /><span className="flex-1">2 visual updates · Optical kerning refined, primary mark weight {diff >= 0 ? 'increased' : 'decreased'} ({diff >= 0 ? '+' : ''}{diff}%)</span>
      </div>
    </Modal>
  )
}
