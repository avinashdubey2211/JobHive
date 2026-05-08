export const formatSalary = (min, max, currency = '₹') => {
  const fmt = (n) => n >= 100000 ? `${(n/100000).toFixed(1)}L` : n >= 1000 ? `${(n/1000).toFixed(0)}K` : n;
  return min && max ? `${currency}${fmt(min)} - ${currency}${fmt(max)}` : min ? `${currency}${fmt(min)}+` : 'Not disclosed';
};
export const timeAgo = (date) => {
  const diff = Date.now() - new Date(date).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days/7)} weeks ago`;
  return `${Math.floor(days/30)} months ago`;
};
export const getJobTypeColor = (type) => {
  const map = { 'Full-time':'bg-green-100 text-green-700','Part-time':'bg-yellow-100 text-yellow-700','Remote':'bg-blue-100 text-blue-700','Contract':'bg-purple-100 text-purple-700','Internship':'bg-pink-100 text-pink-700','Freelance':'bg-orange-100 text-orange-700' };
  return map[type] || 'bg-gray-100 text-gray-700';
};
export const truncate = (text, len = 120) => text?.length > len ? text.slice(0, len) + '...' : text;
