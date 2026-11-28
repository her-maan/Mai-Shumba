const marks = [...document.querySelectorAll('.rose-mark')];
const seen = new Set();
const input = document.querySelector('#answer');
const note = document.querySelector('#hidden-note');
const formNote = document.querySelector('#formNote');
const toast = document.querySelector('#toast');
document.querySelector('#year').textContent = new Date().getFullYear();

function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(announce.timer);
  announce.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

marks.forEach(mark => mark.addEventListener('click', () => {
  const n = mark.dataset.mark;
  if (!seen.has(n)) {
    seen.add(n);
    mark.classList.add('found');
    const letters = { '1': 'U', '2': 'S', '3': '♥' };
    announce(`A little rose leaves you the letter ${letters[n]}.`);
    if (seen.size === 2) {
      formNote.textContent = 'You have gathered every letter. Put them in order, then let your heart solve the rest.';
      input.focus();
    }
  }
}));

document.querySelector('#clueBtn').addEventListener('click', () => {
  const hint = document.querySelector('#hint');
  hint.hidden = !hint.hidden;
});

function unlock() {
  const answer = input.value.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (answer === 'us') {
    note.hidden = false;
    formNote.textContent = 'The lock knew all along. There has always been an us.';
    document.querySelector('#unlock').textContent = 'NOTE UNFOLDED ♥';
    note.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else if (answer === 'we' || answer === 'together' || answer === 'ust') {
    note.hidden = false;
    formNote.textContent = 'Quite right, my love. The answer was always us.';
    note.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    formNote.textContent = seen.size < 3
      ? 'There are still rose marks waiting in the photograph. Look closely, my love.'
      : 'A gentle nudge: rearrange the three letters to name what we are.';
    input.classList.remove('shake');
    void input.offsetWidth;
    input.classList.add('shake');
    input.focus();
  }
}
document.querySelector('#unlock').addEventListener('click', unlock);
input.addEventListener('keydown', event => { if (event.key === 'Enter') unlock(); });

document.querySelector('#replay').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  announce('And I would choose you again, every time.');
});


