import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TakeQueueComponent } from './take-queue.component';

describe('TakeQueueComponent', () => {
  let component: TakeQueueComponent;
  let fixture: ComponentFixture<TakeQueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TakeQueueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TakeQueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
