import { Component } from '@angular/core';
import { TaskForm } from './task-form/task-form';
import { TaskList } from './task-list/task-list';
import { Summary } from './summary/summary';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskForm, TaskList, Summary],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
