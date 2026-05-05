import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'sage' | 'coral' | 'purple' | 'muted'
  size?: 'sm' | 'md'
}

export function Badge({ children, variant = 'sage', size = 'md' }: BadgeProps) {
  const variants = {
    sage: 'bg-sage-light text-sage',
    coral: 'text-white',
    purple: 'text-white',
    muted: 'bg-stone-100 text-stone-500',
  }

  const styles = {
    coral: { backgroundColor: '#FF7B6B' },
    purple: { backgroundColor: '#7C5CBF' },
    sage: {},
    muted: {},
  }

  const sizes = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-sm px-3 py-1',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-nunito font-bold ${variants[variant]} ${sizes[size]}`}
      style={styles[variant]}
    >
      {children}
    </span>
  )
}
