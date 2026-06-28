import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';
import { Task, TaskPage, TaskStatus } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Tasks</h2>
      <div class="filters">
        <select [(ngModel)]="selectedStatus" (change)="onStatusChange()">
          <option value="">All Tasks</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>
      
      <div class="tasks-container" *ngIf="tasks && tasks.length > 0">
        <div class="task-item" *ngFor="let task of tasks">
          <div class="task-header">
            <h3>{{ task.title }}</h3>
            <span [class]="'status ' + task.status.toLowerCase()">{{ task.status }}</span>
          </div>
          <p *ngIf="task.description">{{ task.description }}</p>
          <small>Created: {{ task.createdAt | date: 'short' }}</small>
          <div class="task-actions">
            <button (click)="editTask(task)">Edit</button>
            <button (click)="deleteTask(task.id!)">Delete</button>
          </div>
        </div>
      </div>
      
      <p *ngIf="!tasks || tasks.length === 0">No tasks found.</p>
      
      <div class="pagination" *ngIf="totalPages > 1">
        <button [disabled]="currentPage === 0" (click)="previousPage()">Previous</button>
        <span>Page {{ currentPage + 1 }} of {{ totalPages }}</span>
        <button [disabled]="currentPage + 1 === totalPages" (click)="nextPage()">Next</button>
      </div>
    </div>
  `,
  styles: [`
    .container { 
      background: white;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      border-left: 5px solid #764ba2;
    }
    h2 {
      margin: 0 0 20px 0;
      color: #2c3e50;
      font-size: 1.4rem;
      font-weight: 600;
    }
    .filters { 
      margin: 20px 0;
      display: flex;
      gap: 10px;
    }
    .filters select {
      padding: 10px 15px;
      border: 2px solid #667eea;
      border-radius: 8px;
      background: white;
      color: #2c3e50;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .filters select:hover {
      border-color: #764ba2;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    .tasks-container { 
      margin-top: 20px;
    }
    .task-item { 
      border-left: 4px solid #667eea;
      background: #f8f9fa;
      padding: 15px;
      margin: 12px 0;
      border-radius: 8px;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    .task-item:hover {
      transform: translateX(4px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }
    .task-header { 
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }
    .task-header h3 {
      margin: 0;
      color: #2c3e50;
      font-size: 1.1rem;
    }
    .status { 
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .status.pending { 
      background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
      color: #d63031;
    }
    .status.in_progress { 
      background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
      color: white;
    }
    .status.completed { 
      background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
      color: white;
    }
    .status.archived {
      background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
      color: #2d3436;
    }
    .task-item p {
      color: #555;
      margin: 10px 0;
      line-height: 1.5;
    }
    .task-item small {
      color: #999;
      font-size: 0.85rem;
    }
    .task-actions { 
      margin-top: 12px;
      display: flex;
      gap: 8px;
    }
    .task-actions button { 
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 600;
      transition: all 0.3s ease;
      background: #667eea;
      color: white;
    }
    .task-actions button:hover {
      background: #764ba2;
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
    }
    .pagination { 
      margin-top: 20px;
      text-align: center;
      display: flex;
      justify-content: center;
      gap: 10px;
      align-items: center;
    }
    .pagination button {
      padding: 10px 20px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }
    .pagination button:hover:not(:disabled) {
      background: #764ba2;
      transform: translateY(-2px);
    }
    .pagination button:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
    }
    .pagination span {
      color: #34495e;
      font-weight: 600;
      min-width: 150px;
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  selectedStatus: string = '';
  currentPage = 0;
  pageSize = 10;
  totalPages = 0;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
    this.taskService.getRefreshTrigger().subscribe(() => this.loadTasks());
  }

  loadTasks(): void {
    if (this.selectedStatus) {
      this.taskService.getTasksByStatus(this.selectedStatus as TaskStatus, this.currentPage, this.pageSize)
        .subscribe((page: TaskPage) => this.handleTaskPage(page));
    } else {
      this.taskService.getTasks(this.currentPage, this.pageSize)
        .subscribe((page: TaskPage) => this.handleTaskPage(page));
    }
  }

  private handleTaskPage(page: TaskPage): void {
    this.tasks = page.content;
    this.totalPages = page.totalPages;
  }

  onStatusChange(): void {
    this.currentPage = 0;
    this.loadTasks();
  }

  nextPage(): void {
    this.currentPage++;
    this.loadTasks();
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadTasks();
    }
  }

  editTask(task: Task): void {
    this.taskService.setEditTask(task);
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure?')) {
      this.taskService.deleteTask(id).subscribe(() => {
        this.loadTasks();
      });
    }
  }
}
