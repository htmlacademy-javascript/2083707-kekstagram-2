import { openFullSize } from './fullsize-image.js';

const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content;
const createPicture = pictureTemplate.querySelector('.picture');
const fragment = document.createDocumentFragment();
let localPhotos;

const render = (photos) => {
  pictures.querySelectorAll('.picture').forEach((element) => element.remove());
  localPhotos = [...photos];

  localPhotos.forEach((photo) => {
    const newPicture = createPicture.cloneNode(true);
    const pictureData = newPicture.querySelector('.picture__img');
    pictureData.src = photo.url;
    pictureData.alt = photo.description;
    newPicture.querySelector('.picture__comments').textContent = photo.comments.length;
    newPicture.querySelector('.picture__likes').textContent = photo.likes;
    newPicture.dataset.id = photo.id;

    fragment.appendChild(newPicture);
  });

  pictures.appendChild(fragment);
};

pictures.addEventListener('click', (evt) => {
  const currentElement = evt.target.closest('.picture');
  if (currentElement) {
    const currentId = Number(currentElement.dataset.id);
    const currentPhoto = localPhotos.find((item) => currentId === item.id);
    openFullSize(currentPhoto);
  }
});

export { render };
