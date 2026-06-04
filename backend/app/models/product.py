from sqlalchemy import Column, Integer, String, Float
from app.database import Base
from sqlalchemy.orm import relationship

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    sku = Column(
        String,
        unique=True,
        nullable=False,
        index=True,
    )

    price = Column(Float, nullable=False)

    quantity = Column(
        Integer,
        nullable=False,
        default=0,
    )

    order_items = relationship("OrderItem")