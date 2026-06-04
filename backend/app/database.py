import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.orm import declarative_base

from app.core.config import DATABASE_URL

DATABASE_URL = os.getenv("DATABASE_URL")

# # Fix for Render postgres URL
# if DATABASE_URL.startswith("postgres://"):
#     DATABASE_URL = DATABASE_URL.replace(
#         "postgres://",
#         "postgresql://",
#         1,
#     )

engine = create_engine(DATABASE_URL)
# engine = create_engine(
#     DATABASE_URL,
#     connect_args={
#         "sslmode": "require"
#     }
# )
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()