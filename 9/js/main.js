import { createPhotos } from './data.js';
import { render } from './render.js';
import { uploadValidForm } from './form.js';

const photos = createPhotos();
render(photos);
uploadValidForm();
