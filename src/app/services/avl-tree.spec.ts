import { TestBed } from '@angular/core/testing';

import { AvlTree } from './avl-tree';

describe('AvlTree', () => {
  let service: AvlTree;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvlTree);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
