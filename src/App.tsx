import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './store/useStore'
import { useAuth } from './hooks/useAuth'
import { usePlant } from './hooks/usePlant'
import { AuthPage } from './pages/AuthPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { HomePage } from './pages/HomePage'
import { JournalPage } from './pages/JournalPage'
import { MoodPage } from './pages/MoodPage'
import { EntriesPage } from './pages/EntriesPage'
import { EntryDetailPage } from './pages/EntryDetailPage'
import { FriendGardenPage } from './pages/FriendGardenPage'
import { ProfilePage } from './pages/ProfilePage'

function AppRoutes() {
  const { loading: authLoading, userId } = useAuth()
  const { plant } = useStore()
  const { loadPlant } = usePlant()
  // Distingue "on n'a pas encore vérifié en DB" de "pas de plante"
  const [plantChecked, setPlantChecked] = useState(false)

  useEffect(() => {
    if (!userId) {
      setPlantChecked(false)
      return
    }
    // Toujours vérifier en DB, peu importe ce qu'il y a dans le store
    loadPlant(userId).finally(() => setPlantChecked(true))
  }, [userId])

  // 1. Auth en cours
  if (authLoading) return <Spinner />

  // 2. Non connecté → auth
  if (!userId) {
    return (
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    )
  }

  // 3. Connecté mais vérification DB en cours
  if (!plantChecked) return <Spinner />

  // 4. Connecté, pas de plante → onboarding
  if (!plant) {
    return (
      <Routes>
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    )
  }

  // 5. Tout est prêt → app complète
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/journal" element={<JournalPage />} />
      <Route path="/mood" element={<MoodPage />} />
      <Route path="/entries" element={<EntriesPage />} />
      <Route path="/entries/:id" element={<EntryDetailPage />} />
      <Route path="/garden" element={<FriendGardenPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function Spinner() {
  return (
    <div className="min-h-dvh bg-app flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 rounded-full bg-sage-light animate-pulse" />
      <p className="font-lora italic text-muted text-sm">Ton jardin se prépare…</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
