import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlantPicker } from '../components/onboarding/PlantPicker'
import { usePlant } from '../hooks/usePlant'
import { useStore } from '../store/useStore'
import { supabase } from '../lib/supabase'
import type { PlantSpecies, Profile } from '../types'

export function OnboardingPage() {
  const navigate = useNavigate()
  const { profile, setProfile } = useStore()
  const { createPlant } = usePlant()
  const [loading, setLoading] = useState(false)

  async function getOrLoadProfile(): Promise<Profile | null> {
    if (profile) return profile
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null
    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    if (data) { setProfile(data as Profile); return data as Profile }
    return null
  }

  async function handleSelect(species: PlantSpecies) {
    setLoading(true)
    const p = await getOrLoadProfile()
    if (!p) { setLoading(false); return }
    const { error } = await createPlant(p.id, species)
    setLoading(false)
    if (!error) navigate('/')
  }

  return <PlantPicker onSelect={handleSelect} loading={loading} />
}
