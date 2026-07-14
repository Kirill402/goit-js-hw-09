import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

const images = [
  {
    preview: 'https://picsum.photos/id/10/500/330.jpg',
    original: 'https://picsum.photos/id/10/1280/853.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview: 'https://picsum.photos/id/20/500/330.jpg',
    original: 'https://picsum.photos/id/20/1280/853.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview: 'https://picsum.photos/id/24/500/330.jpg',
    original: 'https://picsum.photos/id/24/1280/853.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview: 'https://picsum.photos/id/28/500/330.jpg',
    original: 'https://picsum.photos/id/28/1280/853.jpg',
    description: 'Flower Blooms',
  },
  {
    preview: 'https://picsum.photos/id/37/500/330.jpg',
    original: 'https://picsum.photos/id/37/1280/853.jpg',
    description: 'Alpine Mountain Way',
  },
  {
    preview: 'https://picsum.photos/id/42/500/330.jpg',
    original: 'https://picsum.photos/id/42/1280/853.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview: 'https://picsum.photos/id/48/500/330.jpg',
    original: 'https://picsum.photos/id/48/1280/853.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview: 'https://picsum.photos/id/65/500/330.jpg',
    original: 'https://picsum.photos/id/65/1280/853.jpg',
    description: 'Nature Landscape',
  },
  {
    preview: 'https://picsum.photos/id/76/500/330.jpg',
    original: 'https://picsum.photos/id/76/1280/853.jpg',
    description: 'Lighthouse Coast Sea',
  },
];

const galleryList = document.querySelector('.gallery');

const galleryMarkup = images
  .map(
    ({ preview, original, description }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${original}">
          <img
            class="gallery-image"
            src="${preview}"
            alt="${description}"
          />
        </a>
      </li>`
  )
  .join('');

galleryList.insertAdjacentHTML('beforeend', galleryMarkup);

const lightbox = new SimpleLightbox('.gallery a', {
  captions: true,
  captionsData: 'alt',
  captionPosition: 'bottom',
  captionDelay: 250,
});
