import getImagesByQuery from './js/pixabay-api.js';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const loadMoreButton = document.querySelector('.load-more-button');

let page = 1;
let currentQuery = '';

form.addEventListener('submit', takeQuery);
loadMoreButton.addEventListener('click', loadMoreImages);

function takeQuery(event) {
  event.preventDefault();
  const query = form.elements['search-text'].value.trim();
  clearGallery();
  form.reset();
  hideLoadMoreButton();

  if (!query) {
    return;
  }
  page = 32;
  currentQuery = query;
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
      if (Math.ceil(data.totalHits / 15) > page) {
        showLoadMoreButton();
      }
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

function loadMoreImages(event) {
  page++;
  loadMoreButton.disabled = true;

  showLoader();

  getImagesByQuery(currentQuery, page)
    .then(data => {
      createGallery(data.hits);
      if (Math.ceil(data.totalHits / 15) === page) {
        hideLoadMoreButton();
        iziToast.error({
          message: "We're sorry, but you've reached the end of search results.",
          position: 'topRight',
          color: '#e9443f',
          titleColor: '#fff',
          messageColor: '#fff',
        });
        return;
      }
      const card = document.querySelector('.gallery-item');
      const height = card.getBoundingClientRect().height;
      window.scrollBy({
        top: height * 2,
        behavior: 'smooth',
      });
    })

    .catch(error => {
      iziToast.error({
        message: `Ooops! Something went wrong: ${error.message}`,
        position: 'topRight',
        color: '#e9443f',
        titleColor: '#fff',
        messageColor: '#fff',
      });
    })

    .finally(() => {
      hideLoader();
      loadMoreButton.disabled = false;
    });
}
