from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
from datetime import datetime
from utils.db_utils import get_db
from utils.auth_utils import get_current_user
from models.analysis_model import Analysis
from models.user_model import User

router = APIRouter(prefix="/analyses", tags=["Analyses"])

class AnalysisCreate(BaseModel):
    indicator_id: str
    indicator_name: str
    title: str
    author: str
    summary: str | None = None
    content: str
    status: str = "Destaque"

class AnalysisUpdate(BaseModel):
    title: str | None = None
    author: str | None = None
    summary: str | None = None
    content: str | None = None
    status: str | None = None

class AnalysisResponse(BaseModel):
    id: int
    indicator_id: str
    indicator_name: str
    title: str
    author: str
    summary: str | None
    content: str
    status: str
    created_at: datetime
    updated_at: datetime
    published_at: datetime | None

    class Config:
        from_attributes = True

# Listar todas as análises (público)
@router.get("/", response_model=List[AnalysisResponse])
def list_analyses(db: Session = Depends(get_db)):
    analyses = db.query(Analysis).order_by(Analysis.created_at.desc()).all()
    return analyses

# Estatísticas do painel admin
@router.get("/stats")
def get_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Acesso negado")
    
    from models.indicator_model import Indicator
    
    total_analyses = db.query(Analysis).count()
    total_indicators = db.query(Indicator).filter(Indicator.is_active == True).count()
    latest_update = db.query(Analysis).order_by(Analysis.updated_at.desc()).first()
    
    return {
        "total_analyses": total_analyses,
        "total_indicators": total_indicators,
        "latest_update": latest_update.updated_at if latest_update else None
    }

# Buscar análise por ID
@router.get("/{analysis_id}", response_model=AnalysisResponse)
def get_analysis(analysis_id: int, db: Session = Depends(get_db)):
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Análise não encontrada")
    return analysis

# Criar análise (somente admin)
@router.post("/", response_model=AnalysisResponse)
def create_analysis(
    analysis: AnalysisCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Apenas administradores podem criar análises")
    
    new_analysis = Analysis(**analysis.dict(), published_at=datetime.utcnow())
    db.add(new_analysis)
    db.commit()
    db.refresh(new_analysis)
    return new_analysis

# Atualizar análise (somente admin)
@router.put("/{analysis_id}", response_model=AnalysisResponse)
def update_analysis(
    analysis_id: int,
    analysis_data: AnalysisUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Apenas administradores podem atualizar análises")
    
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Análise não encontrada")
    
    update_data = analysis_data.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(analysis, key, value)
    
    analysis.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(analysis)
    return analysis

# Deletar análise (somente admin)
@router.delete("/{analysis_id}")
def delete_analysis(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Apenas administradores podem deletar análises")
    
    analysis = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Análise não encontrada")
    
    db.delete(analysis)
    db.commit()
    return {"message": "Análise deletada com sucesso"}