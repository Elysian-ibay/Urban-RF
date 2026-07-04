"""Router evaluasi model & feature importance."""
import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import Criteria, ModelEvaluation, ModelTraining

router = APIRouter(tags=["evaluation"])


@router.get("/evaluation")
def get_evaluation(db: Session = Depends(get_db)):
    ev = db.query(ModelEvaluation).order_by(ModelEvaluation.id.desc()).first()
    if not ev:
        raise HTTPException(404, "Belum ada evaluasi. Latih model terlebih dahulu (POST /train).")
    training = db.get(ModelTraining, ev.training_id) if ev.training_id else None
    return {
        "accuracy": float(ev.accuracy),
        "precision": float(ev.precision_score),
        "recall": float(ev.recall_score),
        "f1_score": float(ev.f1_score),
        "roc_auc": float(ev.roc_auc) if ev.roc_auc is not None else None,
        "confusion_matrix": json.loads(ev.confusion_matrix) if ev.confusion_matrix else None,
        "training_info": {
            "algoritma": "Random Forest",
            "n_estimators": training.n_estimators if training else None,
            "max_depth": training.max_depth if training else None,
            "split_ratio": f"{training.split_ratio} : {100 - training.split_ratio}" if training else None,
            "training_time": training.training_time if training else None,
        } if training else None,
    }


@router.get("/feature-importance")
def feature_importance(db: Session = Depends(get_db)):
    rows = db.query(Criteria).order_by(Criteria.weight.desc()).all()
    return [{"feature": c.name, "key": c.code, "importance": float(c.weight)} for c in rows]
