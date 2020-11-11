import classNames from 'classnames';
import React, { useState } from 'react';

import { CollapseIcon } from 'src/components/Icons';
import { TEpisodeData } from 'prop-types.d.js';

export const Sidebar = ({ data }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const sidebarClassNames = classNames({
    sidebar: true,
    'sidebar-open': isSidebarOpen,
    'sidebar-closed': !isSidebarOpen,
  });

  // TODO: Make sure sidebar renders smoothly since current behavior is pretty glitchy
  return (
    <div className={sidebarClassNames}>
      <div className="sidebar-collapse-container">
        <button className="no-styles" onClick={toggleSidebar}>
          <CollapseIcon />
        </button>
      </div>
      <section className="sidebar-container">
        <img alt={`Poster Image of ${data.title}`} src={data.imageURL}></img>
        <h1>Title: {data.title}</h1>
        <p>Rating: {data.rating}</p>
        <p>Rating Count: {data.ratingCount}</p>
      </section>
    </div>
  );
};

Sidebar.propTypes = {
  data: TEpisodeData,
};
