import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Skeleton } from '../../constants/SkeletonLoading';

export const TVShowPoster = ({ data }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {loading && <Skeleton />}
      {!loading && (
        <Link to={`chart/${data.titleID}`}>
          <img
            alt={`Poster Image of ${data.title}`}
            className="tv-show-poster-sm"
            src={data.imageURL}
          ></img>
        </Link>
      )}
    </div>
  );
};
