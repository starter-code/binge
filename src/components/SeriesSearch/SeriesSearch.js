import React, { useState } from 'react';
import _ from 'lodash';
import { getEpisodes } from '../../api/api';
import { ChartSquare } from '../Chart/ChartSquare';

const SeriesSearch = (props) => {
  const [episodes, setEpisodes] = useState('');
  const [searchValue, setSearchValue] = useState('');

  const handleSearchInputChange = (event) => {
    setSearchValue(event.target.value);
  };

  const resetInputValue = () => {
    setSearchValue('');
  };

  const generateSeasonLabels = (data) => {
    let seasonLabels = [];
    let seasonCount = 1;
    _.each(data, (episodeData) => {
      if (episodeData.episode === 1 && episodeData.season === seasonCount) {
        const label = {
          episode: 0,
          id: '/title/tt1480055/',
          season: seasonCount,
          title: 'Winter Is Coming',
          titleType: 'tvEpisode',
          year: 2011,
          rating: '0',
          type: 'seasonLabels',
        };
        seasonLabels.push(label);
        seasonCount++;
      }
    });
    return seasonLabels;
  };

  const generateEpisodeLabels = (data) => {
    let episodeLabels = [];
    let maxEpisodeCount = 0;
    _.each(data, (episodeData) => {
      if (episodeData.episode > maxEpisodeCount) {
        const label = {
          episode: episodeData.episode,
          id: '/title/tt1480055/',
          season: 999,
          title: 'Winter Is Coming',
          titleType: 'tvEpisode',
          year: 2011,
          rating: '0',
          type: 'episodeLabels',
        };
        episodeLabels.push(label);
        maxEpisodeCount++;
      }
    });
    return episodeLabels;
  };

  const searchFunction = async (event) => {
    event.preventDefault();
    setEpisodes([]);

    getEpisodes(searchValue).then(({ data: { response } }) => {
      const seasonLabels = generateSeasonLabels(response);
      const episodeLabels = generateEpisodeLabels(response);
      setEpisodes([...response, ...seasonLabels, ...episodeLabels]);
      console.log('episodes values are: ', [...response, ...episodeLabels]);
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
          const { rating, episode, season, type = 'episodeData' } = data;
          return (
            <ChartSquare
              key={index}
              data={data}
              rating={rating}
              episodeNumber={episode}
              seasonNumber={season}
              type={type}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SeriesSearch;
