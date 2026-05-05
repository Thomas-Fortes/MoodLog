import type { PlantSpeciesConfig } from '../types'

export const SPECIES: PlantSpeciesConfig[] = [
  {
    id: 'monstera',
    name: 'Monstera',
    personality: 'Ambitieux·se, aime les grandes choses',
    message: "Je pousse vite quand on m'arrose régulièrement.",
    particularite: 'Feuilles découpées qui grandissent en éventail',
  },
  {
    id: 'cactus',
    name: 'Cactus',
    personality: 'Réaliste, pas toujours disponible',
    message: 'Je survis même aux semaines difficiles.',
    particularite: 'Compact, se couvre de fleurs lors des jalons',
  },
  {
    id: 'lavande',
    name: 'Lavande',
    personality: 'Cherche la sérénité',
    message: "Je n'ai pas besoin de grand chose, juste de constance.",
    particularite: 'Tiges fines qui se balancent doucement',
  },
  {
    id: 'pothos',
    name: 'Pothos',
    personality: "Curieux·se, s'adapte",
    message: "Donne-moi du temps et je remplirai l'espace.",
    particularite: "Longs lianes qui s'étirent vers la lumière",
  },
]

export const MOOD_LABELS: Record<number, string> = {
  1: 'Difficile',
  2: 'Moyen',
  3: 'Correct',
  4: 'Bien',
  5: 'Rayonnant·e',
}

export const MOOD_EMOJI: Record<number, string> = {
  1: '🌧',
  2: '🌥',
  3: '⛅',
  4: '🌤',
  5: '☀️',
}
