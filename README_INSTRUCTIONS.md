# TripWise AI - Intelligent Trip Planner

A full-stack application that helps users plan trips intelligently with weather forecasts, route mapping, and smart travel recommendations.

## Features

- **ChatBot Interface**: Conversational AI that understands travel queries
- **Route Mapping**: Visual route display with waypoints and distance/duration info
- **Weather Forecasts**: Real-time weather predictions for source, destination, and waypoints
- **Smart Recommendations**: Suggested restaurants, cafes, fuel stops, and accommodations
- **Trip Summary**: AI-generated decision reports with color-coded safety recommendations

## Tech Stack

**Frontend:**
- React + TypeScript + Vite
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide React for icons

**Backend:**
- Flask (Python)
- Flask-CORS for cross-origin requests

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Python 3.x
- Flask and Flask-CORS

### Installation

1. Install frontend dependencies:
```bash
npm install
```

2. Install Flask dependencies:
```bash
python3 -m pip install Flask Flask-CORS
```

### Running the Application

1. Start the Flask backend (in one terminal):
```bash
python3 api/app.py
```
The backend will run on http://localhost:5000

2. Start the React frontend (in another terminal):
```bash
npm run dev
```
The frontend will run on http://localhost:5173

### Using the Application

1. Open the application in your browser
2. Start chatting with the AI in the ChatBot tab
3. Example query: "I want to go from Nashik to Mumbai next weekend"
4. Explore other tabs to see:
   - Route map with waypoints
   - Weather forecasts along the route
   - Recommended stops and stays
   - Trip summary with safety recommendations

## Project Structure

```
project/
├── api/
│   └── app.py              # Flask backend API
├── src/
│   ├── components/
│   │   ├── ChatBot.tsx     # Chat interface
│   │   ├── RouteMap.tsx    # Route visualization
│   │   ├── Weather.tsx     # Weather forecasts
│   │   ├── StopsAndStays.tsx # Recommendations
│   │   └── Summary.tsx     # Trip summary
│   ├── App.tsx             # Main app with tab navigation
│   └── main.tsx            # Entry point
└── requirements.txt        # Python dependencies
```

## API Endpoints

### POST /api/plan_trip
Analyzes trip query and returns comprehensive trip data including route, weather, stops, and recommendations.

**Request Body:**
```json
{
  "query": "I want to go from Nashik to Mumbai next weekend"
}
```

**Response:**
```json
{
  "route": { ... },
  "weather": [ ... ],
  "advisories": [ ... ],
  "stops": [ ... ],
  "stays": [ ... ],
  "summary": { ... }
}
```

### GET /api/health
Health check endpoint to verify backend status.

## Future Enhancements

- Real Google Maps API integration
- Real-time weather API integration
- User authentication and trip history
- Route optimization based on traffic
- Voice input support
- Mobile app version
