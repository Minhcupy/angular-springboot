import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './product-form.html'
})
export class ProductForm {
  product: Product = { id: 0, name: '', price: 0, description: '' };
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      const existing = this.productService.getById(id);
      if (existing) {
        this.product = { ...existing };
        this.isEdit = true;
      }
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.productService.update(this.product.id, this.product);
    } else {
      this.productService.add(this.product);
    }
    this.router.navigate(['/products']);
  }
}
