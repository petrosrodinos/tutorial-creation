import { queryOptions, useQuery } from "@tanstack/react-query";
import { getVoicePack } from "@/features/narration/services/narration.services";

/** Recordings never change while the app runs, so they are fetched once per lesson. */
export const voicePackQueryOptions = (courseId: string, lessonId: string) =>
  queryOptions({
    queryKey: ["voice-pack", courseId, lessonId],
    queryFn: () => getVoicePack(courseId, lessonId),
    staleTime: Infinity,
    gcTime: 30 * 60 * 1000,
    retry: false, // the next sentence tries again, and meanwhile the browser voice takes over
  });

/** Starts downloading a lesson's narration in the background, so that Play starts quickly. */
export const usePrefetchVoicePack = (courseId: string, lessonId: string) => {
  useQuery({ ...voicePackQueryOptions(courseId, lessonId), throwOnError: false });
};
