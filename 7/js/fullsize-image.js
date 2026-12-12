// import { createComment } from './create-comment.js';
import { isEscapeKey } from './util.js';
// import { isEscapeKey, showModal } from './util.js';

const body = document.body;
const bigPicture = document.querySelector('.big-picture');
const picture = bigPicture.querySelector('img');
const likes = bigPicture.querySelector('.likes-count');
const shownComments = bigPicture.querySelector('.social__comment-shown-count');
const totalComments = bigPicture.querySelector('.social__comment-total-count');
const pictureDescription = bigPicture.querySelector('.social__caption');
const commentsCount = bigPicture.querySelector('.social__comment-count'); //
const commentsLoader = bigPicture.querySelector('.comments-loader');

const closeButton = bigPicture.querySelector('.big-picture__cancel');
// const socialComments = document.querySelector('.social__comments');
// let startCommentNumber = 0;
// const commentsBlockStep = 5;
// let currentComments = [];


// const renderComments = () => {
//   commentsLoader.classList.remove('hidden');
//   const fragment = document.createDocumentFragment();

//   const commentsBlock = currentComments.slice(startCommentNumber, startCommentNumber + commentsBlockStep);

//   commentsBlock.forEach((comment) => {
//     fragment.append(createComment(comment));
//   });


//   if (startCommentNumber + commentsBlock.length >= currentComments.length) {
//     commentsLoader.classList.add('hidden');
//   }


//   socialComments.append(fragment);
//   startCommentNumber += commentsBlock.length;

//   shownComments.textContent = startCommentNumber;

// };

// commentsLoader.addEventListener('click', () => {
//   renderComments();
// });

// closeFullSize(); //showModal(false) + обнуление клмментов
// const closeFullSize = () => {
//   showModal(false);
//   startCommentNumber = 0;
//   currentComments = [];
// };


const showModal = (isVisible = true) => {
  if (isVisible) {
    bigPicture.classList.remove('hidden');
    body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);

    return;
  }

  bigPicture.classList.add('hidden');
  body.classList.remove('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const openFullSize = (photo) => {
  showModal();
  commentsCount.classList.add('hidden'); //
  commentsLoader.classList.add('hidden'); //
  picture.src = photo.url;
  picture.alt = photo.description;
  pictureDescription.textContent = photo.description;
  likes.textContent = photo.likes;
  shownComments.textContent = photo.comments.length;
  totalComments.textContent = photo.comments.length;
  // socialComments.innerHTML = '';
  // currentComments = photo.comments;
  // renderComments(); //
};

// Закрытие окна по нажатию на электронную кнопку
closeButton.addEventListener('click', () => {
  showModal(false);
  // closeFullSize(); //showModal(false) + обнуление клмментов
});

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    showModal(false);
    // closeFullSize(); //showModal(false) + обнуление клмментов
  }
}


export { openFullSize };
