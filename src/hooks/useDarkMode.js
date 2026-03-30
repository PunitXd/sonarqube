import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook for managing dark mode
 * @returns {[boolean, function]} - [isDarkMode, toggleDarkMode]
 */
export const useDarkMode = () => {
  // Persist dark mode preference in localStorage
  const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', false);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Toggle dark mode
  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, [setIsDarkMode]);

  return [isDarkMode, toggleDarkMode];
};
