"""
Seeder database — mengisi data awal dari mock JSON frontend bila DB masih kosong.
Dipanggil otomatis saat startup (lihat main.py) atau manual:
    python -m app.seed
"""
import json
from pathlib import Path

from app.core.database import SessionLocal, Base, engine
from app.core.security import hash_password
from app.models import (
    Criteria, ModelEvaluation, ModelTraining, Prediction, Respondent, SystemSetting, User,
)

MOCK_DIR = Path(__file__).resolve().parents[2] / "frontend" / "src" / "assets" / "mock"

# Password default per akun demo (selain itu 'password')
DEFAULT_PW = {"admin": "admin123", "peneliti": "peneliti123"}


def _load(name):
    path = MOCK_DIR / name
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def seed_if_empty():
    db = SessionLocal()
    try:
        if db.query(User).count() > 0:
            return  # sudah ada data
        _seed_users(db)
        _seed_criteria(db)
        _seed_respondents(db)
        _seed_predictions(db)
        _seed_evaluation(db)
        db.commit()
        print("[seed] Data awal berhasil dimuat.")
    finally:
        db.close()


def _seed_users(db):
    users = _load("users.json") or []
    for u in users:
        pw = DEFAULT_PW.get(u["username"], "password")
        db.add(User(
            id=u["id"], name=u["name"], username=u["username"], email=u["email"],
            password_hash=hash_password(pw), role=u["role"], active=u.get("active", True),
        ))


def _seed_criteria(db):
    fi = _load("feature_importance.json") or []
    for i, f in enumerate(fi, start=1):
        db.add(Criteria(id=i, code=f["key"], name=f["feature"], weight=f["importance"]))


def _seed_respondents(db):
    rows = _load("respondent.json") or []
    for r in rows:
        db.add(Respondent(
            id=r["id"], nama=r["nama"], jenis_kelamin=r["jenis_kelamin"], usia=r["usia"],
            pendidikan=r["pendidikan"], pendapatan=r["pendapatan"], pekerjaan=r.get("pekerjaan"),
            daerah_asal=r.get("daerah_asal"),
            aspirasi_urbanisasi=r["aspirasi_urbanisasi"], kesempatan_kerja_desa=r["kesempatan_kerja_desa"],
            persepsi_peluang_kota=r["persepsi_peluang_kota"], mobilitas_sosial=r["mobilitas_sosial"],
            jaringan_sosial=r["jaringan_sosial"], dukungan_lingkungan=r["dukungan_lingkungan"],
            kepemilikan_aset=r["kepemilikan_aset"], status_urbanisasi=r["status_urbanisasi"],
            dataset=r["dataset"], created_by=1,
        ))


def _seed_predictions(db):
    rows = _load("prediction.json") or []
    for p in rows:
        probs = p.get("probabilities", {})
        db.add(Prediction(
            id=p["id"], nama=p["nama"], predicted=p["predicted"], predicted_label=p["predicted_label"],
            confidence=p["confidence"], prob_0=probs.get("Tidak Urbanisasi"),
            prob_1=probs.get("Urbanisasi Menetap"), prob_2=probs.get("Urbanisasi Fleksibel"), created_by=1,
        ))


def _seed_evaluation(db):
    ev = _load("evaluation.json")
    if not ev:
        return
    ti = ev.get("training_info", {})
    training = ModelTraining(
        id=1, n_estimators=ti.get("n_estimators", 100), max_depth=ti.get("max_depth", 10),
        criterion=ti.get("criterion", "gini"), accuracy=ev["accuracy"],
        training_time=ti.get("training_time"), trained_by=1,
    )
    db.add(training)
    db.flush()
    db.add(ModelEvaluation(
        id=1, training_id=1, accuracy=ev["accuracy"], precision_score=ev["precision"],
        recall_score=ev["recall"], f1_score=ev["f1_score"], roc_auc=ev.get("roc_auc"),
        confusion_matrix=json.dumps(ev["confusion_matrix"]),
    ))
    for i, (k, v) in enumerate([("default_theme", "light"), ("app_version", "1.0.0")], start=1):
        db.add(SystemSetting(id=i, setting_key=k, setting_value=v))


if __name__ == "__main__":
    Base.metadata.create_all(bind=engine)
    seed_if_empty()
