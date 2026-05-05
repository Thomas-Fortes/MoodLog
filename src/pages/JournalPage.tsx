import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { JournalEditor } from '../components/journal/JournalEditor'
import { useStore } from '../store/useStore'
import { useEntries } from '../hooks/useEntries'
import { usePlant } from '../hooks/usePlant'

export function JournalPage() {
  const navigate = useNavigate()
  const { profile, todayEntry } = useStore()
  const { saveEntry } = useEntries()
  const { addPoint } = usePlant()

  if (todayEntry) {
    return (
      <div className="min-h-dvh bg-cream flex flex-col">
        <TopBar onBack={() => navigate('/')} title="Mon carnet" />
        <JournalEditor
          initialText={todayEntry.text}
          onSave={async () => navigate('/mood')}
          readOnly
        />
      </div>
    )
  }

  async function handleSave(text: string) {
    if (!profile) return
    const { error } = await saveEntry(profile.id, text)
    if (!error) {
      await addPoint()
      navigate('/mood')
    }
  }

  return (
    <div className="min-h-dvh">
      <TopBar onBack={() => navigate('/')} title="Écrire" />
      <JournalEditor onSave={handleSave} />
    </div>
  )
}

function TopBar({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <div
      className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3"
      style={{ backgroundColor: '#FFFDF7', borderBottom: '1px solid rgba(107,79,58,0.06)' }}
    >
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onBack}
        className="w-8 h-8 flex items-center justify-center rounded-full text-muted hover:text-ink transition-colors"
      >
        ←
      </motion.button>
      <span className="font-nunito font-bold text-ink">{title}</span>
    </div>
  )
}
