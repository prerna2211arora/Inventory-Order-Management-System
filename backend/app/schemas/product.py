from pydantic import BaseModel, Field

class ProductBase(BaseModel):
    name: str

    sku: str

    price: float = Field(
        gt=0,
        description="Price must be greater than 0"
    )

    quantity: int = Field(
        ge=0,
        description="Quantity cannot be negative"
    )

class ProductCreate(ProductBase):
    pass

class ProductUpdate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True