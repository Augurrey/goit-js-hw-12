import getImagesByQuery from './js/pixabay-api';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';

const form = document.querySelector('.form');

form.addEventListener('submit', takeQuery);

function takeQuery(event) {
  event.preventDefault();
  const query = form.elements['search-text'].value.trim();
  clearGallery();
  form.reset();

  if (!query) {
    return;
  }

  showLoader();

  getImagesByQuery(query)
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
          color: '#e9443f',
          titleColor: '#fff',
          messageColor: '#fff',
        });
        return;
      }
      createGallery(data.hits);
    })
    .catch(error => {
      iziToast.error({
        message: `Ooops! Something went wrong: ${error.message}`,
        position: 'topRight',
        color: '#e9443f',
        titleColor: '#fff',
        messageColor: '#fff',
      });
      return;
    })
    .finally(() => {
      hideLoader();
    });
}
