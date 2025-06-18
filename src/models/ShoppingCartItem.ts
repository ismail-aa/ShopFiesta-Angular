import { Product } from './Product';

export class ShoppingCartItem {
    constructor(
        public itemProduct: Product,
        public quantity: number = 1
    ) {}

    addQuantity(amount: number = 1): void {
        this.quantity += amount;
    }

    subtractQuantity(amount: number = 1): void {
        this.quantity = Math.max(0, this.quantity - amount);
    }

    get totalPrice(): number {
        const price = parseFloat(this.itemProduct.prouctPrice.replace(' DHS', '').trim()); // Changed to use getter
        return price * this.quantity;
    }
}