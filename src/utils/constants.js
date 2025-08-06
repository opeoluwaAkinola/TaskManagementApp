export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

export const CATEGORIES = {
  GENERAL: 'general',
  WORK: 'work',
  PERSONAL: 'personal',
  URGENT: 'urgent'
};

export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  FAVORITES: 'favorites'
};

export const PRIORITY_COLORS = {
  [PRIORITIES.URGENT]: 'from-red-500 to-red-600 text-white',
  [PRIORITIES.HIGH]: 'from-orange-500 to-orange-600 text-white',
  [PRIORITIES.MEDIUM]: 'from-yellow-500 to-yellow-600 text-white',
  [PRIORITIES.LOW]: 'from-green-500 to-green-600 text-white'
};

export const PRIORITY_OPTIONS = [
  { value: PRIORITIES.LOW, label: '🟢 Low Priority' },
  { value: PRIORITIES.MEDIUM, label: '🟡 Medium Priority' },
  { value: PRIORITIES.HIGH, label: '🟠 High Priority' },
  { value: PRIORITIES.URGENT, label: '🔴 Urgent' }
];

export const CATEGORY_OPTIONS = [
  { value: CATEGORIES.GENERAL, label: '📋 General' },
  { value: CATEGORIES.WORK, label: '💼 Work' },
  { value: CATEGORIES.PERSONAL, label: '👤 Personal' },
  { value: CATEGORIES.URGENT, label: '⚡ Urgent' }
];