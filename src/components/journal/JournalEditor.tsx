import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface JournalEditorProps {
  initialText?: string
  onSave: (text: string) => Promise<void>
  readOnly?: boolean
}

export function JournalEditor({ initialText = '', onSave, readOnly = false }: JournalEditorProps) {
  const [text, setText] = useState(initialText)
  const [wordCount, setWordCount] = useState(0)
  const [showCount, setShowCount] = useState(false)
  const [saving, setSaving] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (!readOnly) textareaRef.current?.focus()
  }, [readOnly])

  useEffect(() => {
    const words = text.trim().split(/\s+/).filter(Boolean).length
    setWordCount(words)
  }, [text])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value)
    setShowCount(true)
    clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => setShowCount(false), 3000)
  }

  const handleSave = useCallback(async () => {
    if (!text.trim() || saving) return
    setSaving(true)
    await onSave(text.trim())
    setSaving(false)
  }, [text, saving, onSave])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleSave()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleSave])

  const today = new Date()
  const dateStr = today.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: '#FFFDF7' }}>
      {/* Header */}
      <div className="px-6 pt-12 pb-4">
        <p className="font-lora italic text-sm" style={{ color: '#9E8A7A' }}>
          {dateStr}
        </p>
      </div>

      {/* Textarea */}
      <div className="flex-1 px-6 relative">
        {/* faint lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, rgba(107,79,58,0.06) 31px, rgba(107,79,58,0.06) 32px)',
            backgroundPosition: '0 48px',
          }}
        />

        {readOnly ? (
          <p
            className="font-lora leading-relaxed whitespace-pre-wrap text-[1.0625rem]"
            style={{ color: '#6B4F3A' }}
          >
            {text}
          </p>
        ) : (
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleChange}
            className="journal-area w-full"
            placeholder="Comment s'est passée ta journée ?"
            rows={20}
          />
        )}

        {/* word count */}
        <AnimatePresence>
          {showCount && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed bottom-32 right-6 text-xs font-nunito"
              style={{ color: '#C4B5A5' }}
            >
              {wordCount} mot{wordCount !== 1 ? 's' : ''}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Save bar */}
      {!readOnly && (
        <div className="sticky bottom-0 px-6 py-4" style={{ backgroundColor: '#FFFDF7' }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            disabled={!text.trim() || saving}
            className="w-full py-4 rounded-full font-nunito font-bold text-white text-base disabled:opacity-40 transition-opacity"
            style={{ backgroundColor: '#4CAF82', boxShadow: '0 4px 20px rgba(76,175,130,0.3)' }}
          >
            {saving ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Enregistrement…
              </span>
            ) : (
              'Comment tu te sens ce soir ? →'
            )}
          </motion.button>
          <p className="text-center text-xs text-muted font-nunito mt-2">
            ⌘ + Entrée pour sauvegarder
          </p>
        </div>
      )}
    </div>
  )
}
