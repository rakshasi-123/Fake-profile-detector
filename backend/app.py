import os
import json
import joblib
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

MODEL_DIR = os.path.join(os.path.dirname(__file__), "model")

model = joblib.load(os.path.join(MODEL_DIR, "fake_detector_model.pkl"))
with open(os.path.join(MODEL_DIR, "metadata.json")) as f:
    metadata = json.load(f)

feature_importances = metadata["feature_importances"]


def compute_breakdown(features, fake_prob):
    """Compute risk breakdown from feature importances grouped into categories."""
    profile_pic = features["profile_pic"]
    desc_len = features["description_length"]
    external_url = features["external_URL"]
    followers = features["followers"]
    follows = features["follows"]
    posts = features["posts"]
    nums_ratio = features["nums_length_username"]

    # Profile completeness (0-100): having pic, bio, external URL
    profile_score = 0
    if profile_pic:
        profile_score += 40
    if desc_len > 20:
        profile_score += 30
    elif desc_len > 0:
        profile_score += 15
    if external_url:
        profile_score += 30

    # Network analysis: follower/following ratio
    ratio = followers / max(follows, 1)
    if ratio > 0.5:
        network_score = min(100, int(ratio * 40))
    else:
        network_score = max(10, int(ratio * 60))

    # Activity pattern: posts count
    if posts > 50:
        activity_score = 85
    elif posts > 20:
        activity_score = 65
    elif posts > 5:
        activity_score = 40
    else:
        activity_score = 15

    # Bot probability from model
    bot_prob = int(fake_prob * 100)

    # Content quality (inverse of numbers in username + bio length)
    content_score = max(10, min(100, 100 - int(nums_ratio * 100) + min(desc_len, 50)))

    return {
        "profileCompleteness": max(5, min(100, profile_score)),
        "activityPattern": max(5, min(100, activity_score)),
        "networkAnalysis": max(5, min(100, network_score)),
        "contentQuality": max(5, min(100, content_score)),
        "botProbability": max(5, min(100, bot_prob)),
    }


def generate_red_flags(features, fake_prob):
    """Generate rule-based red flags."""
    flags = []
    flag_id = 1

    if not features["profile_pic"]:
        flags.append({"id": flag_id, "text": "No profile picture", "severity": "high"})
        flag_id += 1

    ratio = features["followers"] / max(features["follows"], 1)
    if ratio < 0.1:
        flags.append({"id": flag_id, "text": "Suspicious follower-to-following ratio", "severity": "high"})
        flag_id += 1
    elif ratio < 0.3:
        flags.append({"id": flag_id, "text": "Low follower-to-following ratio", "severity": "medium"})
        flag_id += 1

    if features["description_length"] == 0:
        flags.append({"id": flag_id, "text": "Empty bio/description", "severity": "high"})
        flag_id += 1
    elif features["description_length"] < 20:
        flags.append({"id": flag_id, "text": "Very short bio", "severity": "medium"})
        flag_id += 1

    if features["nums_length_username"] > 0.5:
        flags.append({"id": flag_id, "text": "High number ratio in username", "severity": "medium"})
        flag_id += 1

    if features["posts"] < 5:
        flags.append({"id": flag_id, "text": "Very few posts", "severity": "high"})
        flag_id += 1
    elif features["posts"] < 15:
        flags.append({"id": flag_id, "text": "Low post count", "severity": "medium"})
        flag_id += 1

    if features["follows"] > 2000:
        flags.append({"id": flag_id, "text": "Following unusually many accounts", "severity": "medium"})
        flag_id += 1

    if features["fullname_words"] == 0:
        flags.append({"id": flag_id, "text": "No full name set", "severity": "medium"})
        flag_id += 1

    if fake_prob > 0.7:
        flags.append({"id": flag_id, "text": "High bot probability detected", "severity": "high"})
        flag_id += 1

    return flags


@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No input data provided"}), 400

    try:
        features = {
            "profile_pic": int(data.get("profile_pic", 0)),
            "nums_length_username": float(data.get("nums_length_username", 0.5)),
            "fullname_words": int(data.get("fullname_words", 0)),
            "description_length": int(data.get("description_length", 0)),
            "external_URL": int(data.get("external_URL", 0)),
            "private": int(data.get("private", 0)),
            "posts": int(data.get("posts", 0)),
            "followers": int(data.get("followers", 0)),
            "follows": int(data.get("follows", 0)),
        }

        feature_array = np.array(
            [[features[k] for k in metadata["feature_names"]]]
        )

        # Get probability from all trees
        proba = model.predict_proba(feature_array)[0]
        fake_prob = float(proba[1])  # probability of being fake

        risk_score = int(fake_prob * 100)

        if risk_score < 30:
            risk_level = "Low"
        elif risk_score < 60:
            risk_level = "Medium"
        elif risk_score < 80:
            risk_level = "High"
        else:
            risk_level = "Critical"

        breakdown = compute_breakdown(features, fake_prob)
        red_flags = generate_red_flags(features, fake_prob)

        stats = {
            "followers": features["followers"],
            "following": features["follows"],
            "posts": features["posts"],
            "accountAge": None,  # not available from these features
        }

        return jsonify(
            {
                "riskScore": risk_score,
                "riskLevel": risk_level,
                "fakeProbability": round(fake_prob, 4),
                "stats": stats,
                "breakdown": breakdown,
                "redFlags": red_flags,
            }
        )
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify(
        {
            "status": "ok",
            "model": "RandomForestClassifier",
            "accuracy": metadata["accuracy"],
        }
    )


if __name__ == "__main__":
    app.run(port=5001, debug=True)
