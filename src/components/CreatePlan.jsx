import React, { useState } from 'react';
// import axios from 'axios';

const CreateTrip = () => {
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    try {
      // await axios.post('/api/trips', { description });
      console.log('Trip Data Submitted:', description);
      setDescription('');
    } catch (error) {
      console.error('Error creating trip:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-800 m-0 p-0 box-border">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 w-full bg-white border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✈️</span>
          <span className="text-xl font-bold tracking-tight text-blue-600">Trip Planner</span>
        </div>
        <div className="flex gap-6">
          <a href="#explore" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Explore</a>
          <a href="#my-trips" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">My Trips</a>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 w-full">
        <div className="w-full max-w-xl bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
            Where to next?
          </h2>
          <p className="text-slate-500 text-sm md:text-base mb-8 max-w-sm mx-auto">
            Describe your dream vacation, and let's map out the perfect itinerary.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Optimized Input Container */}
            <div className="relative text-left">
              <label 
                htmlFor="trip-description" 
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1"
              >
                Trip Details
              </label>
              <textarea
                id="trip-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., A 5-day solo backpacking trip through Japan focusing on street food and ancient temples..."
                maxLength={500}
                className="w-full p-4 pb-10 rounded-xl border border-slate-200 text-base bg-slate-50/50 
                  placeholder:text-slate-400 text-slate-800 resize-none min-h-[140px] transition-all duration-200
                  focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                rows="4"
                required
              />
              {/* Dynamic character counter inside the input block */}
              <div className="absolute bottom-3 right-4 text-xs font-medium text-slate-400 pointer-events-none">
                {description.length}/500
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !description.trim()}
              className={`w-full py-3.5 px-6 rounded-xl text-white font-semibold text-base transition-all duration-200
                ${isSubmitting || !description.trim() 
                  ? 'bg-blue-300 cursor-not-allowed opacity-80' 
                  : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20'
                }`}
            >
              {isSubmitting ? 'Planning your route...' : 'Plan My Trip'}
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-5 bg-white border-t border-slate-100 text-center">
        <p className="text-xs md:text-sm text-slate-400 font-medium tracking-wide">
          Made by Abhishek
        </p>
      </footer>
    </div>
  );
};

export default CreateTrip;