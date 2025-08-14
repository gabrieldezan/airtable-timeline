import React from 'react';
import TimelineHeader from './TimelineHeader';
import Lane from './Lane';
import TimelineControls from './TimelineControls';
import assignLanes from '../utils/assignLanes';
import { parseDate, getDateRange } from '../utils/dateUtils';

/**
 * Main Timeline component that renders a horizontal timeline with multiple lanes
 * @param {Object} props - Component props
 * @param {Array} props.items - Array of timeline items to display
 * @param {Function} props.onItemUpdate - Callback for when an item is updated
 * @param {Number} props.zoomLevel - Current zoom level of the timeline
 * @param {Function} props.onZoomChange - Callback to change zoom level
 */
const Timeline = ({ items, onItemUpdate, zoomLevel, onZoomChange }) => {
  // Assign items to specific lanes (rows) for display
  const processedItems = assignLanes(items);

  // Calculate the date range of all items
  const { minDate, maxDate } = getDateRange(items);

  // Calculate total days between min and max dates
  const totalDays = Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) + 1;

  // Organize items by their assigned lanes
  const lanes = {};
  processedItems.forEach(item => {
    if (!lanes[item.lane]) {
      lanes[item.lane] = [];
    }
    lanes[item.lane].push(item);
  });

  return (
    <div className="border rounded bg-white p-3">
      {/* Timeline zoom controls */}
      <TimelineControls
        zoomLevel={zoomLevel}
        onZoomChange={onZoomChange}
      />

      {/* Scrollable timeline area */}
      <div className="overflow-auto">
        {/* Fixed header showing date range */}
        <div className="position-relative" style={{ height: '60px' }}>
          <TimelineHeader
            minDate={minDate}
            maxDate={maxDate}
            totalDays={totalDays}
            zoomLevel={zoomLevel}
          />
        </div>

        {/* Render each lane with its items */}
        <div className="mt-1">
          {Object.keys(lanes).map(laneId => (
            <Lane
              key={laneId}
              items={lanes[laneId]}
              minDate={minDate}
              totalDays={totalDays}
              onItemUpdate={onItemUpdate}
              zoomLevel={zoomLevel}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;