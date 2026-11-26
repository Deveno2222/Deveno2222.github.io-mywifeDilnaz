import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { siteConfig } from '../../data/config'
import { asset } from '../../lib/assets'
import { useJourney } from './JourneyProvider'

interface MusicContextValue {
  available: boolean | null
  playing: boolean
  ready: boolean
  progress: number
  play: () => Promise<void>
  pause: () => void
  toggle: () => Promise<void>
}

const MusicContext = createContext<MusicContextValue | null>(null)

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { musicPreference } = useJourney()
  const [available, setAvailable] = useState<boolean | null>(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const audio = new Audio(asset(siteConfig.audioPath))
    audio.loop = true
    audio.preload = 'metadata'
    audio.setAttribute('playsinline', 'true')
    audioRef.current = audio

    const onReady = () => {
      setReady(true)
      setAvailable(true)
    }
    const onTime = () => {
      if (!audio.duration) return
      setProgress(audio.currentTime / audio.duration)
    }
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => {
      setAvailable(false)
      setReady(false)
      setPlaying(false)
    }

    audio.addEventListener('canplaythrough', onReady)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)

    return () => {
      audio.pause()
      audio.removeEventListener('canplaythrough', onReady)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audioRef.current = null
    }
  }, [])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || available === false) return
    try {
      await audio.play()
    } catch {
      setPlaying(false)
    }
  }, [available])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const toggle = useCallback(async () => {
    if (playing) pause()
    else await play()
  }, [pause, play, playing])

  useEffect(() => {
    if (!musicPreference) pause()
  }, [musicPreference, pause])

  const value = useMemo(
    () => ({ available, playing, ready, progress, play, pause, toggle }),
    [available, pause, play, playing, progress, ready, toggle],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (!context) {
    throw new Error('useMusic must be used within MusicProvider')
  }
  return context
}
