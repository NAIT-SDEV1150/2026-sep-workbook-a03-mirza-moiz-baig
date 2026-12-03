export function formatCurrency(amount){
    return `$${amount.toFixed(2)}`;
}

export function pluralizeItem(count) {
  return count === 1 ? '1 item' : `${count} items`;
}