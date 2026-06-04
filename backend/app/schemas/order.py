from pydantic import BaseModel, Field
from typing import List


class OrderItemCreate(BaseModel):
    product_id: int

    quantity: int = Field(
        gt=0,
        description="Quantity must be greater than 0",
    )


class OrderCreate(BaseModel):
    customer_id: int

    items: List[OrderItemCreate]


# -----------------------------
# RESPONSE SCHEMAS
# -----------------------------

class ProductMiniResponse(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True


class CustomerMiniResponse(BaseModel):
    id: int
    full_name: str

    class Config:
        from_attributes = True


class OrderItemResponse(BaseModel):
    id: int

    quantity: int

    price_at_purchase: float

    product: ProductMiniResponse

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    id: int

    total_amount: float

    customer: CustomerMiniResponse

    items: List[OrderItemResponse]

    class Config:
        from_attributes = True