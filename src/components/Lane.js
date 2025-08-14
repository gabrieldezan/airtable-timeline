import React from 'react';
import TimelineItem from './TimelineItem';

/**
 * Component representing a single lane/row in the timeline
 * @param {Object} props - Component props
 * @param {Array} props.items - Array of timeline items to display in this lane
 * @param {Date} props.minDate - Earliest date in the timeline (reference for positioning)
 * @param {number} props.totalDays - Total days span of the timeline
 * @param {Function} props.onItemUpdate - Callback when an item is updated
 * @param {number} props.zoomLevel - Current zoom level of the timeline
 */
const Lane = ({ items, minDate, totalDays, onItemUpdate, zoomLevel }) => {
  return (
    <div 
      className="position-relative m-2 border-bottom"  // Basic styling and layout
      style={{ 
        height: '36px',  // Fixed lane height
        width: `${totalDays * zoomLevel}%`,  // Dynamic width based on zoom
        minWidth: '100%'  // Ensure lane takes full width when zoomed out
      }}
    >
      {/* Render each timeline item in this lane */}
      {items.map(item => (
        <TimelineItem
          key={item.id}  // Unique key for React reconciliation
          item={item}  // The timeline item data
          minDate={minDate}  // Reference date for positioning
          totalDays={totalDays}  // Total timeline duration
          onItemUpdate={onItemUpdate}  // Update callback
          zoomLevel={zoomLevel}  // Current zoom level
        />
      ))}
    </div>
  );
};

export default Lane;