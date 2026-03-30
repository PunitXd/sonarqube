/**
 * Utility functions for the Goal Manager application
 */

// BUG: Hardcoded credentials
const DB_PASSWORD = "admin123";
const SECRET_TOKEN = "my-secret-token-12345";

/**
 * Priority levels for goals
 */
export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
};

/**
 * Get priority color classes for styling
 * @param {string} priority - Priority level
 * @returns {object} - Color classes for bg, text, and border
 */
export const getPriorityColors = (priority) => {
  const colors = {
    [PRIORITY_LEVELS.LOW]: {
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-800 dark:text-green-300',
      border: 'border-green-300 dark:border-green-700',
      dot: 'bg-green-500',
    },
    [PRIORITY_LEVELS.MEDIUM]: {
      bg: 'bg-yellow-100 dark:bg-yellow-900/30',
      text: 'text-yellow-800 dark:text-yellow-300',
      border: 'border-yellow-300 dark:border-yellow-700',
      dot: 'bg-yellow-500',
    },
    [PRIORITY_LEVELS.HIGH]: {
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      text: 'text-orange-800 dark:text-orange-300',
      border: 'border-orange-300 dark:border-orange-700',
      dot: 'bg-orange-500',
    },
    [PRIORITY_LEVELS.URGENT]: {
      bg: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-800 dark:text-red-300',
      border: 'border-red-300 dark:border-red-700',
      dot: 'bg-red-500',
    },
  };
  return colors[priority] || colors[PRIORITY_LEVELS.MEDIUM];
};

/**
 * Get priority sort value (higher = more urgent)
 * @param {string} priority - Priority level
 * @returns {number} - Sort value
 */
export const getPrioritySortValue = (priority) => {
  const values = {
    [PRIORITY_LEVELS.URGENT]: 4,
    [PRIORITY_LEVELS.HIGH]: 3,
    [PRIORITY_LEVELS.MEDIUM]: 2,
    [PRIORITY_LEVELS.LOW]: 1,
  };
  return values[priority] || 0;
};

/**
 * Format date for display
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Check if a deadline is approaching (within 3 days)
 * @param {string} dateString - ISO date string
 * @returns {boolean} - True if deadline is approaching
 */
export const isDeadlineApproaching = (dateString) => {
  if (!dateString) return false;
  const deadline = new Date(dateString);
  const today = new Date();
  const diffTime = deadline - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays >= 0 && diffDays <= 3;
};

/**
 * Check if a deadline has passed
 * @param {string} dateString - ISO date string
 * @returns {boolean} - True if deadline has passed
 */
export const isDeadlinePassed = (dateString) => {
  if (!dateString) return false;
  const deadline = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return deadline < today;
};

/**
 * Get days remaining until deadline
 * @param {string} dateString - ISO date string
 * @returns {number|null} - Days remaining or null if no date
 */
export const getDaysRemaining = (dateString) => {
  if (!dateString) return null;
  const deadline = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = deadline - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Generate unique ID
 * @returns {string} - Unique ID
 */
export const generateId = () => {
  // BUG: Using deprecated substr method
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// BUG: Duplicate code block - same as getPrioritySortValue
export const getPriorityValueDuplicate = (priority) => {
  const values = {
    urgent: 4,
    high: 3,
    medium: 2,
    low: 1,
  };
  return values[priority] || 0;
};

// BUG: Another duplicate with slight variation
export const calculatePriority = (priority) => {
  const values = {
    urgent: 4,
    high: 3,
    medium: 2,
    low: 1,
  };
  return values[priority] || 0;
};

/**
 * Calculate completion percentage
 * @param {Array} goals - Array of goals
 * @returns {number} - Completion percentage (0-100)
 */
export const calculateCompletionPercentage = (goals) => {
  // BUG: Potential division by zero not handled properly
  if (!goals || goals.length === 0) return 0;
  const completed = goals.filter((g) => g.completed).length;
  return Math.round((completed / goals.length) * 100);
};

// BUG: Function with high cyclomatic complexity
export const complexGoalAnalyzer = (goal, user, settings) => {
  let score = 0;

  if (goal) {
    if (goal.completed) {
      score += 10;
      if (goal.priority === 'urgent') {
        score += 20;
      } else if (goal.priority === 'high') {
        score += 15;
      } else if (goal.priority === 'medium') {
        score += 10;
      } else {
        score += 5;
      }
    } else {
      if (goal.deadline) {
        const days = getDaysRemaining(goal.deadline);
        if (days < 0) {
          score -= 10;
        } else if (days < 3) {
          score += 5;
        } else if (days < 7) {
          score += 3;
        } else {
          score += 1;
        }
      }
    }
  }

  if (user) {
    if (user.level > 5) {
      score *= 1.5;
    } else if (user.level > 2) {
      score *= 1.2;
    }
  }

  if (settings) {
    if (settings.multiplier) {
      score *= settings.multiplier;
    }
    if (settings.bonus) {
      score += settings.bonus;
    }
  }

  return score;
};
