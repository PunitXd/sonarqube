import React, { useState } from 'react';
import { PRIORITY_LEVELS } from '../utils/helpers';

/**
 * GoalForm component for adding and editing goals
 * @param {function} onSubmit - Function to call when form is submitted
 * @param {object} editGoal - Goal to edit (null if adding new)
 * @param {function} onCancel - Function to call when cancel is clicked
 */
const GoalForm = ({ onSubmit, editGoal = null, onCancel = null }) => {
  const isEditing = !!editGoal;

  // Initialize form state
  const [formData, setFormData] = useState({
    title: editGoal?.title || '',
    description: editGoal?.description || '',
    deadline: editGoal?.deadline || '',
    priority: editGoal?.priority || PRIORITY_LEVELS.MEDIUM,
  });

  // Form validation errors
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Deadline is required';
    } else {
      const selectedDate = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.deadline = 'Deadline cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // BUG: console.log statements
  console.log('GoalForm rendered', { isEditing, formData });

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted', formData);
    if (validateForm()) {
      onSubmit(formData);
      // Reset form if not editing
      if (!isEditing) {
        setFormData({
          title: '',
          description: '',
          deadline: '',
          priority: PRIORITY_LEVELS.MEDIUM,
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title input */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter goal title..."
          className={`w-full px-4 py-2.5 border rounded-xl bg-white dark:bg-gray-800
                     text-gray-900 dark:text-gray-100
                     placeholder-gray-400 dark:placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-200
                     ${errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <p id="title-error" className="mt-1 text-sm text-red-500" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      {/* Description input */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your goal..."
          rows={3}
          className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl
                     bg-white dark:bg-gray-800
                     text-gray-900 dark:text-gray-100
                     placeholder-gray-400 dark:placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-200 resize-none"
        />
      </div>

      {/* Deadline and Priority row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Deadline input */}
        <div>
          <label
            htmlFor="deadline"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Deadline <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="deadline"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className={`w-full px-4 py-2.5 border rounded-xl bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       transition-all duration-200
                       ${errors.deadline ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
            aria-invalid={!!errors.deadline}
            aria-describedby={errors.deadline ? 'deadline-error' : undefined}
          />
          {errors.deadline && (
            <p id="deadline-error" className="mt-1 text-sm text-red-500" role="alert">
              {errors.deadline}
            </p>
          )}
        </div>

        {/* Priority select */}
        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl
                       bg-white dark:bg-gray-800
                       text-gray-900 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-primary-500
                       cursor-pointer transition-all duration-200"
          >
            <option value={PRIORITY_LEVELS.LOW}>Low</option>
            <option value={PRIORITY_LEVELS.MEDIUM}>Medium</option>
            <option value={PRIORITY_LEVELS.HIGH}>High</option>
            <option value={PRIORITY_LEVELS.URGENT}>Urgent</option>
          </select>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 sm:flex-none px-6 py-2.5 bg-primary-600 hover:bg-primary-700
                     text-white font-medium rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                     dark:focus:ring-offset-gray-900
                     transition-all duration-200 shadow-md hover:shadow-lg"
        >
          {isEditing ? 'Update Goal' : 'Add Goal'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 sm:flex-none px-6 py-2.5 bg-gray-200 dark:bg-gray-700
                       hover:bg-gray-300 dark:hover:bg-gray-600
                       text-gray-700 dark:text-gray-300 font-medium rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                       dark:focus:ring-offset-gray-900
                       transition-all duration-200"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default GoalForm;
