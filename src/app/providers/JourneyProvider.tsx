import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import { JOURNEY_SCENES } from '../../data/scenes'
import { loadSession, saveSession } from '../../lib/storage'
import type { DatePlan, JourneySceneId, SceneId } from '../../types'

interface Snapshot {
  scene: SceneId
  unlocked: boolean
  quizAnswers: Record<string, string>
  datePlan: DatePlan
  firstDateStep: 0 | 1
  musicPreference: boolean
}

type Action =
  | { type: 'unlock' }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'goTo'; scene: SceneId }
  | { type: 'restart' }
  | { type: 'quiz'; questionId: string; optionId: string }
  | { type: 'plan'; updater: (current: DatePlan) => DatePlan }
  | { type: 'firstDateStep'; step: 0 | 1 }
  | { type: 'music'; enabled: boolean }

interface JourneyContextValue {
  scene: SceneId
  unlocked: boolean
  quizAnswers: Record<string, string>
  datePlan: DatePlan
  firstDateStep: 0 | 1
  musicPreference: boolean
  progress: number
  canGoBack: boolean
  unlock: () => void
  goTo: (scene: SceneId) => void
  next: () => void
  back: () => void
  restart: () => void
  setQuizAnswer: (questionId: string, optionId: string) => void
  setDatePlan: (updater: (current: DatePlan) => DatePlan) => void
  setFirstDateStep: (step: 0 | 1) => void
  setMusicPreference: (enabled: boolean) => void
}

const JourneyContext = createContext<JourneyContextValue | null>(null)

function sceneIndex(scene: SceneId) {
  return JOURNEY_SCENES.indexOf(scene as JourneySceneId)
}

function reducer(state: Snapshot, action: Action): Snapshot {
  switch (action.type) {
    case 'unlock':
      return { ...state, unlocked: true, scene: 'greeting' }
    case 'goTo':
      return { ...state, scene: action.scene }
    case 'next': {
      if (state.scene === 'password') return state
      if (state.scene === 'firstDate' && state.firstDateStep === 0) {
        return { ...state, firstDateStep: 1 }
      }
      const upcoming = JOURNEY_SCENES[sceneIndex(state.scene) + 1]
      return upcoming ? { ...state, scene: upcoming } : state
    }
    case 'back': {
      if (state.scene === 'password' || state.scene === 'greeting') return state
      if (state.scene === 'firstDate' && state.firstDateStep === 1) {
        return { ...state, firstDateStep: 0 }
      }
      const previous = JOURNEY_SCENES[sceneIndex(state.scene) - 1]
      return previous ? { ...state, scene: previous } : state
    }
    case 'restart':
      return { ...state, scene: 'greeting', firstDateStep: 0 }
    case 'quiz':
      return {
        ...state,
        quizAnswers: { ...state.quizAnswers, [action.questionId]: action.optionId },
      }
    case 'plan':
      return { ...state, datePlan: action.updater(state.datePlan) }
    case 'firstDateStep':
      return { ...state, firstDateStep: action.step }
    case 'music':
      return { ...state, musicPreference: action.enabled }
  }
}

function toSession(state: Snapshot) {
  return {
    unlocked: state.unlocked,
    scene: state.scene,
    quizAnswers: state.quizAnswers,
    datePlan: state.datePlan,
    musicEnabled: state.musicPreference,
    firstDateStep: state.firstDateStep,
  }
}

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const boot = loadSession()
    return {
      scene: boot.scene,
      unlocked: boot.unlocked,
      quizAnswers: boot.quizAnswers,
      datePlan: boot.datePlan,
      firstDateStep: boot.firstDateStep,
      musicPreference: boot.musicEnabled,
    }
  })

  useEffect(() => {
    saveSession(toSession(state))
  }, [state])

  const unlock = useCallback(() => dispatch({ type: 'unlock' }), [])
  const goTo = useCallback(
    (scene: SceneId) => dispatch({ type: 'goTo', scene }),
    [],
  )
  const next = useCallback(() => dispatch({ type: 'next' }), [])
  const back = useCallback(() => dispatch({ type: 'back' }), [])
  const restart = useCallback(() => {
    dispatch({ type: 'restart' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])
  const setQuizAnswer = useCallback((questionId: string, optionId: string) => {
    dispatch({ type: 'quiz', questionId, optionId })
  }, [])
  const setDatePlan = useCallback((updater: (current: DatePlan) => DatePlan) => {
    dispatch({ type: 'plan', updater })
  }, [])
  const setFirstDateStep = useCallback((step: 0 | 1) => {
    dispatch({ type: 'firstDateStep', step })
  }, [])
  const setMusicPreference = useCallback((enabled: boolean) => {
    dispatch({ type: 'music', enabled })
  }, [])

  const progress =
    !state.unlocked || state.scene === 'password'
      ? 0
      : (sceneIndex(state.scene) + 1) / JOURNEY_SCENES.length

  const value = useMemo<JourneyContextValue>(
    () => ({
      ...state,
      progress,
      canGoBack: state.scene !== 'password' && state.scene !== 'greeting',
      unlock,
      goTo,
      next,
      back,
      restart,
      setQuizAnswer,
      setDatePlan,
      setFirstDateStep,
      setMusicPreference,
    }),
    [
      back,
      goTo,
      next,
      progress,
      restart,
      setDatePlan,
      setFirstDateStep,
      setMusicPreference,
      setQuizAnswer,
      state,
      unlock,
    ],
  )

  return (
    <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>
  )
}

export function useJourney() {
  const context = useContext(JourneyContext)
  if (!context) {
    throw new Error('useJourney must be used within JourneyProvider')
  }
  return context
}
