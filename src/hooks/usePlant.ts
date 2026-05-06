import { useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useStore } from '../store/useStore'
import { getPlantStage } from '../lib/milestones'
import type { Plant, PlantSpecies } from '../types'

const DORMANCY_DAYS = 5

export function usePlant() {
  const { plant, setPlant } = useStore()

  const loadPlant = useCallback(async (userId: string) => {
    try {
      const { data } = await supabase
        .from('plants')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (data) {
        const updated = computeDormancy(data as Plant)
        setPlant(updated)
      } else {
        setPlant(null)
      }
      return data
    } catch {
      setPlant(null)
      return null
    }
  }, [setPlant])

  const createPlant = useCallback(async (userId: string, species: PlantSpecies) => {
    const { data, error } = await supabase
      .from('plants')
      .insert({ user_id: userId, species, stage: 0, points: 0, is_dormant: false })
      .select()
      .single()

    if (data) setPlant(data as Plant)
    return { data, error }
  }, [setPlant])

  const addPoint = useCallback(async () => {
    if (!plant) return
    const newPoints = plant.points + 1
    const newStage = getPlantStage(newPoints)
    const now = new Date().toISOString()

    const { data } = await supabase
      .from('plants')
      .update({
        points: newPoints,
        stage: newStage,
        is_dormant: false,
        last_entry_at: now,
      })
      .eq('id', plant.id)
      .select()
      .single()

    if (data) setPlant(data as Plant)
    return data
  }, [plant, setPlant])

  return { plant, loadPlant, createPlant, addPoint }
}

function computeDormancy(plant: Plant): Plant {
  if (!plant.last_entry_at) return { ...plant, is_dormant: false }
  const daysSince = Math.floor(
    (Date.now() - new Date(plant.last_entry_at).getTime()) / (1000 * 60 * 60 * 24),
  )
  return { ...plant, is_dormant: daysSince >= DORMANCY_DAYS }
}
