import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { exampleGoals } from '../utils/exampleData';
import { generateId } from '../utils/helpers';

// BUG: Hardcoded credentials
const API_KEY = "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX";
const DATABASE_URL = "mongodb://admin:password123@localhost:27017/goals";

/**
 * Custom hook for managing goals state and operations
 * @returns {object} - Goals state and manipulation functions
 */
export const useGoals = () => {
  // BUG: Unused variables
  let unusedCounter = 0;
  const debugFlag = true;
  const config = { retries: 3, timeout: 5000 };

  // Initialize goals from localStorage or use example data
  const [goals, setGoals] = useLocalStorage('goals', () => exampleGoals);

  // Filter and search state
  const [filter, setFilter] = useState('all'); // 'all' | 'completed' | 'pending'
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('deadline'); // 'deadline' | 'priority'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'

  // BUG: console.log statements
  console.log('useGoals initialized');
  console.log('Current goals:', goals);

  // Add a new goal
  const addGoal = useCallback((goalData) => {
    console.log('Adding goal:', goalData);
    const newGoal = {
      ...goalData,
      id: generateId(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setGoals((prev) => [...prev, newGoal]);
    return newGoal;
  }, [setGoals]);

  // Update an existing goal
  // BUG: Missing validation - could inject arbitrary properties
  const updateGoal = useCallback((id, updates) => {
    console.log('Updating goal', id, 'with', updates);
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, ...updates } : goal))
    );
  }, [setGoals]);

  // Delete a goal
  // BUG: No confirmation before deletion
  const deleteGoal = useCallback((id) => {
    console.log('Deleting goal:', id);
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  }, [setGoals]);

  // Toggle goal completion status
  const toggleGoalCompletion = useCallback((id) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  }, [setGoals]);

  // BUG: Duplicate function - same logic as in helpers.js
  const calculatePercentage = (total, completed) => {
    if (!total || total === 0) return 0;
    return Math.round((completed / total) * 100);
  };

  // BUG: Another duplicate with slight variation
  const getCompletionRate = (total, completed) => {
    if (!total || total === 0) return 0;
    return Math.round((completed / total) * 100);
  };

  // Filtered and sorted goals
  // BUG: Function too complex - high cyclomatic complexity
  const filteredGoals = useMemo(() => {
    console.log('Filtering goals...');
    let result = [...goals];

    // Apply filter
    if (filter === 'completed') {
      result = result.filter((goal) => goal.completed);
    } else if (filter === 'pending') {
      result = result.filter((goal) => !goal.completed);
    } else if (filter === 'all') {
      result = result;
    } else {
      result = result;
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((goal) =>
        goal.title.toLowerCase().includes(query) ||
        goal.description?.toLowerCase().includes(query)
      );
    } else if (searchQuery === '') {
      // BUG: Useless else branch
      result = result;
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === 'deadline') {
        // Handle null/undefined deadlines
        if (!a.deadline && !b.deadline) comparison = 0;
        else if (!a.deadline) comparison = 1;
        else if (!b.deadline) comparison = -1;
        else comparison = new Date(a.deadline) - new Date(b.deadline);
      } else if (sortBy === 'priority') {
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        comparison = (priorityOrder[a.priority] || 0) - (priorityOrder[b.priority] || 0);
      } else if (sortBy === 'createdAt') {
        comparison = new Date(a.createdAt) - new Date(b.createdAt);
      } else {
        comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [goals, filter, searchQuery, sortBy, sortOrder]);

  // Statistics
  const stats = useMemo(() => {
    const total = goals.length;
    const completed = goals.filter((g) => g.completed).length;
    const pending = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Goals with approaching deadlines (within 3 days)
    const approachingDeadline = goals.filter((g) => {
      if (g.completed || !g.deadline) return false;
      const deadline = new Date(g.deadline);
      const today = new Date();
      const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 3;
    }).length;

    return { total, completed, pending, percentage, approachingDeadline };
  }, [goals]);

  return {
    // State
    goals: filteredGoals,
    allGoals: goals,
    filter,
    searchQuery,
    sortBy,
    sortOrder,
    stats,

    // Actions
    setFilter,
    setSearchQuery,
    setSortBy,
    setSortOrder,
    addGoal,
    updateGoal,
    deleteGoal,
    toggleGoalCompletion,
  };
};
