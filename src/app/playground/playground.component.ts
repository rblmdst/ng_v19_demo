import { Component } from '@angular/core';

@Component({
  selector: 'app-playground',
  imports: [],
  templateUrl: './playground.component.html',
  styleUrl: './playground.component.scss',
})
export class PlaygroundComponent {
  quantity = 0;
  decrementQuantity() {}
  incrementQuantity() {}
}
