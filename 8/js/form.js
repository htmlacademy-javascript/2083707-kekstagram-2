// import { isEscapeKey } from './util.js';
const isEscapeKey = (evt) => evt.key === 'Escape';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const inputForm = document.querySelector('.img-upload__form');
const inputUpload = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const closeButton = uploadOverlay.querySelector('.img-upload__cancel');
const body = document.body;
const inputHastags = inputForm.querySelector('.text__hashtags');
const inputDescription = inputForm.querySelector('.text__description');

const pristine = new Pristine(inputForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

pristine.addValidator(
  inputHastags,
  validateHashtags,
  'Отсутствие спецсимволов, кроме №, не более 5 тегов и отсутсвие дублирования тегов'
);

pristine.addValidator(
  inputDescription,
  validateDescription,
  'Не более 140 символов'
);

function validateHashtags(value) {

  if (!value.trim()) {
    return true;

  }
  const hashtagsArr = value.trim().toLowerCase().split(' ');


  if (hashtagsArr.length > MAX_HASHTAG_COUNT) {
    return false;
  }

  if (new Set(hashtagsArr).size !== hashtagsArr.length) {
    return false;
  }

  return hashtagsArr.every((hashtag) => HASHTAG_REGEX.test(hashtag));
}

function validateDescription(value) {
  return value.length <= MAX_COMMENT_LENGTH;
}

// inputForm.addEventListener('submit', (evt) => {
//   evt.preventDefault();

//   const isValid = pristine.validate();
//   if (isValid) {
//     console.log('Можно отправлять');
//   } else {
//     console.log('Форма невалидна');
//   }
// });

//Выше код по валидации вынести в отдельный модуль

const onEscKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeModal();
  }
};

const onCloseButtonClick = (evt) => {
  evt.preventDefault();
  // closeUpload();
  closeModal();
};

function openModal() {
  uploadOverlay.classList.remove('hidden');
  body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeydown);
  closeButton.addEventListener('click', onCloseButtonClick);
}

function closeModal() {
  uploadOverlay.classList.add('hidden');
  body.classList.remove('modal-open');
  inputForm.reset();
  document.removeEventListener('keydown', onEscKeydown);
  closeButton.removeEventListener('click', onCloseButtonClick);
}

inputUpload.addEventListener('change', () => {
  openModal();
});
