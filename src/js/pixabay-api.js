import axios from 'axios';

const myApiKey = '56945654-1055645e0261e56678497b71b';
async function getImagesByQuery(query, page = 1) {
  const response = await axios.get('https://pixabay.com/api/', {
    params: {
      key: myApiKey,
      q: query,
      image_type: 'photo',
      page,
      orientation: 'horizontal',
      safesearch: 'true',
      per_page: 15,
      webformatHeight: 300,
    },
  });
  return response.data;
}

export default getImagesByQuery;
