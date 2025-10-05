import os
import json
import requests
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import google.generativeai as genai
from geopy.geocoders import Nominatim

# --- SETUP ---
# Load environment variables from .env file for API keys
load_dotenv()

# Configure the Flask app
app = Flask(__name__)

# Configure CORS using the Flask-CORS extension
CORS(app, origins="http://localhost:5173")

# Configure the Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file. Please add it.")
genai.configure(api_key=GEMINI_API_KEY)

# Configure Tomorrow.io API
TOMORROW_IO_API_KEY = os.getenv("TOMORROW_IO_API_KEY")
if not TOMORROW_IO_API_KEY:
    raise ValueError("TOMORROW_IO_API_KEY not found in .env file. Please add it.")

# Initialize Geopy for converting location names to coordinates
geolocator = Nominatim(user_agent="tripwise_ai_app")


# --- HELPER FUNCTIONS ---

def get_location_coords(location_name):
    """Converts a location name (e.g., 'Mumbai') to latitude and longitude."""
    try:
        location = geolocator.geocode(location_name)
        if location:
            return {"lat": location.latitude, "lon": location.longitude}
    except Exception as e:
        print(f"Error getting coordinates for {location_name}: {e}")
    return None

def get_weather_data(lat, lon):
    """Fetches real-time weather data from Tomorrow.io API."""
    try:
        url = f"https://api.tomorrow.io/v4/weather/realtime?location={lat},{lon}&apikey={TOMORROW_IO_API_KEY}"
        response = requests.get(url)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching weather data: {e}")
        return None

def format_weather_for_frontend(weather_json, location_name):
    """Formats the raw weather data into the structure the frontend expects."""
    if not weather_json or 'data' not in weather_json:
        return {
            'location': location_name, 'condition': 'N/A', 'temperature': 'N/A',
            'icon': '❓', 'humidity': 'N/A'
        }
    
    data = weather_json['data']['values']
    weather_codes = {
        1000: ("Clear", "☀️"), 1001: ("Cloudy", "☁️"), 1100: ("Mostly Clear", "🌤️"),
        1101: ("Partly Cloudy", "⛅"), 1102: ("Mostly Cloudy", "🌥️"), 4000: ("Drizzle", "🌦️"),
        4001: ("Rain", "🌧️"), 4200: ("Light Rain", "🌦️"), 4201: ("Heavy Rain", "⛈️"),
        5000: ("Snow", "❄️"), 8000: ("Thunderstorm", "⚡")
    }
    condition_code = data.get('weatherCode')
    condition, icon = weather_codes.get(condition_code, ("N/A", "❓"))
    
    return {
        'location': location_name,
        'condition': condition,
        'temperature': f"{int(data.get('temperature', 0))}°C",
        'icon': icon,
        'humidity': f"{int(data.get('humidity', 0))}%"
    }

# --- MAIN API ENDPOINT ---

@app.route('/api/plan_trip', methods=['POST'])
def plan_trip():
    user_query = request.get_json().get('query', '')
    if not user_query:
        return jsonify({"error": "Query cannot be empty"}), 400

    try:
        # === PHASE 1: Use Gemini to extract structured data from the user query ===
        extraction_model = genai.GenerativeModel('gemini-2.5-pro')
        extraction_prompt = f"""
            Extract the origin, destination, and up to one major intermediate waypoint from the following user query.
            Return the response as a JSON object with the keys "from", "to", and "waypoints" (which should be a list).

            User Query: "{user_query}"

            JSON Response:
        """
        response = extraction_model.generate_content(extraction_prompt)
        cleaned_json_string = response.text.strip().replace("```json", "").replace("```", "")
        route_info = json.loads(cleaned_json_string)

        origin = route_info.get("from")
        destination = route_info.get("to")
        waypoints = route_info.get("waypoints", [])

        if not origin or not destination:
            return jsonify({"error": "Could not determine origin and destination from the query."}), 400

        # === PHASE 2: Gather real-world data (Coordinates & Weather) ===
        locations_to_check = [origin] + waypoints + [destination]
        weather_reports = []
        for location_name in locations_to_check:
            coords = get_location_coords(location_name)
            if coords:
                raw_weather = get_weather_data(coords['lat'], coords['lon'])
                formatted_weather = format_weather_for_frontend(raw_weather, location_name)
                weather_reports.append(formatted_weather)
            else:
                weather_reports.append(format_weather_for_frontend(None, location_name))

        # === PHASE 3: Use Gemini again for creative generation and analysis ===
        generation_model = genai.GenerativeModel('gemini-pro-latest')
        generation_prompt = f"""
            You are TripWise AI, an expert trip planner. Your task is to create a comprehensive trip plan based on the provided route and weather data.

            **Trip Details:**
            - **Origin:** {origin}
            - **Destination:** {destination}
            - **Weather along the route:** {json.dumps(weather_reports, indent=2)}

            **Your Task:**
            Generate a JSON object with the following structure. Do not include any text or markdown formatting outside of the JSON object itself.

            {{
                "route": {{"distance": "<Estimated distance in km>", "duration": "<Estimated duration>"}},
                "advisories": [{{"type": "<'weather' or 'traffic'>", "severity": "<'low', 'medium', or 'high'>", "message": "<A brief advisory>"}}],
                "stops": [{{"name": "<Name of a stop>", "type": "<'restaurant', 'cafe', or 'fuel'>", "rating": <Rating out of 5>, "description": "<Short description>", "location": "<City or area>"}}],
                "stays": [{{"name": "<Name of a hotel>", "rating": <Rating out of 5>, "price": "<Price per night>", "description": "<Short description>"}}],
                "summary": {{
                    "status": "<'safe' or 'caution'>",
                    "recommendation": "<Short recommendation>",
                    "message": "<A 2-3 sentence summary for the chatbot>",
                    "tips": ["<Helpful tip 1>", "<Helpful tip 2>"]
                }}
            }}
        """

        generation_config = genai.types.GenerationConfig(response_mime_type="application/json")
        response = generation_model.generate_content(generation_prompt, generation_config=generation_config)
        generated_data = json.loads(response.text)

        # === PHASE 4: Assemble the final response for the frontend ===
        final_trip_data = {
            'query': user_query,
            'route': {
                'from': origin,
                'to': destination,
                'distance': generated_data['route']['distance'],
                'duration': generated_data['route']['duration'],
                'waypoints': waypoints
            },
            'weather': weather_reports,
            'advisories': generated_data['advisories'],
            'stops': generated_data['stops'],
            'stays': generated_data['stays'],
            'summary': generated_data['summary']
        }

        return jsonify(final_trip_data)

    except json.JSONDecodeError:
        return jsonify({"error": "Failed to parse data from AI model. Please try again."}), 500
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return jsonify({"error": "An internal server error occurred."}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint to confirm the server is running."""
    return jsonify({'status': 'ok', 'message': 'TripWise AI Backend is running'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)