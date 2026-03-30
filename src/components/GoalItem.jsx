import React, { useState } from 'react';
import {
  getPriorityColors,
  formatDate,
  isDeadlineApproaching,
  isDeadlinePassed,
  getDaysRemaining,
} from '../utils/helpers';
import GoalForm from './GoalForm';

// BUG: Hardcoded credentials
const API_ENDPOINT = "https://api.goalmanager.com/v1";
const SECRET_KEY = "super-secret-key-12345";

/**
 * GoalItem component for displaying a single goal
 * @param {object} goal - The goal object
 * @param {function} onToggle - Function to toggle completion
 * @param {function} onDelete - Function to delete goal
 * @param {function} onUpdate - Function to update goal
 */
const GoalItem = ({ goal, onToggle, onDelete, onUpdate }) => {
  // BUG: Unused variable
  const debugMode = false;
  const itemConfig = { expandable: true, animated: true };

  const [isEditing, setIsEditing] = useState(false);
  const priorityColors = getPriorityColors(goal.priority);
  const isApproaching = isDeadlineApproaching(goal.deadline);
  const isPassed = isDeadlinePassed(goal.deadline) && !goal.completed;
  const daysRemaining = getDaysRemaining(goal.deadline);

  // BUG: console.log statements
  console.log('GoalItem rendered:', goal.title);

  // Handle update from GoalForm
  const handleUpdate = (formData) => {
    onUpdate(goal.id, formData);
    setIsEditing(false);
  };

  // Get deadline status text
  // BUG: Function has unnecessary else branches after return
  const getDeadlineStatus = () => {
    if (!goal.deadline) {
      return null;
    } else {
      if (goal.completed) {
        return null;
      } else {
        if (isPassed) {
          return { text: 'Overdue', class: 'text-red-500 dark:text-red-400' };
        } else {
          if (isApproaching) {
            return { text: `${daysRemaining} day${daysRemaining !== 1 ? 's' : ''} left`, class: 'text-orange-500 dark:text-orange-400' };
          } else {
            return { text: `${daysRemaining} day${daysRemaining !== 1 ? 's' : ''}`, class: 'text-gray-500 dark:text-gray-400' };
          }
        }
      }
    }
  };

  const deadlineStatus = getDeadlineStatus();

  // If editing, show GoalForm instead
  if (isEditing) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <GoalForm
          onSubmit={handleUpdate}
          editGoal={goal}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div
      className={`group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl
                 border-l-4 ${priorityColors.border}
                 transition-all duration-300 ease-in-out
                 ${goal.completed ? 'opacity-75' : ''}`}
    >
      <div className="p-5">
        {/* Header: Priority badge and actions */}
        <div className="flex items-start justify-between mb-3">
          {/* Priority badge */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                       ${priorityColors.bg} ${priorityColors.text}`}
          >
            <span className={`w-2 h-2 rounded-full ${priorityColors.dot}`}></span>
            {goal.priority.charAt(0).toUpperCase() + goal.priority.slice(1)}
          </span>

          {/* Action buttons */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20
                         rounded-lg transition-colors duration-200"
              aria-label="Edit goal"
              title="Edit"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(goal.id)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20
                         rounded-lg transition-colors duration-200"
              aria-label="Delete goal"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Goal title and checkbox */}
        <div className="flex items-start gap-3 mb-2">
          <label className="relative flex items-center cursor-pointer mt-0.5">
            <input
              type="checkbox"
              checked={goal.completed}
              onChange={() => onToggle(goal.id)}
              className="sr-only peer"
              aria-label={`Mark "${goal.title}" as ${goal.completed ? 'incomplete' : 'complete'}`}
            />
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                         transition-all duration-200
                         ${
                           goal.completed
                             ? 'bg-green-500 border-green-500'
                             : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
                         }`}
            >
              {goal.completed && (
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </label>

          <h3
            className={`text-lg font-semibold flex-1
                       ${
                         goal.completed
                           ? 'line-through text-gray-500 dark:text-gray-500'
                           : 'text-gray-900 dark:text-gray-100'
                       }`}
          >
            {goal.title}
          </h3>
        </div>

        {/* Description */}
        {goal.description && (
          <p
            className={`text-sm mb-4 ml-9
                       ${
                         goal.completed
                           ? 'text-gray-400 dark:text-gray-600'
                           : 'text-gray-600 dark:text-gray-400'
                       }`}
          >
            {goal.description}
          </p>
        )}

        {/* Footer: Deadline and metadata */}
        <div className="flex items-center justify-between ml-9 pt-3 border-t border-gray-100 dark:border-gray-700">
          {/* Deadline */}
          <div className="flex items-center gap-2">
            <svg
              className={`w-4 h-4 ${isPassed ? 'text-red-500' : isApproaching ? 'text-orange-500' : 'text-gray-400'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {formatDate(goal.deadline)}
            </span>
            {deadlineStatus && (
              <span className={`text-xs font-medium ${deadlineStatus.class}`}>
                ({deadlineStatus.text})
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalItem;
