import type { JourneySceneId } from '../types'

export const JOURNEY_SCENES: JourneySceneId[] = [
  'greeting',
  'beginning',
  'caramel',
  'firstDate',
  'littleThings',
  'quiz',
  'apology',
  'anniversary',
  'planner',
]

export const sceneMeta: Record<
  JourneySceneId,
  { label: string; tone: 'lavender' | 'warm' | 'dusk' | 'quiet' | 'gold' | 'cream' }
> = {
  greeting: { label: 'Приветствие', tone: 'lavender' },
  beginning: { label: 'Начало', tone: 'lavender' },
  caramel: { label: 'Карамель', tone: 'warm' },
  firstDate: { label: 'Свидание', tone: 'dusk' },
  littleThings: { label: 'Маленькие вещи', tone: 'cream' },
  quiz: { label: 'А помнишь', tone: 'lavender' },
  apology: { label: 'Самое важное', tone: 'quiet' },
  anniversary: { label: 'Годовщина', tone: 'gold' },
  planner: { label: 'Вечер', tone: 'cream' },
}
