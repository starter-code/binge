import React, { useEffect, useState, useContext } from 'react';
import { getHighlyRatedEpisodes } from '../../api/api';
import { TVShowPoster } from '../Main/TvShowPoster';
import { SeriesSearchForm } from '../SeriesSearch/SeriesSearchForm';
import { AppContext } from '../../contexts/AppContext';
import { Skeleton } from '../Main/SkeletonLoading';
import { _ } from '../../utils';

// http://localhost:8080/
export const HomePage = () => {
  const { setIsLoading } = useContext(AppContext);
  const [tvPosterData, setTvPosterData] = useState([]);

  const getData = () => {
    const response = getHighlyRatedEpisodes(5);
    setIsLoading(true);
    response.then(({ data }) => {
      setTvPosterData(data.results);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    getData();

    return () => {};
  }, []);

  return (
    <div className="home-page">
      <SeriesSearchForm />
      <div className="tv-show-poster-section">
        {tvPosterData && !tvPosterData.length && (
          <React.Fragment>
            {[...Array(5)].map((item, index) => {
              return <Skeleton key={index} />;
            })}
          </React.Fragment>
        )}
        {_.map(tvPosterData, (data, index) => (
          <TVShowPoster key={index} data={data} />
        ))}
      </div>
    </div>
  );
};
