// import { createPhotos } from './data.js';
import { render } from './render.js';
import { connectForm, closeForm } from './form.js';
import { getData, sendData } from './api.js';
import { showDataError, showSuccessMessage, showErrorMessage } from './messages.js';

const showSuccessSend = () => {
  closeForm();
  showSuccessMessage();
};
getData(render, showDataError);

// const photos = createPhotos();
// render(photos);
connectForm();
sendData(showSuccessSend, showErrorMessage);
