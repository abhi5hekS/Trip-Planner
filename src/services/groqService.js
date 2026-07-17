const GROQ_KEY = import.meta.env?.VITE_GROQ_API_KEY || process.env?.REACT_APP_GROQ_API_KEY || "YOUR_GROQ_API_KEY_HERE";

const EXPECTED_STRUCTURE = {
  trip_metadata: { destination: "String", duration_days: 0 },
  itinerary: [
    {
      day: 1,
      theme: "String description of the day's theme",
      stops: [
        { id: "stop_001", time: "14:00", activity: "Activity Name", notes: "Complete descriptive detail" }
      ]
    }
  ]
};

export const generateItinerary = async (description) => {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content: `You are an expert travel assistant. Generate a highly detailed travel itinerary based on the user's prompt. 
          You MUST respond ONLY with a raw JSON object that precisely maps to this structural format, with zero extra text:
          ${JSON.stringify(EXPECTED_STRUCTURE)}`
        },
        {
          role: "user",
          content: `Plan a trip matching these details: "${description}"`
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`Groq API responded with status ${response.status}`);
  }

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
};