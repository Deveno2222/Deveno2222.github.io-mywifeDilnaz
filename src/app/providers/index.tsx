import type { ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'
import { JourneyProvider } from './JourneyProvider'
import { LightboxProvider } from './LightboxProvider'
import { MusicProvider } from './MusicProvider'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <JourneyProvider>
        <MusicProvider>
          <LightboxProvider>{children}</LightboxProvider>
        </MusicProvider>
      </JourneyProvider>
    </MotionConfig>
  )
}
