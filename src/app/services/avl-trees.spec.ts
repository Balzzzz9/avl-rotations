import { TestBed } from '@angular/core/testing';

import { AvlTrees } from './avl-trees';

describe('AvlTrees', () => {
  let service: AvlTrees;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvlTrees);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
