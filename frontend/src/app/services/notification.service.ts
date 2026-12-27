import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Notification {
  type: 'success' | 'error';
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly notificationSubject = new BehaviorSubject<Notification | null>(null);
  readonly notification$ = this.notificationSubject.asObservable();

  showSuccess(text: string): void {
    this.notificationSubject.next({ type: 'success', text });
  }

  showError(text: string): void {
    this.notificationSubject.next({ type: 'error', text });
  }

  clear(): void {
    this.notificationSubject.next(null);
  }
}
