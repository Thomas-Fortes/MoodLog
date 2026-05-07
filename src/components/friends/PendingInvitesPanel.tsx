import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui/Button'
import type { PendingInvite } from '../../types'

interface PendingInvitesPanelProps {
  invites: PendingInvite[]
  onRespond: (friendshipId: string, accept: boolean) => Promise<void>
}

export function PendingInvitesPanel({ invites, onRespond }: PendingInvitesPanelProps) {
  if (invites.length === 0) return null

  return (
    <div className="mb-6">
      <p className="font-nunito font-bold text-ink mb-3 flex items-center gap-2">
        <span
          className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-xs font-bold"
          style={{ background: '#7C5CBF' }}
        >
          {invites.length}
        </span>
        Demandes reçues
      </p>

      <div className="flex flex-col gap-3">
        <AnimatePresence>
          {invites.map((invite) => (
            <motion.div
              key={invite.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="card flex items-center gap-3"
              style={{ borderLeft: '3px solid #7C5CBF' }}
            >
              {/* Avatar */}
              <div
                className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-nunito font-bold text-sm"
                style={{ background: '#7C5CBF' }}
              >
                {invite.requester.avatar_url ? (
                  <img
                    src={invite.requester.avatar_url}
                    alt={invite.requester.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  invite.requester.name.charAt(0).toUpperCase()
                )}
              </div>

              {/* Nom */}
              <div className="flex-1 min-w-0">
                <p className="font-nunito font-bold text-ink text-sm truncate">
                  {invite.requester.name}
                </p>
                <p className="text-xs text-muted font-nunito">
                  veut rejoindre ton jardin
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => onRespond(invite.id, false)}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-muted hover:bg-gray-50 transition-colors"
                  title="Refuser"
                >
                  ✕
                </button>
                <Button
                  size="sm"
                  variant="social"
                  onClick={() => onRespond(invite.id, true)}
                >
                  Accepter
                </Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
