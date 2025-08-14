import React from 'react';
import { parseDate, daysBetween } from '../utils/dateUtils';

/**
 * Timeline header component showing months and days
 * @param {Object} props - Component props
 * @param {Date} props.minDate - Earliest date in timeline
 * @param {Date} props.maxDate - Latest date in timeline
 * @param {number} props.totalDays - Total days between min and max date
 * @param {number} props.zoomLevel - Current zoom level of the timeline
 */
const TimelineHeader = ({ minDate, maxDate, totalDays, zoomLevel }) => {
  // Generate array of all individual days in the timeline range
  const days = [];
  const currentDate = new Date(minDate);
  const endDate = new Date(maxDate);

  while (currentDate <= endDate) {
    days.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Generate array of all months in the timeline range
  const months = [];
  let currentMonth = new Date(minDate);
  currentMonth.setDate(1); // Start from first day of month

  while (currentMonth <= endDate) {
    months.push(new Date(currentMonth));
    currentMonth = new Date(currentMonth);
    currentMonth.setMonth(currentMonth.getMonth() + 1); // Move to next month
  }

  return (
    <div
      className="position-relative bg-light"
      style={{ width: `${totalDays * zoomLevel}%` }} // Scale width based on zoom
    >
      {/* Month header section */}
      <div className="position-absolute top-0 w-100 d-flex" style={{ height: '30px' }}>
        {months.map((month, index) => {
          const daysFromStart = daysBetween(minDate, month);
          const left = `${(daysFromStart / totalDays) * 100 * zoomLevel}%`; // Position calculation

          return (
            <div
              key={`month-${index}`}
              className="position-absolute text-center border-start ps-1"
              style={{ left }}
            >
              <strong>{month.toLocaleString('default', { month: 'short' })}</strong>
              <br />
              {month.getFullYear()}
            </div>
          );
        })}
      </div>

      {/* Day header section */}
      <div className="position-absolute bottom-0 w-100 d-flex" style={{ height: '30px' }}>
        {days.map((day, index) => {
          const isWeekend = day.getDay() === 0 || day.getDay() === 6;
          const isFirstOfMonth = day.getDate() === 1;

          return (
            <div
              key={`day-${index}`}
              className={`position-absolute text-center border-start ${isWeekend ? 'bg-light' : '' // Highlight weekends
                } ${isFirstOfMonth ? 'fw-bold' : '' // Bold first day of month
                }`}
              style={{
                left: `${(index / totalDays) * 100 * zoomLevel}%`, // Position calculation
                width: `${(1 / totalDays) * 100 * zoomLevel}%` // Width calculation
              }}
            >
              {day.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineHeader;