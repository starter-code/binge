import React from 'react';

export const SearchForm = ({ value, handleChange, handleSubmit }) => {
  return (
    <form className="searchForm">
      <input
        value={value}
        onChange={handleChange}
        placeholder="Search Series Here"
        type="text"
      />
      <input onClick={handleSubmit} value="search" type="submit" />
    </form>
  );
};
