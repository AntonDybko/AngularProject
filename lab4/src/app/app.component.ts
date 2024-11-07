import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { ListComponent } from './list/list.component';
import { UserInputComponent } from './user-input/user-input.component';
import { Product } from './product.modul';
import { UserInput } from './user-input/user-input.model';
import { AlertComponent } from './alert/alert.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ListComponent, UserInputComponent, AlertComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  products: Product[] = [];
  alertMessage?: string = undefined;

  onSendInput(userInput: UserInput): void{
    if (!userInput.name || userInput.name.trim() === '') {
      this.alertMessage = 'Product name cannot be empty!';
      return;
    }

    const productExists = this.products.some(product => product.name === userInput.name);
    if (productExists) {
      this.alertMessage = 'This product already exists!';
      return;
    }

    this.products.push({name: userInput.name, bought: false});
  }

  onProductRemoved(product: Product): void {
    this.products = this.products.filter(p => p !== product);
  }

  onBoughtRemoved(): void {
    console.log("remove bought")
    this.products = this.products.filter(product => !product.bought);
  }

  onBoughtToggled(product: Product): void {
    product.bought = !product.bought;
  }
}
