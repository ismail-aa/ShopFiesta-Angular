import { Product } from "./Product";
import { ShoppingCartItem } from "./ShoppingCartItem";

export class ShoppingCart {
    items: ShoppingCartItem[] = [];
    total: number = 0;

    constructor(items?: ShoppingCartItem[]) {
        this.items = items || [];
        this.calculateTotal();
    }

    addItem(item: ShoppingCartItem): void {
        const existingItem = this.items.find(x => 
            x.itemProduct.productID === item.itemProduct.productID // Changed to use getter
        );

        if (!existingItem) {
            this.items.push(item);
        } else {
            existingItem.addQuantity(item.quantity);
        }
        this.calculateTotal();
    }

    removeItem(productId: string, quantity: number = 1): void {
        const itemIndex = this.items.findIndex(x => 
            x.itemProduct.productID === productId // Changed to use getter
        );

        if (itemIndex !== -1) {
            const item = this.items[itemIndex];
            item.subtractQuantity(quantity);
            
            if (item.quantity <= 0) {
                this.items.splice(itemIndex, 1);
            }
        }
        this.calculateTotal();
    }

    clearCart(): void {
        this.items = [];
        this.total = 0;
    }

    private calculateTotal(): void {
        this.total = this.items.reduce((sum, item) => {
            const price = parseFloat(item.itemProduct.prouctPrice.replace(' DHS', '').trim()); // Changed to use getter
            return sum + (price * item.quantity);
        }, 0);
    }

    getItemCount(): number {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
}