from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine

from app.models.product import Product
from app.models.customer import Customer
from app.models.order import Order, OrderItem
from app.routers import (product, customer, order)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Inventory Management System",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)
app.include_router(product.router)
app.include_router(customer.router)
app.include_router(order.router)

@app.get("/")
def health_check():
    return {
        "message": "Inventory API Running"
    }