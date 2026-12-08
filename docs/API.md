# API Documentation — AgroAlert

Base URL: `http://localhost:5000/api`

## Authentication

### POST /auth/register
Register a new user (farmer, buyer, or admin).

**Body:**
```json
{
  "email": "string",
  "password": "string",
  "phone": "string",
  "role": "farmer | buyer | admin",
  "firstName": "string",
  "lastName": "string",
  "location": "string"
}
```

### POST /auth/login
Login and receive a JWT token.

**Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

### GET /auth/me
Get current user profile. Requires `Authorization: Bearer <token>`.

## Weather

### GET /weather
Get weather forecast for a location. Query params: `lat`, `lon`. Requires auth.

## Alerts

### GET /alerts
List alerts for the current user. Requires auth.

### POST /alerts
Create and send an alert (SMS if phone provided). Requires auth.

**Body:**
```json
{
  "title": "string",
  "message": "string",
  "type": "weather | disease | market | general",
  "phone": "string"
}
```

## Disease Detection

### POST /disease
Save a disease diagnosis result. Requires auth.

**Body:**
```json
{
  "plantType": "string",
  "disease": "string",
  "confidence": 0.95,
  "recommendation": "string",
  "imageUrl": "string",
  "parcelId": "string"
}
```

### GET /disease
List diagnosis history. Requires auth.

## Parcels

### GET /parcels
List user's parcels. Requires auth.

### POST /parcels
Create a new parcel. Requires auth.

**Body:**
```json
{
  "name": "string",
  "cropType": "string",
  "location": "string",
  "areaHectares": 1.5,
  "plantingDate": "2024-01-15"
}
```

## Market

### GET /market
List all products (public).

### POST /market
Create a product listing. Requires auth (farmer).

### POST /market/orders
Create an order. Requires auth (buyer).

## Admin

### GET /admin/stats
Get dashboard statistics. Requires admin role.

## Error Format

```json
{
  "message": "Error description",
  "stack": "..."
}
```