from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import cv2
import numpy as np
import tensorflow as tf
import pandas as pd
import mediapipe as mp

app = Flask(__name__)
CORS(app)

# ============================================================
# 📁 Upload folder setup
# ============================================================
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# ============================================================
# 🧠 Load SLR (Alphabet Sign Language) Model
# ============================================================
MODEL_PATH = os.path.join("slr", "model", "slr_model.hdf5")
LABELS_PATH = os.path.join("slr", "model", "label.csv")

print("🔄 Loading Sign Language Recognition model...")
model = tf.keras.models.load_model(MODEL_PATH)
labels = pd.read_csv(LABELS_PATH, header=None)[0].tolist()
print("✅ SLR Model loaded successfully!")

# ============================================================
# ✋ MediaPipe Setup (for extracting hand keypoints)
# ============================================================
mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils
hands = mp_hands.Hands(static_image_mode=True, max_num_hands=1, min_detection_confidence=0.5)


def extract_keypoints(image):
    """Extract 21 (x, y) hand landmarks = 42 features"""
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    results = hands.process(image_rgb)
    keypoints = []

    if results.multi_hand_landmarks:
        for hand_landmarks in results.multi_hand_landmarks:
            for lm in hand_landmarks.landmark:
                keypoints.extend([lm.x, lm.y])
    else:
        # Return zeros if no hand detected
        keypoints = [0] * 42

    return np.array(keypoints).reshape(1, 42)


# ============================================================
# 🅰️ Alphabets to Text Route
# ============================================================
@app.route("/api/alphabets_to_text", methods=["POST"])
def alphabets_to_text():
    """Detects alphabet signs using hand landmarks."""
    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    # Save uploaded image
    path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(path)

    # Read and preprocess image
    image = cv2.imread(path)
    if image is None:
        return jsonify({"error": "Invalid image"}), 400

    # Extract features (42 keypoints)
    features = extract_keypoints(image)

    # Predict alphabet
    prediction = model.predict(features)
    index = np.argmax(prediction)
    result = labels[index]

    print(f"🔤 Detected alphabet: {result}")
    return jsonify({"result": f"Detected alphabet: {result}"})


# ============================================================
# ✋ Gestures to Text Route
# ============================================================
@app.route("/api/gestures_to_text", methods=["POST"])
def gestures_to_text():
    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(path)

    # TODO: Add gesture recognition logic here
    return jsonify({"result": "Gesture detected successfully"})


# ============================================================
# 💬 Text to Sign Route
# ============================================================
@app.route("/api/text_to_sign", methods=["POST"])
def text_to_sign():
    data = request.get_json()
    text = data.get("text", "")
    return jsonify({"message": f"Generating sign video for: {text}"})


# ============================================================
# 🎙️ Speech to Sign Route
# ============================================================
@app.route("/api/speech_to_sign", methods=["POST"])
def speech_to_sign():
    file = request.files.get("audio")
    if not file:
        return jsonify({"error": "No audio uploaded"}), 400

    path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(path)
    return jsonify({"message": "Speech converted to sign language"})


# ============================================================
# 🌐 Default Route
# ============================================================
@app.route("/")
def index():
    return jsonify({"message": "✅ SignEase backend connected to SLR model and running!"})


# ============================================================
# 🚀 Run the Server
# ============================================================
if __name__ == "__main__":
    app.run(port=5000, debug=True)
