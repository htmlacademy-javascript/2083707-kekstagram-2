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

const validateHashtags = (value) => {

  if (!value.trim()) {
    return true;
  }

  const hashtagsArr = value.trim().toLowerCase().split(' ');


  if (hashtagsArr.length > MAX_HASHTAG_COUNT) {
    return false;
  }

  if (new Set(hashtagsArr).size !== hashtagsArr.length) {
    return false;
  }

  return hashtagsArr.every((hashtag) => HASHTAG_REGEX.test(hashtag));
};

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  inputHashtags,
  validateHashtags,
  `Отсутствие спецсимволов, кроме #, не более ${MAX_HASHTAG_COUNT} тегов и отсутствие дублирования тегов`
);

pristine.addValidator(
  inputDescription,
  validateDescription,
  `Не более ${MAX_COMMENT_LENGTH} символов`
);

export const isValid = () => pristine.validate();
export const resetValidation = () => {
  pristine.reset();
};
