const SCALE_STEP = 25;
const MIN_RANGE = 25;
const MAX_RANGE = 100;
const DEFAULT_RANGE = 100;
const EFFECTS = {
  chrome: {
    style: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    style: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    style: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    style: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    style: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
  }
};

const scale = document.querySelector('.img-upload__scale');
const scaleValue = scale.querySelector('.scale__control--value');
const controlSmaller = scale.querySelector('.scale__control--smaller');
const controlBigger = scale.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');
const sliderContainer = document.querySelector('.img-upload__effect-level');
const slider = sliderContainer.querySelector('.effect-level__slider');
const effectList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.effect-level__value');
let currentScale = DEFAULT_RANGE;
let currentEffect;

const updateScale = (value) => {
  currentScale = parseInt(value, 10);
  scaleValue.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / 100})`;
};

const cancelEffectMode = () => {
  sliderContainer.classList.add('hidden');
  previewImage.style.filter = 'none';
  currentEffect = null;
  effectLevel.value = '';
};

const resetEffectsToDefault = () => {
  cancelEffectMode();
  updateScale(DEFAULT_RANGE);
};

const editImage = () => {
  resetEffectsToDefault();

  controlSmaller.addEventListener('click', () => {
    if (currentScale > MIN_RANGE) {
      updateScale(currentScale - SCALE_STEP);
    }
  });

  controlBigger.addEventListener('click', () => {
    if (currentScale < MAX_RANGE) {
      updateScale(currentScale + SCALE_STEP);
    }
  });

  noUiSlider.create(slider, {
    range: {
      min: 0,
      max: 1,
    },
    start: 1,
    step: 0.1,
    connect: 'lower',
    format: {
      to: function (value) {
        if (Number.isInteger(value)) {
          return value.toFixed(0);
        }
        return value.toFixed(1);
      },
      from: function (value) {
        return parseFloat(value);
      },
    },
  });

  effectList.addEventListener('change', (evt) => {
    const effectsElement = evt.target;

    if (!(effectsElement.value in EFFECTS)) {
      cancelEffectMode();

      return;
    }

    currentEffect = EFFECTS[effectsElement.value];
    sliderContainer.classList.remove('hidden');
    slider.noUiSlider.updateOptions({
      range: {
        min: currentEffect.min,
        max: currentEffect.max,
      },
      start: currentEffect.max,
      step: currentEffect.step,
    });

  });

  slider.noUiSlider.on('update', () => {
    const sliderValue = slider.noUiSlider.get();
    effectLevel.value = sliderValue;

    if (currentEffect) {
      previewImage.style.filter = `${currentEffect.style}(${sliderValue}${currentEffect.unit})`;
    }
  });
};

export { resetEffectsToDefault, editImage };
