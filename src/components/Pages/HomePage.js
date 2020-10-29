import {
  getHighlyRatedShows,
  getRecentlySearchedShows,
  getRandomShows,
} from 'apiEndpoints';
import React, { useEffect, useState, useContext } from 'react';
import { _ } from 'utils';

import { TVShowPosterSection } from '../TVShowPoster/TVShowPosterSection';
import { SeriesSearchForm } from '../SeriesSearch/SeriesSearchForm';
import { AppContext } from '../../contexts/AppContext';
import { PREVIEW_SERIES_COUNT } from '../../constants/constants';

// http://localhost:8080/
export const HomePage = () => {
  const { setIsLoading } = useContext(AppContext);
  const [state, setState] = useState({
    topRated: [],
    recent: [],
    random: [],
  });

  const getData = async () => {
    const requests = [
      getHighlyRatedShows(PREVIEW_SERIES_COUNT),
      getRecentlySearchedShows(PREVIEW_SERIES_COUNT),
      getRandomShows(PREVIEW_SERIES_COUNT),
    ];
    setIsLoading(true);

    const responses = await Promise.all(requests);
    const [topRated, recent, random] = _.map(responses, (response) =>
      _.get(response, 'data.results'),
    );

    setState({ topRated, recent, random });
    setIsLoading(false);
  };

  useEffect(() => {
    getData();

    return () => {};
  }, []);

  return (
    <div className="home-page">
      <SeriesSearchForm />
      <TVShowPosterSection data={state.topRated} heading="Top Rated TV Shows" />
      <TVShowPosterSection data={state.recent} heading="Recently Searched" />
      <TVShowPosterSection data={state.random} heading="Random" />
    </div>
  );
};
