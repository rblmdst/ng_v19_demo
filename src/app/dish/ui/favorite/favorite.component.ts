import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-favorite',
  imports: [],
  templateUrl: './favorite.component.html',
  styleUrl: './favorite.component.scss',
})
export class FavoriteComponent {
  @Input() liked = false;
  @Output() likedChange = new EventEmitter<boolean>();

  toggle() {
    this.liked = !this.liked;
    this.likedChange.emit(this.liked);
  }
}
