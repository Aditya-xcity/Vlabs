# This file acts as a Flask-based backend API that connects the frontend
# to the core chemistry reaction engine using file-based IPC.
#
# Name - ADITYA BHARDWAJ
# Section - D2
# Roll No - 08
# Course – B TECH
# Branch – CSE
#
# Description:
# This Flask application serves as a middleware between the frontend UI
# and the core reaction-processing script (main.py).
#
# Workflow:
# 1. The frontend sends a POST request to the /react endpoint with
#    two elements and their quantities in JSON format.
# 2. The backend validates the input data.
# 3. Input values are written to an IPC input file (input.txt).
# 4. The core reaction engine (main.py) is executed using subprocess.
# 5. The backend waits for the output file (output.txt) to be generated.
# 6. The reaction result is read from the output file and returned
#    to the frontend as a JSON response.
#
# Additional Features:
# - CORS is enabled to allow frontend-backend communication.
# - A /health endpoint is provided for server health checks.
# - The server is configured for local development with debug enabled.
#
# This design cleanly separates frontend logic, API handling,
# and core chemistry computation.

from flask import Flask, request, jsonify

from flask_cors import CORS
from flask import Flask

import os
import subprocess
import time

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Determine project root
BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BACKEND_DIR, '..'))
IPC_DIR = os.path.join(PROJECT_ROOT, 'ipc')
INPUT_FILE = os.path.join(IPC_DIR, 'input.txt')
OUTPUT_FILE = os.path.join(IPC_DIR, 'output.txt')
MAIN_PY = os.path.join(BACKEND_DIR, 'main.py')

@app.route('/react', methods=['POST'])
def react():
    """Handle reaction requests from frontend."""
    try:
        data = request.json
        el1 = data.get('el1')
        qty1 = data.get('qty1')
        el2 = data.get('el2')
        qty2 = data.get('qty2')
        
        # Validate input
        if not all([el1, qty1, el2, qty2]):
            return jsonify({'result': 'Error: Missing parameters'}), 400
        
        # Create IPC directory if it doesn't exist
        os.makedirs(IPC_DIR, exist_ok=True)
        
        # Write input to file
        with open(INPUT_FILE, 'w', encoding='utf-8') as f:
            f.write(f"{el1} {qty1} {el2} {qty2}")
        
        # Remove old output file if exists
        if os.path.exists(OUTPUT_FILE):
            os.remove(OUTPUT_FILE)
        
        # Run main.py backend
        subprocess.run(['python', MAIN_PY], check=True, cwd=PROJECT_ROOT)
        
        # Read result from output file
        result = "Error: Backend produced no output."
        for _ in range(20):
            if os.path.exists(OUTPUT_FILE):
                time.sleep(0.05)
                with open(OUTPUT_FILE, 'r', encoding='utf-8') as f:
                    result = f.read()
                break
            time.sleep(0.1)
        
        return jsonify({'result': result})
    
    except Exception as e:
        return jsonify({'result': f'Error: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    print("Starting VLabs Chemistry Backend Server...")
    print(f"Project Root: {PROJECT_ROOT}")
    print("Server running on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
