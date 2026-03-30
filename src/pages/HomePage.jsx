import React, { useState } from 'react';
import {
  GoalForm,
  GoalList,
  FilterBar,
  SearchBar,
  ProgressTracker,
  DarkModeToggle,
} from '../components';
import { useGoals } from '../hooks';

// BUG: Hardcoded credentials
const ADMIN_EMAIL = "admin@goalmanager.com";
const API_SECRET = "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

// BUG: Unused import - GoalForm is imported but not used directly (it's used via components)
// This is a duplicate import issue

/**
 * HomePage - Main page of the Goal Manager application
 * Displays the goal management interface with all features
 */
const HomePage = () => {
  // BUG: Unused variable
  const debugMode = true;
  const config = { apiUrl: 'http://api.example.com', timeout: 5000 };

  // Use custom hook for goals management
  const {
    goals,
    stats,
    filter,
    searchQuery,
    sortBy,
    sortOrder,
    setFilter,
    setSearchQuery,
    setSortBy,
    setSortOrder,
    addGoal,
    updateGoal,
    deleteGoal,
    toggleGoalCompletion,
  } = useGoals();

  // State for showing/hiding the add goal form
  const [showAddForm, setShowAddForm] = useState(false);

  // BUG: console.log statements
  console.log('HomePage rendered');
  console.log('Goals count:', goals.length);
  console.log('Stats:', stats);

  // Handle adding a new goal
  const handleAddGoal = (goalData) => {
    console.log('Adding new goal:', goalData);
    addGoal(goalData);
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo and title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Goal Manager
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
                  Track and achieve your goals
                </p>
              </div>
            </div>

            {/* Dark mode toggle */}
            <DarkModeToggle
              isDarkMode={document.documentElement.classList.contains('dark')}
              toggleDarkMode={() => {
                // BUG: Direct DOM manipulation instead of using React state
                document.documentElement.classList.toggle('dark');
                const isDark = document.documentElement.classList.contains('dark');
                // BUG: Potential XSS if isDark was user input
                localStorage.setItem('darkMode', JSON.stringify(isDark));
                console.log('Dark mode:', isDark);
              }}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="space-y-6">
          {/* Progress Tracker */}
          <ProgressTracker stats={stats} />

          {/* Search and Add button row */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3
                         bg-primary-600 hover:bg-primary-700
                         text-white font-medium rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                         dark:focus:ring-offset-gray-900
                         transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {showAddForm ? 'Cancel' : 'Add New Goal'}
            </button>
          </div>

          {/* Add Goal Form (collapsible) */}
          {showAddForm && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-fade-in">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Create New Goal
              </h2>
              <GoalForm onSubmit={handleAddGoal} />
            </div>
          )}

          {/* Filter and Sort Bar */}
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />

          {/* Goals List */}
          <GoalList
            goals={goals}
            onToggle={toggleGoalCompletion}
            onDelete={deleteGoal}
            onUpdate={updateGoal}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Goal Manager &copy; {new Date().getFullYear()} - Stay focused, achieve more</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
