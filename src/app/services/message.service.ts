import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Message {
  _id?: string;
  sender: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
  };
  recipient: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
  };
  store: {
    _id: string;
    name: string;
  };
  subject: string;
  message: string;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface SendMessageRequest {
  recipientId: string;
  storeId: string;
  subject: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private apiUrl = '/api/messages';

  constructor(private http: HttpClient) {}

  // Get inbox messages
  getInbox(): Observable<Message[]> {
    return this.http.get<Message[]>(this.apiUrl);
  }

  // Get sent messages
  getSent(): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/sent`);
  }

  // Get messages for a specific store
  getStoreMessages(storeId: string): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/store/${storeId}`);
  }

  // Get unread count
  getUnreadCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.apiUrl}/unread/count`);
  }

  // Send a message
  sendMessage(data: SendMessageRequest): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // Mark as read
  markAsRead(messageId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${messageId}/read`, {});
  }

  // Delete message
  deleteMessage(messageId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${messageId}`);
  }
}
