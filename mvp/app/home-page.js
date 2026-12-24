// The start page: every course, grouped by category.

import { byId } from './kit/exercise.js';
import { isWatched } from './storage.js';

const lessonLink = (course, lesson) =>
  `<li><a href="#${lesson.id}">${course.lessonIcon(lesson)}${lesson.name}</a></li>`;

const courseCard = (course) => {
  const { lessons } = course;
  const watched = lessons.filter(isWatched).length;
  const next = lessons.find((lesson) => !isWatched(lesson)) ?? lessons[0];
  const action = !watched ? 'Start' : watched < lessons.length ? `Continue: ${next.name}` : 'Watch again';
  return `<div class="course" data-course="${course.id}">
    <div>
      <h3>${course.name}</h3>
      <p>${course.summary}</p>
      <p>${lessons.length} lessons${watched ? `, ${watched} watched` : ''}</p>
      <a class="go" href="#${next.id}">${action}</a>
    </div>
    <ol>${lessons.map((lesson) => lessonLink(course, lesson)).join('')}</ol>
  </div>`;
};

export function renderHomePage(courses) {
  const categories = [...new Set(courses.map((course) => course.category))];
  byId('home').innerHTML = categories
    .map((category) => {
      const cards = courses.filter((course) => course.category === category).map(courseCard);
      return `<section><h2>${category}</h2>${cards.join('')}</section>`;
    })
    .join('');
}
