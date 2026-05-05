import type { WordEffect } from '../types'

const keywords: Record<Exclude<WordEffect, null>, string[]> = {
  fatigue: [
    'fatigué', 'fatiguée', 'épuisé', 'épuisée', 'dormi', 'nuit', 'sommeil',
    'endormi', 'endormie', 'crevé', 'crevée', 'reposé', 'sieste',
  ],
  joie: [
    'content', 'contente', 'heureux', 'heureuse', 'énergie', 'super', 'génial',
    'géniale', 'bien', 'joie', 'bonheur', 'ravi', 'ravie', 'souris', 'rire',
    'rigole', 'excellent', 'incroyable', 'parfait',
  ],
  nature: [
    'promenade', 'forêt', 'jardin', 'air', 'nature', 'parc', 'dehors',
    'soleil', 'pluie', 'vent', 'fleur', 'arbre', 'herbe', 'mer', 'plage',
    'montagne', 'balade', 'marché',
  ],
  tristesse: [
    'triste', 'tristesse', 'difficile', 'dur', 'peur', 'anxieux', 'anxieuse',
    'pleuré', 'larmes', 'seul', 'seule', 'abandonné', 'perdu', 'pesant',
    'lourd', 'découragement', 'manque', 'douleur',
  ],
  creativite: [
    'créer', 'création', 'musique', 'écrire', 'écriture', 'idée', 'projet',
    'dessiner', 'peindre', 'peinture', 'photo', 'film', 'lire', 'lecture',
    'roman', 'poème', 'imagine', 'inventer', 'composer',
  ],
  social: [
    'amis', 'ami', 'amie', 'famille', 'ensemble', 'amour', 'rencontré',
    'soirée', 'dîner', 'retrouvé', 'câlin', 'embrassé', 'partagé', 'rit',
    'joué', 'aidé', 'soutenu', 'entouré',
  ],
}

export function detectWordEffect(text: string): WordEffect {
  const lower = text.toLowerCase()
  const words = lower.split(/\s+/)

  const scores: Record<Exclude<WordEffect, null>, number> = {
    fatigue: 0,
    joie: 0,
    nature: 0,
    tristesse: 0,
    creativite: 0,
    social: 0,
  }

  for (const word of words) {
    for (const [effect, list] of Object.entries(keywords)) {
      if (list.some((kw) => word.includes(kw))) {
        scores[effect as Exclude<WordEffect, null>]++
      }
    }
  }

  const best = Object.entries(scores).sort(([, a], [, b]) => b - a)[0]
  if (best[1] === 0) return null
  return best[0] as WordEffect
}

export const wordEffectLabels: Record<Exclude<WordEffect, null>, string> = {
  fatigue: 'Rosée sur les feuilles',
  joie: 'Petite fleur éphémère',
  nature: 'Papillon posé',
  tristesse: 'Feuilles baissées',
  creativite: 'Couleurs plus vives',
  social: 'Cœurs sur la terre',
}
