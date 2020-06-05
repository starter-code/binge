import React from 'react';
import episodesData from './got.json';
import _ from 'lodash';
import { ChartSquare } from './ChartSquare';

export const Chart = (props) => {
  console.log(episodesData);

  const seriesData = episodesData.response;
  return (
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
  );
};
