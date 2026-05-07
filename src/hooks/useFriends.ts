import { useCallback, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useStore } from '../store/useStore'
import type { FriendWithPlant, PendingInvite } from '../types'

export function useFriends(userId: string | null) {
  const { friends, setFriends, setPendingInviteCount, setPendingInvites } = useStore()

  const loadFriends = useCallback(async () => {
    if (!userId) return

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const { data: friendships } = await supabase
      .from('friendships')
      .select(`
        id, requester_id, receiver_id, status,
        requester:profiles!requester_id(id, name, avatar_url, is_private),
        receiver:profiles!receiver_id(id, name, avatar_url, is_private)
      `)
      .or(`requester_id.eq.${userId},receiver_id.eq.${userId}`)
      .eq('status', 'accepted')

    if (!friendships) return

    const friendIds = friendships.map((f) =>
      f.requester_id === userId ? f.receiver_id : f.requester_id,
    )

    const { data: plants } = await supabase
      .from('plants')
      .select('*')
      .in('user_id', friendIds)

    const { data: todayEntries } = await supabase
      .from('entries')
      .select('user_id, mood, mood_caption, shared_mood')
      .in('user_id', friendIds)
      .eq('shared_mood', true)
      .gte('created_at', today.toISOString())

    const { data: waterings } = await supabase
      .from('waterings')
      .select('to_user_id')
      .eq('from_user_id', userId)
      .gte('created_at', today.toISOString())

    const wateredIds = new Set(waterings?.map((w) => w.to_user_id) ?? [])

    const result: FriendWithPlant[] = friendships.map((f) => {
      const friendId = f.requester_id === userId ? f.receiver_id : f.requester_id
      const profile = (f.requester_id === userId ? f.receiver : f.requester) as unknown as FriendWithPlant['profile']
      const plant = plants?.find((p) => p.user_id === friendId) ?? null
      const entry = todayEntries?.find((e) => e.user_id === friendId) ?? null

      return {
        profile,
        plant: plant ?? null,
        todayMood: entry ? { mood: entry.mood, mood_caption: entry.mood_caption } : null,
        wateredToday: wateredIds.has(friendId),
      }
    })

    result.sort((a, b) => {
      const aActive = a.todayMood !== null ? 1 : 0
      const bActive = b.todayMood !== null ? 1 : 0
      return bActive - aActive
    })

    setFriends(result)
  }, [userId, setFriends])

  const loadPendingInvites = useCallback(async () => {
    if (!userId) return

    const { data, count } = await supabase
      .from('friendships')
      .select(`
        id, requester_id, created_at,
        requester:profiles!requester_id(id, name, avatar_url)
      `, { count: 'exact' })
      .eq('receiver_id', userId)
      .eq('status', 'pending')

    setPendingInviteCount(count ?? 0)
    setPendingInvites((data as unknown as PendingInvite[]) ?? [])
  }, [userId, setPendingInviteCount, setPendingInvites])

  // Recherche un utilisateur par email via la fonction SECURITY DEFINER
  // (contourne la RLS qui bloquerait la recherche de non-amis)
  const sendInviteByEmail = useCallback(async (email: string) => {
    if (!userId) return { error: new Error('Non connecté') }

    const { data: targets, error: rpcError } = await supabase
      .rpc('find_user_by_email', { p_email: email })

    if (rpcError) return { error: new Error(rpcError.message) }

    const target = targets?.[0]
    if (!target) return { error: new Error('Aucun compte MoodLog trouvé pour cet email.') }

    // Vérifier si une demande existe déjà
    const { data: alreadyExists } = await supabase
      .rpc('friendship_exists', { p_other_id: target.id })

    if (alreadyExists) return { error: new Error('Une demande d\'ami existe déjà avec cet utilisateur.') }

    const { error } = await supabase.from('friendships').insert({
      requester_id: userId,
      receiver_id: target.id,
      status: 'pending',
    })

    if (error) return { error: new Error(error.message) }

    return { error: null }
  }, [userId])

  const respondToInvite = useCallback(async (
    friendshipId: string,
    accept: boolean,
  ) => {
    await supabase
      .from('friendships')
      .update({ status: accept ? 'accepted' : 'blocked' })
      .eq('id', friendshipId)

    await loadFriends()
    await loadPendingInvites()
  }, [loadFriends, loadPendingInvites])

  const removeFriend = useCallback(async (friendId: string) => {
    if (!userId) return
    await supabase
      .from('friendships')
      .delete()
      .or(
        `and(requester_id.eq.${userId},receiver_id.eq.${friendId}),and(requester_id.eq.${friendId},receiver_id.eq.${userId})`,
      )
    await loadFriends()
  }, [userId, loadFriends])

  const waterPlant = useCallback(async (targetUserId: string) => {
    if (!userId) return
    await supabase.from('waterings').insert({
      from_user_id: userId,
      to_user_id: targetUserId,
    })
    setFriends(
      friends.map((f) =>
        f.profile.id === targetUserId ? { ...f, wateredToday: true } : f,
      ),
    )
  }, [userId, friends, setFriends])

  useEffect(() => {
    if (!userId) return
    loadFriends()
    loadPendingInvites()

    const channel = supabase
      .channel('garden-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'plants' },
        () => loadFriends(),
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'entries' },
        () => loadFriends(),
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'friendships' },
        () => { loadFriends(); loadPendingInvites() },
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [userId, loadFriends, loadPendingInvites])

  return {
    friends,
    loadFriends,
    sendInviteByEmail,
    respondToInvite,
    removeFriend,
    waterPlant,
  }
}
