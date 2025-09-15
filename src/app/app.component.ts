import { Component } from '@angular/core';
import { AvlTreeComponent } from './components/avl-tree/avl-tree.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AvlTreeComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {}