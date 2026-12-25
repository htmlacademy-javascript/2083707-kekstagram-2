import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;
const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = filtersContainer.querySelector('.img-filters__form');
let activeButton = filtersForm.querySelector('.img-filters__button--active');
let currentFilter = Filter.DEFAULT;
let photos = [];

const getFilteredPhotos = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...photos].sort(() => Math.random() - 0.5).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return [...photos].sort((a, b) => b.comments.length - a.comments.length);
    default:
      return [...photos];
  }
};

const onFilterClick = (evt, callback) => {
  const clickedButton = evt.target.closest('.img-filters__button');
  if (!clickedButton || clickedButton.id === currentFilter) {
    return;
  }

  activeButton.classList.remove('img-filters__button--active');
  clickedButton.classList.add('img-filters__button--active');
  activeButton = clickedButton;

  currentFilter = clickedButton.id;
  callback(getFilteredPhotos());
};

const initFilters = (data, renderCallback) => {
  photos = [...data];
  filtersContainer.classList.remove('img-filters--inactive');

  const debouncedRender = debounce(renderCallback, RERENDER_DELAY);

  filtersForm.addEventListener('click', (evt) => {
    onFilterClick(evt, debouncedRender);
  });
};

export { initFilters };
