import type { ReactNode } from 'react'
import { Navigation } from './Navigation'

interface LayoutProps {
  children: ReactNode
  hideNav?: boolean
}

export function Layout({ children, hideNav = false }: LayoutProps) {
  return (
    <div className="min-h-dvh bg-app relative">
      <main className={`max-w-md mx-auto ${hideNav ? 'pb-4' : 'pb-24'}`}>
        {children}
      </main>
      {!hideNav && <Navigation />}
    </div>
  )
}
