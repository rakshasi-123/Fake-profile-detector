import os
import json
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

MODEL_DIR = os.path.join(os.path.dirname(__file__), "model")
DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "instagram_fake.csv")


def train():
    os.makedirs(MODEL_DIR, exist_ok=True)

    print("Loading Instagram fake profile dataset...")
    df = pd.read_csv(DATA_PATH)
    print(f"Dataset: {len(df)} rows, {df['fake'].sum()} fake, {(~df['fake'].astype(bool)).sum()} real")

    feature_cols = [
        "profile_pic",
        "nums_length_username",
        "fullname_words",
        "description_length",
        "external_URL",
        "private",
        "posts",
        "followers",
        "follows",
    ]

    X = df[feature_cols].values
    y = df["fake"].values

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print("Training RandomForestClassifier...")
    model = RandomForestClassifier(
        n_estimators=100, max_depth=12, random_state=42, n_jobs=-1
    )
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Accuracy: {accuracy:.4f}")
    print(classification_report(y_test, y_pred, target_names=["Real", "Fake"]))

    # Feature importances
    importances = dict(zip(feature_cols, model.feature_importances_.tolist()))

    joblib.dump(model, os.path.join(MODEL_DIR, "fake_detector_model.pkl"))

    metadata = {
        "feature_names": feature_cols,
        "accuracy": round(accuracy, 4),
        "n_samples": len(df),
        "n_fake": int(df["fake"].sum()),
        "n_real": int((~df["fake"].astype(bool)).sum()),
        "feature_importances": {k: round(v, 4) for k, v in importances.items()},
    }

    with open(os.path.join(MODEL_DIR, "metadata.json"), "w") as f:
        json.dump(metadata, f, indent=2)

    print("Model and metadata saved.")
    return model, metadata


if __name__ == "__main__":
    train()
