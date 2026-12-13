import { isEscapeKey } from './util.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const inputForm = document.querySelector('.img-upload__form');
const inputUpload = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const closeButton = uploadOverlay.querySelector('.img-upload__cancel');
const body = document.body;
const inputHashtags = inputForm.querySelector('.text__hashtags');
const inputDescription = inputForm.querySelector('.text__description');

const pristine = new Pristine(inputForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
}, false);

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

const showModal = (isVisible = true) => {
  if (isVisible) {
    uploadOverlay.classList.remove('hidden');
    body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);

    return;
  }

  uploadOverlay.classList.add('hidden');
  body.classList.remove('modal-open');
  inputForm.reset();
  pristine.reset();
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    showModal(false);
  }
}

function onFieldKeydown (evt) {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
}

const uploadValidForm = () => {
  pristine.addValidator(
    inputHashtags,
    validateHashtags,
    `Отсутствие спецсимволов, кроме #, не более ${MAX_HASHTAG_COUNT} тегов и отсутствие дублирования тегов`
  );

  pristine.addValidator(
    inputDescription,
    validateDescription,
    `Не более ${MAX_COMMENT_LENGTH} символов`
  );

  inputUpload.addEventListener('change', () => {
    showModal();
  });

  closeButton.addEventListener('click', () => {
    showModal(false);
  });

  inputHashtags.addEventListener('keydown', onFieldKeydown);
  inputDescription.addEventListener('keydown', onFieldKeydown);

  inputForm.addEventListener('submit', (evt) => {
    evt.preventDefault();
    const isValid = pristine.validate();

    if (isValid) {
    // отправляем форму
    }
  });
};

export { uploadValidForm };
