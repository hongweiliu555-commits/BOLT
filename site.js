const dialog = document.querySelector('#viewer');
const player = dialog.querySelector('video');
const clips = [...document.querySelectorAll('.clips a')];
const choices = dialog.querySelector('.choices');

function playClip(link) {
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('#videoName').textContent = link.querySelector('strong').textContent + ' · ' + link.querySelector('small').textContent;
  [...choices.children].forEach((button, i) => button.setAttribute('aria-pressed', String(clips[i] === link)));
  player.src = link.href;
  player.poster = link.querySelector('img').src;
  player.play().catch(() => { /* The native controls remain available. */ });
}
clips.forEach(link => {
  const button = document.createElement('button');
  button.textContent = link.querySelector('strong').textContent;
  button.addEventListener('click', () => playClip(link));
  choices.append(button);
});
document.querySelectorAll('[data-clip]').forEach(link => {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const clip = clips.find(item => item.dataset.clip === link.dataset.clip);
    if (clip) {
      event.preventDefault();
      playClip(clip);
    }
  });
});
dialog.querySelector('#closeBtn').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
});
