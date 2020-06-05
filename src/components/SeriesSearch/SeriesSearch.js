import React, { useState } from 'react';

const SeriesSearch = (props) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchInputChange = (event) => {
    setSearchValue(event.target.value);
  };

  const resetInputValue = () => {
    setSearchValue('');
  };

  const searchFunction = (event) => {
    event.preventDefault();
    props.search(searchValue);
    resetInputValue();
  };

  return (
    <form className="searchForm">
      <input
        value={searchValue}
        onChange={handleSearchInputChange}
        placeholder="Search Series Here"
        type="text"
      />
      <input onClick={searchFunction} value="search" type="submit" />
    </form>
  );
};

export default SeriesSearch;
