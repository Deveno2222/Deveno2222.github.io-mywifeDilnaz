import type { QuizQuestion } from '../types'

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'work',
    prompt: 'Где мы впервые работали вместе?',
    reactionCorrect: 'Да. Именно оттуда всё началось — с цветов, доставок и случайных разговоров.',
    reactionAlmost: 'Красивая версия. Но наша история началась в цветочной сети Romantic.',
    options: [
      { id: 'romantic', label: 'В цветочной сети Romantic', correct: true },
      { id: 'space-cafe', label: 'В космической кофейне на крыше', correct: false },
      { id: 'heroes', label: 'На секретной базе супергероев', correct: false },
      { id: 'zootopia', label: 'В отделе Зверополиса по цветам', correct: false },
    ],
  },
  {
    id: 'scent',
    prompt: 'Какой аромат я запомнил с самого начала?',
    reactionCorrect: 'Карамель. До сих пор. Даже если ты об этом уже не думаешь — я помню.',
    reactionAlmost: 'Мило. Но с самого начала в памяти остался именно твой карамельный аромат.',
    options: [
      { id: 'caramel', label: 'Карамельный', correct: true },
      { id: 'sea', label: 'Морской бриз после дождя', correct: false },
      { id: 'bread', label: 'Свежий хлеб из пекарни', correct: false },
      { id: 'popcorn', label: 'Ванильный попкорн из кино', correct: false },
    ],
  },
  {
    id: 'date',
    prompt: 'Куда мы ходили на наше первое свидание?',
    reactionCorrect: 'В кино. «Зверополис 2». А я тогда очень волновался.',
    reactionAlmost: 'Когда-нибудь сходим и туда. А первое свидание было в кино — на «Зверополис 2».',
    options: [
      { id: 'cinema', label: 'В кино, на «Зверополис 2»', correct: true },
      { id: 'okadzaki', label: 'Сразу в Okadzaki за суши', correct: false },
      { id: 'carousel', label: 'Кататься на огромной карусели', correct: false },
      { id: 'flowers', label: 'Искать самый красивый букет в городе', correct: false },
    ],
  },
  {
    id: 'ice-cream',
    prompt: 'Какой вкус мороженого ты любишь?',
    reactionCorrect: 'Дыня. И ещё лучше — одна порция на двоих.',
    reactionAlmost: 'Смело. Но я помню твой любимый вкус: дыня.',
    options: [
      { id: 'melon', label: 'Дыня', correct: true },
      { id: 'pepper', label: 'Шоколад с перцем', correct: false },
      { id: 'cucumber', label: 'Огуречный, очень серьёзно', correct: false },
      { id: 'courier', label: '«Сюрприз от курьера»', correct: false },
    ],
  },
]
