const viewer = document.querySelector('#viewer');
const photos = Array.from(document.querySelectorAll('.gallery a'));

// Without native dialog support the links still open each full photo.
if (viewer.showModal) {
  const image = new Image();
  let current = 0;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
  }

  photos.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.prepend(image);
      viewer.showModal();
    });
  });

  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.querySelector('.previous').onclick = () => showPhoto(current - 1);
  viewer.querySelector('.next').onclick = () => showPhoto(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
