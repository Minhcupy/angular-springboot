import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 1500, description: 'Macbook Pro' },
    { id: 2, name: 'Điện thoại', price: 800, description: 'iPhone 14' }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  add(product: Product) {
    product.id = new Date().getTime();
    this.products.push(product);
  }

  update(id: number, product: Product) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) this.products[index] = { ...product, id };
  }

  delete(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

  search(keyword: string): Product[] {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }
}
