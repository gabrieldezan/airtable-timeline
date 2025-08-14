/**
 * Assigns timeline items to lanes (rows) to avoid visual overlaps
 * @param {Array} items - Array of timeline items with start/end dates
 * @returns {Array} Processed items with lane assignment
 */
const assignLanes = (items) => {
  // Convert date strings to Date objects for easier comparison
  const processedItems = items.map(item => ({
    ...item,
    startDate: new Date(item.start),
    endDate: new Date(item.end),
  }));

  // Sort items chronologically by start date
  processedItems.sort((a, b) => a.startDate - b.startDate);

  // Array to store lanes (each lane is an array of non-overlapping items)
  const lanes = [];

  processedItems.forEach(item => {
    let laneIndex = 0;

    // Find the first available lane that doesn't have overlapping items
    while (laneIndex < lanes.length) {
      const lane = lanes[laneIndex];
      const hasCollision = lane.some(existingItem =>
        item.startDate <= existingItem.endDate && // Check if item starts before existing ends
        item.endDate >= existingItem.startDate    // Check if item ends after existing starts
      );

      if (!hasCollision) break; // Found non-conflicting lane
      laneIndex++; // Try next lane
    }

    // If no existing lane can accommodate the item, create a new lane
    if (laneIndex >= lanes.length) {
      lanes.push([]);
    }

    // Add item to the selected lane and store lane index on the item
    lanes[laneIndex].push(item);
    item.lane = laneIndex; // Assign lane number to the item
  });

  // Return processed items with lane assignments
  return processedItems;
};

export default assignLanes;