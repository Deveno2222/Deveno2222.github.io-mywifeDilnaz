import { emptyDatePlan, type DatePlan, type SceneId } from '../types'
import { siteConfig } from '../data/config'
import { JOURNEY_SCENES } from '../data/scenes'

interface PersistedSession {
  unlocked: boolean
  scene: SceneId
  quizAnswers: Record<string, string>
  datePlan: DatePlan
  musicEnabled: boolean
  firstDateStep: 0 | 1
}

const fallback: PersistedSession = {
  unlocked: false,
  scene: 'password',
  quizAnswers: {},
  datePlan: emptyDatePlan,
  musicEnabled: false,
  firstDateStep: 0,
}

function isSceneId(value: unknown): value is SceneId {
  return (
    value === 'password' ||
    (typeof value === 'string' && JOURNEY_SCENES.includes(value as never))
  )
}

export function loadSession(): PersistedSession {
  try {
    const raw = sessionStorage.getItem(siteConfig.storageKey)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<PersistedSession>
    return {
      unlocked: Boolean(parsed.unlocked),
      scene: isSceneId(parsed.scene)
        ? parsed.scene
        : parsed.unlocked
          ? 'greeting'
          : 'password',
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object'
          ? parsed.quizAnswers
          : {},
      datePlan: { ...emptyDatePlan, ...parsed.datePlan },
      musicEnabled: Boolean(parsed.musicEnabled),
      firstDateStep: parsed.firstDateStep === 1 ? 1 : 0,
    }
  } catch {
    return fallback
  }
}

export function saveSession(session: PersistedSession) {
  try {
    sessionStorage.setItem(siteConfig.storageKey, JSON.stringify(session))
  } catch {
    // Private mode or storage blocked — keep going in memory.
  }
}
