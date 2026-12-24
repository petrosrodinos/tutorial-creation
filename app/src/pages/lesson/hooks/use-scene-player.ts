import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { voicePackQueryOptions } from "@/features/narration/hooks/use-voice-pack";
import type { Course, Lesson } from "@/features/courses/interfaces/courses.interfaces";
import { usePlaybackStore } from "@/stores/playback";
import { useProgressStore } from "@/stores/progress";
import { ScenePlayer } from "@/pages/lesson/utils/scene-player";

const KEYBOARD_IGNORED = "input, select, textarea, button, a, pre, [role='slider'], [role='combobox'], [role='option']";

/** One player per lesson page. Returns its state, its controls, and a ref for the stage element. */
export const useScenePlayer = (course: Course, lesson: Lesson) => {
  const queryClient = useQueryClient();
  const markWatched = useProgressStore((state) => state.markWatched);
  const speed = usePlaybackStore((state) => state.speed);

  const [player] = useState(
    () =>
      new ScenePlayer(
        (packCourse, packLesson) => queryClient.fetchQuery(voicePackQueryOptions(packCourse.id, packLesson.id)),
        (finished) => markWatched(finished.id),
      ),
  );
  const state = useSyncExternalStore(player.subscribe, player.getState);

  const stageRef = useCallback((stage: HTMLDivElement | null) => player.attach(stage), [player]);

  useEffect(() => {
    player.open(course, lesson);
    void queryClient.prefetchQuery(voicePackQueryOptions(course.id, lesson.id));
  }, [player, course, lesson, queryClient]);

  useEffect(() => player.setRate(Number(speed)), [player, speed]);

  useEffect(() => () => player.dispose(), [player]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = (event.target as Element | null)?.closest?.(KEYBOARD_IGNORED);
      if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === " ") {
        event.preventDefault();
        player.toggle();
      }
      if (event.key === "ArrowRight") player.goTo(player.getState().sceneIndex + 1);
      if (event.key === "ArrowLeft") player.goTo(player.getState().sceneIndex - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [player]);

  return { ...state, stageRef, toggle: player.toggle, goTo: player.goTo, toggleVoice: player.toggleVoice };
};
