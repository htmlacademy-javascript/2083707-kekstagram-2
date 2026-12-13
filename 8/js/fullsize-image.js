import { createComment } from './create-comment.js';
import { isEscapeKey } from './util.js';


const COMMENTS_BLOCK_STEP = 5;

const body = document.body;
const bigPicture = document.querySelector('.big-picture');
const picture = bigPicture.querySelector('img');
const likes = bigPicture.querySelector('.likes-count');
const shownComments = bigPicture.querySelector('.social__comment-shown-count');
const totalComments = bigPicture.querySelector('.social__comment-total-count');
const pictureDescription = bigPicture.querySelector('.social__caption');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const closeButton = bigPicture.querySelector('.big-picture__cancel');
const socialComments = document.querySelector('.social__comments');
let startCommentNumber = 0;

let currentComments = [];


const renderComments = () => {
  commentsLoader.classList.remove('hidden');
  const fragment = document.createDocumentFragment();

  const commentsBlock = currentComments.slice(startCommentNumber, startCommentNumber + COMMENTS_BLOCK_STEP);

  commentsBlock.forEach((comment) => {
    fragment.append(createComment(comment));
  });


  if (startCommentNumber + commentsBlock.length >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }


  socialComments.append(fragment);
  startCommentNumber += commentsBlock.length;

  shownComments.textContent = startCommentNumber;

};

commentsLoader.addEventListener('click', () => {
  renderComments();
});


const showModal = (isVisible = true) => {
  if (isVisible) {
    bigPicture.classList.remove('hidden');
    body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);

    return;
  }

  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  startCommentNumber = 0;
  currentComments = [];
  document.removeEventListener('keydown', onDocumentKeydown);
};

const openFullSize = (photo) => {
  showModal();
  picture.src = photo.url;
  picture.alt = photo.description;
  pictureDescription.textContent = photo.description;
  likes.textContent = photo.likes;
  totalComments.textContent = photo.comments.length;
  socialComments.innerHTML = '';
  currentComments = photo.comments;
  renderComments();
};

// Закрытие окна по нажатию на электронную кнопку
closeButton.addEventListener('click', () => {
  showModal(false);
});

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    showModal(false);
  }
}


export { openFullSize };
