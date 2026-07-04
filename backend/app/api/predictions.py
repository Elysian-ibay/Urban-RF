"""Router prediksi & pelatihan model Random Forest."""
import json

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.ml import random_forest as rf
from app.models import ModelEvaluation, ModelTraining, Prediction, Respondent
from app.schemas import PredictRequest, PredictResponse

router = APIRouter(tags=["prediction"])


@router.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest, db: Session = Depends(get_db)):
    result = rf.predict(payload.model_dump())
    probs = result["probabilities"]
    db.add(Prediction(
        nama=payload.nama or "Anonim",
        input_features=json.dumps(payload.model_dump()),
        predicted=result["predicted"],
        predicted_label=result["predicted_label"],
        confidence=result["confidence"],
        prob_0=probs.get("Tidak Urbanisasi"),
        prob_1=probs.get("Urbanisasi Menetap"),
        prob_2=probs.get("Urbanisasi Fleksibel"),
    ))
    db.commit()
    return PredictResponse(nama=payload.nama or "Anonim", **result)


@router.get("/predictions")
def history(db: Session = Depends(get_db), limit: int = 20):
    rows = db.query(Prediction).order_by(Prediction.id.desc()).limit(limit).all()
    return [
        {
            "id": p.id, "nama": p.nama, "predicted": p.predicted,
            "predicted_label": p.predicted_label, "confidence": float(p.confidence),
            "created_at": p.created_at.isoformat() if p.created_at else None,
        }
        for p in rows
    ]


@router.post("/train")
def train(params: dict | None = None, db: Session = Depends(get_db)):
    rows = db.query(Respondent).all()
    summary = rf.train(rows, params or {})

    training = ModelTraining(
        n_estimators=summary["training_info"]["n_estimators"],
        max_depth=summary["training_info"]["max_depth"],
        accuracy=summary["accuracy"],
        training_time=summary["training_info"]["training_time"],
    )
    db.add(training)
    db.flush()
    db.add(ModelEvaluation(
        training_id=training.id,
        accuracy=summary["accuracy"],
        precision_score=summary["precision"],
        recall_score=summary["recall"],
        f1_score=summary["f1_score"],
        confusion_matrix=json.dumps(summary["confusion_matrix"]),
    ))
    db.commit()
    return summary
