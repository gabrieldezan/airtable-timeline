/**
 * Utility functions for date operations in the timeline
 */

/**
 * Parses an ISO date string (YYYY-MM-DD) into a Date object
 * @param {string} dateStr - Date string in YYYY-MM-DD format
 * @returns {Date} Parsed Date object
 */
export const parseDate = (dateStr) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day); // Month is 0-indexed in Date constructor
};

/**
 * Formats a Date object into ISO date string (YYYY-MM-DD)
 * @param {Date} date - Date object to format
 * @returns {string} Formatted date string (YYYY-MM-DD)
 */
export const formatDate = (date) => {
  return date.toISOString().split('T')[0]; // Extract date part from ISO string
};

/**
 * Calculates the number of days between two dates
 * @param {Date} date1 - First date
 * @param {Date} date2 - Second date
 * @returns {number} Whole days between dates (absolute value)
 */
export const daysBetween = (date1, date2) => {
  const diffTime = Math.abs(date2 - date1); // Difference in milliseconds
  return Math.floor(diffTime / (1000 * 60 * 60 * 24)); // Convert ms to days
};

/**
 * Finds the earliest start date and latest end date from timeline items
 * @param {Array} items - Array of timeline items with start/end dates
 * @returns {Object} Contains minDate (earliest) and maxDate (latest)
 */
export const getDateRange = (items) => {
  // Initialize with first item's dates
  let minDate = parseDate(items[0].start);
  let maxDate = parseDate(items[0].end);
  
  // Compare with all other items to find range boundaries
  items.forEach(item => {
    const start = parseDate(item.start);
    const end = parseDate(item.end);
    
    if (start < minDate) minDate = start;
    if (end > maxDate) maxDate = end;
  });
  
  return { minDate, maxDate };
};