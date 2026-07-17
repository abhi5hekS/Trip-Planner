import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CreateTrip from './pages/CreateTrip';
import ItineraryView from './pages/ItineraryView';
import MyTrips from './pages/MyTrips';
import Explore from './pages/Explore';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreateTrip />} />
        <Route path="/itinerary" element={<ItineraryView />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/explore" element={<Explore />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;