import axiosInstance from "@/config/api/axios";
import { AssetRoutes } from "@/config/api/routes";
import { environments } from "@/config/environments";

/** A lesson's narration: one mp3 with every sentence, cut by byte ranges from the course's voice index. */
export const getVoicePack = async (courseId: string, lessonId: string): Promise<ArrayBuffer> => {
  try {
    const response = await axiosInstance.get<ArrayBuffer>(AssetRoutes.voice.lesson(courseId, lessonId), {
      baseURL: environments.VOICE_BASE_URL,
      responseType: "arraybuffer",
    });
    return response.data;
  } catch (error) {
    const status = (error as { response?: { status?: number } }).response?.status;
    throw new Error(status ? `HTTP ${status}` : "network error");
  }
};
