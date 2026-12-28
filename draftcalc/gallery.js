const video = document.querySelector('.dc-device video');

const viewer = document.querySelector('.dc-viewer');
const shots = [...document.querySelectorAll('.dc-shot button')];
let current = 0;
let resumeAfterGallery = false;

function showShot(index) {
  current = (index + shots.length) % shots.length;
  const shot = shots[current];
  viewer.querySelector('img').src = shot.querySelector('img').src;
  viewer.querySelector('strong').textContent =
    shot.nextElementSibling.innerText;
}

shots.forEach((shot, index) => {
  shot.addEventListener('click', () => {
    resumeAfterGallery = !video.paused;
    video.pause();
    showShot(index);
    viewer.showModal();
  });
});
viewer.addEventListener('close', () => {
  if (resumeAfterGallery) video.play().catch(() => {});
});
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target.closest('.close')) viewer.close();
  const step = event.target.closest('[data-step]');
  if (step) showShot(current + Number(step.dataset.step));
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showShot(current - 1);
  if (event.key === 'ArrowRight') showShot(current + 1);
});
