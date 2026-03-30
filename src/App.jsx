import React from 'react';
import { HomePage } from './pages';
import { useDarkMode } from './hooks';

/**
 * Main App component
 * Sets up the dark mode context and renders the application pages
 */
function App() {
  // Initialize dark mode hook (applies class to document)
  const [isDarkMode, toggleDarkMode] = useDarkMode();

  return (
    <div className="antialiased">
      <HomePage />
    </div>
  );
}

export default App;
