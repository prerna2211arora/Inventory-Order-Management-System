from pydantic import (
    BaseModel,
    EmailStr,
    Field,
)

class CustomerBase(BaseModel):
    full_name: str

    email: EmailStr

    phone: str = Field(
        min_length=10,
        max_length=15,
    )

class CustomerCreate(CustomerBase):
    pass

class CustomerResponse(CustomerBase):
    id: int

    class Config:
        from_attributes = True