import React from 'react';

export const ChartSquare = ({ rating, seasonNumber, episodeNumber }) => {
  const style = {
    gridColumnStart: episodeNumber,
    gridColumnEnd: episodeNumber + 1,
    gridRowStart: seasonNumber,
    gridRowEnd: seasonNumber + 1,
  };

  return (
    <div className="chart-square" style={style}>
      {rating}
    </div>
  );
};
