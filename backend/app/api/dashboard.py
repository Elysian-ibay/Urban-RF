"""Router agregasi dashboard."""
import json

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import CLASS_LABELS, ModelEvaluation, Respondent
from app.schemas import RespondentOut

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

CLASS_COLORS = {0: "#4f6ef7", 1: "#22c55e", 2: "#f59e0b"}


@router.get("")
def overview(db: Session = Depends(get_db)):
    rows = db.query(Respondent).all()
    total = len(rows)
    training = sum(1 for r in rows if r.dataset == "training")
    testing = total - training
    dist = [sum(1 for r in rows if r.status_urbanisasi == c) for c in range(3)]

    ev = db.query(ModelEvaluation).order_by(ModelEvaluation.id.desc()).first()
    evaluation = None
    if ev:
        evaluation = {
            "accuracy": float(ev.accuracy),
            "precision": float(ev.precision_score),
            "recall": float(ev.recall_score),
            "f1_score": float(ev.f1_score),
            "confusion_matrix": json.loads(ev.confusion_matrix) if ev.confusion_matrix else None,
        }

    latest = sorted(rows, key=lambda r: r.id)[:5]

    return {
        "cards": {
            "total_responden": total,
            "data_training": training,
            "data_testing": testing,
            "training_ratio": round(training / total * 100) if total else 0,
            "testing_ratio": round(testing / total * 100) if total else 0,
            "accuracy": evaluation["accuracy"] if evaluation else None,
        },
        "distribution": [
            {"value": c, "label": CLASS_LABELS[c], "color": CLASS_COLORS[c], "count": dist[c],
             "percentage": round(dist[c] / total * 100, 1) if total else 0}
            for c in range(3)
        ],
        "latest": [RespondentOut.model_validate(r).model_dump() for r in latest],
        "evaluation": evaluation,
    }
