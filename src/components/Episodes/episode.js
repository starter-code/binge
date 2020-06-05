import React from 'react';

const Episodes = ({ episodes }) => {
  if (!episodes) {
    return '';
  }

  return episodes.map((episode, index) => {
    return (
      <div key={index} className="episodes-details">
        <div className="title">Title: {episode.title}</div>
        <div className="episode-number">Season: {episode.season}</div>
        <div className="episode-number">Episode: {episode.episode}</div>
        <div className="episode-rating">Rating: {episode.rating}</div>
      </div>
    );
  });
};

export default Episodes;
