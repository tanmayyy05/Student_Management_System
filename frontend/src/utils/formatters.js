export const formatDate = (value) => {
  if (!value) {
    return 'Not available';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(value));
};

export const formatPercentage = (value) => {
  if (value === null || value === undefined) {
    return 'No marks';
  }

  return `${Number(value).toFixed(2)}%`;
};
