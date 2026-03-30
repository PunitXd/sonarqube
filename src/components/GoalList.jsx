import React from 'react';
import GoalItem from './GoalItem';

/**
 * GoalList component for displaying a list of goals
 * @param {Array} goals - Array of goals to display
 * @param {function} onToggle - Function to toggle completion
 * @param {function} onDelete - Function to delete goal
 * @param {function} onUpdate - Function to update goal
 */
const GoalList = ({ goals, onToggle, onDelete, onUpdate }) => {
  // Empty state when no goals match the filter
  if (!goals || goals.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
          No goals found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          {goals === null
            ? 'Start by adding your first goal using the form above.'
            : 'Try adjusting your search or filter to find what you\'re looking for.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => (
        <GoalItem
          key={goal.id}
          goal={goal}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default GoalList;
