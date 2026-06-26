import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { QueueService, QueueResult } from '../../services/queue.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-show-queue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './show-queue.component.html',
  styleUrl: './show-queue.component.scss'
})
export class ShowQueueComponent {
  result: QueueResult | null = null;

  constructor(private router: Router, private queueService: QueueService) {}

  ngOnInit() {
    const nav = this.router.getCurrentNavigation();
    const passedResult = (history.state && history.state.result) as QueueResult | undefined;

    if (passedResult) {
      this.result = passedResult;
    } else {
      this.queueService.getCurrent().subscribe((res) => (this.result = res));
    }
  }

  onBackToTakeQueue() {
    this.router.navigate(['/']);
  }
}
