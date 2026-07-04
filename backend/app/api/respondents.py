"""Router CRUD Data Responden dengan pencarian, sorting, filter, paginasi."""
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import asc, desc, or_
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import Respondent
from app.schemas import RespondentCreate, RespondentOut, RespondentPage

router = APIRouter(prefix="/respondents", tags=["respondents"])

SORTABLE = {"id", "nama", "usia", "pendidikan", "status_urbanisasi"}


@router.get("", response_model=RespondentPage)
def list_respondents(
    db: Session = Depends(get_db),
    search: str = "",
    pendidikan: str | None = None,
    status_urbanisasi: int | None = None,
    dataset: str | None = None,
    sortBy: str = "id",
    sortDir: str = "asc",
    page: int = Query(1, ge=1),
    pageSize: int = Query(10, ge=1, le=100),
):
    q = db.query(Respondent)
    if search:
        like = f"%{search}%"
        q = q.filter(or_(Respondent.nama.ilike(like), Respondent.daerah_asal.ilike(like), Respondent.pekerjaan.ilike(like)))
    if pendidikan:
        q = q.filter(Respondent.pendidikan == pendidikan)
    if status_urbanisasi is not None:
        q = q.filter(Respondent.status_urbanisasi == status_urbanisasi)
    if dataset:
        q = q.filter(Respondent.dataset == dataset)

    total = q.count()
    col = getattr(Respondent, sortBy if sortBy in SORTABLE else "id")
    q = q.order_by(desc(col) if sortDir == "desc" else asc(col))
    items = q.offset((page - 1) * pageSize).limit(pageSize).all()

    return RespondentPage(
        items=[_serialize(r) for r in items],
        total=total, page=page, pageSize=pageSize,
        totalPages=(total + pageSize - 1) // pageSize,
    )


@router.get("/{rid}", response_model=RespondentOut)
def get_respondent(rid: int, db: Session = Depends(get_db)):
    r = db.get(Respondent, rid)
    if not r:
        raise HTTPException(404, "Responden tidak ditemukan")
    return _serialize(r)


@router.post("", response_model=RespondentOut, status_code=201)
def create_respondent(payload: RespondentCreate, db: Session = Depends(get_db)):
    r = Respondent(**payload.model_dump())
    db.add(r)
    db.commit()
    db.refresh(r)
    return _serialize(r)


@router.put("/{rid}", response_model=RespondentOut)
def update_respondent(rid: int, payload: RespondentCreate, db: Session = Depends(get_db)):
    r = db.get(Respondent, rid)
    if not r:
        raise HTTPException(404, "Responden tidak ditemukan")
    for k, v in payload.model_dump().items():
        setattr(r, k, v)
    db.commit()
    db.refresh(r)
    return _serialize(r)


@router.delete("/{rid}", status_code=204)
def delete_respondent(rid: int, db: Session = Depends(get_db)):
    r = db.get(Respondent, rid)
    if not r:
        raise HTTPException(404, "Responden tidak ditemukan")
    db.delete(r)
    db.commit()


def _serialize(r: Respondent) -> RespondentOut:
    # status_label diisi otomatis dari properti ORM (from_attributes=True)
    return RespondentOut.model_validate(r)
