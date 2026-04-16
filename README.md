# Smart Study Planner (Production System)

## Overview

This is a fullstack intelligent scheduling system that generates optimized study plans based on deadlines, priorities, and time constraints. The system is designed using a production-grade architecture with asynchronous processing, scalable services, and persistent storage.

---

## Architecture

- Frontend: Next.js
- Backend: Django REST Framework
- Task Queue: Celery
- Message Broker: Redis
- Database: PostgreSQL

---

## Key Features

- Deadline-aware scheduling
- Priority-based task allocation
- Async schedule computation via Celery
- Persistent schedule storage
- REST API architecture
- Scalable backend design

---

## System Design

The application uses a layered architecture:

- API Layer: Handles HTTP requests
- Service Layer: Implements scheduling logic
- Worker Layer: Processes heavy computations asynchronously
- Data Layer: Stores tasks and schedules

---

## Scheduling Engine

The core scheduling engine distributes workload across available days, ensuring:

- Tasks are completed before deadlines
- Daily work limits are respected
- Higher priority tasks are handled first

---

## Running the System

### Start Services

- Redis
- Django server
- Celery worker

### Commands

```bash
python manage.py runserver
celery -A config worker --loglevel=info
```

---

## Future Improvements

- Constraint optimization (linear programming)
- Calendar UI with drag-and-drop
- Google Calendar integration
- Real-time updates
- User authentication and multi-tenancy

---
