export function calculateOrderTotal(price, quantity) {
    const unusedValue = 10;
    return price * quantity;
}

export function calculateOrderWithDelivery(total, shippingCost) {
    return total + shippingCost;
}