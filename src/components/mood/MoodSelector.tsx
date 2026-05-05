import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlantSVG } from '../plant/PlantSVG'
import { Button } from '../ui/Button'
import { MOOD_LABELS } from '../../lib/plantData'
import type { Plant, MoodLevel } from '../../types'

const MOOD_COLORS: Record<number, string> = {
  1: '#94a3b8',
  2: '#7C5CBF',
  3: '#4CAF82',
  4: '#3ecf8e',
  5: '#FBBF24',
}

interface MoodSelectorProps {
  plant: Plant
  onConfirm: (mood: MoodLevel, share: boolean, caption: string) => Promise<void>
}

const spring = { type: 'spring', stiffness: 340, damping: 22 }

export function MoodSelector({ plant, onConfirm }: MoodSelectorProps) {
  const [selected, setSelected] = useState<MoodLevel | null>(null)
  const [share, setShare] = useState(false)
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'mood' | 'share'>('mood')

  async function handleConfirm() {
    if (!selected) return
    setLoading(true)
    await onConfirm(selected, share, caption)
    setLoading(false)
  }

  return (
    <div className="min-h-dvh bg-app flex flex-col items-center px-6 py-12 gap-8">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-nunito font-extrabold text-2xl text-ink text-center"
      >
        Comment tu te sens ce soir ?
      </motion.h1>

      {/* Plant display */}
      <motion.div
        key={selected ?? 'default'}
        animate={{ scale: selected ? [1, 1.05, 1] : 1 }}
        transition={spring}
      >
        <PlantSVG
          species={plant.species}
          stage={plant.stage}
          mood={(selected ?? 3) as MoodLevel}
          size={220}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {step === 'mood' ? (
          <motion.div
            key="mood"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full flex flex-col gap-4"
          >
            {/* 5 mood buttons */}
            <div className="flex justify-between gap-2">
              {([1, 2, 3, 4, 5] as MoodLevel[]).map((m) => (
                <motion.button
                  key={m}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelected(m)}
                  className="flex-1 flex flex-col items-center gap-1 py-3 rounded-2xl transition-all duration-200"
                  style={{
                    backgroundColor:
                      selected === m ? MOOD_COLORS[m] + '22' : 'white',
                    borderWidth: 2,
                    borderStyle: 'solid',
                    borderColor: selected === m ? MOOD_COLORS[m] : '#E8E0D8',
                  }}
                >
                  <PlantSVG species={plant.species} stage={plant.stage} mood={m} size={44} />
                  <span
                    className="text-xs font-nunito font-semibold"
                    style={{ color: selected === m ? MOOD_COLORS[m] : '#9E8A7A' }}
                  >
                    {MOOD_LABELS[m]}
                  </span>
                </motion.button>
              ))}
            </div>

            <Button
              fullWidth
              size="lg"
              disabled={!selected}
              onClick={() => setStep('share')}
            >
              Valider →
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="share"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full flex flex-col gap-4"
          >
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <p className="font-nunito font-bold text-ink">
                  Partager avec mes amis ?
                </p>
                <Toggle value={share} onChange={setShare} />
              </div>
              <p className="text-sm text-muted font-nunito">
                Ton carnet reste privé. Seule ta plante du jour sera visible.
              </p>

              <AnimatePresence>
                {share && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mt-4"
                  >
                    <input
                      type="text"
                      maxLength={80}
                      placeholder="Un mot pour tes amis… (optionnel)"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      className="input-field text-sm"
                    />
                    <p className="text-xs text-muted text-right mt-1">
                      {caption.length}/80
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              fullWidth
              size="lg"
              loading={loading}
              onClick={handleConfirm}
            >
              ✨ C'est noté !
            </Button>

            <button
              onClick={() => setStep('mood')}
              className="text-center text-sm text-muted font-nunito hover:text-ink transition-colors"
            >
              ← Changer mon humeur
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="relative w-12 h-6 rounded-full transition-colors duration-200"
      style={{ backgroundColor: value ? '#7C5CBF' : '#D1C9C0' }}
    >
      <motion.div
        animate={{ x: value ? 24 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
      />
    </button>
  )
}
