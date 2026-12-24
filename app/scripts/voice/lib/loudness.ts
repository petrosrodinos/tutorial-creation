// Makes the quiet recordings louder without re-encoding them. Every MP3 frame stores a volume number
// ("global gain"), so adding to that number is lossless. One step is 1.5 dB.
//
// This only understands what the speech API returns: MPEG-2 Layer III, 24 kHz, mono.

const KILOBITS = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
const SAMPLE_RATE = 24000;

// Measured on 312 recordings: the 70th percentile of the gains is on average this far above the loudest peak,
// give or take 1.5 steps. Staying 3 steps below full scale therefore avoids distortion.
const GAIN_AT_FULL_SCALE = 155;
const HEADROOM = 3;

function frameOffsets(mp3: Uint8Array): number[] {
  const offsets: number[] = [];
  let position = 0;
  while (position + 9 < mp3.length) {
    const kilobits = KILOBITS[mp3[position + 2] >> 4];
    const isFrame = mp3[position] === 0xff && (mp3[position + 1] & 0xfe) === 0xf2 && kilobits;
    if (!isFrame) {
      position++;
      continue;
    }
    offsets.push(position);
    const padding = (mp3[position + 2] >> 1) & 1;
    position += Math.floor((72 * kilobits * 1000) / SAMPLE_RATE) + padding;
  }
  return offsets;
}

// The 8 bits of the gain are spread over two bytes.
const readGain = (mp3: Uint8Array, frame: number) => ((mp3[frame + 7] & 0b11) << 6) | (mp3[frame + 8] >> 2);

function writeGain(mp3: Uint8Array, frame: number, gain: number) {
  mp3[frame + 7] = (mp3[frame + 7] & ~0b11) | (gain >> 6);
  mp3[frame + 8] = (mp3[frame + 8] & 0b11) | ((gain & 0b111111) << 2);
}

/** Returns a louder copy, or the same bytes if it is loud enough or in another format. */
export function raiseLoudness(mp3: Uint8Array): Buffer {
  const louder = Buffer.from(mp3);
  const frames = frameOffsets(louder);
  const gains = frames.map((frame) => readGain(louder, frame)).sort((a, b) => a - b);
  const typical = gains[Math.floor(gains.length * 0.7)] ?? Infinity;
  const steps = GAIN_AT_FULL_SCALE - HEADROOM - typical;
  if (steps <= 0) return louder;
  for (const frame of frames) {
    const gain = readGain(louder, frame);
    if (gain) writeGain(louder, frame, Math.min(255, gain + steps)); // 0 means silence
  }
  return louder;
}
