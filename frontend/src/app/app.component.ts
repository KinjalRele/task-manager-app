import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { TaskListComponent } from './components/task-list.component';
import { TaskFormComponent } from './components/task-form.component';
import { UpdateTaskFormComponent } from './components/update-task-form.component';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, TaskListComponent, TaskFormComponent, UpdateTaskFormComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <div class="header-content">
          <h1>📋 Task Manager</h1>
          <p>Your productivity companion built with Spring Boot & Angular</p>
        </div>
      </header>
      <main class="app-main">
        <app-task-form></app-task-form>
        <app-update-task-form></app-update-task-form>
        <app-task-list></app-task-list>
      </main>
      <footer class="app-footer">
        <p>Task Manager • Full-Stack Application</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px 20px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
    }

    .app-header h1 {
      margin: 0;
      font-size: 2.5rem;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .app-header p {
      margin: 8px 0 0 0;
      font-size: 1.1rem;
      opacity: 0.95;
      font-weight: 300;
    }

    .app-main {
      flex: 1;
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
      padding: 30px 20px;
    }

    .app-footer {
      background: rgba(0, 0, 0, 0.1);
      color: white;
      text-align: center;
      padding: 20px;
      margin-top: auto;
      font-size: 0.9rem;
    }

    .app-footer p {
      margin: 0;
    }
  `],
  providers: [TaskService]
})
export class AppComponent implements OnInit {
  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    console.log('Task Manager App Started!');
  }
}

