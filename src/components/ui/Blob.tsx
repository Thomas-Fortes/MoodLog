export function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="blob w-96 h-96 -top-20 -right-20"
        style={{ backgroundColor: '#4CAF82', animationDelay: '0s' }}
      />
      <div
        className="blob w-80 h-80 bottom-0 -left-20"
        style={{ backgroundColor: '#FF7B6B', animationDelay: '3s' }}
      />
      <div
        className="blob w-64 h-64 top-1/2 left-1/2"
        style={{ backgroundColor: '#7C5CBF', animationDelay: '1.5s', opacity: 0.2 }}
      />
    </div>
  )
}
