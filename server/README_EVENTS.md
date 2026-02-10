# Event Management System

This repo now includes a simple end-to-end event management system:

- Create and list events
- Register attendees per event
- Cancel registrations
- View basic per-event stats

## Backend API

Base path: `http://localhost:3001/api`

### Events

- `GET /events` (published, non-archived)
- `GET /events?all=true` (includes unpublished)
- `POST /events`
- `GET /events/:eventId`
- `PUT /events/:eventId`

Example create payload:

```json
{
  "name": "HPYM 2026",
  "description": "Annual event",
  "location": "Surat",
  "startAt": "2030-01-01T10:00:00.000Z",
  "endAt": "2030-01-01T12:00:00.000Z",
  "capacity": 500,
  "isPublished": true,
  "registrationOpen": true
}
```

### Registrations

- `POST /events/:eventId/registrations`
- `GET /events/:eventId/registrations`
- `POST /events/:eventId/registrations/:registrationId/cancel`
- `GET /events/:eventId/stats`

## Frontend

- `/events` lists published events
- `/events/:eventId` shows event details + registration form

## Tests

Backend tests:

```bash
npm -C server test
```

