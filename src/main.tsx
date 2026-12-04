import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { RecipeProvider } from './context/RecipeContext';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <RecipeProvider>
      <BrowserRouter basename="/react-recipes-manager">
        <App />
      </BrowserRouter>
    </RecipeProvider>
  </React.StrictMode>
);