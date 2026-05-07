import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Profile, Plant, Entry, FriendWithPlant, PendingInvite } from '../types'

interface AppState {
  profile: Profile | null
  plant: Plant | null
  todayEntry: Entry | null
  friends: FriendWithPlant[]
  pendingInviteCount: number
  pendingInvites: PendingInvite[]

  setProfile: (p: Profile | null) => void
  setPlant: (p: Plant | null) => void
  setTodayEntry: (e: Entry | null) => void
  setFriends: (f: FriendWithPlant[]) => void
  setPendingInviteCount: (n: number) => void
  setPendingInvites: (invites: PendingInvite[]) => void
  reset: () => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      plant: null,
      todayEntry: null,
      friends: [],
      pendingInviteCount: 0,
      pendingInvites: [],

      setProfile: (profile) => set({ profile }),
      setPlant: (plant) => set({ plant }),
      setTodayEntry: (todayEntry) => set({ todayEntry }),
      setFriends: (friends) => set({ friends }),
      setPendingInviteCount: (pendingInviteCount) => set({ pendingInviteCount }),
      setPendingInvites: (pendingInvites) => set({ pendingInvites }),
      reset: () =>
        set({
          profile: null,
          plant: null,
          todayEntry: null,
          friends: [],
          pendingInviteCount: 0,
          pendingInvites: [],
        }),
    }),
    {
      name: 'moodlog-store',
      partialize: (state) => ({
        profile: state.profile,
        plant: state.plant,
      }),
    },
  ),
)
