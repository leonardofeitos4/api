from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db, engine, Base
from routers import users_router, indicators_router, analysis_router

# Criar tabelas
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="WScom Indicadores API",
    description="API para gerenciamento de indicadores econômicos",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(users_router.router)
app.include_router(indicators_router.router)
app.include_router(analysis_router.router)

@app.get("/")
def read_root():
    return {
        "message": "WScom Indicadores API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.on_event("startup")
def on_startup():
    init_db()
    print("🚀 API iniciada com sucesso!")
    print("📚 Documentação: http://localhost:8000/docs")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)