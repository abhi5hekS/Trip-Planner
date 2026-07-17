import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { generateItinerary } from '../services/groqService';

const CreateTrip = () => {
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    setError('');

    try {
      const data = await generateItinerary(description);

      // Create a clean payload structure matching what your MyTrips dashboard expects
      const newTrip = {
        id: `trip_${Date.now()}`, // Unique identity string
        dateCreated: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        userPrompt: description,
        itineraryData: data
      };

      // Retrieve previous session arrays, inject the new card, and overwrite back to localStorage
      const existingTrips = JSON.parse(localStorage.getItem('my_saved_trips')) || [];
      existingTrips.unshift(newTrip); // Adds the newest trip immediately to the top of your list
      localStorage.setItem('my_saved_trips', JSON.stringify(existingTrips));

      // Seamlessly pass data into React Router history stack state
      navigate('/itinerary', { state: { itineraryData: data, userPrompt: description } });
    } catch (err) {
      console.error(err);
      setError('Failed to reach Groq. Check your API key entry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-800 m-0 p-0">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Where to next?</h2>
          <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto">Describe your trip, and we will move to your timeline room.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., A 3-day history trip around Rome..."
              className="w-full p-4 rounded-xl border border-slate-200 text-base resize-none min-h-[120px] focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              rows="4"
              required
            />
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
            <button
              type="submit"
              disabled={isSubmitting || !description.trim()}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all disabled:bg-blue-300"
            >
              {isSubmitting ? 'Building your room...' : 'Plan My Trip'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CreateTrip;