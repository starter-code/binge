import React, { useState } from 'react';

import { getEpisodes } from '../../api/api';
import { Chart } from '../Chart/Chart';
import { SearchForm } from './SearchForm';

export const SeriesSearch = () => {
  const [chartInfo, setChartInfo] = useState([]);

  const onHandleSearchSubmit = async (searchRef) => {
    setChartInfo([]);

    const searchInput = searchRef.current.value;

    // Uses Session Storage to store most recent search
    // Stores local state within the current browser session
    // Page refresh maintains search state but browser exits refreshes local state
    let mostRecentSearches = sessionStorage.getItem('searchInput')
      ? JSON.parse(sessionStorage.getItem('searchInput'))
      : [];

    mostRecentSearches.push(searchInput);

    sessionStorage.setItem('searchInput', JSON.stringify(mostRecentSearches));

    console.log('most recent searches:', mostRecentSearches);
    console.log('most recent search length is:', mostRecentSearches.length);

    // Limiting most recent searches to 5
    // if (mostRecentSearches.length > 5) {
    //   console.log('the word that got removed', mostRecentSearches.shift());
    //   mostRecentSearches.shift();
    // }

    const { data } = await getEpisodes(searchInput);
    const { results } = data;

    setChartInfo(results);
    searchRef.current.value = '';
  };

  return (
    <div className="series-search">
      <SearchForm onSubmit={onHandleSearchSubmit} />
      <Chart data={chartInfo} />
    </div>
  );
};
