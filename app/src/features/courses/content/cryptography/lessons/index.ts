import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";
import keys from "@/features/courses/content/cryptography/lessons/01-keys";
import xor from "@/features/courses/content/cryptography/lessons/02-xor";
import hash from "@/features/courses/content/cryptography/lessons/03-hash";
import exchange from "@/features/courses/content/cryptography/lessons/04-exchange";
import rsa from "@/features/courses/content/cryptography/lessons/05-rsa";
import signatures from "@/features/courses/content/cryptography/lessons/06-signatures";
import quantum from "@/features/courses/content/cryptography/lessons/07-quantum";
import postquantum from "@/features/courses/content/cryptography/lessons/08-postquantum";

/** In the order they are taught. */
export const cryptographyLessons: Lesson[] = [keys, xor, hash, exchange, rsa, signatures, quantum, postquantum];
