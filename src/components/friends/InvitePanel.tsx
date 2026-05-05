import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui/Button'

interface InvitePanelProps {
  onInviteByEmail: (email: string) => Promise<{ error?: Error | null }>
}

export function InvitePanel({ onInviteByEmail }: InvitePanelProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    const result = await onInviteByEmail(email)
    setLoading(false)
    if (result.error) {
      setError(result.error.message)
    } else {
      setMessage(`Invitation envoyée à ${email} !`)
      setEmail('')
    }
  }

  return (
    <div className="card" style={{ borderLeft: '3px solid #7C5CBF' }}>
      <p className="font-nunito font-bold text-ink mb-1">Inviter un ami</p>
      <p className="text-sm text-muted font-nunito mb-3">
        Entre son email MoodLog pour lui envoyer une demande.
      </p>
      <form onSubmit={handleInvite} className="flex gap-2">
        <input
          type="email"
          placeholder="email@exemple.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-field flex-1 text-sm py-2"
          required
        />
        <Button type="submit" loading={loading} size="sm" variant="social">
          Inviter
        </Button>
      </form>
      <AnimatePresence>
        {message && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-sage font-nunito mt-2">
            {message}
          </motion.p>
        )}
        {error && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-400 font-nunito mt-2">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
