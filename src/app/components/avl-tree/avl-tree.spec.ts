import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvlTree } from './avl-tree';

describe('AvlTree', () => {
  let component: AvlTree;
  let fixture: ComponentFixture<AvlTree>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvlTree]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvlTree);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
