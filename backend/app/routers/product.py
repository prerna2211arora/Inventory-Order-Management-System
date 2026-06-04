from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.dependencies.database import get_db
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductResponse, ProductUpdate

router = APIRouter(prefix="/products", tags=["Products"])

# Create Ptoduct
@router.post(
    "",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):

    existing = db.query(Product).filter(Product.sku == product.sku).first()

    if existing:
        raise HTTPException(
            status_code=409,
            detail="SKU already exists",
        )

    new_product = Product(
        name=product.name,
        sku=product.sku,
        price=product.price,
        quantity=product.quantity,
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product

# Get All Products
@router.get("", response_model=list[ProductResponse])
def get_products(db: Session = Depends(get_db)):

    return db.query(Product).all()


# Get Product by ID
@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):

    product = db.query(Product).filter(Product.id == product_id).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    return product

# Update Product
@router.put("/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    updated: ProductUpdate,
    db: Session = Depends(get_db),
):

    product = db.query(Product).filter(Product.id == product_id).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    # SKU uniqueness check (important)
    sku_exists = db.query(Product).filter(
        Product.sku == updated.sku,
        Product.id != product_id
    ).first()

    if sku_exists:
        raise HTTPException(
            status_code=409,
            detail="SKU already exists",
        )

    product.name = updated.name
    product.sku = updated.sku
    product.price = updated.price
    product.quantity = updated.quantity

    db.commit()
    db.refresh(product)

    return product

# Delete Product
@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(product_id: int, db: Session = Depends(get_db)):

    product = db.query(Product).filter(Product.id == product_id).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    db.delete(product)
    db.commit()

    return None