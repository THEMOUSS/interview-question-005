import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResetQueueComponent } from './reset-queue.component';

describe('ResetQueueComponent', () => {
  let component: ResetQueueComponent;
  let fixture: ComponentFixture<ResetQueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResetQueueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ResetQueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
