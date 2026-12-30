const displayedImage = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');
const btn = document.querySelector('.full-img button');
const overlay = document.querySelector('.overlay');
const captionText = document.getElementById('caption-text');
const captionExif = document.getElementById('caption-exif');
const captionCount = document.getElementById('caption-count');
const prevBtn = document.getElementById('prev-frame');
const nextBtn = document.getElementById('next-frame');

const images = [
  {
    file: 'photo1.jpg',
    title: 'Merced River Reflection',
    exif: '35mm · f/2.8 · Dawn Light',
    alt: 'Pine trees and granite cliffs reflected in a calm mountain river at dawn',
  },
  {
    file: 'photo2.jpg',
    title: 'Low Cloud Over Ridge',
    exif: '50mm · f/4.0 · Morning Mist',
    alt: 'Thick fog rolling through forested highland mountain ridges',
  },
  {
    file: 'photo3.jpg',
    title: 'Tide Line at Dusk',
    exif: '28mm · f/5.6 · Coastal Breeze',
    alt: 'Soft ocean waves washing across golden sand beneath a pastel sunset sky',
  },
  {
    file: 'photo4.jpg',
    title: 'Concrete Facade Study',
    exif: '40mm · f/8.0 · High Contrast',
    alt: 'Architectural photograph looking upward at geometric concrete lines against the sky',
  },
  {
    file: 'photo5.jpg',
    title: 'Alpine Lake Crossing',
    exif: '35mm · f/4.0 · Late Afternoon',
    alt: 'Wooden dock leading into a clear alpine lake ringed by steep mountains',
  },
];

let currentIndex = 0;

function selectImage(index) {
  currentIndex = (index + images.length) % images.length;
  const item = images[currentIndex];
  displayedImage.setAttribute('src', `./images/${item.file}`);
  displayedImage.setAttribute('alt', item.alt);
  captionText.textContent = item.title;
  captionExif.textContent = item.exif;
  captionCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;

  thumbBar.querySelectorAll('img').forEach((thumb, idx) => {
    const active = idx === currentIndex;
    thumb.classList.toggle('is-active', active);
    thumb.setAttribute('aria-selected', String(active));
  });
}

for (let i = 0; i < images.length; i += 1) {
  const item = images[i];
  const newImage = document.createElement('img');
  newImage.setAttribute('src', `./images/${item.file}`);
  newImage.setAttribute('alt', item.alt);
  newImage.setAttribute('tabindex', '0');
  newImage.setAttribute('role', 'option');
  newImage.setAttribute('aria-selected', String(i === 0));
  if (i === 0) newImage.classList.add('is-active');

  newImage.addEventListener('click', () => selectImage(i));
  newImage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectImage(i);
    }
  });

  thumbBar.appendChild(newImage);
}

btn.addEventListener('click', () => {
  const isDark = btn.getAttribute('class') === 'dark';
  if (isDark) {
    btn.setAttribute('class', 'light');
    btn.textContent = 'Lighten';
    btn.setAttribute('aria-pressed', 'true');
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.48)';
  } else {
    btn.setAttribute('class', 'dark');
    btn.textContent = 'Darken';
    btn.setAttribute('aria-pressed', 'false');
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
  }
});

prevBtn.addEventListener('click', () => selectImage(currentIndex - 1));
nextBtn.addEventListener('click', () => selectImage(currentIndex + 1));

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') selectImage(currentIndex + 1);
  else if (event.key === 'ArrowLeft') selectImage(currentIndex - 1);
});
