import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import Provider  from './context';
import { GameContextProvider } from "./context/GameContext";

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Provider>
      <GameContextProvider>
        <App />
      </GameContextProvider>
    </Provider>
  </React.StrictMode>
);