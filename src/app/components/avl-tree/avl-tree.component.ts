import { Component } from '@angular/core';
import { AvlTreeService } from '../../services/avl-tree.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avl-tree',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './avl-tree.component.html',
  styleUrls: ['./avl-tree.component.css'],
})
export class AvlTreeComponent {
  key: number | null = null;
  inOrder: number[] = [];
  treeDetails: { key: number, height: number, balance: number, isInternal: boolean }[] = [];

  constructor(private avlTreeService: AvlTreeService) {
    this.updateData();
  }

  insertKey(): void {
    if (this.key !== null) {
      this.avlTreeService.insert(this.key);
      this.updateData();
      this.key = null;
    }
  }

  private updateData(): void {
    this.inOrder = this.avlTreeService.inOrder();
    this.treeDetails = this.avlTreeService.getTreeDetails();
  }
}