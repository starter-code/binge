import React, { useState } from 'react';
import classNameContext from 'classnames';

export const ChartSquare = ({ rating, seasonNumber, episodeNumber, type }) => {
  // TODO: create a more verbose hex decimal color scheme
  const getColor = (episodeRating) => {
    let color = 'white';
    if (episodeRating <= 4) {
      color = 'red';
    } else if (episodeRating <= 7) {
      color = 'yellow';
    } else {
      color = 'green';
    }
    return color;
  };

  const style = {
    gridColumnStart: episodeNumber,
    gridColumnEnd: episodeNumber + 1,
    gridRowStart: seasonNumber,
    gridRowEnd: seasonNumber + 1,
    backgroundColor: type === 'episodeData' && getColor(rating),
  };

  console.log('type is:', type);

  const chartSquareClassNames = classNameContext({
    'chart-square': type === 'episodeData',
    'season-labels': type === 'seasonLabels',
    'episode-labels': type === 'episodeLabels',
  });

  const text = (input) => {
    let output = '';
    switch (input) {
      case 'episodeData':
        output = rating;
        break;
      case 'seasonLabels':
        output = seasonNumber;
        break;
      case 'episodeLabels':
        output = episodeNumber;
        break;
      default:
        throw new Error('Invalid Type');
    }
    return output;
  };

  return (
    <div className={chartSquareClassNames} style={style}>
      {text(type)}
    </div>
  );
};
