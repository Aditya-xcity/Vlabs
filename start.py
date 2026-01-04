# Question:
# This file is responsible for starting and managing both the backend
# and frontend servers of the VLabs Chemistry project.
#
# Name - ADITYA BHARDWAJ
# Section - D2
# Roll No - 08
# Course – B TECH
# Branch – CSE
#
# Description:
# This script acts as a single-entry launcher for the complete application.
#
# Working:
# 1. Locates the backend Flask server and frontend HTTP server scripts.
# 2. Starts the backend server (Flask API) as a subprocess.
# 3. Starts the frontend server (static HTTP server) as a subprocess.
# 4. Displays useful status messages and access URLs in the terminal.
# 5. Automatically opens the frontend application in the default browser.
# 6. Keeps both servers running until the user interrupts execution.
# 7. Gracefully terminates both servers on exit or error.
#
# This approach simplifies development and execution by allowing
# the entire system to be started using a single command.

import subprocess
import os
import sys
import time
import webbrowser

def start_servers():
    """Start both backend and frontend servers."""
    project_root = os.path.dirname(os.path.abspath(__file__))
    backend_server = os.path.join(project_root, 'backend', 'server.py')
    frontend_server = os.path.join(project_root, 'frontend', 'serve.py')
    
    print("=" * 60)
    print("         VLabs Chemistry - Starting Servers")
    print("=" * 60)
    print()
    
    try:
        # Start backend server
        print(" Starting Backend Server (Flask)...")
        backend_process = subprocess.Popen(
            [sys.executable, backend_server],
            cwd=project_root
        )
        time.sleep(2)  # Give backend time to start
        
        # Start frontend server
        print(" Starting Frontend Server (HTTP)...")
        frontend_process = subprocess.Popen(
            [sys.executable, frontend_server],
            cwd=project_root
        )
        time.sleep(1)
        
        print()
        print("=" * 60)
        print(" Both servers are running!")
        print("=" * 60)
        print()
        print(" Backend API:  http://localhost:5000")
        print(" Frontend App: http://localhost:8000")
        print()
        print("Opening browser in 2 seconds...")
        print()
        print("Press Ctrl+C to stop both servers")
        print("=" * 60)
        
        # Open browser
        time.sleep(2)
        webbrowser.open('http://localhost:8000')
        
        # Keep running until interrupted
        backend_process.wait()
        
    except KeyboardInterrupt:
        print("\n\n Stopping servers...")
        backend_process.terminate()
        frontend_process.terminate()
        print("✅ Servers stopped successfully!")
        
    except Exception as e:
        print(f"\n Error: {e}")
        if 'backend_process' in locals():
            backend_process.terminate()
        if 'frontend_process' in locals():
            frontend_process.terminate()

if __name__ == "__main__":
    start_servers()
