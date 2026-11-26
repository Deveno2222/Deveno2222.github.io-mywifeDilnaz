import { asset } from '../lib/assets'
import { siteConfig } from './config'
import type { PhotoAsset } from '../types'

function photo(file: string, alt: string, caption?: string): PhotoAsset {
  return { src: asset(file), alt, caption }
}

export const images = {
  intro: {
    hero: photo('images/intro/hero.jpg', 'Мы', 'Мы'),
  },
  memories: {
    firstDate: photo(
      'images/memories/first-date.jpg',
      'Мы вдвоём',
      'Наш вечер',
    ),
    shop: photo(
      'images/memories/shop.jpg',
      'Ты',
      'Там, где всё начиналось',
    ),
    ride: photo(
      'images/memories/ride.jpg',
      'Дорога домой',
      'Ехали рядом',
    ),
    flowers: photo(
      'images/memories/flowers.jpg',
      'Цветы для тебя',
      'С доставки — тебе',
    ),
    firstKiss: photo(
      'images/memories/first-date.jpg',
      'Тот самый первый поцелуй',
    ),
    firstMessage: photo(
      'images/memories/first-message.jpg',
      'Та самая ёлка',
      'Ты тогда написала первой',
    ),
    anniversary: photo(
      'images/memories/anniversary.jpg',
      'Мы',
      'Ещё одна зима вместе',
    ),
    caramel: photo(
      'images/memories/caramel.jpg',
      'Воспоминание, которое осталось со мной',
    ),
  },
  dates: {
    okadzaki: photo('images/dates/okadzaki.jpg', 'Okadzaki', 'Наш ресторан'),
    iceCream: photo(
      'images/dates/ice-cream.jpg',
      'Мороженое на двоих',
      'Особенно дыня',
    ),
  },
  gallery: [
    photo('images/gallery/01.jpg', 'Мы', 'Мы'),
    photo('images/gallery/05.jpg', 'В машине', 'Рядом'),
    photo('images/gallery/06.jpg', 'Смотришь на меня', 'Смотришь на меня'),
    photo('images/gallery/07.jpg', 'Обычный вечер', 'Обычный вечер'),
    photo('images/gallery/08.jpg', 'Ночной город', 'Ночной город'),
    photo('images/gallery/09.jpg', 'Солнце в машине', 'Солнце в машине'),
    photo('images/gallery/10.jpg', 'Близко', 'Близко'),
    photo('images/gallery/11.jpg', 'Цветы', 'Тебе'),
    photo('images/gallery/12.jpg', 'Под ёлкой', 'Под ёлкой'),
    photo('images/gallery/13.jpg', 'Едем', 'Едем'),
    photo('images/gallery/14.jpg', 'Зима', 'Зима'),
    photo('images/gallery/04.jpg', 'Та самая ёлка', 'Ты тогда написала первой'),
  ],
} as const

export const videos = {
  kiss: {
    src: asset(siteConfig.videoPath),
    caption: 'Просто этот момент',
  },
}
