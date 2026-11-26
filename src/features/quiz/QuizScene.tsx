import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { quizQuestions } from '../../data/quiz'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn } from '../../components/animations/FadeIn'
import { Kicker, SceneShell, Title } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { cn } from '../../lib/cn'

export function QuizScene() {
  const { next, quizAnswers, setQuizAnswer } = useJourney()
  const startIndex = useMemo(() => {
    const firstUnanswered = quizQuestions.findIndex(
      (question) => !quizAnswers[question.id],
    )
    return firstUnanswered === -1 ? quizQuestions.length : firstUnanswered
  }, [quizAnswers])
  const [index, setIndex] = useState(startIndex)
  const done = index >= quizQuestions.length
  const question = quizQuestions[index]
  const selected = question ? quizAnswers[question.id] : undefined
  const selectedOption = question?.options.find((option) => option.id === selected)

  return (
    <SceneShell>
      <FadeIn>
        <Kicker>{copy.quiz.kicker}</Kicker>
        <Title>{done ? copy.quiz.doneTitle : copy.quiz.title}</Title>
        {!done ? (
          <p className="mt-3 text-sm text-ink-500">{copy.quiz.subtitle}</p>
        ) : null}
      </FadeIn>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <p className="font-serif text-2xl leading-9 text-ink-800">
              {copy.quiz.doneBody}
            </p>
            <Button className="mt-8 w-full sm:w-auto" onClick={next}>
              {copy.nav.continue}
            </Button>
          </motion.div>
        ) : question ? (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8"
          >
            <p className="text-xs tracking-[0.2em] text-lavender-600 uppercase">
              {index + 1} / {quizQuestions.length}
            </p>
            <h2 className="mt-2 font-serif text-2xl text-ink-800">
              {question.prompt}
            </h2>
            <div className="mt-5 grid gap-3">
              {question.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setQuizAnswer(question.id, option.id)}
                  className={cn(
                    'min-h-12 rounded-2xl bg-white/65 px-4 py-3 text-left text-[15px] text-ink-700 ring-1 ring-white/80',
                    selected === option.id && 'bg-white ring-lavender-400',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <AnimatePresence>
              {selectedOption ? (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-2xl bg-lavender-100/80 px-4 py-3 text-[15px] leading-7 text-lavender-800"
                >
                  {selectedOption.correct
                    ? question.reactionCorrect
                    : question.reactionAlmost}
                </motion.p>
              ) : null}
            </AnimatePresence>
            {selected ? (
              <Button className="mt-6 w-full sm:w-auto" onClick={() => setIndex(index + 1)}>
                {index === quizQuestions.length - 1
                  ? copy.nav.continue
                  : 'Следующий вопрос'}
              </Button>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </SceneShell>
  )
}
