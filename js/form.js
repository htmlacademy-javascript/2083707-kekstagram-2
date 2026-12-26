import { isEscapeKey } from './util.js';
import { resetValidation } from './validation.js';
import { resetEffectsToDefault } from './effects.js';
import { uploadPhoto } from './upload-photo.js';

const ErrorMessage = {
  URL: '../img/error-format.svg',
  MESSAGE: 'Неверный формат файла. Выберите файл в формате gif, jpg, jpeg, png или webp.',
};

const inputForm = document.querySelector('.img-upload__form');
const inputUpload = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const closeButton = uploadOverlay.querySelector('.img-upload__cancel');
const body = document.body;
const inputHashtags = inputForm.querySelector('.text__hashtags');
const inputDescription = inputForm.querySelector('.text__description');
const previewImage = document.querySelector('.img-upload__preview img');
const effectsPreview = document.querySelectorAll('.effects__preview');

const resetPrewiev = () => {
  previewImage.src = ErrorMessage.URL;
  previewImage.alt = ErrorMessage.MESSAGE;
  effectsPreview.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });
};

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
  resetPrewiev();
  inputForm.reset();
  resetValidation();
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    if (document.querySelector('.error')
      || document.activeElement === inputHashtags
      || document.activeElement === inputDescription
      || closeButton.disabled) {
      return;
    }
    evt.preventDefault();
    showModal(false);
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
};

const closeForm = () => showModal(false);

export { connectForm, closeForm };
