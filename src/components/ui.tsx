import { ReactNode, useEffect, useRef } from 'react'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const s = size === 'lg' ? 'text-[28px]' : 'text-[24px]'
  return (
    <div className="flex items-center gap-2">
      <div className="grid grid-cols-2 gap-[3px]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`block rounded-full bg-ink ${size === 'lg' ? 'h-[11px] w-[11px]' : 'h-[10px] w-[10px]'}`} />
        ))}
      </div>
      <span className={`${s} font-semibold tracking-tightest leading-none`}>appik</span>
    </div>
  )
}

export function Chip({ children, active, onClick, dark }: { children: ReactNode; active?: boolean; onClick?: () => void; dark?: boolean }) {
  const base = 'label-sm inline-flex items-center rounded-full px-2.5 h-6 whitespace-nowrap'
  const tone = active || dark ? 'bg-ink text-white' : 'bg-canvas text-ink border border-line'
  return onClick ? (
    <button onClick={onClick} className={`${base} ${tone} ${active ? '' : 'hover:bg-muted'} h-7 px-3.5`}>{children}</button>
  ) : (
    <span className={`${base} ${tone}`}>{children}</span>
  )
}

export function Tabs({ items, value, onChange }: { items: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <Chip key={i} active={value === i} onClick={() => onChange(i)}>{i}</Chip>
      ))}
    </div>
  )
}

export function Dots({ value, total = 10, size = 8 }: { value: number; total?: number; size?: number }) {
  const filled = Math.round((value / 100) * total)
  return (
    <div className="flex flex-wrap items-center gap-[6px]" aria-label={`${value}%`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} style={{ width: size, height: size }} className={`rounded-full ${i < filled ? 'bg-ink' : 'bg-line'}`} />
      ))}
    </div>
  )
}

export function Avatar({ initials, size = 28, dark }: { initials: string; size?: number; dark?: boolean }) {
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white font-mono font-medium ${dark ? 'bg-ink text-white' : 'bg-muted text-ink'}`}
    >
      {initials}
    </span>
  )
}

export function AvatarStack({ list }: { list: string[] }) {
  return (
    <div className="flex -space-x-2">
      {list.map((a, i) => <Avatar key={i} initials={a} dark={i % 2 === 0} />)}
    </div>
  )
}

export function PageHeader({ eyebrow, title, desc, right }: { eyebrow?: string; title: string; desc?: string; right?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="label mb-2 text-mute">{eyebrow}</div>}
        <h1 className="text-[32px] font-semibold leading-10 tracking-tightest md:text-[40px] md:leading-[44px]">{title}</h1>
        {desc && <p className="mt-1 text-[14px] text-mute">{desc}</p>}
      </div>
      {right}
    </div>
  )
}

export function CardHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-line px-4 py-4">
      <h3 className="text-[18px] font-semibold tracking-tight">{title}</h3>
      {right && <span className="label text-mute">{right}</span>}
    </div>
  )
}

export function StatusBadge({ s }: { s: string }) {
  const risk = s === 'At Risk'
  return (
    <span className={`label-sm inline-flex items-center gap-1.5 rounded-full px-2.5 h-6 border ${risk ? 'bg-danger-bg text-danger border-transparent' : 'bg-white border-line text-ink'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${risk ? 'bg-danger' : s === 'On Track' ? 'bg-ink' : 'border border-ink'}`} />
      {s}
    </span>
  )
}

export function Modal({ open, onClose, title, children, size = 'md', footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; size?: 'sm' | 'md' | 'lg'; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  const w = size === 'sm' ? 'max-w-sm' : size === 'lg' ? 'max-w-2xl' : 'max-w-md'
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4" onClick={onClose}>
      <div role="dialog" aria-label={title} className={`max-h-[90vh] w-full ${w} overflow-y-auto rounded-card border border-line bg-white shadow-float`} onClick={(e) => e.stopPropagation()}>
        <CardHeader title={title} right={<button onClick={onClose}>ESC</button>} />
        <div className="p-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-line p-4">{footer}</div>}
      </div>
    </div>
  )
}

export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/30" onClick={onClose}>
      <aside className="h-full w-full max-w-[420px] overflow-y-auto border-l border-line bg-white" onClick={(e) => e.stopPropagation()}>
        <CardHeader title={title} right={<button onClick={onClose}>ESC</button>} />
        <div className="p-4">{children}</div>
      </aside>
    </div>
  )
}

export function Popover({ open, onClose, children, className = '' }: { open: boolean; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && onClose()
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    setTimeout(() => document.addEventListener('mousedown', h))
    window.addEventListener('keydown', k)
    return () => { document.removeEventListener('mousedown', h); window.removeEventListener('keydown', k) }
  }, [open, onClose])
  if (!open) return null
  return <div ref={ref} className={`absolute right-0 top-full z-40 mt-2 rounded-card border border-line bg-white shadow-float ${className}`}>{children}</div>
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-ink' : 'bg-muted'}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="label mb-1.5 block text-mute">{label}</span>{children}</label>
}

export function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3.5 last:border-0 text-[14px]"><span className="text-mute">{label}</span><span className="text-right font-medium">{children}</span></div>
}
