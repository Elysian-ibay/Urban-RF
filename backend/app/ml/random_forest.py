"""
Modul Machine Learning — Random Forest (Scikit-Learn).
Melatih model dari data responden, menyimpan/memuat model, memprediksi,
dan menghitung metrik evaluasi (accuracy/precision/recall/f1 + confusion matrix).
"""
import json
import os
import time

import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, confusion_matrix, f1_score, precision_score, recall_score,
)
from sklearn.model_selection import train_test_split

from app.core.config import settings
from app.models import CLASS_LABELS, FEATURE_COLUMNS

CLASS_NAMES = [CLASS_LABELS[i] for i in range(3)]


def _to_matrix(rows):
    """Ubah daftar objek responden menjadi matriks fitur X dan label y."""
    X = np.array([[getattr(r, c) if hasattr(r, c) else r[c] for c in FEATURE_COLUMNS] for r in rows], dtype=float)
    y = np.array([getattr(r, "status_urbanisasi", None) if hasattr(r, "status_urbanisasi") else r["status_urbanisasi"] for r in rows])
    return X, y


def train(rows, params: dict | None = None) -> dict:
    """Latih model dari daftar responden. Mengembalikan ringkasan evaluasi."""
    params = params or {}
    X, y = _to_matrix(rows)
    if len(set(y.tolist())) < 2:
        raise ValueError("Data tidak cukup bervariasi untuk pelatihan (butuh >=2 kelas).")

    split = params.get("split_ratio", 70) / 100
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, train_size=split, random_state=42, stratify=y if len(y) > 10 else None
    )

    started = time.time()
    clf = RandomForestClassifier(
        n_estimators=params.get("n_estimators", 100),
        max_depth=params.get("max_depth", 10),
        min_samples_split=params.get("min_samples_split", 2),
        criterion=params.get("criterion", "gini"),
        bootstrap=params.get("bootstrap", True),
        random_state=42,
    )
    clf.fit(X_train, y_train)
    elapsed = time.time() - started

    y_pred = clf.predict(X_test)
    labels = sorted(set(y.tolist()))
    cm = confusion_matrix(y_test, y_pred, labels=labels).tolist()

    os.makedirs(os.path.dirname(settings.MODEL_PATH), exist_ok=True)
    joblib.dump(clf, settings.MODEL_PATH)

    return {
        "accuracy": round(float(accuracy_score(y_test, y_pred)), 4),
        "precision": round(float(precision_score(y_test, y_pred, average="macro", zero_division=0)), 4),
        "recall": round(float(recall_score(y_test, y_pred, average="macro", zero_division=0)), 4),
        "f1_score": round(float(f1_score(y_test, y_pred, average="macro", zero_division=0)), 4),
        "confusion_matrix": {"labels": [f"{CLASS_LABELS[l]} ({l})" for l in labels], "matrix": cm},
        "feature_importance": [
            {"feature": FEATURE_COLUMNS[i], "importance": round(float(v), 4)}
            for i, v in enumerate(clf.feature_importances_)
        ],
        "training_info": {
            "algoritma": "Random Forest",
            "n_estimators": params.get("n_estimators", 100),
            "max_depth": params.get("max_depth", 10),
            "split_ratio": f"{params.get('split_ratio', 70)} : {100 - params.get('split_ratio', 70)}",
            "training_time": f"0:00:{elapsed:04.1f}",
        },
    }


def _load_model():
    if os.path.exists(settings.MODEL_PATH):
        return joblib.load(settings.MODEL_PATH)
    return None


def predict(features: dict) -> dict:
    """
    Prediksi satu sampel. Bila model belum dilatih, gunakan aturan sederhana
    (fallback) agar endpoint tetap berfungsi.
    """
    x = np.array([[float(features.get(c, 3)) for c in FEATURE_COLUMNS]])
    model = _load_model()

    if model is not None:
        pred = int(model.predict(x)[0])
        proba = model.predict_proba(x)[0]
        classes = model.classes_.tolist()
        probs = {CLASS_LABELS[c]: round(float(proba[i]), 3) for i, c in enumerate(classes)}
        for i in range(3):
            probs.setdefault(CLASS_LABELS[i], 0.0)
        confidence = round(float(max(proba)), 3)
    else:
        score = features.get("aspirasi_urbanisasi", 3) * 2 + features.get("persepsi_peluang_kota", 3) - features.get("kesempatan_kerja_desa", 3)
        pred = 2 if score >= 9 else 1 if score >= 5 else 0
        confidence = min(0.99, 0.7 + abs(score - 7) * 0.03)
        probs = {CLASS_LABELS[i]: round((confidence if i == pred else (1 - confidence) / 2), 3) for i in range(3)}

    return {
        "predicted": pred,
        "predicted_label": CLASS_LABELS[pred],
        "confidence": confidence,
        "probabilities": probs,
    }
