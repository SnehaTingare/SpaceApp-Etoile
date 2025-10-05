import os
import google.generativeai as genai
from dotenv import load_dotenv

def list_available_models():
    """
    Connects to the API and lists all models available to the configured key
    that support the 'generateContent' method.
    """
    try:
        load_dotenv()
        api_key = "AIzaSyClYBlc5HTEQFq6vxxdEX7-DjuaBPx9ZgI"

        if not api_key:
            print("🔴 ERROR: Could not find GEMINI_API_KEY in your .env file.")
            return

        genai.configure(api_key=api_key)

        print("✅ API Key configured. Fetching available models...")
        print("-" * 30)

        found_models = False
        # List all models and filter for the ones that can generate content
        for model in genai.list_models():
            if 'generateContent' in model.supported_generation_methods:
                print(f"➡️ {model.name}")
                found_models = True

        if not found_models:
            print("\n⚠️ No models were found for your API key.")
            print("This is the root of the problem. Please see the instructions below.")

        print("-" * 30)

    except Exception as e:
        print("\n--- An Error Occurred During Setup ---")
        print(f"🔴 ERROR: {e}")
        print("\nThis almost certainly means the API is not enabled in your Google Cloud project.")

if __name__ == "__main__":
    list_available_models()