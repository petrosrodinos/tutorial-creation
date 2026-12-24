import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import goal from "@/features/courses/content/texas-holdem/lessons/01-goal";
import hands from "@/features/courses/content/texas-holdem/lessons/02-hands";
import round from "@/features/courses/content/texas-holdem/lessons/03-round";
import betting from "@/features/courses/content/texas-holdem/lessons/04-betting";
import start from "@/features/courses/content/texas-holdem/lessons/05-start";
import odds from "@/features/courses/content/texas-holdem/lessons/06-odds";
import think from "@/features/courses/content/texas-holdem/lessons/07-think";

/** In the order they are taught. */
export const texasHoldemLessons: Lesson[] = [goal, hands, round, betting, start, odds, think];
