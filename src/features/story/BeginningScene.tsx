import { images } from '../../data/images'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn, Stagger, StaggerItem } from '../../components/animations/FadeIn'
import {
  Body,
  Kicker,
  SceneShell,
  Title,
} from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { Photo } from '../../components/ui/Photo'
import { CarMark, FlowerMark, RouteMark, ShopMark } from './illustrations'

const marks = [ShopMark, FlowerMark, RouteMark, CarMark]

export function BeginningScene() {
  const { next } = useJourney()

  return (
    <SceneShell>
      <FadeIn>
        <Kicker>{copy.beginning.kicker}</Kicker>
        <Title>{copy.beginning.title}</Title>
      </FadeIn>
      <FadeIn delay={0.1} className="mx-auto mt-7 max-w-[240px]">
        <Photo photo={images.memories.shop} aspect="aspect-[3/4]" />
      </FadeIn>
      <Stagger className="mt-8 space-y-4">
        {copy.beginning.cards.map((card, index) => {
          const Mark = marks[index] ?? FlowerMark
          return (
            <StaggerItem key={card.id}>
              <article className="flex gap-4 rounded-[1.6rem] bg-white/55 p-4 shadow-sm ring-1 ring-white/70 backdrop-blur-sm">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-lavender-100">
                  <Mark className="h-9 w-9" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-ink-800">{card.title}</h2>
                  <p className="mt-1 text-[15px] leading-7 text-ink-600">
                    {card.body}
                  </p>
                </div>
              </article>
            </StaggerItem>
          )
        })}
      </Stagger>
      <FadeIn delay={0.35} className="mt-8">
        <blockquote className="rounded-[1.8rem] bg-lavender-700 px-6 py-7 text-left text-white shadow-[0_20px_50px_rgba(95,78,122,0.2)]">
          <p className="font-serif text-[1.35rem] leading-8 italic">
            {copy.beginning.quote}
          </p>
        </blockquote>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Photo photo={images.memories.ride} aspect="aspect-[4/5]" />
          <Photo photo={images.memories.flowers} aspect="aspect-[4/5]" />
        </div>
        <Body>
          Постепенно простое знакомство стало чем-то гораздо большим.
        </Body>
        <Button className="mt-8 w-full sm:w-auto" onClick={next}>
          {copy.nav.continue}
        </Button>
      </FadeIn>
    </SceneShell>
  )
}
