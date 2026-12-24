import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

/** Which lessons this browser has watched to the end. */
interface ProgressStore {
  watchedLessonIds: string[];
  markWatched(lessonId: string): void;
}

const STORE_KEY = "progress";

export const useProgressStore = create<ProgressStore>()(
  devtools(
    persist(
      (set) => ({
        watchedLessonIds: [],
        markWatched: (lessonId) =>
          set((state) => (state.watchedLessonIds.includes(lessonId) ? state : { watchedLessonIds: [...state.watchedLessonIds, lessonId] })),
      }),
      { name: STORE_KEY, partialize: ({ watchedLessonIds }) => ({ watchedLessonIds }) },
    ),
  ),
);

export const getProgressStoreState = () => useProgressStore.getState();
