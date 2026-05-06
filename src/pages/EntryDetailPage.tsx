import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { supabase } from '../lib/supabase'
import { MOOD_EMOJI, MOOD_LABELS } from '../lib/plantData'
import { wordEffectLabels } from '../lib/wordEffects'
import type { Entry } from '../types'

export function EntryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [entry, setEntry] = useState<Entry | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    supabase
      .from('entries')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        setEntry(data as Entry | null)
        setLoading(false)
      })
  }, [id])

  const dateStr = entry
    ? new Date(entry.created_at).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: '#FFFDF7' }}>
      {/* Top bar */}
      <div
        className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3"
        style={{ backgroundColor: '#FFFDF7', borderBottom: '1px solid rgba(107,79,58,0.06)' }}
      >
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/entries')}
          className="w-8 h-8 flex items-center justify-center rounded-full text-muted hover:text-ink transition-colors"
        >
          ←
        </motion.button>
        <span className="font-nunito font-bold text-ink">Mon carnet</span>
      </div>

      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-sage-light animate-pulse" />
        </div>
      )}

      {!loading && entry && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 px-6 pt-6 pb-12"
        >
          {/* Date */}
          <p className="font-lora italic text-sm mb-6" style={{ color: '#9E8A7A' }}>
            {dateStr}
          </p>

          {/* Text */}
          <div
            className="relative"
            style={{
              backgroundImage:
                'repeating-linear-gradient(transparent, transparent 31px, rgba(107,79,58,0.06) 31px, rgba(107,79,58,0.06) 32px)',
              backgroundPosition: '0 8px',
            }}
          >
            <p
              className="font-lora leading-relaxed whitespace-pre-wrap text-[1.0625rem] pb-8"
              style={{ color: '#6B4F3A' }}
            >
              {entry.text}
            </p>
          </div>

          {/* Mood & effect footer */}
          <div className="mt-8 pt-4 border-t border-stone-100 flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{MOOD_EMOJI[entry.mood]}</span>
              <span className="font-nunito text-sm text-muted">{MOOD_LABELS[entry.mood]}</span>
            </div>

            {entry.word_effect && (
              <span className="font-nunito text-xs text-muted bg-sage-light px-3 py-1 rounded-full">
                {wordEffectLabels[entry.word_effect]}
              </span>
            )}

            {entry.shared_mood && (
              <span
                className="font-nunito text-xs text-white px-3 py-1 rounded-full"
                style={{ backgroundColor: '#7C5CBF' }}
              >
                Partagé avec les amis
              </span>
            )}
          </div>

          {entry.mood_caption && (
            <p className="mt-3 font-lora italic text-sm text-muted">
              "{entry.mood_caption}"
            </p>
          )}
        </motion.div>
      )}

      {!loading && !entry && (
        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          <p className="text-4xl">📓</p>
          <p className="font-nunito text-muted">Entrée introuvable</p>
        </div>
      )}
    </div>
  )
}
