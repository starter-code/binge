import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { _ } from '../../utils';

export const TVShowPoster = ({ data }) => {
  const [tvPosterClassNames, setTvPosterClassNames] = useState([
    'tv-show-poster-sm',
  ]);

  const onLoad = () => {
    const newTvPosterClassNames = _.without(tvPosterClassNames, ['hidden']);
    setTvPosterClassNames(newTvPosterClassNames);
  };

  const isHidden = tvPosterClassNames.includes('hidden');

  return (
    <div
      className={
        tvPosterClassNames.includes('tv-show-poster-image--skeleton')
          ? 'tv-show-poster--skeleton'
          : ''
      }
    >
      <Link to={`chart/${data.titleID}`}>
        {isHidden ? (
          <div className="tv-show-poster-image--skeleton"></div>
        ) : (
          <img
            alt={`Poster Image of ${data.title}`}
            className={classNames(...tvPosterClassNames)}
            src={data.imageURL}
            onLoad={onLoad}
          ></img>
        )}
      </Link>
    </div>
  );
};
