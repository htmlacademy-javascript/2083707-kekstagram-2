const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const inputForm = document.querySelector('.img-upload__form');
const inputHashtags = inputForm.querySelector('.text__hashtags');
const inputDescription = inputForm.querySelector('.text__description');

const pristine = new Pristine(inputForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const normalizeHashtags = (value) => value.trim().toLowerCase().split(/\s+/);

const validateHashtags = (value) => {
  if (!value.trim()) {
    return true;
  }

  return normalizeHashtags(value).every((hashtag) => HASHTAG_REGEX.test(hashtag));
};

const validateCount = (value) => normalizeHashtags(value).length <= MAX_HASHTAG_COUNT;

const validateUnique = (value) => {
  const hashtags = normalizeHashtags(value);

  return new Set(hashtags).size === hashtags.length;
};

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  inputHashtags,
  validateHashtags,
  'Именование хештега должно начинаться с # и включать буквы и/или цифры. Специальные символы не должны использоваться.'
);

pristine.addValidator(
  inputHashtags,
  validateCount,
  `Не более ${MAX_HASHTAG_COUNT} хештегов.`
);

pristine.addValidator(
  inputHashtags,
  validateUnique,
  'Хештеги не должны повторяться.'
);

pristine.addValidator(
  inputDescription,
  validateDescription,
  `Не более ${MAX_COMMENT_LENGTH} символов.`
);

const isValid = () => pristine.validate();
const resetValidation = () => pristine.reset();

export { isValid, resetValidation };
