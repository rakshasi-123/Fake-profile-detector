# Fake Profile Detector

AI-powered social media profile analysis using a Random Forest classifier trained on Instagram fake/real account features (~150 rows).

## Tech Stack
- **Frontend**: React 18, Vite, CSS
- **Backend**: Python Flask, scikit-learn, pandas
- **Model**: RandomForestClassifier

## Setup

### Backend
```bash
cd backend
python -m venv venv
source venv/Scripts/activate   # Windows
# source venv/bin/activate     # Mac/Linux
pip install -r requirements.txt
python train_model.py
python app.py                  # Starts on port 5001
```

### Frontend
```bash
cd front-end
npm install
npm run dev                    # Starts on port 5173
```

## API

### POST /api/analyze
```json
// Request
{
  "profile_pic": 1,
  "nums_length_username": 0.3,
  "fullname_words": 2,
  "description_length": 80,
  "external_URL": 0,
  "private": 0,
  "posts": 15,
  "followers": 300,
  "follows": 500
}

// Response
{
  "riskScore": 45,
  "riskLevel": "Medium",
  "fakeProbability": 0.45,
  "stats": { "followers": 300, "following": 500, "posts": 15, "accountAge": null },
  "breakdown": {
    "profileCompleteness": 70,
    "activityPattern": 40,
    "networkAnalysis": 36,
    "contentQuality": 80,
    "botProbability": 45
  },
  "redFlags": [...]
}
```

### GET /api/health
Returns model status and accuracy metrics.
