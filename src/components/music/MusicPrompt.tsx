import { copy } from '../../data/story'
import { Button } from '../ui/Button'
import { Portal } from '../ui/Portal'
import { useMusic } from '../../app/providers/MusicProvider'
import { useJourney } from '../../app/providers/JourneyProvider'

interface MusicPromptProps {
  onDone: () => void
}

export function MusicPrompt({ onDone }: MusicPromptProps) {
  const { play, available } = useMusic()
  const { setMusicPreference } = useJourney()

  return (
    <Portal>
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#2a2633]/25 p-5 backdrop-blur-[6px] sm:items-center">
      <div className="w-full max-w-md rounded-[2rem] bg-[#fbfaf7] p-7 shadow-2xl">
        <p className="text-[11px] tracking-[0.28em] text-lavender-600 uppercase">
          Музыка
        </p>
        <h2 className="mt-2 font-serif text-3xl text-ink-800">
          {copy.music.promptTitle}
        </h2>
        <p className="mt-3 leading-7 text-ink-600">
          {available === false ? copy.music.missing : copy.music.promptBody}
        </p>
        <div className="mt-7 flex flex-col gap-3">
          {available !== false ? (
            <Button
              onClick={async () => {
                setMusicPreference(true)
                await play()
                onDone()
              }}
            >
              {copy.music.yes}
            </Button>
          ) : null}
          <Button
            variant={available === false ? 'primary' : 'ghost'}
            onClick={() => {
              setMusicPreference(false)
              onDone()
            }}
          >
            {copy.music.no}
          </Button>
        </div>
      </div>
    </div>
    </Portal>
  )
}
