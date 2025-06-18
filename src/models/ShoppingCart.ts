import { Product } from "./Product";
import { ShoppingCartItem } from "./ShoppingCartItem";

export class ShoppingCart {
  items: ShoppingCartItem[] = [];
  private _total: number = 0;

  constructor(items?: ShoppingCartItem[]) {
    this.items = items || [];
    this.calculateTotal();
  }

  get total(): number {
    return this._total;
  }

  addItem(item: ShoppingCartItem): void {
    const existingItem = this.items.find(x => 
      x.itemProduct.productID === item.itemProduct.productID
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
      x.itemProduct.productID === productId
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
    this._total = 0;
  }

  public calculateTotal(): void {
    this._total = this.items.reduce((sum, item) => {
      return sum + item.totalPrice;
    }, 0);
  }

  getItemCount(): number {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }
}