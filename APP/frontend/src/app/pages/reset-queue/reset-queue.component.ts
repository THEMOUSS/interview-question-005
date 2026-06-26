import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QueueService } from '../../services/queue.service';

@Component({
  selector: 'app-reset-queue',
  standalone: true,
  imports: [],
  templateUrl: './reset-queue.component.html',
  styleUrl: './reset-queue.component.scss'
})
export class ResetQueueComponent {
  currentQueueNumber = '';

  constructor(private queueService: QueueService, private router: Router) {}

  ngOnInit() {
    this.queueService.getCurrent().subscribe((res) => (this.currentQueueNumber = res.queueNumber));
  }

  onResetQueue() {
    this.queueService.resetQueue().subscribe((res) => {
      this.currentQueueNumber = res.queueNumber;
    });
  }

  onBackToTakeQueue() {
    this.router.navigate(['/']);
  }
}
