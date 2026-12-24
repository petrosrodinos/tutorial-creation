import { byId, onInput, render } from '../../../app/kit/exercise.js';
import { powmod, sha256 } from '../maths.js';

// A tiny RSA key pair: 3233 = 53 x 61.
const MODULUS = 3233;
const PUBLIC_EXPONENT = 17;
const PRIVATE_EXPONENT = 2753;

const fingerprint = (text) => parseInt(sha256(text).slice(0, 8), 16) % MODULUS;

export default {
  title: 'Catch the forger',
  intro: "Alice signed the first text. Edit what arrives and watch Bob's check fail.",
  start() {
    render(`
      <div class="columns">
        <label>Alice signs<input type="text" id="signed-text" value="Send the gold to harbour 9"></label>
        <label>Bob receives<input type="text" id="received-text" value="Send the gold to harbour 9"></label>
      </div>
      <div class="columns">
        <div><p>Signature, made with Alice's private key</p><div class="result" id="signature"></div></div>
        <div><p>Fingerprint Bob makes, and the one inside the signature</p><div class="result" id="comparison"></div></div>
      </div>
      <div class="result" id="verdict" role="status"></div>`);

    onInput(() => {
      const signature = powmod(fingerprint(byId('signed-text').value), PRIVATE_EXPONENT, MODULUS);
      const received = fingerprint(byId('received-text').value);
      const signed = powmod(signature, PUBLIC_EXPONENT, MODULUS);
      byId('signature').textContent = signature;
      byId('comparison').textContent = `${received} and ${signed}`;
      byId('verdict').textContent =
        received === signed ? 'Valid: this is what Alice signed' : 'Rejected: the message was changed';
    });
  },
};
