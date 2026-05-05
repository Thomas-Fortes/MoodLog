import { useEffect } from 'react'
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
import { FriendGardenPage } from './pages/FriendGardenPage'
import { ProfilePage } from './pages/ProfilePage'

function AppRoutes() {
  const { loading, userId } = useAuth()
  const { plant } = useStore()
  const { loadPlant } = usePlant()

  useEffect(() => {
    if (userId && !plant) loadPlant(userId)
  }, [userId])

  if (loading) {
    return (
      <div className="min-h-dvh bg-app flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-sage-light animate-pulse" />
          <p className="font-lora italic text-muted text-sm">Chargement…</p>
        </div>
      </div>
    )
  }

  if (!userId) {
    return (
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    )
  }

  if (!plant) {
    return (
      <Routes>
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/journal" element={<JournalPage />} />
      <Route path="/mood" element={<MoodPage />} />
      <Route path="/entries" element={<EntriesPage />} />
      <Route path="/garden" element={<FriendGardenPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
