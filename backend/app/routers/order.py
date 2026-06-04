from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.dependencies.database import get_db

from app.models.order import Order, OrderItem
from app.models.customer import Customer
from app.models.product import Product

from app.schemas.order import OrderCreate, OrderResponse

router = APIRouter(prefix="/orders", tags=["Orders"])

@router.post(
    "",
    response_model=OrderResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_order(order: OrderCreate, db: Session = Depends(get_db)):

    customer = db.query(Customer).filter(
        Customer.id == order.customer_id
    ).first()

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer not found",
        )

    total_amount = 0

    order_items = []

    for item in order.items:

        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        if not product:
            raise HTTPException(
                status_code=404,
                detail=f"Product {item.product_id} not found",
            )

        if product.quantity < item.quantity:
            raise HTTPException(
                status_code=400,
                detail=f"Insufficient stock for {product.name}",
            )

        item_total = product.price * item.quantity

        total_amount += item_total

        order_items.append({
            "product": product,
            "quantity": item.quantity,
            "price_at_purchase": product.price,
        })

    new_order = Order(
        customer_id=order.customer_id,
        total_amount=total_amount,
    )

    db.add(new_order)
    db.flush()

    for item in order_items:

        order_item = OrderItem(
            order_id=new_order.id,
            product_id=item["product"].id,
            quantity=item["quantity"],
            price_at_purchase=item["price_at_purchase"],
        )

        db.add(order_item)

        item["product"].quantity -= item["quantity"]

    db.commit()

    db.refresh(new_order)

    return new_order

# get all orders
@router.get("", response_model=list[OrderResponse])
def get_orders(db: Session = Depends(get_db)):

    return db.query(Order).all()

# get order by id
@router.get("/{order_id}", response_model=OrderResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):

    order = db.query(Order).filter(
        Order.id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    return order

# Delete order
@router.delete(
    "/{order_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_order(order_id: int, db: Session = Depends(get_db)):

    order = db.query(Order).filter(
        Order.id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found",
        )

    db.delete(order)

    db.commit()

    return None