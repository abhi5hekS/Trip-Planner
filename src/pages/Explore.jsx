import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const POPULAR_DESTINATIONS = [
  {
    id: "exp_rome",
    destination: "Rome, Italy",
    image: "🏛️",
    duration_days: 3,
    description: "Journey through time in the heart of the Roman Empire, featuring classical ruins, Renaissance architecture, and incredible culinary paths.",
    popular_places: ["Colosseum", "Vatican Museums", "Trevi Fountain", "Roman Forum"],
    itineraryData: {
      trip_metadata: { destination: "Rome, Italy", duration_days: 3 },
      itinerary: [
        {
          day: 1,
          theme: "Ancient Roman Heritage",
          stops: [
            { id: "rome_1", time: "09:00", activity: "Colosseum Guided Tour", notes: "Explore the legendary amphitheater where gladiators clashed." },
            { id: "rome_2", time: "13:00", activity: "Lunch at Roman Forum Trattoria", notes: "Enjoy local pasta specialties like Cacio e Pepe." },
            { id: "rome_3", time: "15:00", activity: "Walk through the Roman Forum & Palatine Hill", notes: "Stroll through the political hub of ancient ancient Rome." }
          ]
        },
        {
          day: 2,
          theme: "Vatican Splendors & Baroque Squares",
          stops: [
            { id: "rome_4", time: "09:30", activity: "Vatican Museums & Sistine Chapel", notes: "Admire Michelangelo's masterpiece ceiling panels." },
            { id: "rome_5", time: "16:00", activity: "Trevi Fountain & Pantheon Walk", notes: "Toss a coin into the fountain and look up into the Pantheon's famous oculus." }
          ]
        },
        {
          day: 3,
          theme: "Trastevere Vibe & Local Food",
          stops: [
            { id: "rome_6", time: "11:00", activity: "Borghese Gallery Gardens", notes: "Stroll through gorgeous villa landscapes and view Bernini sculptures." },
            { id: "rome_7", time: "18:00", activity: "Trastevere Walking Food Tour", notes: "Sample authentic Roman street food, suppli, and artisan gelato." }
          ]
        }
      ]
    }
  },
  {
    id: "exp_tokyo",
    destination: "Tokyo, Japan",
    image: "🗼",
    duration_days: 2,
    description: "Experience the ultimate crossroad of ultra-modern neon skyscrapers and ancient, serene Shinto shrines.",
    popular_places: ["Shibuya Crossing", "Senso-ji Temple", "Tokyo Skytree", "Meiji Shrine"],
    itineraryData: {
      trip_metadata: { destination: "Tokyo, Japan", duration_days: 2 },
      itinerary: [
        {
          day: 1,
          theme: "Tradition Meets Pop Culture",
          stops: [
            { id: "tokyo_1", time: "09:00", activity: "Asakusa Senso-ji Temple", notes: "Tokyo's oldest and most iconic Buddhist temple structure." },
            { id: "tokyo_2", time: "14:00", activity: "Akihabara Electric Town", notes: "Immerse yourself in gaming culture, electronics shops, and anime hubs." },
            { id: "tokyo_3", time: "19:00", activity: "Shinjuku Omoide Yokocho", notes: "Dine on delicious yakitori skewers down historic narrow alleyways." }
          ]
        },
        {
          day: 2,
          theme: "Modern Icons & Scenic Parks",
          stops: [
            { id: "tokyo_4", time: "10:00", activity: "Meiji Shrine & Yoyogi Park", notes: "A forested sanctuary situated right in the center of bustling Tokyo." },
            { id: "tokyo_5", time: "15:00", activity: "Shibuya Crossing & Shopping", notes: "Walk across the busiest pedestrian crossing intersection on earth." }
          ]
        }
      ]
    }
  },
  {
    id: "exp_paris",
    destination: "Paris, France",
    image: "🏰",
    duration_days: 2,
    description: "Immerse yourself in world-class art, charming sidewalk bistros, and iconic architectural marvels along the Seine.",
    popular_places: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral", "Montmartre"],
    itineraryData: {
      trip_metadata: { destination: "Paris, France", duration_days: 2 },
      itinerary: [
        {
          day: 1,
          theme: "Artistic Masterpieces & Landmarks",
          stops: [
            { id: "paris_1", time: "09:00", activity: "The Louvre Museum Tour", notes: "See the Mona Lisa, Winged Victory, and thousands of historic artifacts." },
            { id: "paris_2", time: "14:30", activity: "Tuileries Garden Walk", notes: "Relax next to classical fountains while grabbing a fresh pain au chocolat." },
            { id: "paris_3", time: "19:30", activity: "Eiffel Tower Sunset Summit", notes: "Watch Paris light up from the highest vantage point in the city." }
          ]
        },
        {
          day: 2,
          theme: "Bohemian Hills & River Views",
          stops: [
            { id: "paris_4", time: "10:00", activity: "Montmartre & Sacré-Cœur", notes: "Explore the vintage cobblestone streets where Picasso and Van Gogh painted." },
            { id: "paris_5", time: "16:00", activity: "Seine River Cruise", notes: "Relax on a glass-topped boat viewing historic monuments from the water." }
          ]
        }
      ]
    }
  }
];

const Explore = () => {
  const navigate = useNavigate();

  // Launches the pre-made custom itinerary directly into the active dashboard context
  const loadFeaturedItinerary = (dest) => {
    navigate('/itinerary', {
      state: {
        itineraryData: dest.itineraryData,
        userPrompt: `Curated Explorer Choice Route: ${dest.destination}`
      }
    });
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-800 antialiased">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto py-10 px-4 space-y-8">
        {/* Page Hero Header */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Explore Featured Plans</h2>
          <p className="text-slate-500 text-sm max-w-xl">
            Jumpstart your journey instantly with curated routes featuring historical hotspots, hidden activities, and iconic landmarks.
          </p>
        </div>

        {/* Dynamic Static Travel Cards Grid Layout */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POPULAR_DESTINATIONS.map((dest) => (
            <div 
              key={dest.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Top Banner Block */}
                <div className="bg-slate-900/5 p-6 text-4xl flex items-center justify-center h-28 border-b border-slate-100 bg-gradient-to-br from-blue-50 to-indigo-50">
                  {dest.image}
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-lg text-slate-900">{dest.destination}</h3>
                    <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md shrink-0">
                      ⏱️ {dest.duration_days} Days
                    </span>
                  </div>

                  <p className="text-sm text-slate-500 leading-relaxed">
                    {dest.description}
                  </p>

                  {/* Highlights Tags Area */}
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Top Places to Visit</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.popular_places.map((place, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg"
                        >
                          {place}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Footer Panel */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => loadFeaturedItinerary(dest)}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-colors shadow-sm"
                >
                  Launch Sample Plan ➔
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Explore;