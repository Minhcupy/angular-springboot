import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: Product[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Lấy dữ liệu mẫu (sau này thay bằng API từ Spring Boot)
    this.products = [
      { id: 1, name: 'iPhone 15 Pro', price: '29,990,000₫', description: 'Điện thoại thông minh cao cấp với chip A17 Pro', icon: '📱' },
      { id: 2, name: 'MacBook Air M3', price: '28,990,000₫', description: 'Laptop siêu mỏng với hiệu năng vượt trội', icon: '💻' },
      { id: 3, name: 'iPad Pro 12.9"', price: '25,990,000₫', description: 'Máy tính bảng chuyên nghiệp cho sáng tạo', icon: '📱' },
      { id: 4, name: 'AirPods Pro 2', price: '6,590,000₫', description: 'Tai nghe không dây với chống ồn chủ động', icon: '🎧' },
      { id: 5, name: 'Apple Watch Series 9', price: '8,990,000₫', description: 'Đồng hồ thông minh với tính năng sức khỏe', icon: '⌚' },
    ];
  }

  addProduct() {
    this.router.navigate(['/products/new']);
  }

  editProduct(id: number) {
    this.router.navigate(['/products/edit', id]);
  }

  deleteProduct(id: number) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      this.products = this.products.filter(p => p.id !== id);
    }
  }

  viewProduct(p: Product) {
    alert(`Xem chi tiết: ${p.name}\nGiá: ${p.price}\n${p.description}`);
  }
}
