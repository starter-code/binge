import React, { useState, useEffect } from 'react';
import { Routes } from './Routes';
import { getEpisodes } from '../../api/api';

import '../../scss/App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Routes />
      </header>
    </div>
  );
}

export default App;
