import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../../data/config'
import {
  eveningOptions,
  foodOptions,
  placeOptions,
  plannerSteps,
  treatOptions,
} from '../../data/date-options'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn } from '../../components/animations/FadeIn'
import { Kicker, SceneShell, Title } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { Portal } from '../../components/ui/Portal'
import { cn } from '../../lib/cn'
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  resolveDatePlan,
} from '../../lib/whatsapp'
import type { ChoiceOption } from '../../types'

export function DatePlannerScene() {
  const { datePlan, setDatePlan, restart } = useJourney()
  const [step, setStep] = useState(() => {
    const existing = resolveDatePlan(datePlan)
    return existing.food && existing.place && existing.evening
      ? plannerSteps.length
      : 0
  })
  const [previewOpen, setPreviewOpen] = useState(false)
  const resolved = resolveDatePlan(datePlan)
  const message = buildWhatsAppMessage(datePlan)
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, message)
  const atSummary = step >= plannerSteps.length
  const current = plannerSteps[step]

  const canContinue = useMemo(() => {
    if (step === 0) {
      return Boolean(resolved.food)
    }
    if (step === 1) return true
    if (step === 2) {
      return Boolean(resolved.place)
    }
    if (step === 3) {
      return Boolean(resolved.evening)
    }
    return true
  }, [resolved, step])

  return (
    <SceneShell>
      <FadeIn>
        <Kicker>{copy.planner.kicker}</Kicker>
        <Title>{atSummary ? copy.planner.resultTitle : copy.planner.title}</Title>
        {!atSummary ? (
          <p className="mt-4 text-ink-600">{copy.planner.subtitle}</p>
        ) : null}
      </FadeIn>

      <AnimatePresence mode="wait">
        {atSummary ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <article className="rounded-[1.8rem] bg-white/70 p-6 shadow-sm ring-1 ring-white/80">
              <SummaryLine label="Поесть" value={resolved.food} />
              <SummaryLine label="Вкусняшки" value={resolved.treats} />
              <SummaryLine label="Место" value={resolved.place} />
              <SummaryLine label="Вечер" value={resolved.evening} />
              <SummaryLine label="Пожелание" value={resolved.wish} />
            </article>
            <div className="mt-6 flex flex-col gap-3">
              <Button onClick={() => setPreviewOpen(true)}>
                {copy.planner.send}
              </Button>
              <Button variant="ghost" onClick={() => setStep(0)}>
                {copy.planner.edit}
              </Button>
              <button
                type="button"
                onClick={restart}
                className="min-h-11 text-sm text-ink-500"
              >
                {copy.planner.restart}
              </button>
            </div>
          </motion.div>
        ) : current ? (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8"
          >
            <p className="text-xs tracking-[0.2em] text-lavender-600 uppercase">
              Шаг {step + 1} из {plannerSteps.length}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-ink-800">
              {current.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-500">{current.hint}</p>

            {step === 0 ? (
              <ChoiceGrid
                options={foodOptions}
                selected={datePlan.foodId}
                customValue={datePlan.foodCustom}
                onSelect={(id) =>
                  setDatePlan((plan) => ({ ...plan, foodId: id }))
                }
                onCustom={(value) =>
                  setDatePlan((plan) => ({ ...plan, foodCustom: value }))
                }
              />
            ) : null}

            {step === 1 ? (
              <ChoiceGrid
                options={treatOptions}
                selected={datePlan.treatIds}
                multiple
                customValue={datePlan.treatsCustom}
                onSelect={(id) =>
                  setDatePlan((plan) => ({
                    ...plan,
                    treatIds: plan.treatIds.includes(id)
                      ? plan.treatIds.filter((item) => item !== id)
                      : [...plan.treatIds, id],
                  }))
                }
                onCustom={(value) =>
                  setDatePlan((plan) => ({ ...plan, treatsCustom: value }))
                }
              />
            ) : null}

            {step === 2 ? (
              <ChoiceGrid
                options={placeOptions}
                selected={datePlan.placeId}
                customValue={datePlan.placeCustom}
                onSelect={(id) =>
                  setDatePlan((plan) => ({ ...plan, placeId: id }))
                }
                onCustom={(value) =>
                  setDatePlan((plan) => ({ ...plan, placeCustom: value }))
                }
              />
            ) : null}

            {step === 3 ? (
              <ChoiceGrid
                options={eveningOptions}
                selected={datePlan.eveningId}
                customValue={datePlan.eveningCustom}
                onSelect={(id) =>
                  setDatePlan((plan) => ({ ...plan, eveningId: id }))
                }
                onCustom={(value) =>
                  setDatePlan((plan) => ({ ...plan, eveningCustom: value }))
                }
              />
            ) : null}

            {step === 4 ? (
              <textarea
                value={datePlan.wish}
                onChange={(event) =>
                  setDatePlan((plan) => ({ ...plan, wish: event.target.value }))
                }
                rows={4}
                placeholder="Напиши, если хочется чего-то особенного"
                className="mt-5 w-full rounded-3xl bg-white/80 px-4 py-4 text-[16px] text-ink-800 outline-none ring-1 ring-lavender-200"
              />
            ) : null}

            <div className="mt-7 flex gap-3">
              {step > 0 ? (
                <Button variant="ghost" onClick={() => setStep(step - 1)}>
                  Назад
                </Button>
              ) : null}
              <Button
                className="flex-1"
                disabled={!canContinue}
                onClick={() => setStep(step + 1)}
              >
                {step === plannerSteps.length - 1 ? 'Собрать вечер' : 'Дальше'}
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Portal>
      <AnimatePresence>
        {previewOpen ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end bg-[#2a2633]/35 p-4 backdrop-blur-sm sm:items-center sm:justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              className="w-full max-w-md rounded-[1.8rem] bg-[#fbfaf7] p-5"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-[11px] tracking-[0.22em] text-lavender-600 uppercase">
                {copy.planner.preview}
              </p>
              <pre className="mt-4 overflow-auto whitespace-pre-wrap font-sans text-[15px] leading-7 text-ink-700">
                {message}
              </pre>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-lavender-700 text-[15px] font-medium text-white"
              >
                {copy.planner.openWhatsApp}
              </a>
              <Button
                variant="ghost"
                className="mt-3 w-full"
                onClick={() => setPreviewOpen(false)}
              >
                Ещё подумать
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </Portal>
    </SceneShell>
  )
}

function SummaryLine({ label, value }: { label: string; value?: string }) {
  if (!value) return null
  return (
    <p className="border-b border-lavender-100 py-3 last:border-0">
      <span className="block text-[11px] tracking-[0.18em] text-lavender-600 uppercase">
        {label}
      </span>
      <span className="mt-1 block font-serif text-xl text-ink-800">{value}</span>
    </p>
  )
}

function ChoiceGrid({
  options,
  selected,
  customValue,
  multiple = false,
  onSelect,
  onCustom,
}: {
  options: ChoiceOption[]
  selected: string | string[]
  customValue: string
  multiple?: boolean
  onSelect: (id: string) => void
  onCustom: (value: string) => void
}) {
  const selectedIds = Array.isArray(selected) ? selected : [selected]
  const customSelected = options.some(
    (option) => option.custom && selectedIds.includes(option.id),
  )

  return (
    <div className="mt-5 grid gap-3">
      {options.map((option) => {
        const active = selectedIds.includes(option.id)
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            className={cn(
              'flex min-h-12 items-center gap-3 rounded-2xl bg-white/65 px-4 py-3 text-left ring-1 ring-white/80',
              active && 'bg-white ring-lavender-400',
            )}
          >
            <span className="text-lg">{option.emoji}</span>
            <span className="text-[15px] text-ink-700">{option.label}</span>
            {multiple && active ? (
              <span className="ml-auto text-xs text-lavender-600">выбрано</span>
            ) : null}
          </button>
        )
      })}
      {customSelected ? (
        <input
          value={customValue}
          onChange={(event) => onCustom(event.target.value)}
          placeholder="Напиши свой вариант"
          className="min-h-12 rounded-2xl bg-white px-4 text-[16px] outline-none ring-1 ring-lavender-300"
        />
      ) : null}
    </div>
  )
}
