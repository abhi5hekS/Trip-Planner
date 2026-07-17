import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CreateTrip from './pages/CreateTrip';
import ItineraryView from './pages/ItineraryView';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreateTrip />} />
        <Route path="/itinerary" element={<ItineraryView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;