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

async function takeQuery(event) {
  event.preventDefault();
  const query = form.elements['search-text'].value.trim();
  clearGallery();
  form.reset();
  hideLoadMoreButton();

  if (!query) {
    return;
  }
  page = 1;
  currentQuery = query;
  showLoader();

  try {
    const data = await getImagesByQuery(query, page);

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

    const totalPages = Math.ceil(data.totalHits / 15);

    if (totalPages > page) {
      showLoadMoreButton();
    } else {
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight',
      });
    }
  } catch (error) {
    iziToast.error({
      message: `Ooops! Something went wrong: ${error.message}`,
      position: 'topRight',
      color: '#e9443f',
      titleColor: '#fff',
      messageColor: '#fff',
    });
  } finally {
    hideLoader();
  }
}

async function loadMoreImages(event) {
  page++;
  hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(currentQuery, page);
    createGallery(data.hits);

    const totalPages = Math.ceil(data.totalHits / 15);

    if (page >= totalPages) {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight',
      });
    } else {
      showLoadMoreButton();
    }

    const card = document.querySelector('.gallery-item');
    if (card) {
      const height = card.getBoundingClientRect().height;
      window.scrollBy({
        top: height * 2,
        behavior: 'smooth',
      });
    }
  } catch (error) {
    iziToast.error({
      message: `Ooops! Something went wrong: ${error.message}`,
      position: 'topRight',
      color: '#e9443f',
      titleColor: '#fff',
      messageColor: '#fff',
    });
  } finally {
    hideLoader();
  }
}
