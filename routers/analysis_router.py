from fastapi import APIRouter, Depends, HTTPException
from utils.auth_utils import get_current_user
from models.user_model import User

router = APIRouter(prefix="/analysis", tags=["Analysis"])

@router.get("/secure-data")
def get_secure_data(current_user: User = Depends(get_current_user)):
    return {
        "message": f"Olá, {current_user.username}! Você acessou uma rota protegida.",
        "admin": current_user.is_admin
    }

@router.post("/create")
def create_analysis(data: dict, current_user: User = Depends(get_current_user)):
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Acesso negado. Somente admin pode criar análises.")
    return {"message": "Análise criada com sucesso!"}
