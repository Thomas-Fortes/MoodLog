import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Layout } from '../components/layout/Layout'
import { Badge } from '../components/ui/Badge'
import { useStore } from '../store/useStore'
import { useEntries } from '../hooks/useEntries'
import { MOOD_EMOJI } from '../lib/plantData'

export function EntriesPage() {
  const navigate = useNavigate()
  const { profile } = useStore()
  const { entries, loading, loadEntries } = useEntries()

  useEffect(() => {
    if (profile) loadEntries(profile.id)
  }, [profile?.id])

  return (
    <Layout>
      <div className="px-6 pt-10 pb-4">
        <h1 className="font-nunito font-extrabold text-2xl text-ink mb-1">Mon carnet</h1>
        <p className="font-lora italic text-muted text-sm mb-6">
          {entries.length} page{entries.length !== 1 ? 's' : ''} écrite{entries.length !== 1 ? 's' : ''}
        </p>

        {loading && (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card h-20 animate-pulse bg-stone-100" />
            ))}
          </div>
        )}

        {!loading && entries.length === 0 && (
          <div className="card text-center py-10">
            <p className="text-4xl mb-3">📓</p>
            <p className="font-nunito font-bold text-ink">Ton carnet est vide</p>
            <p className="font-lora italic text-muted text-sm mt-1">La première entrée est toujours la plus belle.</p>
            <button
              onClick={() => navigate('/journal')}
              className="btn-primary mt-4 text-sm px-5 py-2"
            >
              Écrire maintenant
            </button>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {entries.map((entry, i) => {
            const date = new Date(entry.created_at)
            const dateStr = date.toLocaleDateString('fr-FR', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
            })

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="card flex items-center gap-4 py-4 cursor-pointer hover:shadow-warm-lg transition-shadow"
                onClick={() => navigate(`/entries/${entry.id}`)}
              >
                <span className="text-2xl">{MOOD_EMOJI[entry.mood]}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-nunito text-xs text-muted">{dateStr}</p>
                  <p className="font-lora text-sm text-ink truncate mt-0.5">
                    {/* Preview first line — text not loaded here for privacy */}
                    Entrée du {dateStr}
                  </p>
                </div>
                {entry.shared_mood && (
                  <Badge variant="purple" size="sm">partagé</Badge>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}
