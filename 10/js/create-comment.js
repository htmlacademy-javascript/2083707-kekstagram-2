const commentTemplate = document.querySelector('.social__comment');

const createComment = (photo) => {
  const comment = commentTemplate.cloneNode(true);
  const imgElement = comment.querySelector('.social__picture');
  imgElement.src = photo.avatar;
  imgElement.alt = photo.name;
  const messageElement = comment.querySelector('.social__text');
  messageElement.textContent = photo.message;

  return comment;
};

export { createComment };
