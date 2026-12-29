
from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)


CORS(app)

API_KEY = os.getenv("CURRENTS_API_KEY")


@app.route('/api/news', methods=['GET'])
def get_news():
    category = request.args.get('category', 'general')
    page = request.args.get('page', 1, type=int)
    url = "https://api.currentsapi.services/v1/search"
    params = {
        "keywords": category,
        "language": "en",
        "sortBy": "publishedAt",
        "page_number": page,
        "page_size": 12,
        "apiKey": API_KEY
    }

    try:

        response = requests.get(url, params=params, timeout=15)

        response.raise_for_status()

        data = response.json()

        return jsonify({
            "news": data.get("news", []),
            "totalResults": data.get("totalResults", 0),
            "page": page
        })

    except requests.RequestException as e:

        return jsonify({
            "error": "Unable to fetch news",
            "details": str(e)
        }), 502


if __name__ == '__main__':
    app.run(debug=True)
