import React from 'react';

export const ChartSquare = ({ rating, seasonNumber, episodeNumber }) => {
  const style = {
    gridColumnStart: episodeNumber,
    gridColumnEnd: episodeNumber + 1,
    gridRowStart: seasonNumber,
    gridRowEnd: seasonNumber + 1,
  };

  console.log(style);
  return (
    <div className="chart-square" style={style}>
      {rating}
    </div>
  );
};
