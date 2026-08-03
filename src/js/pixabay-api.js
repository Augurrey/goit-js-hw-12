import axios from 'axios';

const myApiKey = '56945654-1055645e0261e56678497b71b';

function getImagesByQuery(query) {
  return axios
    .get('https://pixabay.com/api/', {
      params: {
        key: myApiKey,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: 'true',
      },
    })
    .then(response => {
      return response.data;
    });
}

export default getImagesByQuery;
