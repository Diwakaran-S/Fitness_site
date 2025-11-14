from flask import Flask, jsonify, request, render_template
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId

app = Flask(__name__)
CORS(app)

client = MongoClient("mongodb://localhost:27017/")
db = client["fitness_db"]
collection = db["workouts"]


@app.route('/')
def home():
    return render_template('index.html')


@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')


@app.route('/api/workouts', methods=['GET'])
def get_workouts():
    workouts = []
    for w in collection.find():
        w['_id'] = str(w['_id'])
        workouts.append(w)
    return jsonify(workouts)

@app.route('/api/workouts', methods=['POST'])
def add_workout():
    data = request.get_json()
    new_workout = {
        "name": data['name'],
        "duration": data['duration'],
        "calories": data['calories']
    }
    result = collection.insert_one(new_workout)
    return jsonify({"_id": str(result.inserted_id)}), 201

@app.route('/api/workouts/<id>', methods=['PUT'])
def update_workout(id):
    data = request.get_json()
    collection.update_one({"_id": ObjectId(id)}, {"$set": data})
    return jsonify({"message": "Workout updated"})

@app.route('/api/workouts/<id>', methods=['DELETE'])
def delete_workout(id):
    collection.delete_one({"_id": ObjectId(id)})
    return jsonify({"message": "Workout deleted"})

if __name__ == "__main__":
    app.run(debug=True)
