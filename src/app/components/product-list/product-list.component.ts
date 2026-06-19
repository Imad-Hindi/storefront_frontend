import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  loading = true;
  error = '';
  searchTerm = '';
  selectedCategory = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products;
        this.categories = [...new Set(products.map((p) => p.category))];
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load products. Please ensure the backend API is running.';
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onCategoryChange(): void {
    if (this.selectedCategory) {
      this.loading = true;
      this.productService.getProductsByCategory(this.selectedCategory).subscribe({
        next: (products) => {
          this.filteredProducts = this.filterBySearch(products);
          this.loading = false;
        },
        error: () => {
          this.applyFilters();
          this.loading = false;
        }
      });
    } else {
      this.applyFilters();
    }
  }

  onAddToCart(event: { product: Product; quantity: number }): void {
    this.cartService.addToCart(event.product, event.quantity);
    this.toastService.showSuccess(`${event.product.name} added to cart!`);
  }

  private applyFilters(): void {
    let result = this.products;

    if (this.selectedCategory) {
      result = result.filter((p) => p.category === this.selectedCategory);
    }

    this.filteredProducts = this.filterBySearch(result);
  }

  private filterBySearch(products: Product[]): Product[] {
    if (!this.searchTerm.trim()) {
      return products;
    }

    const term = this.searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }
}
