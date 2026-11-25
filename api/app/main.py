from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db_init import init_db
from app.routers import auth, users, listings, requests

app = FastAPI(
    title="FoodBridge API",
    description="Сервис фудшеринга",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(listings.router)
app.include_router(requests.router)

init_db()


@app.get("/health", tags=["health"])
def health_check():
    return {"status": "ok"}