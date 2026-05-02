# Notification System Design

## Overview
This system handles notification processing and logging using a modular backend architecture.

## Components

### 1. Logging Middleware
- Sends logs to external API
- Captures errors, info, debug logs

### 2. Notification Service
- Processes notification requests
- Can be extended for email/SMS/push notifications

### 3. Scheduler
- Runs periodic jobs using cron
- Example: vehicle maintenance reminders

### 4. API Layer
- Express-based REST API
- Handles incoming requests

## Flow
Client → Route → Controller → Service → Logger → External API

## Future Improvements
- Add MongoDB for persistence
- Add queue (Kafka/RabbitMQ)
- Retry failed logs
