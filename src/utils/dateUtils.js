export const formatTimeAgo = (dateString) => {
  const now = new Date();
  const date = new Date(dateString);
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
  return date.toLocaleDateString();
};

export const formatDueDate = (dateString) => {
  return new Date(dateString).toLocaleDateString();
};

export const isDueSoon = (dateString, daysThreshold = 3) => {
  const dueDate = new Date(dateString);
  const now = new Date();
  const diffInDays = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
  return diffInDays <= daysThreshold && diffInDays >= 0;
};

export const isOverdue = (dateString) => {
  const dueDate = new Date(dateString);
  const now = new Date();
  return dueDate < now;
};
