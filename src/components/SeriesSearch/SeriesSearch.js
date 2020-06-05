import React, { useState } from 'react';
import _ from 'lodash';
import { getEpisodes } from '../../api/api';
import { ChartSquare } from '../Chart/ChartSquare';
import axios from 'axios';

const SeriesSearch = (props) => {
  const [episodes, setEpisodes] = useState('');
  const [searchValue, setSearchValue] = useState('');

  const handleSearchInputChange = (event) => {
    setSearchValue(event.target.value);
  };

  const resetInputValue = () => {
    setSearchValue('');
  };

  const searchFunction = async (event) => {
    event.preventDefault();

    getEpisodes(searchValue).then((response) => {
      console.log(response.data);
      if (response.data.response.length < 1) {
        setEpisodes([]);
      } else {
        setEpisodes([...response.data.response, ...episodes]);
      }
    });

    resetInputValue();
  };

  const seriesData = episodes;

  return (
    <div className="chart-container">
      <form className="searchForm">
        <input
          value={searchValue}
          onChange={handleSearchInputChange}
          placeholder="Search Series Here"
          type="text"
        />
        <input onClick={searchFunction} value="search" type="submit" />
      </form>
      <div className="chart">
        {_.map(seriesData, (data, index) => {
          const { rating, episode, season } = data;
          return (
            <ChartSquare
              key={index}
              data={data}
              rating={rating}
              episodeNumber={episode}
              seasonNumber={season}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SeriesSearch;
