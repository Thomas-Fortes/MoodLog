import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlantPicker } from '../components/onboarding/PlantPicker'
import { usePlant } from '../hooks/usePlant'
import { useStore } from '../store/useStore'
import type { PlantSpecies } from '../types'

export function OnboardingPage() {
  const navigate = useNavigate()
  const { profile } = useStore()
  const { createPlant } = usePlant()
  const [loading, setLoading] = useState(false)

  async function handleSelect(species: PlantSpecies) {
    if (!profile) return
    setLoading(true)
    await createPlant(profile.id, species)
    setLoading(false)
    navigate('/')
  }

  return <PlantPicker onSelect={handleSelect} loading={loading} />
}
