# Question:
# This file starts a lightweight HTTP server to serve the frontend
# files of the VLabs Chemistry project.
#
# Name - ADITYA BHARDWAJ
# Section - D2
# Roll No - 08
# Course – B TECH
# Branch – CSE
#
# Description:
# This script uses Python’s built-in http.server module to host
# static frontend files such as HTML, CSS, and JavaScript.
#
# Working:
# 1. Changes the current working directory to the frontend folder.
# 2. Starts a local HTTP server on port 8000.
# 3. Serves files using SimpleHTTPRequestHandler.
# 4. Allows the frontend to be accessed in a browser at:
#    http://localhost:8000
#
# This approach avoids the need for external web servers and is
# ideal for local development and testing.



import http.server
import socketserver
import os

# Change to the frontend directory
os.chdir(os.path.dirname(os.path.abspath(__file__)))

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

print(f"Starting Frontend Server on http://localhost:{PORT}")
print(f"Serving files from: {os.getcwd()}")
print("\nPress Ctrl+C to stop the server\n")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    httpd.serve_forever()
