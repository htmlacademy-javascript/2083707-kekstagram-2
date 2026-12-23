import { isEscapeKey } from './util.js';
import { resetValidation } from './validation.js';
import { resetEffectsToDefault } from './effects.js';
import { uploadPhoto } from './upload-photo.js';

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
    if (document.querySelector('.error')) {
      return;
    }
    evt.preventDefault();
    showModal(false);
  }
}

function onFieldKeydown (evt) {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
}

const connectForm = () => {
  inputUpload.addEventListener('change', () => {
    uploadPhoto();
    showModal();
  });

  closeButton.addEventListener('click', (evt) => {
    evt.preventDefault();
    showModal(false);
  });

  inputHashtags.addEventListener('keydown', onFieldKeydown);
  inputDescription.addEventListener('keydown', onFieldKeydown);
};

const closeForm = () => showModal(false);

export { connectForm, closeForm };
