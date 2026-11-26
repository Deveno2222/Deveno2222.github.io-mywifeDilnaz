import type { ChoiceOption } from '../types'

export const foodOptions: ChoiceOption[] = [
  { id: 'sushi', label: 'Суши', emoji: '🍣' },
  { id: 'pizza', label: 'Пицца', emoji: '🍕' },
  { id: 'burgers', label: 'Бургеры', emoji: '🍔' },
  { id: 'sweet', label: 'Что-нибудь сладкое', emoji: '🍰' },
  { id: 'dessert', label: 'Твой любимый десерт', emoji: '🍮' },
  { id: 'food-other', label: 'Хочу что-нибудь другое', custom: true },
]

export const treatOptions: ChoiceOption[] = [
  { id: 'chocolate', label: 'Шоколад', emoji: '🍫' },
  { id: 'strawberry', label: 'Клубника', emoji: '🍓' },
  { id: 'ice-cream', label: 'Мороженое', emoji: '🍦' },
  { id: 'macarons', label: 'Макаруны', emoji: '🌸' },
  { id: 'cheesecake', label: 'Чизкейк', emoji: '🧁' },
  { id: 'treats-other', label: 'Что-нибудь на твой выбор', custom: true },
]

export const placeOptions: ChoiceOption[] = [
  { id: 'okadzaki', label: 'Okadzaki', emoji: '🥢' },
  { id: 'cafe', label: 'Уютное кафе', emoji: '☕' },
  { id: 'walk', label: 'Прогулка', emoji: '🌙' },
  { id: 'cinema', label: 'Кино', emoji: '🎬' },
  { id: 'place-you', label: 'Хочу, чтобы ты сам придумал', emoji: '✨' },
  { id: 'place-other', label: 'Свой вариант', custom: true },
]

export const eveningOptions: ChoiceOption[] = [
  { id: 'romantic', label: 'Романтическое свидание', emoji: '🤍' },
  { id: 'talk', label: 'Прогулка и разговоры', emoji: '🌤' },
  { id: 'eat', label: 'Вкусно покушать и провести время вместе', emoji: '🍽' },
  { id: 'film', label: 'Посмотреть фильм', emoji: '🎞' },
  { id: 'together', label: 'Просто побыть вдвоём', emoji: '🌙' },
  { id: 'evening-other', label: 'Напишу сама', custom: true },
]

export const plannerSteps = [
  {
    id: 'food',
    title: 'Что хочется вкусненького?',
    hint: 'Можно выбрать одно. Или написать своё.',
  },
  {
    id: 'treats',
    title: 'Какие вкусняшки купить?',
    hint: 'Можно несколько. Я прочитаю всё.',
  },
  {
    id: 'place',
    title: 'Куда отправимся?',
    hint: 'Место, в котором тебе будет спокойно и хорошо.',
  },
  {
    id: 'evening',
    title: 'Как проведём вечер?',
    hint: 'Формат — какой тебе ближе в субботу.',
  },
  {
    id: 'wish',
    title: 'Маленькое пожелание',
    hint: 'А может, ты хочешь чего-нибудь особенного? Напиши, я обязательно прочитаю.',
  },
] as const
