from app.database import Base, engine
from app import models # noqa: F401
from app.models.refresh_token import RefreshToken

def init_db() -> None:
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    init_db()
    print("Tables created")