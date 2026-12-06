import { createPhotos } from './data.js';
import { render } from './render.js';

const photos = createPhotos(); // eslint-disable-line
render(photos);
