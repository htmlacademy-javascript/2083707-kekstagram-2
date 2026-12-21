import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;

const dataErrorTemplate = document.querySelector('#data-error').content;
const createDataMessage = dataErrorTemplate.querySelector('.data-error');
const successTemplate = document.querySelector('#success').content;
const createSuccessMessage = successTemplate.querySelector('.success');
const errorTemplate = document.querySelector('#error').content;
const createErrorMessage = errorTemplate.querySelector('.error');
const body = document.body;

const showDataError = () => {
  const dataErrorElement = createDataMessage.cloneNode(true);
  document.body.append(dataErrorElement);

  setTimeout(() => {
    dataErrorElement.remove();
  }, ALERT_SHOW_TIME);
};

const showMessage = (template, buttonSelector) => {
  const messageElement = template.cloneNode(true);
  const closeButton = messageElement.querySelector(buttonSelector);

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onOverlayClick = (evt) => {
    if (evt.target === messageElement) {
      closeMessage();
    }
  };

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
  }

  closeButton.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', onDocumentKeydown);

  body.append(messageElement);
};

const showSuccessMessage = () => showMessage(createSuccessMessage, '.success__button');
const showErrorMessage = () => showMessage(createErrorMessage, '.error__button');

export { showDataError, showSuccessMessage, showErrorMessage };
