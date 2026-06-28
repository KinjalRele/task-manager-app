import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, catchError, throwError } from 'rxjs';
import { Task, TaskPage, TaskStatus, TaskStats } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:8080/api/tasks';
  private taskRefresh$ = new BehaviorSubject<void>(undefined);
  private editTask$ = new BehaviorSubject<Task | null>(null);

  constructor(private http: HttpClient) {}

  getTasks(page = 0, size = 10): Observable<TaskPage> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', 'createdAt,desc');
    return this.http.get<TaskPage>(`${this.apiUrl}`, { params });
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  createTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

updateTask(id: number, task: Task): Observable<Task> {
  return this.http.put<Task>(`${this.apiUrl}/${id}`, task).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 404) {
        console.error(`Task ${id} not found`);
      } else if (error.status === 400) {
        console.error('Validation failed:', error.error);
      }
      return throwError(() => error);
    })
  );
}

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTasksByStatus(status: TaskStatus, page = 0, size = 10): Observable<TaskPage> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', 'createdAt,desc');
    return this.http.get<TaskPage>(`${this.apiUrl}/status/${status}`, { params });
  }

  getTaskStats(): Observable<TaskStats> {
    return this.http.get<TaskStats>(`${this.apiUrl}/stats/summary`);
  }

  refreshTasks(): void {
    this.taskRefresh$.next();
  }

  getRefreshTrigger(): Observable<void> {
    return this.taskRefresh$.asObservable();
  }

  setEditTask(task: Task | null): void {
    this.editTask$.next(task);
  }

  getEditTask(): Observable<Task | null> {
    return this.editTask$.asObservable();
  }
}

