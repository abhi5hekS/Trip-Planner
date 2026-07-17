import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ItineraryView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { itineraryData, userPrompt } = location.state || { itineraryData: null, userPrompt: "" };
  
  const [trip, setTrip] = useState(itineraryData);
  const [expandedStops, setExpandedStops] = useState({});
  
  const [editingField, setEditingField] = useState(null);
  const [editValue, setEditValue] = useState("");

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <p className="text-slate-600 font-medium mb-4">No active timeline data found.</p>
        <button onClick={() => navigate('/')} className="px-4 py-2 bg-blue-600 text-white rounded-xl">Go Back</button>
      </div>
    );
  }

  const toggleExpand = (stopId) => {
    setExpandedStops(prev => ({ ...prev, [stopId]: !prev[stopId] }));
  };

  const handleDragEnd = (result, dayIndex) => {
    if (!result.destination) return;
    const sourceIdx = result.source.index;
    const destIdx = result.destination.index;

    const updatedItinerary = [...trip.itinerary];
    const targetDayStops = [...updatedItinerary[dayIndex].stops];
    
    const [movedStop] = targetDayStops.splice(sourceIdx, 1);
    targetDayStops.splice(destIdx, 0, movedStop);

    updatedItinerary[dayIndex].stops = targetDayStops;
    setTrip({ ...trip, itinerary: updatedItinerary });
  };

  const startEditing = (stopId, field, currentValue) => {
    setEditingField({ stopId, field });
    setEditValue(currentValue);
  };

  const saveEdit = (dayIdx, stopIdx) => {
    if (!editingField) return;
    
    const updatedItinerary = [...trip.itinerary];
    updatedItinerary[dayIdx].stops[stopIdx][editingField.field] = editValue;
    
    setTrip({ ...trip, itinerary: updatedItinerary });
    setEditingField(null);
  };

  // Key event listeners for instant Enter-key saving and Escape-key cancellation
  const handleKeyDown = (e, dayIdx, stopIdx) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevents line breaks on textareas/inputs
      saveEdit(dayIdx, stopIdx);
    } else if (e.key === 'Escape') {
      setEditingField(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50 text-slate-800">
      <Navbar />
      
      <main className="flex-1 w-full max-w-3xl mx-auto py-10 px-4 space-y-8">
        {/* Prompt Request panel box */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Your Original Request</h4>
          <p className="text-slate-700 font-bold text-s md:text-base border-l-4 border-blue-500 pl-4 bg-slate-50/50 py-3 rounded-r-xl">
            "{userPrompt || "Custom exploration route description."}"
          </p>
        </div>

        {/* Global Summary Badge Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-2xl text-white shadow-md">
          <span className="text-xs font-bold uppercase tracking-widest opacity-80">Destination Blueprint</span>
          <h2 className="text-3xl font-black mt-1">{trip.trip_metadata?.destination}</h2>
          <p className="text-sm font-medium mt-1 opacity-90">{trip.trip_metadata?.duration_days} Days Scheduled</p>
        </div>

        {/* Day Maps Loops */}
        <div className="space-y-8">
          {trip.itinerary?.map((dayPlan, dayIdx) => (
            <div key={dayPlan.day} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="bg-blue-50 text-blue-600 text-xs font-black px-2.5 py-1 rounded-md">DAY {dayPlan.day}</span>
                <h3 className="text-lg font-bold text-slate-900">{dayPlan.theme}</h3>
              </div>

              <DragDropContext onDragEnd={(res) => handleDragEnd(res, dayIdx)}>
                <Droppable droppableId={`droppable-day-${dayPlan.day}`}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-3">
                      {dayPlan.stops?.map((stop, stopIdx) => {
                        const isExpanded = !!expandedStops[stop.id];
                        
                        return (
                          <Draggable key={stop.id} draggableId={stop.id} index={stopIdx}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                className={`border rounded-xl transition-all ${
                                  snapshot.isDragging ? 'border-blue-400 bg-blue-50/30 shadow-md' : 'border-slate-100 bg-slate-50/50'
                                }`}
                              >
                                {/* Module Item Header Section */}
                                <div className="flex items-center justify-between p-4 gap-3">
                                  <div {...provided.dragHandleProps} className="text-slate-400 hover:text-slate-600 cursor-grab px-1 text-lg select-none">
                                    ☰
                                  </div>

                                  <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 flex-1">
                                      <span className="text-xs font-bold bg-slate-200 text-slate-700 h-5 w-5 rounded-full flex items-center justify-center shrink-0">
                                        {stopIdx + 1}
                                      </span>
                                      
                                      {/* Editable Activity Title Block */}
                                      {editingField?.stopId === stop.id && editingField?.field === 'activity' ? (
                                        <input
                                          type="text"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(dayIdx, stopIdx)}
                                          onKeyDown={(e) => handleKeyDown(e, dayIdx, stopIdx)}
                                          className="flex-1 px-2 py-0.5 text-base font-semibold text-slate-800 border-b-2 border-blue-500 bg-white focus:outline-none rounded"
                                          autoFocus
                                        />
                                      ) : (
                                        <h5 
                                          onClick={() => startEditing(stop.id, 'activity', stop.activity)}
                                          className="font-semibold text-sm md:text-base text-slate-800 cursor-pointer hover:bg-slate-200/50 px-2 py-0.5 rounded transition-colors flex-1"
                                          title="Click to edit activity"
                                        >
                                          {stop.activity}
                                        </h5>
                                      )}
                                    </div>

                                    {/* Editable Time Stamp Badge */}
                                    <div className="shrink-0">
                                      {editingField?.stopId === stop.id && editingField?.field === 'time' ? (
                                        <input
                                          type="text"
                                          value={editValue}
                                          onChange={(e) => setEditValue(e.target.value)}
                                          onBlur={() => saveEdit(dayIdx, stopIdx)}
                                          onKeyDown={(e) => handleKeyDown(e, dayIdx, stopIdx)}
                                          className="w-20 px-1.5 py-0.5 text-xs font-semibold text-blue-600 border-b-2 border-blue-500 bg-white focus:outline-none text-center rounded"
                                          autoFocus
                                        />
                                      ) : (
                                        <span 
                                          onClick={() => startEditing(stop.id, 'time', stop.time)}
                                          className="text-xs font-semibold text-blue-600 md:bg-white md:px-2.5 md:py-1 md:rounded-md md:border md:border-slate-100 cursor-pointer hover:bg-slate-200/50 px-2 py-1 rounded transition-colors inline-block"
                                          title="Click to edit time"
                                        >
                                          ⏰ {stop.time}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  <button 
                                    onClick={() => toggleExpand(stop.id)}
                                    className="text-xs font-bold text-slate-400 hover:text-blue-600 px-2 py-1 transition-colors shrink-0"
                                  >
                                    {isExpanded ? 'Hide ▲' : 'Details ▼'}
                                  </button>
                                </div>

                                {/* Expandable / Editable Note panel body drawer */}
                                {isExpanded && (
                                  <div className="pl-12 pr-4 pb-4 pt-1 animate-fade-in">
                                    <div className="flex items-start gap-2 bg-white p-3 rounded-xl border border-slate-100 shadow-inner">
                                      {/* Visual indicator arrow determining this is the sub-description */}
                                      <span className="text-slate-400 font-bold select-none text-base pt-0.5">
                                        ↳
                                      </span>
                                
                                      <div className="flex-1 text-sm text-slate-600 leading-relaxed">
                                        {editingField?.stopId === stop.id && editingField?.field === 'notes' ? (
                                          <textarea
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            onBlur={() => saveEdit(dayIdx, stopIdx)}
                                            onKeyDown={(e) => handleKeyDown(e, dayIdx, stopIdx)}
                                            className="w-full p-2 border border-blue-500 rounded-lg text-sm bg-white text-slate-600 focus:outline-none resize-y"
                                            rows="2"
                                            autoFocus
                                          />
                                        ) : (
                                          <p 
                                            onClick={() => startEditing(stop.id, 'notes', stop.notes)}
                                            className="cursor-pointer hover:bg-slate-50 px-2 py-1 rounded transition-colors w-full"
                                            title="Click to edit description notes"
                                          >
                                            {stop.notes || "Explore more"}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </Draggable>
                        );
                      })}
                      {provided.innerRef}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ItineraryView;