export const cleanSummary = (summary) => {
  if (!summary) return 'No description available';
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = summary;
  return tempDiv.textContent || tempDiv.innerText || '';
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const truncateText = (text, maxLength = 150) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getYearFromDate = (dateString) => {
  if (!dateString) return 'N/A';
  return dateString.split('-')[0];
};