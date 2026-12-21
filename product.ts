interface Product {
  name: string;
  price: number;
}
function calculateCartTotal(cart: Product[]): number {
  return cart.reduce((total, product) => total + product.price, 0);
}
const cart: Product[] = [{ name: "Mouse", price: 22.99 }];
console.log(`Total: $${calculateCartTotal(cart).toFixed(2)}`);