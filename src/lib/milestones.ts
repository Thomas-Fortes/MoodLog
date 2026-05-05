import type { MilestoneConfig, MilestoneType } from '../types'

export const MILESTONES: MilestoneConfig[] = [
  {
    type: 'day_7',
    label: '7 jours',
    description: 'Petite fleur éphémère pendant 48h',
    trigger: 'points',
    value: 7,
    badge: '🌸',
  },
  {
    type: 'day_15',
    label: '15 jours',
    description: 'Floraison complète + confettis pétales',
    trigger: 'points',
    value: 15,
    badge: '🌺',
  },
  {
    type: 'day_30',
    label: '30 jours',
    description: 'Grande floraison + image exportable',
    trigger: 'points',
    value: 30,
    badge: '🌼',
  },
  {
    type: 'entries_50',
    label: '50 entrées',
    description: 'Nouvelle feuille dorée permanente',
    trigger: 'entries',
    value: 50,
    badge: '🍃',
  },
  {
    type: 'entries_100',
    label: '100 entrées',
    description: "La plante brille — Jardinier·e accompli·e",
    trigger: 'entries',
    value: 100,
    badge: '✨',
  },
  {
    type: 'year_1',
    label: '1 an',
    description: "Toutes les fleurs de l'année apparaissent",
    trigger: 'anniversary',
    value: 365,
    badge: '🎂',
  },
]

export function getPlantStage(points: number): 0 | 1 | 2 | 3 | 4 | 5 {
  if (points === 0) return 0
  if (points <= 5) return 1
  if (points <= 14) return 2
  if (points <= 29) return 3
  if (points <= 59) return 4
  return 5
}

export const STAGE_LABELS = [
  'Graine',
  'Pousse',
  'Jeune plante',
  'Plante établie',
  'Plante épanouie',
  'Plante ancienne',
]

export const DORMANCY_MESSAGES = [
  "Je t'attends…",
  'Rien ne presse.',
  'Je garde ta place.',
  "Prends le temps qu'il te faut.",
]

export function checkNewMilestones(
  points: number,
  totalEntries: number,
  accountCreatedAt: string,
  unlockedTypes: MilestoneType[],
): MilestoneType[] {
  const newOnes: MilestoneType[] = []
  const daysSinceCreation = Math.floor(
    (Date.now() - new Date(accountCreatedAt).getTime()) / (1000 * 60 * 60 * 24),
  )

  for (const m of MILESTONES) {
    if (unlockedTypes.includes(m.type)) continue
    if (m.trigger === 'points' && points >= m.value) newOnes.push(m.type)
    if (m.trigger === 'entries' && totalEntries >= m.value) newOnes.push(m.type)
    if (m.trigger === 'anniversary' && daysSinceCreation >= m.value) newOnes.push(m.type)
  }

  return newOnes
}
