import React, { useState } from 'react';
import Timeline from './components/Timeline';
import timelineItems from './timelineItems';

function App() {
  // State for storing timeline items, initialized with imported timelineItems
  const [items, setItems] = useState(timelineItems);
  
  // State for zoom level of the timeline, initialized to 1 (100%)
  const [zoomLevel, setZoomLevel] = useState(1);

  // Handler function to update a specific timeline item
  const handleItemUpdate = (updatedItem) => {
    setItems(items.map(item =>
      item.id === updatedItem.id ? updatedItem : item  // Replace only the updated item
    ));
  };

  return (
    <div className="container-fluid mt-4">
      {/* Main title and subtitle */}
      <h1 className="text-center">Airtable timeline</h1>
      <h4 className="text-center mb-4">Gabriel Dezan</h4>
      
      {/* Timeline component with all necessary props */}
      <Timeline
        items={items}                   // Pass the timeline items data
        onItemUpdate={handleItemUpdate} // Pass the update handler
        zoomLevel={zoomLevel}           // Current zoom level
        onZoomChange={setZoomLevel}     // Zoom level setter function
      />
    </div>
  );
}

export default App;