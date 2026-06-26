import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { QueueService } from '../../services/queue.service';

@Component({
  selector: 'app-take-queue',
  standalone: true,
  imports: [],
  templateUrl: './take-queue.component.html',
  styleUrl: './take-queue.component.scss'
})
export class TakeQueueComponent {
  isLoading = false;

  constructor(private queueService: QueueService, private router: Router) {}

  onTakeQueue() {
    if (this.isLoading) return;
    this.isLoading = true;
    this.queueService.takeQueue().subscribe({
      next: (result) => {
        this.router.navigate(['/show-queue'], { state: { result } });
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      },
      complete: () => (this.isLoading = false)
    });
  }

  onClearQueue() {
    this.router.navigate(['/reset-queue']);
  }
}
