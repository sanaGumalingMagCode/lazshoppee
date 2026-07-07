# 💬 Messaging System - Customer ↔ Store Owner

## ✅ What's Been Implemented

A complete messaging system that allows customers to message store owners and vice versa.

### Backend (Complete) ✅

1. **Message Model** (`backend/models/Message.js`)
   - Sender and recipient references
   - Store reference
   - Subject and message content
   - Read status tracking
   - Timestamps

2. **Message Routes** (`backend/routes/messages.js`)
   - `GET /messages` - Get inbox
   - `GET /messages/sent` - Get sent messages
   - `GET /messages/store/:storeId` - Get conversation for a store
   - `GET /messages/unread/count` - Get unread count
   - `POST /messages` - Send new message
   - `PUT /messages/:id/read` - Mark as read
   - `DELETE /messages/:id` - Delete message

3. **Server Integration** (`backend/server.js`)
   - Routes mounted at `/messages`
   - Authentication required for all endpoints

### Frontend (Partial) ✅

1. **Message Service** (`src/app/services/message.service.ts`)
   - Complete service with all API methods
   - TypeScript interfaces for Message and SendMessageRequest

2. **Customer Dashboard** (`src/app/customer/dashboard/dashboard.component.ts`)
   - Messages tab added
   - Message methods implemented:
     - loadMessages()
     - loadUnreadCount()
     - sendMessage()
     - viewMessage()
     - replyToMessage()
     - deleteMessage()
   - Message form integrated
   - Message detail view

## 🚧 What Still Needs To Be Done

### 1. Customer Dashboard HTML (Priority: HIGH)

Need to add to `src/app/customer/dashboard/dashboard.component.html`:

```html
<!-- Add Messages tab button in navigation -->
<button 
  class="tab-btn" 
  [class.active]="activeTab === 'messages'"
  (click)="activeTab = 'messages'">
  <span class="material-icons">message</span>
  Messages
  <span *ngIf="unreadCount > 0" class="badge badge-danger">{{unreadCount}}</span>
</button>

<!-- Add Messages tab content -->
<div *ngIf="activeTab === 'messages'" class="tab-content">
  <div class="tab-header">
    <h2>Messages</h2>
    <span class="unread-badge" *ngIf="unreadCount > 0">
      {{unreadCount}} Unread
    </span>
  </div>

  <div class="messages-list">
    <div *ngFor="let msg of messages" 
         class="message-item" 
         [class.unread]="!msg.isRead"
         (click)="viewMessage(msg)">
      <div class="message-header">
        <strong>{{msg.store.name}}</strong>
        <span class="message-date">{{msg.createdAt | date:'short'}}</span>
      </div>
      <div class="message-subject">{{msg.subject}}</div>
      <div class="message-preview">{{msg.message | slice:0:100}}...</div>
    </div>
    <div *ngIf="messages.length === 0" class="empty-state">
      <span class="material-icons">inbox</span>
      <p>No messages yet</p>
    </div>
  </div>
</div>

<!-- Message Detail Modal -->
<div *ngIf="showMessageDetail" class="modal-overlay" (click)="closeMessageDetail()">
  <div class="modal-content" (click)="$event.stopPropagation()">
    <div class="modal-header">
      <h2>{{selectedMessage?.subject}}</h2>
      <button class="close-btn" (click)="closeMessageDetail()">
        <span class="material-icons">close</span>
      </button>
    </div>
    <div class="modal-body">
      <div class="message-info">
        <p><strong>From:</strong> {{selectedMessage?.sender.firstName}} {{selectedMessage?.sender.lastName}}</p>
        <p><strong>Store:</strong> {{selectedMessage?.store.name}}</p>
        <p><strong>Date:</strong> {{selectedMessage?.createdAt | date:'medium'}}</p>
      </div>
      <hr>
      <div class="message-content">
        {{selectedMessage?.message}}
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" (click)="deleteMessage(selectedMessage?._id!)">Delete</button>
      <button class="btn btn-primary" (click)="replyToMessage(selectedMessage!)">Reply</button>
    </div>
  </div>
</div>

<!-- Send Message Modal -->
<div *ngIf="showMessageForm" class="modal-overlay" (click)="closeMessageForm()">
  <div class="modal-content" (click)="$event.stopPropagation()">
    <div class="modal-header">
      <h2>Send Message</h2>
      <button class="close-btn" (click)="closeMessageForm()">
        <span class="material-icons">close</span>
      </button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label>To: {{messageForm.storeName}}</label>
      </div>
      <div class="form-group">
        <label>Subject *</label>
        <input 
          type="text" 
          class="form-control"
          [(ngModel)]="messageForm.subject"
          placeholder="Enter subject">
      </div>
      <div class="form-group">
        <label>Message *</label>
        <textarea 
          class="form-control"
          [(ngModel)]="messageForm.message"
          placeholder="Enter your message"
          rows="6"></textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" (click)="closeMessageForm()">Cancel</button>
      <button class="btn btn-primary" (click)="sendMessage()">Send</button>
    </div>
  </div>
</div>
```

### 2. Store Owner Dashboard Integration (Priority: HIGH)

Similar implementation needed for store owner:
- Add Messages tab to `src/app/store-owner/dashboard/dashboard.component.ts`
- Add messages HTML to template
- Load store's messages
- Reply to customer messages

### 3. Message Button on Product Pages (Priority: MEDIUM)

Add "Message Store" button on product pages:
- Customer can message store owner about a product
- Pre-fill store information
- Optional product reference

### 4. Store Owner Response System (Priority: MEDIUM)

- List of all messages from customers
- Filter by store
- Reply functionality
- Mark as resolved/closed

### 5. CSS Styling (Priority: LOW)

Add to dashboard CSS files:
```css
.message-item {
  padding: 15px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  transition: background 0.2s;
}

.message-item:hover {
  background: #f5f5f5;
}

.message-item.unread {
  background: #fff8e1;
  font-weight: 500;
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

.message-subject {
  font-weight: 500;
  margin-bottom: 5px;
}

.message-preview {
  color: #666;
  font-size: 14px;
}

.unread-badge {
  background: #f44336;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
}
```

## 🎯 How to Complete the Implementation

### Step 1: Test Backend

```bash
# Start backend (if not running)
cd backend
npm start

# Test API
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3002/messages
```

### Step 2: Add Customer HTML

Copy the HTML from section 1 above into:
`src/app/customer/dashboard/dashboard.component.html`

Add after the Orders tab content.

### Step 3: Add Store Owner Messages

Similar to customer, add to store owner dashboard:
1. Import MessageService
2. Add messages properties
3. Add message methods
4. Add HTML template

### Step 4: Test

1. Login as customer
2. Navigate to Messages tab
3. Try sending a message (need store ID)
4. Login as store owner
5. Check messages
6. Reply to customer

## 📋 API Usage Examples

### Send Message (Customer to Store)

```typescript
this.messageService.sendMessage({
  recipientId: '6a43087f829e9b1abcb8d7b6', // Store owner ID
  storeId: '6a430abc123def456789', // Store ID
  subject: 'Question about product',
  message: 'Is this product available in blue?'
}).subscribe(response => {
  console.log('Message sent!');
});
```

### Get Inbox

```typescript
this.messageService.getInbox().subscribe(messages => {
  this.messages = messages;
});
```

### Mark as Read

```typescript
this.messageService.markAsRead(messageId).subscribe(() => {
  console.log('Marked as read');
});
```

## 🔐 Security Features

- ✅ Authentication required for all endpoints
- ✅ Users can only access their own messages
- ✅ Customers can only message store owners
- ✅ Store owners can only message about their stores
- ✅ Validation on sender/recipient roles

## 📊 Database Schema

```javascript
{
  sender: ObjectId (ref: User),
  recipient: ObjectId (ref: User),
  store: ObjectId (ref: Store),
  subject: String (max 200),
  message: String (max 2000),
  isRead: Boolean,
  readAt: Date,
  timestamps: true
}
```

## 🎨 Features Included

- ✅ Inbox/Sent views
- ✅ Unread count badge
- ✅ Mark as read
- ✅ Reply functionality
- ✅ Delete messages
- ✅ Conversation threading by store
- ✅ Character limits (subject: 200, message: 2000)
- ✅ Timestamps
- ✅ User and store population

## 🚀 Next Steps

1. Add the HTML template to customer dashboard
2. Test customer sending messages
3. Implement store owner messaging UI
4. Add "Message Store" button to product pages
5. Add notification system (optional)
6. Add real-time updates with WebSockets (optional)

---

**Status:** Backend complete ✅, Frontend 50% complete 🚧

**To finish:** Add HTML templates and test the flow!

