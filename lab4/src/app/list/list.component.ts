import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../product.modul';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [ FormsModule, CommonModule ],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent {
  @Input({required: true}) products?: Product[];
  @Output() productRemoved = new EventEmitter<Product>();
  @Output() boughtRemoved = new EventEmitter<void>();
  @Output() boughtToggled = new EventEmitter<Product>();

  removeProduct(productToRemove: Product): void {
    this.productRemoved.emit(productToRemove);
  }

  removeBought(): void {
    this.boughtRemoved.emit();
  }

  toggleBought(product: Product): void {
    this.boughtToggled.emit(product);
  }
}
