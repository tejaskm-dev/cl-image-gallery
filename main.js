const displayedImage = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');
const btn = document.querySelector('.full-img button');
const overlay = document.querySelector('.overlay');
const captionText = document.getElementById('caption-text');
const captionCount = document.getElementById('caption-count');

const images = [
  {
    file: 'pic1.svg',
    title: 'Golden Sunset Over Mountains',
    alt: 'Golden sunset over layered mountain peaks and a calm lake',
  },
  {
    file: 'pic2.svg',
    title: 'Coastal Lighthouse at Midnight',
    alt: 'Lighthouse beam shining across deep midnight ocean waves',
  },
  {
    file: 'pic3.svg',
    title: 'Emerald Pine Valley',
    alt: 'Misty evergreen pine forest under soft morning light',
  },
  {
    file: 'pic4.svg',
    title: 'Starlit Desert Dunes',
    alt: 'Rolling desert dunes illuminated by a crescent moon and stars',
  },
  {
    file: 'pic5.svg',
    title: 'Geometric Sunset Architecture',
    alt: 'Minimalist modernist arches lit by warm dusk light',
  },
];

let currentIndex = 0;

function selectImage(index) {
  currentIndex = (index + images.length) % images.length;
  const item = images[currentIndex];
  displayedImage.setAttribute('src', `./images/${item.file}`);
  displayedImage.setAttribute('alt', item.alt);
  captionText.textContent = item.title;
  captionCount.textContent = `${currentIndex + 1} / ${images.length}`;

  thumbBar.querySelectorAll('img').forEach((thumb, idx) => {
    const active = idx === currentIndex;
    thumb.classList.toggle('is-active', active);
    thumb.setAttribute('aria-selected', String(active));
  });
}

// Loop through images to populate the thumbnail bar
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

// Wire up the Darken/Lighten toggle button
btn.addEventListener('click', () => {
  const isDark = btn.getAttribute('class') === 'dark';
  if (isDark) {
    btn.setAttribute('class', 'light');
    btn.textContent = 'Lighten';
    btn.setAttribute('aria-pressed', 'true');
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
  } else {
    btn.setAttribute('class', 'dark');
    btn.textContent = 'Darken';
    btn.setAttribute('aria-pressed', 'false');
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
  }
});

// Keyboard navigation across the gallery
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    selectImage(currentIndex + 1);
  } else if (event.key === 'ArrowLeft') {
    selectImage(currentIndex - 1);
  }
});
