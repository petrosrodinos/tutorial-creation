import type { FC } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlaybackSpeedOptions } from "@/config/constants/dropdowns/shared/playback-speed.options";
import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { cn } from "@/lib/utils";
import { useScenePlayer } from "@/pages/lesson/hooks/use-scene-player";
import { ALL_SENTENCES } from "@/pages/lesson/utils/scene-player";
import { usePlaybackStore } from "@/stores/playback";

interface ScenePlayerProps {
  course: Course;
  lesson: Lesson;
}

/** The animated stage, its controls and the caption. */
export const ScenePlayer: FC<ScenePlayerProps> = ({ course, lesson }) => {
  const player = useScenePlayer(course, lesson);
  const speed = usePlaybackStore((state) => state.speed);
  const setSpeed = usePlaybackStore((state) => state.setSpeed);
  const scene = lesson.scenes[player.sceneIndex] ?? lesson.scenes[0];

  return (
    <section aria-label="Lesson player" className="overflow-clip bg-stage pt-4 pb-[26px] text-on-stage md:pt-[22px]">
      <div className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
          <h2 className="text-[clamp(32px,4.6vw,48px)] font-bold">{lesson.name}</h2>
          <p className="text-on-stage-soft">{lesson.summary}</p>
        </div>

        <div
          ref={player.stageRef}
          data-testid="stage"
          className="scene-stage relative mt-2.5 aspect-[480/300] max-h-[50vh] w-full [clip-path:inset(0_-100vw)]"
        />

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <Button variant="signal" size="touch" className="min-w-[132px] text-[19px]" onClick={player.toggle}>
            {player.playing ? "Pause" : player.finished ? "Play again" : "Play"}
          </Button>
          <Button variant="line" size="touch" onClick={() => player.goTo(player.sceneIndex - 1)}>
            Back
          </Button>
          <Button variant="line" size="touch" onClick={() => player.goTo(player.sceneIndex + 1)}>
            Next
          </Button>

          <div className="flex flex-[1_1_220px] gap-1.5">
            {lesson.scenes.map(({ title }, index) => (
              <button
                key={title + index}
                type="button"
                title={title}
                aria-label={`Scene ${index + 1}: ${title}`}
                aria-current={index === player.sceneIndex ? "step" : undefined}
                onClick={() => player.goTo(index)}
                className={cn(
                  "relative min-h-11 flex-1 cursor-pointer after:absolute after:inset-x-0 after:inset-y-[18px] after:rounded after:bg-progress after:content-['']",
                  index < player.sceneIndex && "after:bg-on-stage",
                  index === player.sceneIndex && "after:inset-y-[15px] after:bg-signal",
                )}
              />
            ))}
          </div>

          <Select value={speed} onValueChange={setSpeed}>
            <SelectTrigger
              aria-label="Speed"
              className="min-h-11 w-auto gap-2 border-2 border-on-stage bg-stage-deep text-[17px] text-on-stage"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PlaybackSpeedOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="line" size="touch" aria-pressed={player.voiceEnabled} onClick={player.toggleVoice}>
            {player.voiceEnabled ? "Voice on" : "Voice off"}
          </Button>
        </div>

        <p className="mt-3.5 min-h-[5.8em] text-[clamp(18px,2.1vw,22px)] leading-[1.45]">
          <b className="mb-0.5 block font-display text-xl font-bold text-signal">{scene.title}</b>
          {scene.sentences.map((text, index) => (
            <span
              key={index}
              data-now={index === player.sentence || player.sentence === ALL_SENTENCES || undefined}
              className="text-caption-dim transition-colors duration-300 data-now:text-on-stage"
            >
              {text}{" "}
            </span>
          ))}
        </p>

        {player.status && (
          <p role="status" className="mt-2 text-[15px] text-on-stage-soft">
            {player.status}
          </p>
        )}
      </div>
    </section>
  );
};
