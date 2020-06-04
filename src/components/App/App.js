import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SeriesSearch from '../Search-Series/seriesSearch';
import { getEpisodes } from '../../api/api';

import series from './series.json';
import '../../scss/App.css';

function App() {
  const [episodes, setEpisodes] = useState('');
  console.log(series);

  const example = axios({
    method: 'GET',
    url: 'localhost:5000/example/',
  }).then(console.log);

  const search = (searchValue) => {
    axios
      .get(`http://localhost:5000/episodes/${searchValue}`)
      .then((response) => {
        console.log(response.data);
        console.log(response);
        if (response.data.response < 1) {
          setEpisodes('');
        } else {
          setEpisodes([...response.data.response, episodes]);
        }
      });
  };

  return (
    <div className="App">
      <header className="App-header">
        <SeriesSearch search={search} />
        <p>Placeholder text</p>
      </header>
    </div>
  );
}

export default App;
