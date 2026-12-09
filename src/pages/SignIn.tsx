import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Logo } from '../components/ui'

export default function SignIn() {
  const nav = useNavigate()
  const [show, setShow] = useState(false)
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-canvas p-4">
      <div className="mb-6 flex items-center gap-3">
        <Logo />
        <span className="label rounded-full border border-line bg-white px-2 py-1 text-mute">Workspace</span>
      </div>
      <h1 className="text-center text-[24px] font-semibold tracking-tight">Sign in to your workspace</h1>
      <p className="mb-6 mt-2 max-w-sm text-center text-mute">Enter your studio credentials to access projects, tasks, and client approvals.</p>
      <form onSubmit={(e) => { e.preventDefault(); nav('/') }} className="card w-full max-w-[400px] space-y-4 p-6">
        <div>
          <label className="label mb-1.5 block text-mute">Email Address</label>
          <input className="input" type="email" placeholder="name@appik.studio" required />
        </div>
        <div>
          <div className="mb-1.5 flex justify-between"><label className="label text-mute">Password</label><Link className="text-[12px] text-mute hover:text-ink" to="/forgot-password">Forgot password?</Link></div>
          <div className="relative">
            <input className="input pr-10" type={show ? 'text' : 'password'} placeholder="Enter your password" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-mute">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
          </div>
        </div>
        <label className="flex items-center gap-2 text-[13px]"><input type="checkbox" className="h-4 w-4 rounded accent-ink" />Remember this device for 30 days</label>
        <button className="btn-primary w-full !h-10">Sign In</button>
        <div className="label text-center text-mute">Or continue with</div>
        <button type="button" className="btn-secondary w-full !h-10" onClick={() => nav('/')}>Continue with Google Workspace</button>
      </form>
      <p className="mt-6 text-[13px] text-mute">Don't have a workspace? <b className="text-ink">Request access</b></p>
      <p className="label mt-12 text-mute">appik — make work neat</p>
    </div>
  )
}
