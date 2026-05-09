from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import datetime
import os

app = Flask(__name__)
CORS(app) # Allow frontend to communicate with backend

DB_PATH = 'leads.db'

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS leads 
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                  timestamp TEXT, name TEXT, email TEXT, website TEXT, message TEXT, type TEXT)''')
    conn.commit()
    conn.close()

@app.route('/api/leads', methods=['POST'])
def save_lead():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    website = data.get('website', '')
    message = data.get('message', '')
    lead_type = data.get('type', 'Contact Form')
    
    timestamp = datetime.datetime.now().isoformat()
    
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("INSERT INTO leads (timestamp, name, email, website, message, type) VALUES (?, ?, ?, ?, ?, ?)",
              (timestamp, name, email, website, message, lead_type))
    conn.commit()
    conn.close()
    
    print(f"New lead received: {name} ({email})")
    return jsonify({"status": "success", "message": "Lead captured in the Vortex."})

@app.route('/api/audits', methods=['POST'])
def save_audit():
    data = request.json
    url = data.get('url')
    
    timestamp = datetime.datetime.now().isoformat()
    
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute("INSERT INTO leads (timestamp, name, email, website, message, type) VALUES (?, ?, ?, ?, ?, ?)",
              (timestamp, "Audit Requested", "N/A", url, "System Audit Log", "SEO Audit"))
    conn.commit()
    conn.close()
    
    return jsonify({"status": "success", "message": "Audit request logged."})

if __name__ == '__main__':
    init_db()
    print("Vortex Backend active at http://localhost:5000")
    app.run(port=5000)
