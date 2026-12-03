export function calculateCartTotal(items, givenDiscount = 0) {
    if (givenDiscount < 0 || givenDiscount > 1) {
        throw new RangeError('Discount rate must be between 0 and 1');
    }
    let total = 0;
    for(let index = 0; index < items.length; index++) {
        total += items[index].price * items[index].quantity
    }
    total -= total * givenDiscount;
    return total;
}