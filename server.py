from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

DEVOTIONALS_FILE = 'devotionals.json'

def load_devotionals():
    """Load devotionals from JSON file"""
    if os.path.exists(DEVOTIONALS_FILE):
        with open(DEVOTIONALS_FILE, 'r') as f:
            return json.load(f)
    return []

def save_devotionals(devotionals):
    """Save devotionals to JSON file"""
    with open(DEVOTIONALS_FILE, 'w') as f:
        json.dump(devotionals, f, indent=2)

@app.route('/api/devotionals', methods=['GET'])
def get_devotionals():
    """Get all devotionals"""
    devotionals = load_devotionals()
    return jsonify(devotionals)

@app.route('/api/devotionals', methods=['POST'])
def add_devotional():
    """Add or update a devotional"""
    data = request.json
    devotionals = load_devotionals()

    # Check if devotional with same day exists
    existing_index = next((i for i, d in enumerate(devotionals) if d['day'] == data['day']), None)

    if existing_index is not None:
        devotionals[existing_index] = data
        message = 'Devotional updated'
    else:
        devotionals.append(data)
        message = 'Devotional added'

    # Sort by day
    devotionals.sort(key=lambda x: x['day'])
    save_devotionals(devotionals)

    return jsonify({'success': True, 'message': message})

@app.route('/api/devotionals/<int:day>', methods=['DELETE'])
def delete_devotional(day):
    """Delete a devotional by day number"""
    devotionals = load_devotionals()
    devotionals = [d for d in devotionals if d['day'] != day]
    save_devotionals(devotionals)
    return jsonify({'success': True, 'message': f'Day {day} deleted'})

@app.route('/api/backup', methods=['GET'])
def backup_devotionals():
    """Download backup of all devotionals"""
    devotionals = load_devotionals()
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    return jsonify({
        'backup': devotionals,
        'timestamp': timestamp
    })

if __name__ == '__main__':
    app.run(debug=False, port=5000)
