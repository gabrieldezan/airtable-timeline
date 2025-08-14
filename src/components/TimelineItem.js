import React, { useState } from 'react';
import { parseDate, formatDate, daysBetween } from '../utils/dateUtils';

/**
 * Component representing a single item in the timeline
 * @param {Object} props - Component props
 * @param {Object} props.item - The timeline item data
 * @param {number} props.totalDays - Total days in the timeline
 * @param {Date} props.minDate - Reference start date of the timeline
 * @param {Function} props.onItemUpdate - Callback when item is updated
 * @param {number} props.zoomLevel - Current zoom level of the timeline
 */
const TimelineItem = ({ item, totalDays, minDate, onItemUpdate, zoomLevel }) => {
  // State for edit mode and edited name
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(item.name);

  // Date calculations for positioning
  const startDate = parseDate(item.start);
  const endDate = parseDate(item.end);
  const daysFromStart = daysBetween(minDate, startDate);
  const itemDuration = daysBetween(startDate, endDate) + 1; // +1 to include both start and end days

  // Position and width calculations based on dates and zoom
  const left = `${(daysFromStart / totalDays) * 100 * zoomLevel}%`;
  const width = `${(itemDuration / totalDays) * 100 * zoomLevel}%`;

  // Event handlers
  const handleNameClick = () => setIsEditing(true);
  const handleNameChange = (e) => setEditedName(e.target.value);

  const handleNameBlur = () => {
    setIsEditing(false);
    if (editedName !== item.name) {
      onItemUpdate({ ...item, name: editedName }); // Only update if name changed
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleNameBlur(); // Save on Enter key
  };

  return (
    <div
      className="position-absolute d-flex align-items-center rounded border border-primary bg-primary bg-opacity-10 p-1"
      style={{
        left,  // Dynamic positioning
        width,  // Dynamic width based on duration
        height: '26px',
        minWidth: '50px'  // Minimum width to remain visible
      }}
      title={`${item.name} (${formatDate(startDate)} - ${formatDate(endDate)})`}  // Tooltip with dates
    >
      {/* Conditional rendering for edit/view modes */}
      {isEditing ? (
        <input
          type="text"
          value={editedName}
          onChange={handleNameChange}
          onBlur={handleNameBlur}
          onKeyPress={handleKeyPress}
          autoFocus  // Focus automatically when editing
          className="form-control form-control-sm w-100 border-0 shadow-none p-0 bg-transparent text-primary"
        />
      ) : (
        <span
          onClick={handleNameClick}
          className="text-truncate w-100 text-primary"
          style={{ cursor: 'pointer' }}  // Show pointer to indicate clickable
        >
          {item.name}
        </span>
      )}
    </div>
  );
};

export default TimelineItem;