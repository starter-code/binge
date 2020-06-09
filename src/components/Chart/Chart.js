import React from 'react';
import _ from 'lodash';
import { ChartSquare } from './ChartSquare';

export const Chart = ({ props }) => {
  return (
    <div className="chart">
      {_.map(props, (data, index) => {
        const { rating, episode, season, type = 'episodeData' } = data;
        return (
          <ChartSquare
            key={index}
            rating={rating}
            seasonNumber={season}
            episodeNumber={episode}
            type={type}
          />
        );
      })}
    </div>
  );
};
