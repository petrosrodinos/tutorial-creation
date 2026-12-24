import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { DEFAULT_PLAYBACK_SPEED } from "@/config/constants/dropdowns/shared/playback-speed.options";

/** How the reader likes lessons played. Only the speed is remembered between visits. */
interface PlaybackStore {
  speed: string;
  voiceEnabled: boolean;
  setSpeed(speed: string): void;
  toggleVoice(): void;
}

const STORE_KEY = "playback";

export const usePlaybackStore = create<PlaybackStore>()(
  devtools(
    persist(
      (set) => ({
        speed: DEFAULT_PLAYBACK_SPEED,
        voiceEnabled: true,
        setSpeed: (speed) => set({ speed }),
        toggleVoice: () => set((state) => ({ voiceEnabled: !state.voiceEnabled })),
      }),
      { name: STORE_KEY, partialize: ({ speed }) => ({ speed }) },
    ),
  ),
);

export const getPlaybackStoreState = () => usePlaybackStore.getState();
