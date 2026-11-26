import { useEffect, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AppProviders } from './providers'
import { useJourney } from './providers/JourneyProvider'
import { AmbientBackground } from '../components/layout/AmbientBackground'
import { MusicControl } from '../components/music/MusicControl'
import { JourneyNav } from '../components/navigation/JourneyNav'
import { ProgressDots } from '../components/navigation/ProgressDots'
import { ApologyScene } from '../features/apology/ApologyScene'
import { AnniversaryScene } from '../features/anniversary/AnniversaryScene'
import { DatePlannerScene } from '../features/date-planner/DatePlannerScene'
import { PasswordGate } from '../features/password/PasswordGate'
import { QuizScene } from '../features/quiz/QuizScene'
import { BeginningScene } from '../features/story/BeginningScene'
import { CaramelScene } from '../features/story/CaramelScene'
import { FirstDateScene } from '../features/story/FirstDateScene'
import { GreetingScene } from '../features/story/GreetingScene'
import { LittleThingsScene } from '../features/story/LittleThingsScene'
import type { SceneId } from '../types'

const scenes: Record<SceneId, ComponentType> = {
  password: PasswordGate,
  greeting: GreetingScene,
  beginning: BeginningScene,
  caramel: CaramelScene,
  firstDate: FirstDateScene,
  littleThings: LittleThingsScene,
  quiz: QuizScene,
  apology: ApologyScene,
  anniversary: AnniversaryScene,
  planner: DatePlannerScene,
}

function Journey() {
  const { scene } = useJourney()
  const Scene = scenes[scene]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [scene])

  return (
    <div className="relative min-h-dvh overflow-x-hidden overflow-y-visible">
      <AmbientBackground scene={scene} />
      <ProgressDots scene={scene} />
      <JourneyNav />
      <MusicControl />
      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Scene />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <AppProviders>
      <Journey />
    </AppProviders>
  )
}
