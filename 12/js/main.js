// import { createPhotos } from './data.js';
import { render } from './render.js';
import { connectForm, closeForm } from './form.js';
import { getData, sendData } from './api.js';
import { showDataError, showSuccessMessage, showErrorMessage } from './messages.js';
import { initFilters } from './filters.js';

const onSuccessSend = () => {
  closeForm();
  showSuccessMessage();
};

const onSuccessData = (photos) => {
  render(photos);
  initFilters(photos, render);
};

getData(onSuccessData, showDataError);

initFilters();

connectForm();

sendData(onSuccessSend, showErrorMessage);
