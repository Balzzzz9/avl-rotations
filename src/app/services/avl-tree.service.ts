// src/app/services/avl-tree.ts
// Used Grok AI for help with this file

import { Injectable } from '@angular/core';

interface Node {
  key: number;
  height: number;
  left: Node | null;
  right: Node | null;
}

@Injectable({
  providedIn: 'root',
})
export class AvlTreeService {
  private root: Node | null = null;

  private getHeight(node: Node | null): number {
    return node ? node.height : 0;
  }

  private getBalance(node: Node | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  private updateHeight(node: Node): void {
    node.height = Math.max(this.getHeight(node.left), this.getHeight(node.right)) + 1;
  }

  private rotateRight(y: Node): Node {
    const x = y.left!;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    this.updateHeight(y);
    this.updateHeight(x);
    return x;
  }

  private rotateLeft(x: Node): Node {
    const y = x.right!;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    this.updateHeight(x);
    this.updateHeight(y);
    return y;
  }

  insert(key: number): void {
    this.root = this.insertNode(this.root, key);
  }

  private insertNode(node: Node | null, key: number): Node {
    if (!node) {
      return { key, height: 1, left: null, right: null };
    }

    if (key < node.key) {
      node.left = this.insertNode(node.left, key);
    } else if (key > node.key) {
      node.right = this.insertNode(node.right, key);
    } else {
      return node; 
    }

    this.updateHeight(node);
    const balance = this.getBalance(node);

    if (balance > 1 && key < node.left!.key) {
      return this.rotateRight(node); 
    }
    if (balance < -1 && key > node.right!.key) {
      return this.rotateLeft(node); 
    }
    if (balance > 1 && key > node.left!.key) {
      node.left = this.rotateLeft(node.left!); 
      return this.rotateRight(node);
    }
    if (balance < -1 && key < node.right!.key) {
      node.right = this.rotateRight(node.right!); 
      return this.rotateLeft(node);
    }

    return node;
  }

  inOrder(): number[] {
    const result: number[] = [];
    this.inOrderTraversal(this.root, result);
    return result;
  }

  private inOrderTraversal(node: Node | null, result: number[]): void {
    if (node) {
      this.inOrderTraversal(node.left, result);
      result.push(node.key);
      this.inOrderTraversal(node.right, result);
    }
  }

  getTreeDetails(): { key: number, height: number, balance: number, isInternal: boolean }[] {
    const details: { key: number, height: number, balance: number, isInternal: boolean }[] = [];
    this.collectDetails(this.root, details);
    return details;
  }

  private collectDetails(node: Node | null, details: { key: number, height: number, balance: number, isInternal: boolean }[]): void {
    if (node) {
      details.push({
        key: node.key,
        height: node.height,
        balance: this.getBalance(node),
        isInternal: !!(node.left || node.right),
      });
      this.collectDetails(node.left, details);
      this.collectDetails(node.right, details);
    }
  }
}