import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MyTrips = () => {
  const navigate = useNavigate();
  const [savedTrips, setSavedTrips] = useState([]);

  // Fetch all history blocks from local storage on mount
  useEffect(() => {
    const trips = JSON.parse(localStorage.getItem('my_saved_trips')) || [];
    setSavedTrips(trips);
  }, []);

  // Clear a single history context node card
  const handleDeleteTrip = (e, id) => {
    e.stopPropagation(); // Prevents navigating to the trip when clicking delete
    const updatedTrips = savedTrips.filter(trip => trip.id !== id);
    localStorage.setItem('my_saved_trips', JSON.stringify(updatedTrips));
    setSavedTrips(updatedTrips);
  };

  // Routes cleanly into the layout with the historical snapshot data state
  const handleViewTrip = (trip) => {
    navigate('/itinerary', { 
      state: { 
        itineraryData: trip.itineraryData, 
        userPrompt: trip.userPrompt 
      } 
    });
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-800 antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-4xl mx-auto py-10 px-4 space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">My Saved Blueprints</h2>
          <p className="text-slate-500 text-sm mt-1">Review, manage, and revisit your locally cached generated explorations.</p>
        </div>

        {savedTrips.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm space-y-4">
            <div className="text-4xl">🗺️</div>
            <p className="text-slate-500 font-medium">You haven't generated any dynamic travel plans yet.</p>
            <button 
              onClick={() => navigate('/')} 
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-colors"
            >
              Plan Your First Trip
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {savedTrips.map((trip) => (
              <div 
                key={trip.id}
                onClick={() => handleViewTrip(trip)}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                      🗓️ {trip.dateCreated}
                    </span>
                    <button
                      onClick={(e) => handleDeleteTrip(e, trip.id)}
                      className="text-slate-300 hover:text-rose-500 p-1 transition-colors text-sm rounded font-bold"
                      title="Delete trip history record"
                    >
                      ✕
                    </button>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {trip.itineraryData?.trip_metadata?.destination || "Custom Exploration"}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {trip.itineraryData?.trip_metadata?.duration_days || 0} Days Generated
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 italic bg-slate-50 p-3 rounded-xl border-l-2 border-blue-400 line-clamp-2">
                    "{trip.userPrompt}"
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-50 flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
                  View Full Dashboard Timeline ➔
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MyTrips;