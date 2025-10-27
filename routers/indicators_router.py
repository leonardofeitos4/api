from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
from datetime import datetime
from utils.db_utils import get_db
from utils.auth_utils import get_current_user
from models.indicator_model import Indicator
from models.user_model import User

router = APIRouter(prefix="/indicators", tags=["Indicators"])

class IndicatorCreate(BaseModel):
    id: str
    title: str
    value: str
    unit: str | None = None
    change: str
    positive: bool = True
    source: str
    color: str = "bg-blue-500"
    category: str
    description: str | None = None

class IndicatorUpdate(BaseModel):
    title: str | None = None
    value: str | None = None
    unit: str | None = None
    change: str | None = None
    positive: bool | None = None
    source: str | None = None
    color: str | None = None
    category: str | None = None
    description: str | None = None
    is_active: bool | None = None

class IndicatorResponse(BaseModel):
    id: str
    title: str
    value: str
    unit: str | None
    change: str
    positive: bool
    source: str
    color: str
    category: str
    description: str | None
    updated_at: datetime
    is_active: bool

    class Config:
        from_attributes = True

# Listar todos os indicadores (público)
@router.get("/", response_model=List[IndicatorResponse])
def list_indicators(db: Session = Depends(get_db)):
    indicators = db.query(Indicator).filter(Indicator.is_active == True).all()
    return indicators

# Buscar indicador por ID (público)
@router.get("/{indicator_id}", response_model=IndicatorResponse)
def get_indicator(indicator_id: str, db: Session = Depends(get_db)):
    indicator = db.query(Indicator).filter(Indicator.id == indicator_id).first()
    if not indicator:
        raise HTTPException(status_code=404, detail="Indicador não encontrado")
    return indicator

# Criar indicador (somente admin)
@router.post("/", response_model=IndicatorResponse)
def create_indicator(
    indicator: IndicatorCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Apenas administradores podem criar indicadores")
    
    # Verificar se já existe
    existing = db.query(Indicator).filter(Indicator.id == indicator.id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Indicador já existe")
    
    new_indicator = Indicator(**indicator.dict())
    db.add(new_indicator)
    db.commit()
    db.refresh(new_indicator)
    return new_indicator

# Atualizar indicador (somente admin)
@router.put("/{indicator_id}", response_model=IndicatorResponse)
def update_indicator(
    indicator_id: str,
    indicator_data: IndicatorUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Apenas administradores podem atualizar indicadores")
    
    indicator = db.query(Indicator).filter(Indicator.id == indicator_id).first()
    if not indicator:
        raise HTTPException(status_code=404, detail="Indicador não encontrado")
    
    # Atualizar apenas os campos fornecidos
    update_data = indicator_data.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(indicator, key, value)
    
    indicator.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(indicator)
    return indicator

# Deletar indicador (somente admin)
@router.delete("/{indicator_id}")
def delete_indicator(
    indicator_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Apenas administradores podem deletar indicadores")
    
    indicator = db.query(Indicator).filter(Indicator.id == indicator_id).first()
    if not indicator:
        raise HTTPException(status_code=404, detail="Indicador não encontrado")
    
    db.delete(indicator)
    db.commit()
    return {"message": "Indicador deletado com sucesso"}