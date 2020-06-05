import React, { useState, useEffect } from 'react';
import axios from 'axios';

import SeriesSearch from '../Search-Series/seriesSearch';
import Episodes from '../Episodes/episode';

import '../../scss/App.css';

function App() {
  const [episodes, setEpisodes] = useState('');

  const search = async (searchValue) => {
    axios
      .get(`http://localhost:5000/episodes/${searchValue}`)
      .then((response) => {
        console.log(response.data);
        if (response.data.response < 1) {
          setEpisodes('');
        } else {
          setEpisodes([...response.data.response, episodes]);
        }
      });
  };

  console.log('episodes data are: ', episodes);

  return (
    <div className="App">
      <header className="App-header">
        <p>Placeholder text</p>
      </header>
      <SeriesSearch search={search} />
      <Episodes episodes={episodes} />
      <div className="episodes-container"></div>
    </div>
  );
}

export default App;
