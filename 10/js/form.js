import { isEscapeKey } from './util.js';
import { isValid, resetValidation } from './validation.js';
import { resetEffectsToDefault, editImage } from './effects.js';

const inputForm = document.querySelector('.img-upload__form');
const inputUpload = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const closeButton = uploadOverlay.querySelector('.img-upload__cancel');
const body = document.body;
const inputHashtags = inputForm.querySelector('.text__hashtags');
const inputDescription = inputForm.querySelector('.text__description');

const showModal = (isVisible = true) => {
  if (isVisible) {
    uploadOverlay.classList.remove('hidden');
    body.classList.add('modal-open');
    document.addEventListener('keydown', onDocumentKeydown);

    return;
  }

  resetEffectsToDefault();
  uploadOverlay.classList.add('hidden');
  body.classList.remove('modal-open');
  inputForm.reset();
  resetValidation();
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
  editImage();

  inputUpload.addEventListener('change', () => {
    showModal();
  });

  closeButton.addEventListener('click', (evt) => {
    evt.preventDefault();
    showModal(false);
  });

  inputHashtags.addEventListener('keydown', onFieldKeydown);
  inputDescription.addEventListener('keydown', onFieldKeydown);

  inputForm.addEventListener('submit', (evt) => {
    evt.preventDefault();

    if (isValid()) {
    // отправляем форму
    }
  });
};

export { uploadValidForm };
