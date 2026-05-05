import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Layout } from '../components/layout/Layout'
import { Plant } from '../components/plant/Plant'
import { MilestoneToast } from '../components/plant/MilestoneToast'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { useStore } from '../store/useStore'
import { usePlant } from '../hooks/usePlant'
import { useEntries } from '../hooks/useEntries'
import { STAGE_LABELS } from '../lib/milestones'
import type { MilestoneType } from '../types'

export function HomePage() {
  const navigate = useNavigate()
  const { profile, plant } = useStore()
  const { loadPlant } = usePlant()
  const { loadTodayEntry, todayEntry } = useEntries()
  const [newMilestone, setNewMilestone] = useState<MilestoneType | null>(null)

  useEffect(() => {
    if (!profile) return
    loadPlant(profile.id)
    loadTodayEntry(profile.id)
  }, [profile?.id])

  if (!plant || !profile) return <LoadingState />

  const greetingHour = new Date().getHours()
  const greeting =
    greetingHour < 12 ? 'Bonjour' : greetingHour < 18 ? 'Bonsoir' : 'Bonne soirée'

  return (
    <Layout>
      <div className="flex flex-col items-center px-6 pt-10 pb-4 gap-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex items-center justify-between"
        >
          <div>
            <h1 className="font-nunito font-extrabold text-2xl text-ink">
              {greeting}, {profile.name} 🌱
            </h1>
            <p className="font-lora italic text-sm text-muted">
              {plant.points} jour{plant.points !== 1 ? 's' : ''} dans ton jardin
            </p>
          </div>
          <Badge variant="sage">{STAGE_LABELS[plant.stage]}</Badge>
        </motion.div>

        {/* Plant — hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
          className="w-full flex justify-center"
        >
          <Plant plant={plant} size={260} showLabel={false} />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full"
        >
          {todayEntry ? (
            <div className="card text-center">
              <p className="font-nunito font-bold text-sage text-base mb-1">
                ✓ Tu as écrit aujourd'hui
              </p>
              <p className="font-lora italic text-muted text-sm">
                Ta plante a grandi. À demain !
              </p>
              <button
                onClick={() => navigate('/entries')}
                className="text-sm text-muted hover:text-ink font-nunito mt-2 transition-colors"
              >
                Lire mon entrée →
              </button>
            </div>
          ) : (
            <Button fullWidth size="lg" onClick={() => navigate('/journal')}>
              Écrire aujourd'hui 📝
            </Button>
          )}
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full grid grid-cols-3 gap-3"
        >
          <StatCard label="Entrées" value={plant.points} />
          <StatCard label="Stade" value={plant.stage + 1} suffix="/6" />
          <StatCard label="Espèce" value={plant.species.charAt(0).toUpperCase() + plant.species.slice(1)} />
        </motion.div>
      </div>

      <MilestoneToast milestoneType={newMilestone} onClose={() => setNewMilestone(null)} />
    </Layout>
  )
}

function StatCard({ label, value, suffix = '' }: { label: string; value: string | number; suffix?: string }) {
  return (
    <div className="card text-center py-4 px-2">
      <p className="font-nunito font-extrabold text-xl text-ink">
        {value}<span className="text-sm text-muted">{suffix}</span>
      </p>
      <p className="font-nunito text-xs text-muted mt-0.5">{label}</p>
    </div>
  )
}

function LoadingState() {
  return (
    <Layout>
      <div className="flex items-center justify-center min-h-dvh">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-sage-light animate-pulse" />
          <p className="font-lora italic text-muted">Ton jardin se prépare…</p>
        </div>
      </div>
    </Layout>
  )
}
