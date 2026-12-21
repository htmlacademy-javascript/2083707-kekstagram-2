// import { showDataError, showSuccessMessage, showErrorMessage } from './messages.js';
import { isValid } from './validation.js';

const BASE_URL = 'https://31.javascript.htmlacademy.pro/kekstagram';
const ROUTE = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};
const UPLOAD_BUTTON_STATUS = {
  DEFAULT: 'Опубликовать',
  SENDING: 'Публикую'
};

const inputForm = document.querySelector('.img-upload__form');
const uploadButton = inputForm.querySelector('.img-upload__submit');

const getData = (onSuccess, onError) => fetch(`${BASE_URL}${ROUTE.GET_DATA}`)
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

const blockUploadButton = () => {
  uploadButton.disabled = true;
  uploadButton.textContent = UPLOAD_BUTTON_STATUS.SENDING;
};

const unblockUploadButton = () => {
  uploadButton.disabled = false;
  uploadButton.textContent = UPLOAD_BUTTON_STATUS.DEFAULT;
};

const sendData = (onSuccess, onError) => {
  inputForm.addEventListener('submit', (evt) => {
    evt.preventDefault();
    if (!isValid()) {
      return;
    }

    blockUploadButton();
    const formData = new FormData(evt.target);

    fetch(
      `${BASE_URL}${ROUTE.SEND_DATA}`,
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
        unblockUploadButton();
      });
  });
};

export { getData, sendData };
