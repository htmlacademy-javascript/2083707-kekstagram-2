const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content;
const createPicture = pictureTemplate.querySelector('.picture');
const fragment = document.createDocumentFragment();

const render = (photos) => {
  photos.forEach(({ url, description, likes, comments }) => {
    const newPicture = createPicture.cloneNode(true);
    const pictureData = newPicture.querySelector('.picture__img');
    pictureData.src = url;
    pictureData.alt = description;
    newPicture.querySelector('.picture__comments').textContent = comments.length;
    newPicture.querySelector('.picture__likes').textContent = likes;
    fragment.appendChild(newPicture);
  });

  pictures.appendChild(fragment);
};

export { render };
