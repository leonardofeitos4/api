"""
Script para criar usuário administrador inicial
Execute: python create_admin.py
"""

from database import SessionLocal, init_db
from models.user_model import User
from utils.auth_utils import get_password_hash

def create_admin():
    init_db()
    db = SessionLocal()
    
    try:
        # Verificar se já existe um admin
        existing_admin = db.query(User).filter(User.username == "admin").first()
        if existing_admin:
            print("❌ Usuário admin já existe!")
            return
        
        # Criar usuário admin
        admin_user = User(
            username="admin",
            email="admin@wscom.com.br",
            hashed_password=get_password_hash("admin123"),
            is_admin=True
        )
        
        db.add(admin_user)
        db.commit()
        
        print("✅ Usuário administrador criado com sucesso!")
        print("\n📋 Credenciais:")
        print("   Usuário: admin")
        print("   Senha: admin123")
        print("\n⚠️  IMPORTANTE: Altere a senha após o primeiro login!")
        
    except Exception as e:
        print(f"❌ Erro ao criar admin: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_admin()