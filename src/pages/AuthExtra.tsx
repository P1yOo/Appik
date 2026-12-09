import { useState, ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MailCheck } from 'lucide-react'
import { Logo, Field } from '../components/ui'

function Shell({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <div className="dot-grid flex min-h-full flex-col items-center justify-center bg-canvas p-4">
      <div className="mb-6"><Logo /></div>
      <h1 className="text-center text-[24px] font-semibold tracking-tight">{title}</h1>
      <p className="mb-6 mt-2 max-w-sm text-center text-mute">{desc}</p>
      <div className="card w-full max-w-[400px] p-6">{children}</div>
      <Link to="/login" className="label mt-6 text-mute hover:text-ink">Back to sign in</Link>
    </div>
  )
}

export function ForgotPassword() {
  const [sent, setSent] = useState(false)
  return (
    <Shell title="Forgot your password?" desc="Enter your studio email and we'll send you a reset link.">
      {sent ? (
        <div className="space-y-4 text-center">
          <MailCheck className="mx-auto" size={32} strokeWidth={1.5} />
          <p className="text-[14px]">Check your inbox. The link expires in 30 minutes.</p>
          <Link to="/reset-password" className="btn-secondary w-full">Open reset link (demo)</Link>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
          <Field label="Email Address"><input className="input" type="email" placeholder="name@appik.studio" required autoFocus /></Field>
          <button className="btn-primary w-full !h-10">Send Reset Link</button>
        </form>
      )}
    </Shell>
  )
}

export function ResetPassword() {
  const nav = useNavigate()
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const ok = a.length >= 8 && a === b
  return (
    <Shell title="Set a new password" desc="Use at least 8 characters. You'll be signed out of other devices.">
      <form onSubmit={(e) => { e.preventDefault(); ok && nav('/login') }} className="space-y-4">
        <Field label="New password"><input className="input" type="password" value={a} onChange={(e) => setA(e.target.value)} /></Field>
        <Field label="Confirm password"><input className="input" type="password" value={b} onChange={(e) => setB(e.target.value)} /></Field>
        {b && a !== b && <p className="text-[12px] text-danger">Passwords do not match.</p>}
        <button disabled={!ok} className="btn-primary w-full !h-10 disabled:opacity-40">Update Password</button>
      </form>
    </Shell>
  )
}
