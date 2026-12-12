const commentTemplate = document.querySelector('.social__comment');


const createComment = (photo) => {
  // const comment = document.createElement('li');
  // comment.classList.add('social__comment');

  // const img = document.createElement('img');
  // img.width = 35;
  // img.height = 35;
  // img.src = photo.avatar;
  // img.alt = photo.name;
  // img.classList.add('social__picture');

  // const message = document.createElement('p');
  // message.classList.add('social__text');
  // message.textContent = photo.message;

  // comment.append(img, message);

  const comment = commentTemplate.cloneNode(true);
  const imgElement = comment.querySelector('.social__picture');
  imgElement.src = photo.avatar;
  imgElement.alt = photo.name;
  const messageElement = comment.querySelector('.social__text');
  messageElement.textContent = photo.message;

  return comment;
};

export { createComment };
