import { useState } from 'react'
import { motion } from 'framer-motion'
import { Layout } from '../components/layout/Layout'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Plant } from '../components/plant/Plant'
import { useStore } from '../store/useStore'
import { useAuth } from '../hooks/useAuth'
import { MILESTONES } from '../lib/milestones'

export function ProfilePage() {
  const { profile, plant } = useStore()
  const { signOut } = useAuth()
  const [signingOut, setSigningOut] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    await signOut()
  }

  if (!profile || !plant) return null

  const joinDate = new Date(profile.created_at).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <Layout>
      <div className="px-6 pt-10 pb-4 flex flex-col gap-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          {/* Avatar */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
            style={{ backgroundColor: '#4CAF82' }}
          >
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-nunito font-extrabold text-xl text-ink">{profile.name}</h1>
            <p className="font-nunito text-sm text-muted">Jardinier·e depuis {joinDate}</p>
          </div>
        </motion.div>

        {/* Plant card */}
        <div className="card flex items-center gap-4">
          <Plant plant={plant} size={100} showLabel={false} animate={false} />
          <div className="flex-1">
            <p className="font-nunito font-extrabold text-ink text-lg capitalize">{plant.species}</p>
            <p className="font-nunito text-sm text-muted">{plant.points} jours de régularité</p>
            <div className="mt-2">
              <ProgressBar value={plant.points} max={60} />
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div>
          <h2 className="font-nunito font-bold text-ink mb-3">Jalons</h2>
          <div className="flex flex-col gap-2">
            {MILESTONES.map((m) => {
              const unlocked =
                (m.trigger === 'points' && plant.points >= m.value) ||
                (m.trigger === 'entries' && plant.points >= m.value)
              return (
                <div
                  key={m.type}
                  className={`card flex items-center gap-3 py-3 px-4 ${!unlocked ? 'opacity-40' : ''}`}
                >
                  <span className="text-2xl">{m.badge}</span>
                  <div className="flex-1">
                    <p className="font-nunito font-bold text-sm text-ink">{m.label}</p>
                    <p className="font-nunito text-xs text-muted">{m.description}</p>
                  </div>
                  {unlocked && <Badge variant="sage" size="sm">✓</Badge>}
                </div>
              )
            })}
          </div>
        </div>

        {/* Settings */}
        <div className="card flex flex-col gap-3">
          <h2 className="font-nunito font-bold text-ink">Réglages</h2>
          <div className="flex items-center justify-between">
            <span className="font-nunito text-sm text-ink">Profil privé</span>
            <span className="font-nunito text-xs text-muted">
              {profile.is_private ? 'Activé' : 'Désactivé'}
            </span>
          </div>
          <p className="text-xs text-muted font-nunito">
            Tes entrées ne sont jamais lues, analysées ou transmises à des tiers. 🔒
          </p>
          <a href="/privacy" className="text-xs text-sage font-nunito underline">
            Politique de confidentialité
          </a>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Button variant="ghost" fullWidth loading={signingOut} onClick={handleSignOut}>
            Se déconnecter
          </Button>

          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="text-sm text-red-400 font-nunito text-center hover:text-red-600 transition-colors"
            >
              Supprimer mon compte
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="card border-2 border-red-200"
            >
              <p className="font-nunito font-bold text-red-600 text-sm mb-2">
                Toutes tes données seront supprimées dans 30 jours. Cette action est irréversible.
              </p>
              <div className="flex gap-2">
                <Button variant="danger" size="sm" onClick={() => setShowDeleteConfirm(false)}>
                  Annuler
                </Button>
                <Button variant="danger" size="sm" fullWidth>
                  Confirmer la suppression
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  )
}

function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="w-full h-2 rounded-full bg-sage-light overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-sage"
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  )
}
