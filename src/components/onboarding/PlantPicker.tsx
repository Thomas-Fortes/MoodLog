import { useState } from 'react'
import { motion } from 'framer-motion'
import { PlantSVG } from '../plant/PlantSVG'
import { Button } from '../ui/Button'
import { SPECIES } from '../../lib/plantData'
import type { PlantSpecies } from '../../types'

interface PlantPickerProps {
  onSelect: (species: PlantSpecies) => void
  loading?: boolean
}

export function PlantPicker({ onSelect, loading }: PlantPickerProps) {
  const [selected, setSelected] = useState<PlantSpecies | null>(null)

  return (
    <div className="min-h-dvh bg-app flex flex-col px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="flex flex-col gap-6"
      >
        <div className="text-center">
          <h1 className="font-nunito font-extrabold text-3xl text-ink mb-2">
            Choisis ta plante
          </h1>
          <p className="font-lora italic text-muted">
            Ce choix est définitif — prends le temps qu'il te faut.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {SPECIES.map((species, i) => (
            <motion.button
              key={species.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => setSelected(species.id)}
              className={`flex flex-col items-center gap-3 p-4 rounded-3xl border-2 transition-all duration-200 text-left ${
                selected === species.id
                  ? 'border-sage bg-sage-light shadow-sage'
                  : 'border-transparent bg-white shadow-warm'
              }`}
            >
              <PlantSVG species={species.id} stage={3} mood={4} size={120} />
              <div>
                <p className="font-nunito font-extrabold text-ink text-base">{species.name}</p>
                <p className="font-nunito text-xs text-muted mt-0.5">{species.personality}</p>
              </div>
              {selected === species.id && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-lora italic text-sage text-xs text-center"
                >
                  "{species.message}"
                </motion.p>
              )}
            </motion.button>
          ))}
        </div>

        <motion.div
          animate={{ opacity: selected ? 1 : 0.4 }}
          className="mt-2"
        >
          <Button
            fullWidth
            size="lg"
            loading={loading}
            disabled={!selected}
            onClick={() => selected && onSelect(selected)}
          >
            Planter ma graine 🌱
          </Button>
        </motion.div>
      </motion.div>
    </div>
  )
}
