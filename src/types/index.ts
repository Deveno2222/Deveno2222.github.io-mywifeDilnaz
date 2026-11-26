export const SCENE_IDS = [
  'password',
  'greeting',
  'beginning',
  'caramel',
  'firstDate',
  'littleThings',
  'quiz',
  'apology',
  'anniversary',
  'planner',
] as const

export type SceneId = (typeof SCENE_IDS)[number]

export type JourneySceneId = Exclude<SceneId, 'password'>

export interface PhotoAsset {
  src: string
  alt: string
  caption?: string
}

export interface QuizOption {
  id: string
  label: string
  correct: boolean
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: QuizOption[]
  reactionCorrect: string
  reactionAlmost: string
}

export interface MemoryCard {
  id: string
  title: string
  teaser: string
  body: string
  photo?: PhotoAsset
}

export interface ChoiceOption {
  id: string
  label: string
  emoji?: string
  custom?: boolean
}

export interface DatePlan {
  foodId: string
  foodCustom: string
  treatIds: string[]
  treatsCustom: string
  placeId: string
  placeCustom: string
  eveningId: string
  eveningCustom: string
  wish: string
}

export const emptyDatePlan: DatePlan = {
  foodId: '',
  foodCustom: '',
  treatIds: [],
  treatsCustom: '',
  placeId: '',
  placeCustom: '',
  eveningId: '',
  eveningCustom: '',
  wish: '',
}
