import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { PhotoAsset } from '../../types'

interface LightboxContextValue {
  open: (photo: PhotoAsset) => void
  close: () => void
}

const LightboxContext = createContext<LightboxContextValue | null>(null)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [photo, setPhoto] = useState<PhotoAsset | null>(null)

  const open = useCallback((next: PhotoAsset) => setPhoto(next), [])
  const close = useCallback(() => setPhoto(null), [])

  const value = useMemo(() => ({ open, close }), [close, open])

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {photo ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1c1824]/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
              aria-label="Закрыть"
            >
              <X size={18} />
            </button>
            <motion.figure
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-h-[86vh] max-w-[min(920px,100%)]"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="max-h-[78vh] w-full rounded-2xl object-contain shadow-2xl"
              />
              {photo.caption ? (
                <figcaption className="mt-3 text-center text-sm text-white/80">
                  {photo.caption}
                </figcaption>
              ) : null}
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}

export function useLightbox() {
  const context = useContext(LightboxContext)
  if (!context) {
    throw new Error('useLightbox must be used within LightboxProvider')
  }
  return context
}
