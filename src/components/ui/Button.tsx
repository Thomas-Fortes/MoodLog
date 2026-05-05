import { motion } from 'framer-motion'
import type { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'social' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  loading?: boolean
  fullWidth?: boolean
}

const spring = { type: 'spring', stiffness: 400, damping: 17 }

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  loading,
  fullWidth,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-nunito font-bold select-none transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary: 'btn-primary',
    ghost: 'btn-ghost',
    social: 'inline-flex items-center justify-center gap-2 rounded-full font-nunito font-bold px-6 py-3 text-white active:scale-95 select-none transition-colors',
    danger: 'inline-flex items-center justify-center gap-2 rounded-full font-nunito font-bold px-6 py-3 text-red-600 bg-red-50 hover:bg-red-100 active:scale-95 select-none transition-colors',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const socialStyle = variant === 'social'
    ? { backgroundColor: '#7C5CBF', boxShadow: '0 4px 20px rgba(124, 92, 191, 0.3)' }
    : {}

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      transition={spring}
      className={`${base} ${variant !== 'primary' && variant !== 'ghost' ? variants[variant] : variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      style={socialStyle}
      disabled={disabled || loading}
      {...(props as object)}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        children
      )}
    </motion.button>
  )
}
