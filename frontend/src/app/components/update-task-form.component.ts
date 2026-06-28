import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';
import { Task, TaskStatus } from '../models/task.model';

@Component({
  selector: 'app-update-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-container" *ngIf="editingTaskId !== null">
      <h3>✨ Update Task</h3>
      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Title *</label>
          <input 
            type="text" 
            [(ngModel)]="formData.title" 
            name="title"
            placeholder="What needs to be done?"
            required
            class="form-input"
          />
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea 
            [(ngModel)]="formData.description" 
            name="description"
            placeholder="Add more details..."
            rows="3"
            class="form-textarea"
          ></textarea>
        </div>

        <div class="form-group">
          <label>Status</label>
          <select [(ngModel)]="formData.status" name="status" class="form-select">
            <option value="PENDING">📋 Pending</option>
            <option value="IN_PROGRESS">🔄 In Progress</option>
            <option value="COMPLETED">✅ Completed</option>
            <option value="ARCHIVED">📦 Archived</option>
          </select>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="!formData.title" class="btn btn-primary">
            ✨ Update Task
          </button>
          <button type="button" (click)="onCancel()" class="btn btn-secondary">
            Cancel
          </button>
        </div>

        <div *ngIf="successMessage" class="success-message">
          ✓ {{ successMessage }}
        </div>
        <div *ngIf="errorMessage" class="error-message">
          ✗ {{ errorMessage }}
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      background: white;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      margin-bottom: 25px;
      border-left: 5px solid #667eea;
    }
    h3 {
      margin: 0 0 20px 0;
      color: #2c3e50;
      font-size: 1.4rem;
      font-weight: 600;
    }
    .form-group {
      margin-bottom: 18px;
    }
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #34495e;
      font-size: 0.95rem;
    }
    .form-input, .form-textarea, .form-select {
      width: 100%;
      padding: 12px;
      border: 2px solid #ecf0f1;
      border-radius: 8px;
      font-family: inherit;
      font-size: 1rem;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }
    .form-input:focus, .form-textarea:focus, .form-select:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    .form-textarea {
      resize: vertical;
      font-family: 'Segoe UI', sans-serif;
    }
    .form-actions {
      margin-top: 20px;
      display: flex;
      gap: 12px;
    }
    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.3s ease;
      flex: 1;
    }
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }
    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
    }
    .btn-primary:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
      box-shadow: none;
    }
    .btn-secondary {
      background: #ecf0f1;
      color: #34495e;
    }
    .btn-secondary:hover {
      background: #d5dbdb;
      transform: translateY(-2px);
    }
    .success-message {
      margin-top: 12px;
      padding: 12px 16px;
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      color: white;
      border-radius: 8px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(17, 153, 142, 0.2);
    }
    .error-message {
      margin-top: 12px;
      padding: 12px 16px;
      background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
      color: white;
      border-radius: 8px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(235, 51, 73, 0.2);
    }
  `]
})
export class UpdateTaskFormComponent implements OnInit {
  editingTaskId: number | null = null;
  formData = {
    title: '',
    description: '',
    status: TaskStatus.PENDING
  };
  successMessage = '';
  errorMessage = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getEditTask().subscribe(task => {
      if (!task) {
        this.editingTaskId = null;
        return;
      }
      this.editingTaskId = task.id ?? null;
      this.formData = {
        title: task.title,
        description: task.description ?? '',
        status: task.status
      };
      this.errorMessage = '';
    });
  }

  onSubmit(): void {
    if (!this.formData.title.trim()) {
      this.errorMessage = 'Title is required';
      return;
    }
    if (this.editingTaskId === null) {
      return;
    }

    const updatedTask: Task = {
      title: this.formData.title,
      description: this.formData.description,
      status: this.formData.status
    };

    this.taskService.updateTask(this.editingTaskId, updatedTask).subscribe({
      next: (savedTask) => {
        this.successMessage = `Task "${savedTask.title}" updated successfully!`;
        this.taskService.refreshTasks();
        setTimeout(() => {
          this.successMessage = '';
          this.taskService.setEditTask(null);
        }, 1500);
      },
      error: (err) => {
        this.errorMessage = 'Error updating task: ' + (err.error?.message || err.message);
        setTimeout(() => this.errorMessage = '', 5000);
      }
    });
  }

  onCancel(): void {
    this.taskService.setEditTask(null);
  }
}

