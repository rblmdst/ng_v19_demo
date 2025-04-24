import { Component, model } from '@angular/core';

@Component({
  selector: 'app-favorite',
  imports: [],
  templateUrl: './favorite.component.html',
  styleUrl: './favorite.component.scss',
})
export class FavoriteComponent {
  readonly liked = model(false);

  toggle() {
    this.liked.set(!this.liked());
  }
}
