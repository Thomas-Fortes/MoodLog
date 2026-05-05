interface LogoProps {
  size?: number
  showText?: boolean
}

export function Logo({ size = 40, showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="12" fill="#4CAF82" />
        <ellipse cx="20" cy="28" rx="7" ry="3.5" fill="#3a9669" />
        <rect x="18.5" y="12" width="3" height="16" rx="1.5" fill="white" />
        <ellipse cx="14" cy="17" rx="5" ry="3.5" transform="rotate(-20 14 17)" fill="white" opacity="0.9" />
        <ellipse cx="26" cy="16" rx="5" ry="3.5" transform="rotate(20 26 16)" fill="white" opacity="0.9" />
        <circle cx="20" cy="12" r="2" fill="#E8F5EE" />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-nunito font-extrabold text-ink text-lg leading-tight">MoodLog</span>
          <span className="font-lora text-xs italic text-muted">Ton jardin intérieur</span>
        </div>
      )}
    </div>
  )
}
