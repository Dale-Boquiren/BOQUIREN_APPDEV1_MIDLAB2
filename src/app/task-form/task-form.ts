import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FunctionService } from '../Service/function';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskForm {
  newTask = '';

  constructor(private taskService: FunctionService) {}

  addTask() {
    if (this.newTask.trim()) {
      this.taskService.addTask(this.newTask);
      this.newTask = '';
    }
  }
}
