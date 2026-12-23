const FILE_TYPES = ['gif', 'jpg', 'jpeg', 'png', 'webp'];

const fileChooser = document.querySelector('input[type=file]');
const preview = document.querySelector('.img-upload__preview img');
const effectsPreview = document.querySelectorAll('.effects__preview');

const uploadPhoto = () => {
  const file = fileChooser.files[0];
  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((it) => fileName.endsWith(it));

  if (matches) {
    const url = URL.createObjectURL(file);
    preview.src = url;

    effectsPreview.forEach((effectPreview) => {
      effectPreview.style.backgroundImage = `url(${url})`;
    });
  }
};

export { uploadPhoto };
