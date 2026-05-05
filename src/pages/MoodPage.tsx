import { useNavigate } from 'react-router-dom'
import { MoodSelector } from '../components/mood/MoodSelector'
import { Confetti } from '../components/ui/Confetti'
import { useStore } from '../store/useStore'
import { useEntries } from '../hooks/useEntries'
import type { MoodLevel } from '../types'
import { useState } from 'react'

export function MoodPage() {
  const navigate = useNavigate()
  const { plant, todayEntry } = useStore()
  const { updateMood } = useEntries()
  const [showConfetti, setShowConfetti] = useState(false)

  if (!plant || !todayEntry) {
    navigate('/journal')
    return null
  }

  async function handleConfirm(mood: MoodLevel, share: boolean, caption: string) {
    if (!todayEntry) return
    await updateMood(todayEntry.id, mood, share, caption || null)
    setShowConfetti(true)
    setTimeout(() => navigate('/'), 2000)
  }

  return (
    <>
      <Confetti active={showConfetti} />
      <MoodSelector plant={plant} onConfirm={handleConfirm} />
    </>
  )
}
