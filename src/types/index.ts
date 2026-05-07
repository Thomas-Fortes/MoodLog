export type PlantSpecies = 'monstera' | 'cactus' | 'lavande' | 'pothos'

export type PlantStage = 0 | 1 | 2 | 3 | 4 | 5
// 0=graine, 1=pousse, 2=jeune, 3=établie, 4=épanouie, 5=ancienne

export type MoodLevel = 1 | 2 | 3 | 4 | 5

export type WordEffect =
  | 'fatigue'
  | 'joie'
  | 'nature'
  | 'tristesse'
  | 'creativite'
  | 'social'
  | null

export type FriendshipStatus = 'pending' | 'accepted' | 'blocked'

export interface Profile {
  id: string
  email: string
  name: string
  avatar_url: string | null
  is_private: boolean
  created_at: string
}

export interface Plant {
  id: string
  user_id: string
  species: PlantSpecies
  stage: PlantStage
  points: number
  is_dormant: boolean
  last_entry_at: string | null
  created_at: string
}

export interface Entry {
  id: string
  user_id: string
  text: string
  mood: MoodLevel
  word_effect: WordEffect
  shared_mood: boolean
  mood_caption: string | null
  created_at: string
}

export interface Friendship {
  id: string
  requester_id: string
  receiver_id: string
  status: FriendshipStatus
  created_at: string
  // joined from profiles
  friend?: Profile
  friend_plant?: Plant
  friend_today_entry?: Pick<Entry, 'mood' | 'mood_caption'>
}

export interface Watering {
  id: string
  from_user_id: string
  to_user_id: string
  created_at: string
}

export interface Milestone {
  id: string
  user_id: string
  type: MilestoneType
  unlocked_at: string
  exported: boolean
}

export type MilestoneType =
  | 'day_7'
  | 'day_15'
  | 'day_30'
  | 'entries_50'
  | 'entries_100'
  | 'year_1'

export interface MilestoneConfig {
  type: MilestoneType
  label: string
  description: string
  trigger: 'points' | 'entries' | 'anniversary'
  value: number
  badge: string
}

export interface PlantSpeciesConfig {
  id: PlantSpecies
  name: string
  personality: string
  message: string
  particularite: string
}

export interface FriendWithPlant {
  profile: Profile
  plant: Plant | null
  todayMood: Pick<Entry, 'mood' | 'mood_caption'> | null
  wateredToday: boolean
  pendingWatering?: boolean
}

export interface PendingInvite {
  id: string
  requester_id: string
  created_at: string
  requester: {
    id: string
    name: string
    avatar_url: string | null
  }
}
