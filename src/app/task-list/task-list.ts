import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { FunctionService, Task } from '../Service/function';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskList {
  constructor(private taskService: FunctionService) {}

  get tasks(): Task[] {
    return this.taskService.getTasks();
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }
}
