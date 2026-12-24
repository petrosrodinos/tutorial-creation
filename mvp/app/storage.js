// What this browser remembers: watched lessons and the playback speed.
// The page also works when storage is blocked, it just forgets.

const PREFIX = 'czero-'; // from the first version; renaming it would erase people's progress

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // storage is unavailable
  }
};

const watched = new Set(read('done', []));

export const isWatched = (lesson) => watched.has(lesson.id);

export const markWatched = (lesson) => {
  watched.add(lesson.id);
  write('done', [...watched]);
};

export const loadSpeed = () => read('speed', '1');
export const saveSpeed = (speed) => write('speed', speed);
