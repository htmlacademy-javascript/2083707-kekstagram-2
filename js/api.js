import { isValid } from './validation.js';

const BASE_URL = 'https://31.javascript.htmlacademy.pro/kekstagram';
const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
const UploadButtonStatus = {
  DEFAULT: 'Опубликовать',
  SENDING: 'Публикую'
};

const inputForm = document.querySelector('.img-upload__form');
const uploadButton = inputForm.querySelector('.img-upload__submit');
const closeFormButton = inputForm.querySelector('.img-upload__cancel');

const getData = (onSuccess, onError) => fetch(`${BASE_URL}${Route.GET_DATA}`)
  .then((response) => {
    if (response.ok) {
      return response.json();
    }

    throw new Error(`${response.status} ${response.statusText}`);
  })
  .then((data) => {
    onSuccess(data);
  })
  .catch(() => {
    onError();
  });

const toggleUploadButton = (isBlocked = true) => {
  uploadButton.disabled = isBlocked;
  uploadButton.textContent = isBlocked ? UploadButtonStatus.SENDING : UploadButtonStatus.DEFAULT;
};

const toggleCloseForm = (isBlocked = true) => {
  closeFormButton.disabled = isBlocked;
};

const sendData = (onSuccess, onError) => {
  inputForm.addEventListener('submit', (evt) => {
    evt.preventDefault();
    if (!isValid()) {
      return;
    }

    toggleUploadButton();
    toggleCloseForm();
    const formData = new FormData(evt.target);

    fetch(
      `${BASE_URL}${Route.SEND_DATA}`,
      {
        method: 'POST',
        body: formData,
      },
    ).then((response) => {
      if (!response.ok) {
        throw new Error();
      }
      onSuccess();
    })
      .catch(() => {
        onError();
      })
      .finally(() => {
        toggleCloseForm(false);
        toggleUploadButton(false);
      });
  });
};

export { getData, sendData };
