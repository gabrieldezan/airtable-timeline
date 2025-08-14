import React from 'react';

/**
 * Component for timeline zoom controls
 * @param {Object} props - Component props
 * @param {number} props.zoomLevel - Current zoom level (0.5 to 3)
 * @param {function} props.onZoomChange - Callback when zoom level changes
 */
const TimelineControls = ({ zoomLevel, onZoomChange }) => {
  // Handler for zoom in action (increases zoom level by 0.1, max 3)
  const handleZoomIn = () => onZoomChange(Math.min(zoomLevel + 0.1, 3));

  // Handler for zoom out action (decreases zoom level by 0.1, min 0.5)
  const handleZoomOut = () => onZoomChange(Math.max(zoomLevel - 0.1, 0.5));

  return (
    <div className="d-flex justify-content-end mb-2">
      {/* Button group container */}
      <div className="btn-group">
        {/* Zoom out button */}
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={handleZoomOut}
          disabled={zoomLevel <= 0.5}  // Disable at minimum zoom
        >
          <i className="bi bi-zoom-out"></i>  {/* Bootstrap Icons zoom out icon */}
        </button>

        {/* Zoom in button */}
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={handleZoomIn}
          disabled={zoomLevel >= 3}  // Disable at maximum zoom
        >
          <i className="bi bi-zoom-in"></i>  {/* Bootstrap Icons zoom in icon */}
        </button>
      </div>
    </div>
  );
};

export default TimelineControls;