import {
  eveningOptions,
  foodOptions,
  placeOptions,
  treatOptions,
} from '../data/date-options'
import type { ChoiceOption, DatePlan } from '../types'

function labelOf(options: ChoiceOption[], id: string) {
  return options.find((option) => option.id === id)?.label ?? ''
}

function isCustom(options: ChoiceOption[], id: string) {
  return Boolean(options.find((option) => option.id === id)?.custom)
}

export interface ResolvedPlan {
  food?: string
  treats?: string
  place?: string
  evening?: string
  wish?: string
}

export function resolveDatePlan(plan: DatePlan): ResolvedPlan {
  const food = isCustom(foodOptions, plan.foodId)
    ? plan.foodCustom.trim()
    : labelOf(foodOptions, plan.foodId)

  const treatLabels = plan.treatIds
    .filter((id) => !isCustom(treatOptions, id))
    .map((id) => labelOf(treatOptions, id))
  const customTreat = plan.treatsCustom.trim()
  const treats = [...treatLabels, customTreat].filter(Boolean).join(', ')

  const place = isCustom(placeOptions, plan.placeId)
    ? plan.placeCustom.trim()
    : labelOf(placeOptions, plan.placeId)

  const evening = isCustom(eveningOptions, plan.eveningId)
    ? plan.eveningCustom.trim()
    : labelOf(eveningOptions, plan.eveningId)

  const wish = plan.wish.trim()

  return {
    food: food || undefined,
    treats: treats || undefined,
    place: place || undefined,
    evening: evening || undefined,
    wish: wish || undefined,
  }
}

export function buildWhatsAppMessage(plan: DatePlan): string {
  const resolved = resolveDatePlan(plan)
  const lines = [
    'Привет, мой любимый ❤️',
    '',
    'Я прошла твою маленькую историю и решила, что в субботу хочу:',
  ]

  if (resolved.food) lines.push('', `🍣 Поесть: ${resolved.food}.`)
  if (resolved.treats) lines.push(`🍓 Вкусняшки: ${resolved.treats}.`)
  if (resolved.place) lines.push(`📍 Место: ${resolved.place}.`)
  if (resolved.evening) lines.push(`💕 Вечер: ${resolved.evening}.`)
  if (resolved.wish) {
    lines.push('', `И ещё я хочу: ${resolved.wish}`)
  }

  lines.push('', 'Кажется, у нас намечается хорошая суббота ❤️')
  return lines.join('\n')
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
