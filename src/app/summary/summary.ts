import { Component } from '@angular/core';
import { FunctionService } from '../Service/function';

@Component({
  selector: 'app-summary',
  standalone: true,
  templateUrl: './summary.html',
  styleUrls: ['./summary.css']
})
export class Summary {
  constructor(private taskService: FunctionService) {}

  get totalTasks(): number {
    return this.taskService.getTotalTasks();
  }

  get completedTasks(): number {
    return this.taskService.getCompletedTasks();
  }
}
