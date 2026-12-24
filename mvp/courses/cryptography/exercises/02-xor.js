import { byId, onInput, render } from '../../../app/kit/exercise.js';
import { toBits } from '../maths.js';

const DEFAULT_LETTER = 72; // H, used while the box is empty

const cells = (byte, isHot = () => false) =>
  [...toBits(byte)].map((bit, i) => `<span class="${isHot(i) ? 'hot' : ''}">${bit}</span>`).join('');

export default {
  title: 'Flip the bits yourself',
  intro: 'Tap the key bits. Each 1 flips the bit above it. Then see the same key bring the letter back.',
  start() {
    render(`
      <label style="max-width:160px">Letter<input type="text" id="letter" maxlength="1" value="H"></label>
      <div><p>Message</p><div class="bits" id="message-bits"></div></div>
      <div><p>Key (tap to change)</p><div class="bits" id="key-bits"></div></div>
      <div><p>Encrypted</p><div class="bits" id="encrypted-bits"></div></div>
      <div class="result" id="summary"></div>`);

    const keyBits = [0, 1, 1, 0, 1, 0, 1, 1];
    const keyButtons = keyBits.map((_, i) => {
      const button = document.createElement('button');
      button.onclick = () => {
        keyBits[i] ^= 1;
        update();
      };
      return button;
    });
    byId('key-bits').append(...keyButtons);

    function update() {
      const message = byId('letter').value.charCodeAt(0) & 255 || DEFAULT_LETTER;
      const key = parseInt(keyBits.join(''), 2);
      const encrypted = message ^ key;
      byId('message-bits').innerHTML = cells(message);
      byId('encrypted-bits').innerHTML = cells(encrypted, (i) => keyBits[i]);
      byId('summary').textContent =
        `${message} ^ ${key} = ${encrypted},  ${encrypted} ^ ${key} = ${message} (${String.fromCharCode(message)})`;
      keyButtons.forEach((button, i) => {
        button.textContent = keyBits[i];
        button.className = keyBits[i] ? 'hot' : '';
        button.setAttribute('aria-label', `Key bit ${i + 1}: ${keyBits[i]}`);
      });
    }
    onInput(update);
  },
};
