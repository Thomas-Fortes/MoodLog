import { useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useStore } from '../store/useStore'
import { detectWordEffect } from '../lib/wordEffects'
import type { Entry, MoodLevel } from '../types'

export function useEntries() {
  const { todayEntry, setTodayEntry } = useStore()
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(false)

  const isToday = (dateStr: string) => {
    const d = new Date(dateStr)
    const now = new Date()
    return (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    )
  }

  const loadTodayEntry = useCallback(async (userId: string) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const { data } = await supabase
      .from('entries')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', today.toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (data) setTodayEntry(data as Entry)
    return data
  }, [setTodayEntry])

  const loadEntries = useCallback(async (userId: string, page = 0) => {
    setLoading(true)
    const { data } = await supabase
      .from('entries')
      .select('id, mood, word_effect, shared_mood, mood_caption, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(page * 20, (page + 1) * 20 - 1)

    if (data) setEntries((prev) => (page === 0 ? data as Entry[] : [...prev, ...data as Entry[]]))
    setLoading(false)
    return data
  }, [])

  const saveEntry = useCallback(async (
    userId: string,
    text: string,
  ): Promise<{ data: Entry | null; error: Error | null }> => {
    const wordEffect = detectWordEffect(text)

    const { data, error } = await supabase
      .from('entries')
      .insert({
        user_id: userId,
        text,
        mood: 3 as MoodLevel,
        word_effect: wordEffect,
        shared_mood: false,
        mood_caption: null,
      })
      .select()
      .single()

    if (data) setTodayEntry(data as Entry)
    return { data: data as Entry | null, error: error as Error | null }
  }, [setTodayEntry])

  const updateMood = useCallback(async (
    entryId: string,
    mood: MoodLevel,
    sharedMood: boolean,
    moodCaption: string | null,
  ) => {
    const { data, error } = await supabase
      .from('entries')
      .update({ mood, shared_mood: sharedMood, mood_caption: moodCaption })
      .eq('id', entryId)
      .select()
      .single()

    if (data) setTodayEntry(data as Entry)
    return { data, error }
  }, [setTodayEntry])

  return {
    todayEntry,
    entries,
    loading,
    isToday,
    loadTodayEntry,
    loadEntries,
    saveEntry,
    updateMood,
  }
}
