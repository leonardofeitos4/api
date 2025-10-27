"""
Script para popular o banco de dados com indicadores e análises de exemplo
Execute: python seed_data.py
"""

from datetime import datetime
from database import SessionLocal, init_db
from models.indicator_model import Indicator
from models.analysis_model import Analysis

def seed_database():
    init_db()
    db = SessionLocal()
    
    try:
        # Verificar se já existem dados
        if db.query(Indicator).count() > 0:
            print("⚠️  Banco já possui dados!")
            return
        
        # Indicadores
        indicators = [
            Indicator(id="ibovespa", title="Ibovespa", value="127.845,00", unit="pts", change="+5.45%", positive=True, source="B3", color="bg-orange-400", category="Mercado", description="Principal índice da bolsa brasileira", is_active=True),
            Indicator(id="dolar", title="Dólar (USD/BRL)", value="5,47", unit="R$", change="-7.60%", positive=False, source="Banco Central", color="bg-emerald-500", category="Câmbio", description="Cotação do dólar americano", is_active=True),
            Indicator(id="selic", title="Taxa Selic", value="11,25", unit="%", change="+4.65%", positive=True, source="BCB", color="bg-indigo-500", category="Monetária", description="Taxa básica de juros da economia", is_active=True),
            Indicator(id="ipca", title="IPCA", value="4,87", unit="%", change="+5.41%", positive=True, source="IBGE", color="bg-green-500", category="Inflação", description="Índice de preços ao consumidor", is_active=True),
            Indicator(id="desemprego", title="Taxa de Desemprego", value="7,80", unit="%", change="-3.70%", positive=False, source="IBGE", color="bg-red-500", category="Emprego", description="Percentual da população desempregada", is_active=True),
        ]
        
        for ind in indicators:
            db.add(ind)
        
        # Análises
        analyses = [
            Analysis(
                indicator_id="selic",
                indicator_name="Taxa Selic",
                title="Copom mantém Selic em 11,25% com viés de alta",
                author="Equipe de Análise Econômica",
                summary="Em decisão unânime, o Comitê manteve a taxa básica de juros em 11,25% ao ano.",
                content="O Comitê de Política Monetária (Copom) do Banco Central decidiu, por unanimidade, manter a taxa Selic em 11,25% ao ano. A decisão reflete a avaliação do cenário inflacionário atual.",
                status="Destaque",
                published_at=datetime.utcnow()
            ),
            Analysis(
                indicator_id="ipca",
                indicator_name="IPCA",
                title="IPCA fecha 2024 acima da meta, pressionado por alimentos",
                author="Equipe de Análise Econômica",
                summary="O índice de inflação oficial do país encerrou o ano em 4,87%.",
                content="O Índice Nacional de Preços ao Consumidor Amplo (IPCA) fechou 2024 em 4,87%, ficando acima do centro da meta de inflação.",
                status="Destaque",
                published_at=datetime.utcnow()
            ),
        ]
        
        for analysis in analyses:
            db.add(analysis)
        
        db.commit()
        print("✅ Banco de dados populado com sucesso!")
        print(f"   - {len(indicators)} indicadores criados")
        print(f"   - {len(analyses)} análises criadas")
        
    except Exception as e:
        print(f"❌ Erro ao popular banco: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()