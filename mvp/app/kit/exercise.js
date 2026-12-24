// Helpers for the hands-on exercise below each lesson. Element ids only need to be unique within one exercise,
// but must not repeat an id from index.html.

export const byId = (id) => document.getElementById(id);

/** The element that holds the current exercise. */
export const exerciseRoot = () => byId('exercise-body');

export const render = (html) => {
  exerciseRoot().innerHTML = html;
};

export const slider = (id, text, min, max, value) =>
  `<label><span>${text}: <output>${value}</output></span><input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></label>`;

export const select = (id, text, options, value) =>
  `<label>${text}<select id="${id}">${options.map((o) => `<option ${o == value ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;

/** Runs `update` now and after every change, and keeps the sliders' numbers current. */
export const onInput = (update) => {
  const root = exerciseRoot();
  const refresh = () => {
    for (const output of root.querySelectorAll('output')) {
      output.textContent = output.closest('label').querySelector('input').value;
    }
    update();
  };
  root.oninput = refresh;
  refresh();
};
