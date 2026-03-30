import React from 'react';

/**
 * ProgressTracker component for displaying goal completion statistics
 * @param {object} stats - Statistics object with total, completed, pending, percentage, approachingDeadline
 */
const ProgressTracker = ({ stats }) => {
  const { total, completed, pending, percentage, approachingDeadline } = stats;

  // Get color based on completion percentage
  const getProgressColor = () => {
    if (percentage === 0) return 'bg-gray-400';
    if (percentage < 30) return 'bg-red-500';
    if (percentage < 60) return 'bg-yellow-500';
    if (percentage < 80) return 'bg-blue-500';
    return 'bg-green-500';
  };

  // Get motivational message based on progress
  const getMotivationalMessage = () => {
    if (percentage === 0) return "Let's get started!";
    if (percentage < 30) return "Getting started!";
    if (percentage < 60) return "Making progress!";
    if (percentage < 80) return "Great momentum!";
    if (percentage < 100) return "Almost there!";
    return "All goals completed!";
  };

  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 rounded-2xl p-6 text-white shadow-xl">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {/* Total Goals */}
        <div className="text-center">
          <div className="text-3xl font-bold">{total}</div>
          <div className="text-xs sm:text-sm text-primary-200 dark:text-primary-300">Total</div>
        </div>

        {/* Completed Goals */}
        <div className="text-center">
          <div className="text-3xl font-bold text-green-300">{completed}</div>
          <div className="text-xs sm:text-sm text-primary-200 dark:text-primary-300">Completed</div>
        </div>

        {/* Pending Goals */}
        <div className="text-center">
          <div className="text-3xl font-bold text-yellow-300">{pending}</div>
          <div className="text-xs sm:text-sm text-primary-200 dark:text-primary-300">Pending</div>
        </div>

        {/* Approaching Deadlines */}
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-300">{approachingDeadline}</div>
          <div className="text-xs sm:text-sm text-primary-200 dark:text-primary-300">Urgent</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-primary-100 dark:text-primary-300">
            Overall Progress
          </span>
          <span className="text-lg font-bold">{percentage}%</span>
        </div>
        <div className="relative h-4 bg-primary-900/30 rounded-full overflow-hidden">
          <div
            className={`absolute top-0 left-0 h-full ${getProgressColor()} transition-all duration-500 ease-out rounded-full`}
            style={{ width: `${percentage}%` }}
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>

      {/* Motivational message */}
      <p className="text-center text-sm text-primary-200 dark:text-primary-300 font-medium">
        {getMotivationalMessage()}
      </p>
    </div>
  );
};

export default ProgressTracker;
