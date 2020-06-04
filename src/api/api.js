import apiUrl from './apiConfig';
import axios from 'axios';

export const getEpisodes = (searchTerm, episodeData) => {
  return axios({
    method: 'GET',
    url: apiUrl + `/episodes/${searchTerm}`,
    data: { episodeData },
  });
};
