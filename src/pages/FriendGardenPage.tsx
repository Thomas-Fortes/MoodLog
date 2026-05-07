import { motion } from 'framer-motion'
import { Layout } from '../components/layout/Layout'
import { FriendPlantCard } from '../components/friends/FriendPlant'
import { InvitePanel } from '../components/friends/InvitePanel'
import { PendingInvitesPanel } from '../components/friends/PendingInvitesPanel'
import { useStore } from '../store/useStore'
import { useFriends } from '../hooks/useFriends'

export function FriendGardenPage() {
  const { profile, pendingInvites } = useStore()
  const { friends, waterPlant, sendInviteByEmail, respondToInvite } = useFriends(profile?.id ?? null)

  return (
    <Layout>
      <div className="px-6 pt-10 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="font-nunito font-extrabold text-2xl text-ink mb-1">
            Jardin des amis
          </h1>
          <p className="font-lora italic text-muted text-sm">
            Les plantes de tes proches, sans jamais voir leur carnet.
          </p>
        </motion.div>

        {/* Demandes d'amis reçues */}
        <PendingInvitesPanel
          invites={pendingInvites}
          onRespond={respondToInvite}
        />

        {/* Invite */}
        <div className="mb-6">
          <InvitePanel onInviteByEmail={sendInviteByEmail} />
        </div>

        {/* Garden grid */}
        {friends.length === 0 ? (
          <div className="card text-center py-10">
            <p className="text-4xl mb-3">🌿</p>
            <p className="font-nunito font-bold text-ink">Ton jardin est vide</p>
            <p className="font-lora italic text-muted text-sm mt-1">
              Invite tes proches pour voir leurs plantes pousser.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {friends.map((friend, i) => (
              <motion.div
                key={friend.profile.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 22 }}
              >
                <FriendPlantCard
                  friend={friend}
                  onWater={() => waterPlant(friend.profile.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
